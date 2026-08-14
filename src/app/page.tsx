import { Hero } from "@/components/home/hero";
import { CollectionCarousel } from "@/components/home/collection-carousel";
import { ProductSlider } from "@/components/product/product-slider";
import {
  InstagramGallery,
  NewsletterBlock,
  ReviewsCarousel,
  SeasonalBanner,
} from "@/components/home/sections";
import { getProducts } from "@/lib/data/products";

export default async function HomePage() {
  const [newArrivals, bestsellers, trending, heritage] = await Promise.all([
    getProducts({ isNew: true, limit: 12 }),
    getProducts({ isBestseller: true, limit: 12 }),
    getProducts({ isTrending: true, limit: 12 }),
    getProducts({ tag: "african", limit: 12 }),
  ]);

  return (
    <>
      <Hero />
      <CollectionCarousel />
      <section className="container-page py-10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Just in</p>
          <h2 className="mt-2 text-4xl">New arrivals</h2>
        </div>
        <ProductSlider products={newArrivals} />
      </section>
      <section className="container-page py-10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Heritage</p>
          <h2 className="mt-2 text-4xl">African traditionals</h2>
          <p className="mt-2 max-w-2xl text-sm text-[#111]/65">
            Agbada, aso oke, Ankara, kente, dashiki, and lace — ceremonial dress for every generation.
          </p>
        </div>
        <ProductSlider products={heritage} />
      </section>
      <section className="container-page py-10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Most loved</p>
          <h2 className="mt-2 text-4xl">Best sellers</h2>
        </div>
        <ProductSlider products={bestsellers} />
      </section>
      <SeasonalBanner />
      <section className="container-page py-10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Now</p>
          <h2 className="mt-2 text-4xl">Trending</h2>
        </div>
        <ProductSlider products={trending} />
      </section>
      <ReviewsCarousel />
      <NewsletterBlock />
      <InstagramGallery />
    </>
  );
}
