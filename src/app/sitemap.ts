import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";
import { getProducts } from "@/lib/data/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const staticRoutes = [
    "",
    "/women",
    "/men",
    "/teenagers",
    "/children",
    "/new-arrivals",
    "/best-sellers",
    "/sale",
    "/about",
    "/contact",
    "/faq",
    "/shipping",
    "/returns",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: new Date(),
  }));

  return [
    ...staticRoutes,
    ...products.map((product) => ({
      url: `${SITE.url}/products/${product.slug}`,
      lastModified: new Date(product.created_at),
    })),
  ];
}
