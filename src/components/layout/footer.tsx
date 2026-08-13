"use client";

import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { FOOTER_LINKS, SITE } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const [email, setEmail] = useState("");

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (res.ok) {
      toast.success("Welcome to the Elegantie list.");
      setEmail("");
    } else {
      toast.error("Could not subscribe. Please try again.");
    }
  }

  return (
    <footer className="mt-24 border-t border-[#111]/10 bg-[#111111] text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-[family-name:var(--font-playfair)] text-2xl tracking-[0.16em]">ELEGANTIE</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{SITE.tagline}</p>
          <p className="mt-6 text-sm text-white/70">{SITE.address}</p>
          <p className="mt-2 text-sm text-white/70">{SITE.email}</p>
          <p className="text-sm text-white/70">{SITE.phone}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#FF7A00]">Shop</p>
          <ul className="mt-5 space-y-2 text-sm text-white/80">
            {FOOTER_LINKS.shop.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[#FF7A00]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#FF7A00]">Support</p>
          <ul className="mt-5 space-y-2 text-sm text-white/80">
            {[...FOOTER_LINKS.support, ...FOOTER_LINKS.company].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-[#FF7A00]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-[#FF7A00]">Newsletter</p>
          <p className="mt-5 text-sm text-white/70">Private drops, editorial looks, and early access.</p>
          <form onSubmit={subscribe} className="mt-5 flex gap-2">
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="border-white/20 bg-transparent text-white placeholder:text-white/40"
              required
              type="email"
            />
            <Button type="submit" variant="orange">
              Join
            </Button>
          </form>
          <div className="mt-6 flex gap-4 text-xs uppercase tracking-[0.18em] text-white/70">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">Pinterest</a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Elegantie. All rights reserved.
      </div>
    </footer>
  );
}
