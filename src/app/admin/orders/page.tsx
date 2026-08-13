"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";
import type { Order, OrderStatus, ShippingStatus } from "@/types";

const STATUSES: OrderStatus[] = ["pending", "paid", "processing", "shipped", "delivered", "cancelled", "refunded"];
const SHIPPING: ShippingStatus[] = ["not_shipped", "preparing", "in_transit", "out_for_delivery", "delivered", "returned"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase.from("orders").select("*").order("created_at", { ascending: false });
    setOrders((data as Order[]) ?? []);
  }
  useEffect(() => { load(); }, []);

  async function update(id: string, patch: Partial<Order>) {
    const supabase = createClient();
    const { error } = await supabase.from("orders").update(patch).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Order updated"); load(); }
  }

  return (
    <div>
      <h1 className="text-4xl">Orders</h1>
      <div className="mt-8 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b"><th className="py-3">ID</th><th>Total</th><th>Status</th><th>Shipping</th></tr></thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-[#111]/5">
                <td className="py-3">{order.id.slice(0, 8)}</td>
                <td>{formatPrice(Number(order.total))}</td>
                <td>
                  <select value={order.status} onChange={(e) => update(order.id, { status: e.target.value as OrderStatus })} className="border px-2 py-1">
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td>
                  <select value={order.shipping_status} onChange={(e) => update(order.id, { shipping_status: e.target.value as ShippingStatus })} className="border px-2 py-1">
                    {SHIPPING.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
