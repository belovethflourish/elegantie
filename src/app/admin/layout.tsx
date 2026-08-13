"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/discounts", label: "Discounts" },
  { href: "/admin/analytics", label: "Analytics" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="container-page grid gap-10 py-12 lg:grid-cols-[220px_1fr]">
      <aside>
        <p className="text-xs uppercase tracking-[0.22em] text-[#FF7A00]">Studio</p>
        <p className="font-[family-name:var(--font-playfair)] text-2xl">Admin</p>
        <nav className="mt-6 flex flex-col gap-3 text-sm">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={pathname === link.href ? "text-[#FF7A00]" : "hover:text-[#FF7A00]"}>
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div>{children}</div>
    </div>
  );
}
