import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/collection-browser";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = { title: "Women" };

export default async function WomenPage() {
  const products = await getProducts({ categorySlug: "women" });
  return (
    <CollectionBrowser
      title="Women"
      subtitle="Sculpted silhouettes, considered fabrics, and African traditionals — Ankara, aso oke, lace, and kente."
      products={products}
    />
  );
}
