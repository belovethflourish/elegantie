"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";

export default function AnalyticsPage() {
  const [points, setPoints] = useState<{ label: string; total: number; count: number }[]>([]);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data } = await supabase.from("orders").select("created_at,total,status");
      const grouped = new Map<string, { total: number; count: number }>();
      (data ?? []).forEach((row) => {
        const label = new Date(row.created_at).toLocaleDateString("en-GB", { month: "short", day: "numeric" });
        const current = grouped.get(label) ?? { total: 0, count: 0 };
        current.total += Number(row.total);
        current.count += 1;
        grouped.set(label, current);
      });
      setPoints([...grouped.entries()].slice(-12).map(([label, v]) => ({ label, ...v })));
    })();
  }, []);

  const max = Math.max(1, ...points.map((p) => p.total));

  return (
    <div>
      <h1 className="text-4xl">Analytics</h1>
      <p className="mt-2 text-sm text-[#111]/60">Sales, revenue, and customer growth from live orders.</p>
      <div className="mt-10 flex h-64 items-end gap-3">
        {points.length === 0 && <p className="text-sm text-[#111]/50">Place orders to populate charts.</p>}
        {points.map((p) => (
          <div key={p.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full bg-[#FF7A00]" style={{ height: `${(p.total / max) * 200}px` }} title={formatPrice(p.total)} />
            <span className="text-[10px] uppercase tracking-wide">{p.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="bg-[#F5F5F5] p-6">
          <p className="text-xs uppercase tracking-[0.18em]">Revenue in view</p>
          <p className="mt-2 text-3xl">{formatPrice(points.reduce((s, p) => s + p.total, 0))}</p>
        </div>
        <div className="bg-[#F5F5F5] p-6">
          <p className="text-xs uppercase tracking-[0.18em]">Orders in view</p>
          <p className="mt-2 text-3xl">{points.reduce((s, p) => s + p.count, 0)}</p>
        </div>
      </div>
    </div>
  );
}
