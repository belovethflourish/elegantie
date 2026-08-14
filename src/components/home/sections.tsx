"use client";

import Image from "next/image";
import Link from "next/link";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { LOOKBOOK, TESTIMONIALS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";

const SEASONAL = [
  {
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=2000&q=80",
    kicker: "Seasonal",
    title: "The evening edit",
    copy: "Silk, light wool, and jewellery-light accessories for late summer nights.",
    href: "/sale",
    label: "Shop the edit",
  },
  {
    image: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&w=2000&q=80",
    kicker: "Heritage",
    title: "Owambe, refined",
    copy: "Ankara gowns, aso oke, and lace gele sets for weddings and naming ceremonies.",
    href: "/women",
    label: "Shop traditionals",
  },
  {
    image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=2000&q=80",
    kicker: "Grooms",
    title: "The agbada edit",
    copy: "Royal brocade, senator kaftans, and fila — cut for presence.",
    href: "/men",
    label: "Shop men",
  },
];

export function SeasonalBanner() {
  return (
    <section className="relative my-10 min-h-[420px] overflow-hidden bg-[#111] text-white">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={800}
        loop
        autoplay={{ delay: 4800, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="hero-swiper min-h-[420px]"
      >
        {SEASONAL.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative min-h-[420px]">
              <Image src={slide.image} alt={slide.title} fill className="object-cover opacity-70" />
              <div className="container-page relative flex min-h-[420px] items-center">
                <div className="max-w-lg">
                  <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">{slide.kicker}</p>
                  <h2 className="mt-3 text-4xl md:text-6xl">{slide.title}</h2>
                  <p className="mt-4 text-sm text-white/80">{slide.copy}</p>
                  <Button asChild variant="orange" className="mt-6">
                    <Link href={slide.href}>{slide.label}</Link>
                  </Button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export function ReviewsCarousel() {
  return (
    <section className="container-page py-20">
      <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Atelier notes</p>
      <h2 className="mt-2 text-4xl">Clients on Elegantie</h2>
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        speed={700}
        className="mt-10 !pb-12"
        slidesPerView={1}
        breakpoints={{ 768: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } }}
        spaceBetween={24}
      >
        {TESTIMONIALS.map((item) => (
          <SwiperSlide key={item.name}>
            <blockquote className="h-full bg-[#F5F5F5] p-8">
              <p className="text-sm leading-relaxed text-[#111]/80">“{item.quote}”</p>
              <footer className="mt-6 text-sm">
                <span className="font-medium">{item.name}</span>
                <span className="text-[#111]/50"> · {item.location}</span>
              </footer>
            </blockquote>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export function NewsletterBlock() {
  const [email, setEmail] = useState("");
  return (
    <section className="bg-[#F5F5F5] py-20">
      <div className="container-page max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Private list</p>
        <h2 className="mt-3 text-4xl">Be first to the drop</h2>
        <form
          className="mx-auto mt-8 flex max-w-md gap-2"
          onSubmit={async (e) => {
            e.preventDefault();
            const res = await fetch("/api/newsletter", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            });
            if (res.ok) {
              toast.success("You are on the list.");
              setEmail("");
            } else toast.error("Please try another email.");
          }}
        >
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
          />
          <Button type="submit" variant="orange">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}

export function InstagramGallery() {
  return (
    <section className="container-page py-20">
      <div className="mb-8 flex items-end justify-between">
        <h2 className="text-4xl">Lookbook</h2>
        <p className="text-xs uppercase tracking-[0.2em] text-[#111]/50">@elegantie</p>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-6">
        {LOOKBOOK.map((src) => (
          <div key={src} className="relative aspect-square overflow-hidden">
            <Image src={src} alt="Lookbook" fill className="object-cover transition duration-700 hover:scale-105" />
          </div>
        ))}
      </div>
    </section>
  );
}
