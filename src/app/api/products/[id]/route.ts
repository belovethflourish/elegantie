import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*, categories(*), product_images(*)")
    .eq("id", id)
    .maybeSingle();
  if (!data) return NextResponse.json({ product: null }, { status: 404 });
  return NextResponse.json({
    product: {
      ...data,
      price: Number(data.price),
      discount_price: data.discount_price != null ? Number(data.discount_price) : null,
    },
  });
}
