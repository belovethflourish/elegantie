import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/collection-browser";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = { title: "Children" };

export default async function ChildrenPage() {
  const products = await getProducts({ categorySlug: "children" });
  return (
    <CollectionBrowser
      title="Children"
      subtitle="Thoughtful childrenswear in considered fabrics."
      products={products}
    />
  );
}
