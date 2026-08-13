import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/collection-browser";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = { title: "New Arrivals" };

export default async function NewArrivalsPage() {
  const products = await getProducts({ isNew: true });
  return <CollectionBrowser title="New Arrivals" subtitle="The latest from the house." products={products} />;
}
