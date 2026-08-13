"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import type { Category } from "@/types";

export function ProductForm({ productId }: { productId?: string }) {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState({
    name: "",
    description: "",
    category_id: "",
    brand: "Elegantie",
    sku: "",
    price: "",
    discount_price: "",
    stock_quantity: "10",
    material: "",
    sizes: "XS,S,M,L,XL",
    colors: "Black:#111111,Ivory:#F5F0E8",
    tags: "",
    image_url: "",
    is_new: false,
    is_sale: false,
    is_bestseller: false,
    is_trending: false,
  });

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data } = await supabase.from("categories").select("*");
      setCategories((data as Category[]) ?? []);
      if (!productId) return;
      const { data: product } = await supabase.from("products").select("*, product_images(*)").eq("id", productId).maybeSingle();
      if (!product) return;
      setForm({
        name: product.name,
        description: product.description ?? "",
        category_id: product.category_id,
        brand: product.brand ?? "Elegantie",
        sku: product.sku,
        price: String(product.price),
        discount_price: product.discount_price ? String(product.discount_price) : "",
        stock_quantity: String(product.stock_quantity),
        material: product.material ?? "",
        sizes: (product.sizes ?? []).join(","),
        colors: (product.colors ?? []).map((c: { name: string; hex: string }) => `${c.name}:${c.hex}`).join(","),
        tags: (product.tags ?? []).join(","),
        image_url: product.product_images?.[0]?.url ?? "",
        is_new: product.is_new,
        is_sale: product.is_sale,
        is_bestseller: product.is_bestseller,
        is_trending: product.is_trending,
      });
    })();
  }, [productId]);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  return (
    <form
      className="grid max-w-3xl gap-4 md:grid-cols-2"
      onSubmit={async (e) => {
        e.preventDefault();
        const supabase = createClient();
        const payload = {
          name: form.name,
          slug: slugify(form.name),
          description: form.description,
          category_id: form.category_id,
          brand: form.brand,
          sku: form.sku,
          price: Number(form.price),
          discount_price: form.discount_price ? Number(form.discount_price) : null,
          stock_quantity: Number(form.stock_quantity),
          material: form.material,
          sizes: form.sizes.split(",").map((s) => s.trim()).filter(Boolean),
          colors: form.colors.split(",").map((c) => {
            const [name, hex] = c.split(":");
            return { name: name?.trim(), hex: hex?.trim() ?? "#111111" };
          }),
          tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
          is_new: form.is_new,
          is_sale: form.is_sale,
          is_bestseller: form.is_bestseller,
          is_trending: form.is_trending,
          availability_status: Number(form.stock_quantity) > 0 ? "in_stock" : "out_of_stock",
        };
        const query = productId
          ? supabase.from("products").update(payload).eq("id", productId).select("id").single()
          : supabase.from("products").insert(payload).select("id").single();
        const { data, error } = await query;
        if (error || !data) {
          toast.error(error?.message ?? "Could not save");
          return;
        }
        if (form.image_url) {
          await supabase.from("product_images").delete().eq("product_id", data.id);
          await supabase.from("product_images").insert({ product_id: data.id, url: form.image_url, alt: form.name, sort_order: 0 });
        }
        toast.success("Product saved");
        router.push("/admin/products");
      }}
    >
      <div className="md:col-span-2"><Label>Name</Label><Input className="mt-2" value={form.name} onChange={(e) => set("name", e.target.value)} /></div>
      <div className="md:col-span-2"><Label>Description</Label><Textarea className="mt-2" value={form.description} onChange={(e) => set("description", e.target.value)} /></div>
      <div>
        <Label>Category</Label>
        <select className="mt-2 h-12 w-full border border-[#111]/15 px-3" value={form.category_id} onChange={(e) => set("category_id", e.target.value)}>
          <option value="">Select</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div><Label>SKU</Label><Input className="mt-2" value={form.sku} onChange={(e) => set("sku", e.target.value)} /></div>
      <div><Label>Price</Label><Input className="mt-2" value={form.price} onChange={(e) => set("price", e.target.value)} /></div>
      <div><Label>Discount price</Label><Input className="mt-2" value={form.discount_price} onChange={(e) => set("discount_price", e.target.value)} /></div>
      <div><Label>Stock</Label><Input className="mt-2" value={form.stock_quantity} onChange={(e) => set("stock_quantity", e.target.value)} /></div>
      <div><Label>Material</Label><Input className="mt-2" value={form.material} onChange={(e) => set("material", e.target.value)} /></div>
      <div className="md:col-span-2"><Label>Sizes (comma separated)</Label><Input className="mt-2" value={form.sizes} onChange={(e) => set("sizes", e.target.value)} /></div>
      <div className="md:col-span-2"><Label>Colours name:hex</Label><Input className="mt-2" value={form.colors} onChange={(e) => set("colors", e.target.value)} /></div>
      <div className="md:col-span-2"><Label>Tags</Label><Input className="mt-2" value={form.tags} onChange={(e) => set("tags", e.target.value)} /></div>
      <div className="md:col-span-2"><Label>Image URL (Cloudinary or Unsplash)</Label><Input className="mt-2" value={form.image_url} onChange={(e) => set("image_url", e.target.value)} /></div>
      <label className="text-sm"><input type="checkbox" className="mr-2" checked={form.is_new} onChange={(e) => set("is_new", e.target.checked)} /> New</label>
      <label className="text-sm"><input type="checkbox" className="mr-2" checked={form.is_sale} onChange={(e) => set("is_sale", e.target.checked)} /> Sale</label>
      <label className="text-sm"><input type="checkbox" className="mr-2" checked={form.is_bestseller} onChange={(e) => set("is_bestseller", e.target.checked)} /> Bestseller</label>
      <label className="text-sm"><input type="checkbox" className="mr-2" checked={form.is_trending} onChange={(e) => set("is_trending", e.target.checked)} /> Trending</label>
      <div className="md:col-span-2"><Button type="submit">Save product</Button></div>
    </form>
  );
}
