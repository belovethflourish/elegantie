import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/collection-browser";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = { title: "Men" };

export default async function MenPage() {
  const products = await getProducts({ categorySlug: "men" });
  return (
    <CollectionBrowser
      title="Men"
      subtitle="Architectural tailoring, plus agbada, senator kaftans, and dashiki for ceremony and everyday."
      products={products}
    />
  );
}
