"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Heart, Eye, GitCompareArrows } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart-store";
import { useUIStore, useWishlistStore, useCompareStore } from "@/stores/ui-store";
import { formatPrice, getDisplayPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function ProductCard({
  product,
  layout = "grid",
}: {
  product: Product;
  layout?: "grid" | "list";
}) {
  const image = product.images?.[0]?.url;
  const pricing = getDisplayPrice(product.price, product.discount_price);
  const addItem = useCartStore((s) => s.addItem);
  const toggleWish = useWishlistStore((s) => s.toggle);
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const toggleCompare = useCompareStore((s) => s.toggle);
  const compared = useCompareStore((s) => s.ids.includes(product.id));
  const setQuickViewId = useUIStore((s) => s.setQuickViewId);
  const setCartOpen = useUIStore((s) => s.setCartOpen);

  const addToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: image ?? "",
      price: pricing.current,
      originalPrice: pricing.original,
      size: product.sizes[0],
      color: product.colors[0]?.name,
      sku: product.sku,
      stock: product.stock_quantity,
    });
    toast.success("Added to bag");
    setCartOpen(true);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={layout === "list" ? "grid grid-cols-1 gap-6 md:grid-cols-[280px_1fr]" : "group"}
    >
      <div className="relative overflow-hidden bg-[#F5F5F5]">
        <Link href={`/products/${product.slug}`} className="block aspect-[3/4]">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-[#111]/40">
              Elegantie
            </div>
          )}
        </Link>
        <div className="absolute left-3 top-3 flex flex-col gap-1">
          {product.is_new && <Badge variant="new">New</Badge>}
          {product.is_sale && <Badge variant="sale">Sale</Badge>}
          {product.is_bestseller && <Badge>Bestseller</Badge>}
          {product.is_trending && !product.is_bestseller && <Badge>Trending</Badge>}
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-100 md:translate-x-3 md:opacity-0 md:transition md:group-hover:translate-x-0 md:group-hover:opacity-100">
          <button
            aria-label="Wishlist"
            onClick={() => {
              toggleWish(product);
              toast.success(wished ? "Removed from wishlist" : "Saved to wishlist");
            }}
            className="flex h-10 w-10 items-center justify-center bg-white"
          >
            <Heart className={`h-4 w-4 ${wished ? "fill-[#FF7A00] text-[#FF7A00]" : ""}`} />
          </button>
          <button
            aria-label="Quick view"
            onClick={() => setQuickViewId(product.id)}
            className="flex h-10 w-10 items-center justify-center bg-white"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            aria-label="Compare"
            onClick={() => toggleCompare(product)}
            className="flex h-10 w-10 items-center justify-center bg-white"
          >
            <GitCompareArrows className={`h-4 w-4 ${compared ? "text-[#FF7A00]" : ""}`} />
          </button>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#111]/50">
          {product.category?.name ?? product.brand}
        </p>
        <Link href={`/products/${product.slug}`} className="block font-medium hover:text-[#FF7A00]">
          {product.name}
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <span>{formatPrice(pricing.current)}</span>
          {pricing.original && (
            <span className="text-[#111]/40 line-through">{formatPrice(pricing.original)}</span>
          )}
        </div>
        {layout === "list" && (
          <p className="max-w-xl text-sm leading-relaxed text-[#111]/70">{product.description}</p>
        )}
        <Button size="sm" onClick={addToCart} className="mt-2">
          Add to bag
        </Button>
      </div>
    </motion.article>
  );
}
