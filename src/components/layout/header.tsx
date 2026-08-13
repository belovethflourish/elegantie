"use client";

import Link from "next/link";
import { Heart, Search, ShoppingBag, User, Menu } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";
import { useCartStore, getCartTotals } from "@/stores/cart-store";
import { useUIStore, useWishlistStore } from "@/stores/ui-store";

export function Header() {
  const items = useCartStore((s) => s.items);
  const { count } = getCartTotals(items);
  const wishCount = useWishlistStore((s) => s.ids.length);
  const setCartOpen = useUIStore((s) => s.setCartOpen);
  const setNavOpen = useUIStore((s) => s.setNavOpen);
  const setSearchOpen = useUIStore((s) => s.setSearchOpen);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur">
      <div className="bg-[#111111] py-2 text-center text-[11px] uppercase tracking-[0.22em] text-white">
        Complimentary shipping on orders over £150 · Use <span className="text-[#FF7A00]">ELEGANTIE10</span>
      </div>
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <button className="md:hidden" aria-label="Open menu" onClick={() => setNavOpen(true)}>
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/" className="font-[family-name:var(--font-playfair)] text-2xl tracking-[0.18em] md:text-3xl">
          ELEGANTIE
        </Link>
        <nav className="hidden items-center gap-7 text-[12px] uppercase tracking-[0.18em] lg:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-[#FF7A00]">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 md:gap-4">
          <button aria-label="Search" onClick={() => setSearchOpen(true)}>
            <Search className="h-5 w-5" />
          </button>
          <Link href="/account" aria-label="Account">
            <User className="h-5 w-5" />
          </Link>
          <Link href="/account/wishlist" className="relative" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
            {wishCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center bg-[#FF7A00] text-[10px] text-white">
                {wishCount}
              </span>
            )}
          </Link>
          <button className="relative" aria-label="Bag" onClick={() => setCartOpen(true)}>
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center bg-[#111111] text-[10px] text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
