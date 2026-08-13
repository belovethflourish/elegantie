"use client";

import Link from "next/link";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { useWishlistStore } from "@/stores/ui-store";
import { getDisplayPrice } from "@/lib/utils";
import { toast } from "sonner";

export default function WishlistPage() {
  const products = useWishlistStore((s) => s.products);
  const addItem = useCartStore((s) => s.addItem);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-4xl">Wishlist</h1>
        <Button
          variant="outline"
          onClick={() => {
            products.forEach((product) => {
              const pricing = getDisplayPrice(product.price, product.discount_price);
              addItem({
                productId: product.id,
                name: product.name,
                slug: product.slug,
                image: product.images?.[0]?.url ?? "",
                price: pricing.current,
                sku: product.sku,
                stock: product.stock_quantity,
                size: product.sizes[0],
                color: product.colors[0]?.name,
              });
            });
            toast.success("Moved to bag");
          }}
        >
          Move all to bag
        </Button>
      </div>
      {products.length === 0 ? (
        <p className="mt-8 text-sm text-[#111]/60">
          Nothing saved. <Link href="/women" className="text-[#FF7A00]">Browse the house</Link>
        </p>
      ) : (
        <div className="mt-8">
          <ProductGrid products={products} />
        </div>
      )}
    </div>
  );
}
