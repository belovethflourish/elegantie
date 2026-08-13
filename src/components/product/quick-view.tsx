"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { useUIStore } from "@/stores/ui-store";
import { formatPrice, getDisplayPrice } from "@/lib/utils";
import type { Product } from "@/types";
import { toast } from "sonner";

export function QuickView() {
  const id = useUIStore((s) => s.quickViewId);
  const setId = useUIStore((s) => s.setQuickViewId);
  const addItem = useCartStore((s) => s.addItem);
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) {
      setProduct(null);
      return;
    }
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data.product ?? null))
      .catch(() => setProduct(null));
  }, [id]);

  const pricing = product ? getDisplayPrice(product.price, product.discount_price) : null;

  return (
    <Dialog open={Boolean(id)} onOpenChange={(open) => !open && setId(null)}>
      <DialogContent>
        {product && pricing && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="relative aspect-[3/4] bg-[#F5F5F5]">
              {product.images?.[0] && (
                <Image src={product.images[0].url} alt={product.name} fill className="object-cover" />
              )}
            </div>
            <div>
              <DialogTitle>{product.name}</DialogTitle>
              <p className="mt-3 text-lg">{formatPrice(pricing.current)}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#111]/70">{product.description}</p>
              <div className="mt-6 flex gap-3">
                <Button
                  onClick={() => {
                    addItem({
                      productId: product.id,
                      name: product.name,
                      slug: product.slug,
                      image: product.images?.[0]?.url ?? "",
                      price: pricing.current,
                      originalPrice: pricing.original,
                      size: product.sizes[0],
                      color: product.colors[0]?.name,
                      sku: product.sku,
                      stock: product.stock_quantity,
                    });
                    toast.success("Added to bag");
                    setId(null);
                  }}
                >
                  Add to bag
                </Button>
                <Button asChild variant="outline">
                  <Link href={`/products/${product.slug}`} onClick={() => setId(null)}>
                    Full details
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
