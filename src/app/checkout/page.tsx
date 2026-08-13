"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { SHIPPING_OPTIONS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { getCartTotals, useCartStore } from "@/stores/cart-store";
import type { DeliveryMethod, PaymentMethod } from "@/types";

const STEPS = ["Shipping", "Delivery", "Payment", "Review"];

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const couponDiscount = useCartStore((s) => s.couponDiscount);
  const couponCode = useCartStore((s) => s.couponCode);
  const clearCart = useCartStore((s) => s.clearCart);
  const [step, setStep] = useState(0);
  const [delivery, setDelivery] = useState<DeliveryMethod>("standard");
  const [payment, setPayment] = useState<PaymentMethod>("card");
  const [loading, setLoading] = useState(false);
  const [shipping, setShipping] = useState({
    full_name: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postal_code: "",
    country: "United Kingdom",
  });
  const totals = useMemo(
    () => getCartTotals(items, couponDiscount, delivery),
    [items, couponDiscount, delivery],
  );

  async function pay() {
    if (!totals.active.length) {
      toast.error("Your bag is empty");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: totals.active,
        shipping,
        delivery,
        payment,
        couponCode,
        totals,
      }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      toast.error(data.error ?? "Checkout unavailable. Add Stripe keys to enable payments.");
      return;
    }
    if (data.url) {
      clearCart();
      window.location.href = data.url;
      return;
    }
    toast.success("Order placed");
    clearCart();
    router.push(`/checkout/success?order=${data.orderId ?? ""}`);
  }

  return (
    <div className="container-page py-12">
      <h1 className="text-4xl">Checkout</h1>
      <div className="mt-6 flex gap-4 text-xs uppercase tracking-[0.18em]">
        {STEPS.map((label, i) => (
          <span key={label} className={i === step ? "text-[#FF7A00]" : "text-[#111]/40"}>{i + 1}. {label}</span>
        ))}
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          {step === 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(shipping).map(([key, value]) => (
                <div key={key} className={key === "line1" || key === "line2" ? "md:col-span-2" : ""}>
                  <Label>{key.replace("_", " ")}</Label>
                  <Input className="mt-2" value={value} onChange={(e) => setShipping((s) => ({ ...s, [key]: e.target.value }))} />
                </div>
              ))}
            </div>
          )}
          {step === 1 && (
            <div className="space-y-3">
              {SHIPPING_OPTIONS.map((option) => (
                <label key={option.id} className={`block border p-4 ${delivery === option.id ? "border-[#FF7A00]" : "border-[#111]/15"}`}>
                  <input type="radio" className="mr-3" checked={delivery === option.id} onChange={() => setDelivery(option.id)} />
                  {option.name} · {option.eta} · {formatPrice(option.price)}
                </label>
              ))}
            </div>
          )}
          {step === 2 && (
            <div className="space-y-3">
              {(["card", "apple_pay", "google_pay"] as const).map((method) => (
                <label key={method} className={`block border p-4 capitalize ${payment === method ? "border-[#FF7A00]" : "border-[#111]/15"}`}>
                  <input type="radio" className="mr-3" checked={payment === method} onChange={() => setPayment(method)} />
                  {method.replace("_", " ")}
                </label>
              ))}
              <p className="text-sm text-[#111]/60">Card, Apple Pay, and Google Pay are processed securely by Stripe Checkout.</p>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-3 text-sm">
              <p>{shipping.full_name}, {shipping.line1}, {shipping.city}</p>
              <p className="capitalize">{delivery} delivery · {payment.replace("_", " ")}</p>
              {totals.active.map((item) => (
                <p key={item.id}>{item.quantity} × {item.name}</p>
              ))}
            </div>
          )}
          <div className="mt-8 flex gap-3">
            {step > 0 && <Button variant="outline" onClick={() => setStep(step - 1)}>Back</Button>}
            {step < 3 && <Button onClick={() => setStep(step + 1)}>Continue</Button>}
            {step === 3 && <Button variant="orange" disabled={loading} onClick={pay}>{loading ? "Processing…" : "Place order"}</Button>}
          </div>
        </div>
        <aside className="h-fit bg-[#F5F5F5] p-6 text-sm">
          <p className="text-lg">Order</p>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(totals.subtotal)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{formatPrice(totals.shipping)}</span></div>
            <div className="flex justify-between"><span>Discount</span><span>-{formatPrice(totals.discount)}</span></div>
            <div className="flex justify-between font-medium"><span>Total</span><span>{formatPrice(totals.total)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
