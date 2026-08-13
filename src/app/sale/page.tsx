import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/collection-browser";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = { title: "Sale" };

export default async function SalePage() {
  const products = await getProducts({ isSale: true });
  return <CollectionBrowser title="Sale" subtitle="Selected pieces, considered prices." products={products} />;
}
