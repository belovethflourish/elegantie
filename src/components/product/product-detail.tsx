"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Share2, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProductSlider } from "@/components/product/product-slider";
import { useCartStore } from "@/stores/cart-store";
import { useRecentlyViewedStore, useUIStore, useWishlistStore } from "@/stores/ui-store";
import { formatPrice, getDisplayPrice } from "@/lib/utils";
import type { Product, Review } from "@/types";

export function ProductDetail({
  product,
  related,
  reviews,
}: {
  product: Product;
  related: Product[];
  reviews: Review[];
}) {
  const [active, setActive] = useState(0);
  const [size, setSize] = useState(product.sizes[0] ?? "");
  const [color, setColor] = useState(product.colors[0]?.name ?? "");
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const toggleWish = useWishlistStore((s) => s.toggle);
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const addRecent = useRecentlyViewedStore((s) => s.add);
  const recent = useRecentlyViewedStore((s) => s.products);
  const pricing = getDisplayPrice(product.price, product.discount_price);
  const image = product.images?.[active]?.url ?? product.images?.[0]?.url;

  useEffect(() => {
    addRecent(product);
  }, [product, addRecent]);

  const add = () => {
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: image ?? "",
      price: pricing.current,
      originalPrice: pricing.original,
      size,
      color,
      quantity: qty,
      sku: product.sku,
      stock: product.stock_quantity,
    });
    toast.success("Added to bag");
    setCartOpen(true);
  };

  return (
    <div className="container-page py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <button className="relative block aspect-[3/4] w-full overflow-hidden bg-[#F5F5F5]" onClick={() => setZoom(true)}>
            {image && <Image src={image} alt={product.name} fill className="object-cover" priority />}
          </button>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {product.images?.map((img, i) => (
              <button key={img.id} onClick={() => setActive(i)} className={`relative aspect-square overflow-hidden ${i === active ? "ring-2 ring-[#FF7A00]" : ""}`}>
                <Image src={img.url} alt="" fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#111]/50">{product.brand} · {product.sku}</p>
          <h1 className="mt-2 text-4xl md:text-5xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3 text-xl">
            <span>{formatPrice(pricing.current)}</span>
            {pricing.original && <span className="text-base text-[#111]/40 line-through">{formatPrice(pricing.original)}</span>}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-[#111]/75">{product.description}</p>
          <div className="mt-8">
            <p className="text-xs uppercase tracking-[0.18em]">Size</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`h-11 min-w-11 border px-3 ${size === s ? "bg-[#111] text-white" : "border-[#111]/20"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6">
            <p className="text-xs uppercase tracking-[0.18em]">Colour</p>
            <div className="mt-3 flex gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  title={c.name}
                  onClick={() => setColor(c.name)}
                  className={`h-8 w-8 rounded-full border ${color === c.name ? "ring-2 ring-[#FF7A00] ring-offset-2" : ""}`}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </div>
          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-12 items-center border border-[#111]/15">
              <button className="px-3" onClick={() => setQty(Math.max(1, qty - 1))}><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center">{qty}</span>
              <button className="px-3" onClick={() => setQty(qty + 1)}><Plus className="h-4 w-4" /></button>
            </div>
            <Button onClick={add}>Add to bag</Button>
            <Button variant="orange" asChild>
              <Link href="/checkout" onClick={add}>Buy now</Link>
            </Button>
            <button onClick={() => toggleWish(product)} aria-label="Wishlist">
              <Heart className={`h-5 w-5 ${wished ? "fill-[#FF7A00] text-[#FF7A00]" : ""}`} />
            </button>
            <button
              aria-label="Share"
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast.success("Link copied");
              }}
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3 text-sm text-[#111]/70">
            <div><dt className="text-xs uppercase tracking-[0.16em]">Material</dt><dd>{product.material}</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.16em]">Availability</dt><dd className="capitalize">{product.availability_status.replace("_", " ")}</dd></div>
          </dl>
        </div>
      </div>

      {zoom && image && (
        <button className="fixed inset-0 z-50 bg-black/80 p-6" onClick={() => setZoom(false)}>
          <div className="relative mx-auto h-full max-w-4xl">
            <Image src={image} alt={product.name} fill className="object-contain" />
          </div>
        </button>
      )}

      <section className="mt-20">
        <h2 className="text-3xl">Reviews</h2>
        {reviews.length === 0 && <p className="mt-4 text-sm text-[#111]/60">Be the first to review this piece.</p>}
        <div className="mt-6 space-y-6">
          {reviews.map((review) => (
            <article key={review.id} className="border-b border-[#111]/10 pb-4">
              <p className="text-sm font-medium">{review.title} · {"★".repeat(review.rating)}</p>
              <p className="mt-2 text-sm text-[#111]/70">{review.comment}</p>
              {review.is_verified && <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#FF7A00]">Verified purchase</p>}
            </article>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-3xl">Related & recommended</h2>
          <ProductSlider products={related} />
        </section>
      )}
      {related.length > 1 && (
        <section className="mt-16 bg-[#F5F5F5] p-8">
          <h3 className="text-2xl">Frequently bought together</h3>
          <p className="mt-2 text-sm text-[#111]/70">Complete the look with pieces that sit naturally together.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {related.slice(0, 3).map((item) => (
              <Link key={item.id} href={`/products/${item.slug}`} className="bg-white p-4">
                <p className="text-sm">{item.name}</p>
                <p className="text-xs text-[#111]/50">{formatPrice(item.discount_price ?? item.price)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
      {recent.filter((p) => p.id !== product.id).length > 0 && (
        <section className="mt-16">
          <h2 className="mb-8 text-3xl">Recently viewed</h2>
          <ProductSlider products={recent.filter((p) => p.id !== product.id)} />
        </section>
      )}
    </div>
  );
}
