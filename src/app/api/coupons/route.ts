import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const { code, subtotal } = await request.json();
  if (!code) return NextResponse.json({ error: "Enter a code" }, { status: 400 });
  const supabase = await createClient();
  const { data } = await supabase
    .from("coupons")
    .select("*")
    .eq("code", String(code).toUpperCase())
    .eq("is_active", true)
    .maybeSingle();
  if (!data) return NextResponse.json({ error: "Invalid coupon" }, { status: 400 });
  if (data.expires_at && new Date(data.expires_at) < new Date()) {
    return NextResponse.json({ error: "Coupon expired" }, { status: 400 });
  }
  if (Number(subtotal) < Number(data.min_order)) {
    return NextResponse.json({ error: `Minimum order £${data.min_order}` }, { status: 400 });
  }
  const discount =
    data.discount_type === "percent"
      ? (Number(subtotal) * Number(data.discount_value)) / 100
      : Number(data.discount_value);
  return NextResponse.json({ code: data.code, discount });
}
