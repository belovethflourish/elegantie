import { CollectionBrowser } from "@/components/shop/collection-browser";
import { getProducts } from "@/lib/data/products";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const products = await getProducts({ search: q, limit: 48 });
  return <CollectionBrowser title={q ? `Results for “${q}”` : "Search"} products={products} />;
}
