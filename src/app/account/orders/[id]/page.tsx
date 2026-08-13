"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";
import type { Order, OrderItem } from "@/types";

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [items, setItems] = useState<OrderItem[]>([]);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data } = await supabase.from("orders").select("*").eq("id", id).maybeSingle();
      setOrder(data as Order | null);
      const { data: lines } = await supabase.from("order_items").select("*").eq("order_id", id);
      setItems((lines as OrderItem[]) ?? []);
    })();
  }, [id]);

  if (!order) return <p>Loading…</p>;

  const steps = ["not_shipped", "preparing", "in_transit", "out_for_delivery", "delivered"];
  const current = steps.indexOf(order.shipping_status);

  return (
    <div>
      <h1 className="text-4xl">Order {order.id.slice(0, 8)}</h1>
      <p className="mt-2 capitalize text-[#111]/60">{order.status} · {order.shipping_status.replaceAll("_", " ")}</p>
      <div className="mt-8 flex gap-2">
        {steps.map((step, i) => (
          <div key={step} className={`h-1 flex-1 ${i <= current ? "bg-[#FF7A00]" : "bg-[#111]/10"}`} />
        ))}
      </div>
      <div className="mt-8 space-y-3">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between border-b border-[#111]/10 py-3 text-sm">
            <span>{item.quantity} × {item.name}</span>
            <span>{formatPrice(Number(item.price) * item.quantity)}</span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-lg">Total {formatPrice(Number(order.total))}</p>
    </div>
  );
}
