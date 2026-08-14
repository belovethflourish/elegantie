"use client";

import { useMemo, useState } from "react";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductSlider } from "@/components/product/product-slider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { getDisplayPrice } from "@/lib/utils";
import type { Product } from "@/types";

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One Size", "2-3Y", "4-5Y", "6-7Y"];
const ALL_COLORS = ["Black", "White", "Ivory", "Navy", "Camel", "Orange", "Gold", "Emerald"];

export function CollectionBrowser({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [heritageOnly, setHeritageOnly] = useState(false);
  const [maxPrice, setMaxPrice] = useState(500);
  const [page, setPage] = useState(1);
  const perPage = 12;

  const heritage = useMemo(
    () => products.filter((p) => p.tags.includes("african") || p.tags.includes("heritage")),
    [products],
  );

  const filtered = useMemo(() => {
    let list = [...products];
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    if (heritageOnly) {
      list = list.filter((p) => p.tags.includes("african") || p.tags.includes("heritage"));
    }
    if (size) list = list.filter((p) => p.sizes.includes(size));
    if (color) list = list.filter((p) => p.colors.some((c) => c.name.toLowerCase() === color.toLowerCase()));
    list = list.filter((p) => getDisplayPrice(p.price, p.discount_price).current <= maxPrice);
    if (sort === "price-asc")
      list.sort((a, b) => getDisplayPrice(a.price, a.discount_price).current - getDisplayPrice(b.price, b.discount_price).current);
    if (sort === "price-desc")
      list.sort((a, b) => getDisplayPrice(b.price, b.discount_price).current - getDisplayPrice(a.price, a.discount_price).current);
    if (sort === "newest") list.sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
    return list;
  }, [products, query, sort, size, color, maxPrice, heritageOnly]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="container-page py-12">
      <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Collection</p>
      <h1 className="mt-2 text-4xl md:text-6xl">{title}</h1>
      {subtitle && <p className="mt-3 max-w-2xl text-[#111]/70">{subtitle}</p>}

      {heritage.length > 0 && (
        <section className="mt-10">
          <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Heritage</p>
          <h2 className="mt-2 text-3xl">African traditionals</h2>
          <div className="mt-6">
            <ProductSlider products={heritage} />
          </div>
        </section>
      )}

      <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-6">
          <Input placeholder="Search this collection" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
          <button
            onClick={() => { setHeritageOnly(!heritageOnly); setPage(1); }}
            className={`w-full border px-3 py-2 text-left text-xs uppercase tracking-[0.16em] ${heritageOnly ? "border-[#FF7A00] text-[#FF7A00]" : "border-[#111]/20"}`}
          >
            African traditionals
          </button>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em]">Price to £{maxPrice}</p>
            <input type="range" min={20} max={500} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="w-full" />
          </div>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em]">Size</p>
            <div className="flex flex-wrap gap-2">
              {ALL_SIZES.map((s) => (
                <button key={s} onClick={() => setSize(size === s ? "" : s)} className={`border px-2 py-1 text-xs ${size === s ? "border-[#FF7A00] text-[#FF7A00]" : "border-[#111]/20"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.18em]">Colour</p>
            <div className="flex flex-wrap gap-2">
              {ALL_COLORS.map((c) => (
                <button key={c} onClick={() => setColor(color === c ? "" : c)} className={`border px-2 py-1 text-xs ${color === c ? "border-[#FF7A00] text-[#FF7A00]" : "border-[#111]/20"}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        </aside>
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#111]/60">{filtered.length} pieces</p>
            <div className="flex gap-2">
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-10 border border-[#111]/15 px-3 text-sm">
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
              <Button size="sm" variant={layout === "grid" ? "default" : "outline"} onClick={() => setLayout("grid")}>Grid</Button>
              <Button size="sm" variant={layout === "list" ? "default" : "outline"} onClick={() => setLayout("list")}>List</Button>
            </div>
          </div>
          {layout === "grid" ? (
            <ProductGrid products={visible} />
          ) : (
            <ProductGrid products={visible} layout="list" />
          )}
          <div className="mt-10 flex justify-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`h-10 w-10 border ${page === i + 1 ? "bg-[#111] text-white" : "border-[#111]/15"}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
