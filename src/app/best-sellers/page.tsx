import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/collection-browser";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = { title: "Best Sellers" };

export default async function BestSellersPage() {
  const products = await getProducts({ isBestseller: true });
  return <CollectionBrowser title="Best Sellers" subtitle="The pieces our clients return to." products={products} />;
}
