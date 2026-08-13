import { NextResponse } from "next/server";
import { searchProducts } from "@/lib/data/products";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const products = await searchProducts(q, 8);
  return NextResponse.json({ products });
}
