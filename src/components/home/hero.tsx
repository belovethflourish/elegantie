"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-[#111111] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="container-page relative flex min-h-[88vh] items-end pb-20 pt-32 md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-xl"
        >
          <p className="text-xs uppercase tracking-[0.32em] text-[#FF7A00]">Autumn / Winter</p>
          <h1 className="mt-4 text-5xl leading-tight md:text-7xl">Dress with intention.</h1>
          <p className="mt-5 text-sm leading-relaxed text-white/80 md:text-base">
            A modern fashion house for women, men, teenagers, and children. Tailoring, silk, and
            considered everyday luxury.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="orange">
              <Link href="/women">Shop Women</Link>
            </Button>
            <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[#111]">
              <Link href="/men">Shop Men</Link>
            </Button>
            <Button asChild variant="ghost" className="text-white hover:text-[#FF7A00]">
              <Link href="/teenagers">Shop Teenagers</Link>
            </Button>
            <Button asChild variant="ghost" className="text-white hover:text-[#FF7A00]">
              <Link href="/children">Shop Children</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
