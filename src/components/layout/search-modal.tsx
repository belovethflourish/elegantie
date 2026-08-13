"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useSearchHistoryStore, useUIStore } from "@/stores/ui-store";
import type { Product } from "@/types";
import { formatPrice, getDisplayPrice } from "@/lib/utils";

export function SearchModal() {
  const open = useUIStore((s) => s.searchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const history = useSearchHistoryStore((s) => s.history);
  const addHistory = useSearchHistoryStore((s) => s.add);
  const clearHistory = useSearchHistoryStore((s) => s.clear);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      setResults(data.products ?? []);
    }, 220);
    return () => clearTimeout(timer);
  }, [query]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-0">
        <div className="border-b border-[#111]/10 p-5">
          <DialogTitle className="sr-only">Search</DialogTitle>
          <Input
            autoFocus
            placeholder="Search dresses, tailoring, children..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) {
                addHistory(query);
                window.location.href = `/search?q=${encodeURIComponent(query)}`;
              }
            }}
          />
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-5">
          {!query && history.length > 0 && (
            <div className="mb-6">
              <div className="mb-3 flex justify-between text-xs uppercase tracking-[0.18em] text-[#111]/50">
                <span>Recent</span>
                <button onClick={clearHistory}>Clear</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.map((term) => (
                  <button
                    key={term}
                    className="border border-[#111]/15 px-3 py-1 text-sm"
                    onClick={() => setQuery(term)}
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="space-y-3">
            {results.map((product) => {
              const pricing = getDisplayPrice(product.price, product.discount_price);
              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  onClick={() => {
                    addHistory(query);
                    setOpen(false);
                  }}
                  className="flex items-center gap-4 hover:bg-[#F5F5F5]"
                >
                  <div className="relative h-16 w-14 bg-[#F5F5F5]">
                    {product.images?.[0] && (
                      <Image src={product.images[0].url} alt="" fill className="object-cover" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm">{product.name}</p>
                    <p className="text-xs text-[#111]/50">{formatPrice(pricing.current)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
