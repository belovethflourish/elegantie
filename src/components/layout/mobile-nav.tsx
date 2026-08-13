"use client";

import Link from "next/link";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { NAV_LINKS } from "@/lib/constants";
import { useUIStore } from "@/stores/ui-store";

export function MobileNav() {
  const open = useUIStore((s) => s.navOpen);
  const setOpen = useUIStore((s) => s.setNavOpen);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="w-[min(100vw,340px)]">
        <div className="px-6 py-8">
          <p className="font-[family-name:var(--font-playfair)] text-2xl tracking-[0.16em]">ELEGANTIE</p>
          <nav className="mt-10 flex flex-col gap-5 text-sm uppercase tracking-[0.18em]">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)}>
              Contact
            </Link>
            <Link href="/account" onClick={() => setOpen(false)}>
              Account
            </Link>
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}
