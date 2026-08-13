"use client";

import Image from "next/image";
import Link from "next/link";
import { useCompareStore } from "@/stores/ui-store";
import { formatPrice, getDisplayPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function ComparePage() {
  const products = useCompareStore((s) => s.products);
  const clear = useCompareStore((s) => s.clear);
  const remove = useCompareStore((s) => s.remove);

  if (!products.length) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="text-4xl">Compare</h1>
        <p className="mt-3 text-[#111]/60">Select up to four pieces from any collection.</p>
        <Button asChild className="mt-6"><Link href="/women">Browse women</Link></Button>
      </div>
    );
  }

  return (
    <div className="container-page overflow-x-auto py-12">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-4xl">Compare</h1>
        <Button variant="outline" onClick={clear}>Clear</Button>
      </div>
      <table className="w-full min-w-[800px] text-sm">
        <thead>
          <tr>
            <th className="p-3 text-left"> </th>
            {products.map((p) => (
              <th key={p.id} className="p-3">
                <div className="relative mx-auto h-40 w-28 bg-[#F5F5F5]">
                  {p.images?.[0] && <Image src={p.images[0].url} alt="" fill className="object-cover" />}
                </div>
                <Link href={`/products/${p.slug}`} className="mt-2 block">{p.name}</Link>
                <button className="text-xs text-[#FF7A00]" onClick={() => remove(p.id)}>Remove</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {["Price", "Material", "Sizes", "Colours", "SKU"].map((row) => (
            <tr key={row} className="border-t border-[#111]/10">
              <td className="p-3 font-medium">{row}</td>
              {products.map((p) => {
                const pricing = getDisplayPrice(p.price, p.discount_price);
                const value =
                  row === "Price" ? formatPrice(pricing.current) :
                  row === "Material" ? p.material :
                  row === "Sizes" ? p.sizes.join(", ") :
                  row === "Colours" ? p.colors.map((c) => c.name).join(", ") :
                  p.sku;
                return <td key={p.id} className="p-3">{value}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
