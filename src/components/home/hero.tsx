"use client";

import Link from "next/link";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Button } from "@/components/ui/button";

const SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=80",
    kicker: "Autumn / Winter",
    title: "Dress with intention.",
    copy: "A modern fashion house for women, men, teenagers, and children. Tailoring, silk, and considered everyday luxury.",
    cta: { href: "/women", label: "Shop Women" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&w=2000&q=80",
    kicker: "Heritage",
    title: "African tradition, modern cut.",
    copy: "Ankara, aso oke, kente, and lace — ceremonial pieces tailored with Elegantie ease.",
    cta: { href: "/women", label: "Shop Heritage" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=2000&q=80",
    kicker: "Ceremony",
    title: "Agbada. Senator. Dashiki.",
    copy: "Menswear for festivals, weddings, and the everyday statement.",
    cta: { href: "/men", label: "Shop Men" },
  },
  {
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=2000&q=80",
    kicker: "Little ones",
    title: "Made for celebration.",
    copy: "Mini agbada, Ankara party dresses, and considered childrenswear.",
    cta: { href: "/children", label: "Shop Children" },
  },
];

export function Hero() {
  return (
    <section className="relative min-h-[88vh] overflow-hidden bg-[#111111] text-white">
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        loop
        autoplay={{ delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true }}
        navigation
        pagination={{ clickable: true }}
        className="hero-swiper min-h-[88vh]"
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative min-h-[88vh]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${slide.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
              <div className="container-page relative flex min-h-[88vh] items-end pb-24 pt-32 md:items-center">
                <div className="max-w-xl">
                  <p className="text-xs uppercase tracking-[0.32em] text-[#FF7A00]">{slide.kicker}</p>
                  <h1 className="mt-4 text-5xl leading-tight md:text-7xl">{slide.title}</h1>
                  <p className="mt-5 text-sm leading-relaxed text-white/80 md:text-base">{slide.copy}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild variant="orange">
                      <Link href={slide.cta.href}>{slide.cta.label}</Link>
                    </Button>
                    <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[#111]">
                      <Link href="/men">Shop Men</Link>
                    </Button>
                    <Button asChild variant="ghost" className="text-white hover:text-[#FF7A00]">
                      <Link href="/teenagers">Teenagers</Link>
                    </Button>
                    <Button asChild variant="ghost" className="text-white hover:text-[#FF7A00]">
                      <Link href="/children">Children</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
