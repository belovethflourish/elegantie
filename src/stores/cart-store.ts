import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_OPTIONS } from "@/lib/constants";
import type { DeliveryMethod } from "@/types";

type CartState = {
  items: CartLine[];
  couponCode: string | null;
  couponDiscount: number;
  addItem: (item: Omit<CartLine, "id" | "quantity"> & { quantity?: number }) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleSaveForLater: (id: string) => void;
  applyCoupon: (code: string, discount: number) => void;
  clearCoupon: () => void;
  clearCart: () => void;
  mergeFromServer: (items: CartLine[]) => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      couponDiscount: 0,
      addItem: (item) => {
        const quantity = item.quantity ?? 1;
        const existing = get().items.find(
          (line) =>
            line.productId === item.productId &&
            line.size === item.size &&
            line.color === item.color &&
            !line.savedForLater,
        );
        if (existing) {
          set({
            items: get().items.map((line) =>
              line.id === existing.id
                ? { ...line, quantity: Math.min(line.quantity + quantity, line.stock || 99) }
                : line,
            ),
          });
          return;
        }
        set({
          items: [
            ...get().items,
            {
              ...item,
              quantity,
              id: crypto.randomUUID(),
              savedForLater: false,
            },
          ],
        });
      },
      removeItem: (id) => set({ items: get().items.filter((line) => line.id !== id) }),
      updateQuantity: (id, quantity) =>
        set({
          items: get().items.map((line) =>
            line.id === id ? { ...line, quantity: Math.max(1, quantity) } : line,
          ),
        }),
      toggleSaveForLater: (id) =>
        set({
          items: get().items.map((line) =>
            line.id === id ? { ...line, savedForLater: !line.savedForLater } : line,
          ),
        }),
      applyCoupon: (code, discount) => set({ couponCode: code, couponDiscount: discount }),
      clearCoupon: () => set({ couponCode: null, couponDiscount: 0 }),
      clearCart: () => set({ items: [], couponCode: null, couponDiscount: 0 }),
      mergeFromServer: (items) => set({ items }),
    }),
    { name: "elegantie-cart" },
  ),
);

export function getCartTotals(
  items: CartLine[],
  couponDiscount = 0,
  delivery: DeliveryMethod = "standard",
) {
  const active = items.filter((item) => !item.savedForLater);
  const subtotal = active.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingOption = SHIPPING_OPTIONS.find((option) => option.id === delivery);
  const shipping =
    subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : (shippingOption?.price ?? 4.95);
  const discount = Math.min(couponDiscount, subtotal);
  const total = Math.max(0, subtotal + shipping - discount);
  return { active, subtotal, shipping, discount, total, count: active.reduce((n, i) => n + i.quantity, 0) };
}
