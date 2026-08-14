import { createClient } from "@/lib/supabase/server";
import type { Product, Category, Review } from "@/types";

function mapProduct(row: Record<string, unknown>): Product {
  const category = row.categories as Category | Category[] | null | undefined;
  const images = (row.product_images as Product["images"]) ?? [];
  return {
    ...(row as unknown as Product),
    price: Number(row.price),
    discount_price: row.discount_price != null ? Number(row.discount_price) : null,
    colors: (row.colors as Product["colors"]) ?? [],
    sizes: (row.sizes as string[]) ?? [],
    tags: (row.tags as string[]) ?? [],
    category: Array.isArray(category) ? (category[0] ?? null) : (category ?? null),
    images: [...images].sort((a, b) => a.sort_order - b.sort_order),
  };
}

const PRODUCT_SELECT = `
  *,
  categories (*),
  product_images (*)
`;

export async function getCategories(): Promise<Category[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order");
  return (data as Category[]) ?? [];
}

export async function getProducts(options?: {
  categorySlug?: string;
  search?: string;
  tag?: string;
  isNew?: boolean;
  isBestseller?: boolean;
  isTrending?: boolean;
  isSale?: boolean;
  limit?: number;
}): Promise<Product[]> {
  const supabase = await createClient();
  let query = supabase.from("products").select(PRODUCT_SELECT);

  if (options?.categorySlug) {
    const { data: category } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", options.categorySlug)
      .maybeSingle();
    if (category?.id) query = query.eq("category_id", category.id);
    else return [];
  }
  if (options?.search) {
    const safe = options.search.replace(/[%_,()]/g, " ").trim();
    if (safe) {
      query = query.or(
        `name.ilike.%${safe}%,description.ilike.%${safe}%,sku.ilike.%${safe}%`,
      );
    }
  }
  if (options?.tag) query = query.contains("tags", [options.tag]);
  if (options?.isNew) query = query.eq("is_new", true);
  if (options?.isBestseller) query = query.eq("is_bestseller", true);
  if (options?.isTrending) query = query.eq("is_trending", true);
  if (options?.isSale) query = query.eq("is_sale", true);
  if (options?.limit) query = query.limit(options.limit);

  const { data } = await query.order("created_at", { ascending: false });
  return ((data as Record<string, unknown>[]) ?? []).map(mapProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .maybeSingle();
  return data ? mapProduct(data as Record<string, unknown>) : null;
}

export async function getRelatedProducts(product: Product, limit = 4) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("category_id", product.category_id)
    .neq("id", product.id)
    .limit(limit);
  return ((data as Record<string, unknown>[]) ?? []).map(mapProduct);
}

export async function getReviews(productId: string): Promise<Review[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("reviews")
    .select("*")
    .eq("product_id", productId)
    .order("created_at", { ascending: false });
  return (data as Review[]) ?? [];
}

export async function searchProducts(q: string, limit = 8) {
  if (!q.trim()) return [];
  return getProducts({ search: q.trim(), limit });
}
