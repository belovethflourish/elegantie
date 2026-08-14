"use client";

import Image from "next/image";
import Link from "next/link";
import { Autoplay, EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { COLLECTIONS } from "@/lib/constants";

export function CollectionCarousel() {
  return (
    <section className="container-page py-20">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Collections</p>
          <h2 className="mt-2 text-4xl md:text-5xl">The house</h2>
        </div>
      </div>
      <Swiper
        modules={[Autoplay, EffectCoverflow, Navigation, Pagination]}
        effect="coverflow"
        coverflowEffect={{ rotate: 8, stretch: 0, depth: 120, modifier: 1.2, slideShadows: false }}
        slidesPerView={1.15}
        spaceBetween={16}
        centeredSlides
        loop
        grabCursor
        speed={800}
        autoplay={{ delay: 3600, disableOnInteraction: false, pauseOnMouseEnter: true }}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{ 768: { slidesPerView: 2.2 }, 1100: { slidesPerView: 3 } }}
        className="!pb-14"
      >
        {COLLECTIONS.map((collection) => (
          <SwiperSlide key={collection.slug}>
            <Link href={`/${collection.slug}`} className="group relative block aspect-[3/4] overflow-hidden">
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 transition group-hover:bg-black/40" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="text-3xl">{collection.title}</h3>
                <p className="mt-2 text-sm text-white/80">{collection.subtitle}</p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
