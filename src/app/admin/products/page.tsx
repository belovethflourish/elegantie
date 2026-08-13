"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase.from("products").select("*").order("created_at", { ascending: false });
    setProducts((data as Product[]) ?? []);
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-4xl">Products</h1>
        <Button asChild variant="orange"><Link href="/admin/products/new">Create product</Link></Button>
      </div>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b border-[#111]/10"><th className="py-3">Name</th><th>SKU</th><th>Price</th><th>Stock</th><th></th></tr></thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-[#111]/5">
                <td className="py-3">{p.name}</td>
                <td>{p.sku}</td>
                <td>{formatPrice(Number(p.price))}</td>
                <td>{p.stock_quantity}</td>
                <td className="space-x-3">
                  <Link href={`/admin/products/${p.id}`} className="text-[#FF7A00]">Edit</Link>
                  <button
                    onClick={async () => {
                      const supabase = createClient();
                      const { error } = await supabase.from("products").delete().eq("id", p.id);
                      if (error) toast.error(error.message);
                      else { toast.success("Deleted"); load(); }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
