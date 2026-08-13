"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase.from("orders").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
      setOrders((data as Order[]) ?? []);
    })();
  }, []);

  return (
    <div>
      <h1 className="text-4xl">Orders</h1>
      <div className="mt-8 space-y-4">
        {orders.length === 0 && <p className="text-sm text-[#111]/60">No orders yet.</p>}
        {orders.map((order) => (
          <Link key={order.id} href={`/account/orders/${order.id}`} className="block border border-[#111]/10 p-4 hover:border-[#FF7A00]">
            <div className="flex justify-between text-sm">
              <span>#{order.id.slice(0, 8)}</span>
              <span className="capitalize">{order.status} · {order.shipping_status.replace("_", " ")}</span>
            </div>
            <p className="mt-2">{formatPrice(Number(order.total))}</p>
            {order.tracking_number && <p className="text-xs text-[#111]/50">Tracking {order.tracking_number}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
