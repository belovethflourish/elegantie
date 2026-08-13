"use client";

import Link from "next/link";
import { useCompareStore } from "@/stores/ui-store";

export function CompareBar() {
  const products = useCompareStore((s) => s.products);
  const clear = useCompareStore((s) => s.clear);
  if (!products.length) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between bg-[#111] px-6 py-3 text-sm text-white">
      <span>{products.length} pieces to compare</span>
      <div className="flex gap-4">
        <Link href="/compare" className="text-[#FF7A00]">Open compare</Link>
        <button onClick={clear}>Clear</button>
      </div>
    </div>
  );
}
