"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

const LINKS = [
  { href: "/account", label: "Profile" },
  { href: "/account/orders", label: "Orders" },
  { href: "/account/wishlist", label: "Wishlist" },
  { href: "/account/addresses", label: "Addresses" },
  { href: "/account/security", label: "Security" },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="container-page grid gap-10 py-12 lg:grid-cols-[220px_1fr]">
      <aside>
        <p className="font-[family-name:var(--font-playfair)] text-2xl">Account</p>
        <nav className="mt-6 flex flex-col gap-3 text-sm">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href ? "text-[#FF7A00]" : "hover:text-[#FF7A00]"}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Button
          variant="outline"
          className="mt-8"
          onClick={async () => {
            const supabase = createClient();
            await supabase.auth.signOut();
            router.push("/");
            router.refresh();
          }}
        >
          Sign out
        </Button>
      </aside>
      <div>{children}</div>
    </div>
  );
}
