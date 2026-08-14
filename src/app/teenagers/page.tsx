import type { Metadata } from "next";
import { CollectionBrowser } from "@/components/shop/collection-browser";
import { getProducts } from "@/lib/data/products";

export const metadata: Metadata = { title: "Teenagers" };

export default async function TeenagersPage() {
  const products = await getProducts({ categorySlug: "teenagers" });
  return (
    <CollectionBrowser
      title="Teenagers"
      subtitle="Elevated essentials and modern heritage — Ankara sets, dashiki tees, and kente minis."
      products={products}
    />
  );
}
