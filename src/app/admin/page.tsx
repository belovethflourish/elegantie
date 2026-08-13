"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";

export default function AdminHomePage() {
  const [stats, setStats] = useState({ revenue: 0, orders: 0, customers: 0, products: 0 });

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const [{ count: orders }, { count: customers }, { count: products }, { data: paid }] = await Promise.all([
        supabase.from("orders").select("*", { count: "exact", head: true }),
        supabase.from("users").select("*", { count: "exact", head: true }),
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("orders").select("total").in("status", ["paid", "processing", "shipped", "delivered"]),
      ]);
      const revenue = (paid ?? []).reduce((sum, row) => sum + Number(row.total), 0);
      setStats({
        revenue,
        orders: orders ?? 0,
        customers: customers ?? 0,
        products: products ?? 0,
      });
    })();
  }, []);

  const cards = [
    { label: "Revenue", value: formatPrice(stats.revenue) },
    { label: "Orders", value: String(stats.orders) },
    { label: "Customers", value: String(stats.customers) },
    { label: "Products", value: String(stats.products) },
  ];

  return (
    <div>
      <h1 className="text-4xl">Overview</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-[#F5F5F5] p-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#111]/50">{card.label}</p>
            <p className="mt-3 text-3xl">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
