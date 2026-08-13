import Stripe from "stripe";
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { rateLimit } from "@/lib/rate-limit";
import type { CartLine } from "@/types";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "anon";
  if (!rateLimit(`checkout:${ip}`, 10)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json();
  const items = (body.items ?? []) as CartLine[];
  const totals = body.totals ?? {};
  const shipping = body.shipping ?? {};
  const delivery = body.delivery ?? "standard";
  const payment = body.payment ?? "card";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in to checkout" }, { status: 401 });

  const { data: order, error } = await supabase
    .from("orders")
    .insert({
      user_id: user.id,
      status: "pending",
      shipping_status: "not_shipped",
      delivery_method: delivery,
      payment_method: payment,
      subtotal: totals.subtotal ?? 0,
      shipping_cost: totals.shipping ?? 0,
      discount: totals.discount ?? 0,
      total: totals.total ?? 0,
      shipping_address: shipping,
    })
    .select("id")
    .single();

  if (error || !order) {
    return NextResponse.json({ error: "Could not create order" }, { status: 400 });
  }

  await supabase.from("order_items").insert(
    items.map((item) => ({
      order_id: order.id,
      product_id: item.productId,
      name: item.name,
      sku: item.sku,
      price: item.price,
      quantity: item.quantity,
      size: item.size,
      color: item.color,
      image_url: item.image,
    })),
  );

  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret || secret.includes("placeholder")) {
    await supabase.from("orders").update({ status: "paid" }).eq("id", order.id);
    return NextResponse.json({ orderId: order.id });
  }

  const stripe = new Stripe(secret);
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: user.email ?? undefined,
    line_items: items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: "gbp",
        unit_amount: Math.round(item.price * 100),
        product_data: { name: item.name, images: item.image ? [item.image] : [] },
      },
    })),
    shipping_options: [
      {
        shipping_rate_data: {
          type: "fixed_amount",
          display_name: String(delivery),
          fixed_amount: { amount: Math.round((totals.shipping ?? 0) * 100), currency: "gbp" },
        },
      },
    ],
    success_url: `${origin}/checkout/success?order=${order.id}`,
    cancel_url: `${origin}/checkout`,
    metadata: { orderId: order.id },
  });

  await supabase.from("orders").update({ payment_intent_id: session.id }).eq("id", order.id);
  return NextResponse.json({ url: session.url, orderId: order.id });
}
