"use client";

import { Toaster } from "sonner";
import { MiniCart } from "@/components/cart/mini-cart";
import { SearchModal } from "@/components/layout/search-modal";
import { MobileNav } from "@/components/layout/mobile-nav";
import { QuickView } from "@/components/product/quick-view";
import { CompareBar } from "@/components/product/compare-bar";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <MiniCart />
      <SearchModal />
      <MobileNav />
      <QuickView />
      <CompareBar />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: 0,
            fontFamily: "var(--font-poppins)",
            border: "1px solid #11111115",
          },
        }}
      />
    </>
  );
}
