"use client";

import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

export function ProductGrid({
  products,
  layout = "grid",
}: {
  products: Product[];
  layout?: "grid" | "list";
}) {
  if (!products.length) {
    return (
      <p className="py-20 text-center text-sm text-[#111]/60">
        No pieces found. Try another filter or search.
      </p>
    );
  }

  return (
    <div
      className={
        layout === "list"
          ? "space-y-10"
          : "grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 md:gap-x-6"
      }
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} layout={layout} />
      ))}
    </div>
  );
}
