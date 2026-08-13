"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import type { Coupon } from "@/types";

export default function AdminDiscountsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [form, setForm] = useState({ code: "", discount_type: "percent", discount_value: "10", min_order: "0" });

  async function load() {
    const supabase = createClient();
    const { data } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });
    setCoupons((data as Coupon[]) ?? []);
  }
  useEffect(() => { load(); }, []);

  return (
    <div>
      <h1 className="text-4xl">Discounts</h1>
      <form
        className="mt-8 grid max-w-xl gap-3 md:grid-cols-2"
        onSubmit={async (e) => {
          e.preventDefault();
          const supabase = createClient();
          const { error } = await supabase.from("coupons").insert({
            code: form.code.toUpperCase(),
            discount_type: form.discount_type,
            discount_value: Number(form.discount_value),
            min_order: Number(form.min_order),
            is_active: true,
          });
          if (error) toast.error(error.message);
          else { toast.success("Coupon created"); setForm({ code: "", discount_type: "percent", discount_value: "10", min_order: "0" }); load(); }
        }}
      >
        <div className="md:col-span-2"><Label>Code</Label><Input className="mt-2" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} /></div>
        <div>
          <Label>Type</Label>
          <select className="mt-2 h-12 w-full border px-3" value={form.discount_type} onChange={(e) => setForm({ ...form, discount_type: e.target.value })}>
            <option value="percent">Percent</option>
            <option value="fixed">Fixed</option>
          </select>
        </div>
        <div><Label>Value</Label><Input className="mt-2" value={form.discount_value} onChange={(e) => setForm({ ...form, discount_value: e.target.value })} /></div>
        <div className="md:col-span-2"><Label>Min order</Label><Input className="mt-2" value={form.min_order} onChange={(e) => setForm({ ...form, min_order: e.target.value })} /></div>
        <Button type="submit">Create coupon</Button>
      </form>
      <div className="mt-10 space-y-3">
        {coupons.map((c) => (
          <div key={c.id} className="flex justify-between border border-[#111]/10 p-4 text-sm">
            <span>{c.code} · {c.discount_type} {c.discount_value}</span>
            <span>{c.is_active ? "Active" : "Off"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
