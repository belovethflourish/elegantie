import { Hero } from "@/components/home/hero";
import { CollectionCarousel } from "@/components/home/collection-carousel";
import { ProductGrid } from "@/components/product/product-grid";
import { ProductSlider } from "@/components/product/product-slider";
import {
  InstagramGallery,
  NewsletterBlock,
  ReviewsCarousel,
  SeasonalBanner,
} from "@/components/home/sections";
import { getProducts } from "@/lib/data/products";

export default async function HomePage() {
  const [newArrivals, bestsellers, trending] = await Promise.all([
    getProducts({ isNew: true, limit: 8 }),
    getProducts({ isBestseller: true, limit: 8 }),
    getProducts({ isTrending: true, limit: 8 }),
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
        <ProductGrid products={newArrivals} />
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
