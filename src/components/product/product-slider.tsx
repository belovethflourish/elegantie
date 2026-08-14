"use client";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/types";

export function ProductSlider({
  products,
  className = "",
}: {
  products: Product[];
  className?: string;
}) {
  if (!products.length) return null;

  return (
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      spaceBetween={20}
      slidesPerView={1.15}
      speed={750}
      navigation
      pagination={{ clickable: true }}
      autoplay={{ delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true }}
      loop={products.length > 3}
      grabCursor
      watchSlidesProgress
      breakpoints={{
        640: { slidesPerView: 2.15, spaceBetween: 18 },
        1024: { slidesPerView: 3.15, spaceBetween: 20 },
        1280: { slidesPerView: 4, spaceBetween: 24 },
      }}
      className={`product-swiper !pb-14 ${className}`}
    >
      {products.map((product) => (
        <SwiperSlide key={product.id} className="h-auto">
          <ProductCard product={product} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
