"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_OPTIONS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { getCartTotals, useCartStore } from "@/stores/cart-store";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const toggleSave = useCartStore((s) => s.toggleSaveForLater);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const couponCode = useCartStore((s) => s.couponCode);
  const couponDiscount = useCartStore((s) => s.couponDiscount);
  const [code, setCode] = useState("");
  const { active, subtotal, shipping, discount, total } = getCartTotals(items, couponDiscount);
  const saved = items.filter((i) => i.savedForLater);

  async function apply() {
    const res = await fetch("/api/coupons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, subtotal }),
    });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.error ?? "Invalid code");
      return;
    }
    applyCoupon(data.code, data.discount);
    toast.success("Coupon applied");
  }

  return (
    <div className="container-page grid gap-12 py-12 lg:grid-cols-[1fr_360px]">
      <div>
        <h1 className="text-4xl">Shopping bag</h1>
        <div className="mt-8 space-y-6">
          {active.length === 0 && <p className="text-[#111]/60">Your bag is empty.</p>}
          {active.map((item) => (
            <div key={item.id} className="flex gap-4 border-b border-[#111]/10 pb-6">
              <div className="relative h-32 w-24 bg-[#F5F5F5]">
                {item.image && <Image src={item.image} alt="" fill className="object-cover" />}
              </div>
              <div className="flex-1">
                <Link href={`/products/${item.slug}`} className="font-medium">{item.name}</Link>
                <p className="text-sm text-[#111]/50">{item.size} · {item.color}</p>
                <p className="mt-1">{formatPrice(item.price)}</p>
                <div className="mt-3 flex gap-3">
                  <input type="number" min={1} value={item.quantity} onChange={(e) => updateQuantity(item.id, Number(e.target.value))} className="h-10 w-16 border px-2" />
                  <button className="text-sm underline" onClick={() => toggleSave(item.id)}>Save for later</button>
                  <button className="text-sm text-[#FF7A00]" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {saved.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl">Saved for later</h2>
            {saved.map((item) => (
              <div key={item.id} className="mt-4 flex justify-between border-b border-[#111]/10 pb-4">
                <span>{item.name}</span>
                <button className="text-sm underline" onClick={() => toggleSave(item.id)}>Move to bag</button>
              </div>
            ))}
          </div>
        )}
      </div>
      <aside className="h-fit bg-[#F5F5F5] p-6">
        <h2 className="text-2xl">Summary</h2>
        <div className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? "Complimentary" : formatPrice(shipping)}</span></div>
          {discount > 0 && <div className="flex justify-between text-[#FF7A00]"><span>Discount {couponCode}</span><span>-{formatPrice(discount)}</span></div>}
          <div className="flex justify-between border-t border-[#111]/10 pt-3 text-base font-medium"><span>Total</span><span>{formatPrice(total)}</span></div>
        </div>
        <p className="mt-3 text-xs text-[#111]/50">
          {subtotal >= FREE_SHIPPING_THRESHOLD ? "Complimentary shipping applied." : `Spend ${formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary shipping.`}
        </p>
        <div className="mt-4 flex gap-2">
          <Input placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} />
          <Button type="button" onClick={apply}>Apply</Button>
        </div>
        <p className="mt-3 text-xs text-[#111]/50">Estimates: {SHIPPING_OPTIONS.map((o) => `${o.name} ${formatPrice(o.price)}`).join(" · ")}</p>
        <Button asChild className="mt-6 w-full" variant="orange"><Link href="/checkout">Checkout</Link></Button>
      </aside>
    </div>
  );
}
