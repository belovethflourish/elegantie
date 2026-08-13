"use client";

import Image from "next/image";
import Link from "next/link";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore, getCartTotals } from "@/stores/cart-store";
import { useUIStore } from "@/stores/ui-store";
import { formatPrice } from "@/lib/utils";

export function MiniCart() {
  const open = useUIStore((s) => s.cartOpen);
  const setOpen = useUIStore((s) => s.setCartOpen);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const toggleSave = useCartStore((s) => s.toggleSaveForLater);
  const { active, subtotal, count } = getCartTotals(items);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent>
        <div className="border-b border-[#111]/10 px-6 py-5">
          <p className="font-[family-name:var(--font-playfair)] text-2xl">Your bag</p>
          <p className="text-xs uppercase tracking-[0.18em] text-[#111]/50">{count} items</p>
        </div>
        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {active.length === 0 && <p className="text-sm text-[#111]/60">Your bag is empty.</p>}
          {active.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="relative h-24 w-20 bg-[#F5F5F5]">
                {item.image && (
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                )}
              </div>
              <div className="flex-1 text-sm">
                <p className="font-medium">{item.name}</p>
                <p className="text-[#111]/50">
                  {item.size} {item.color ? `· ${item.color}` : ""}
                </p>
                <p className="mt-1">{formatPrice(item.price)}</p>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                    className="h-8 w-14 border border-[#111]/15 px-2 text-center"
                  />
                  <button className="text-xs underline" onClick={() => toggleSave(item.id)}>
                    Save for later
                  </button>
                  <button className="text-xs text-[#FF7A00]" onClick={() => removeItem(item.id)}>
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-[#111]/10 p-6">
          <div className="mb-4 flex justify-between text-sm">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <Button asChild className="w-full">
            <Link href="/cart" onClick={() => setOpen(false)}>
              View bag
            </Link>
          </Button>
          <Button asChild variant="orange" className="mt-3 w-full">
            <Link href="/checkout" onClick={() => setOpen(false)}>
              Checkout
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
