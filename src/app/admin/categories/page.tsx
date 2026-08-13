"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";
import type { Category } from "@/types";

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editing, setEditing] = useState<string | null>(null);

  async function load() {
    const supabase = createClient();
    const { data } = await supabase.from("categories").select("*").order("sort_order");
    setCategories((data as Category[]) ?? []);
  }
  useEffect(() => { load(); }, []);

  return (
    <div>
      <h1 className="text-4xl">Categories</h1>
      <form
        className="mt-8 max-w-lg space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          const supabase = createClient();
          const payload = { name, slug: slugify(name), description };
          const { error } = editing
            ? await supabase.from("categories").update(payload).eq("id", editing)
            : await supabase.from("categories").insert(payload);
          if (error) toast.error(error.message);
          else {
            toast.success("Saved");
            setName(""); setDescription(""); setEditing(null); load();
          }
        }}
      >
        <div><Label>Name</Label><Input className="mt-2" value={name} onChange={(e) => setName(e.target.value)} /></div>
        <div><Label>Description</Label><Input className="mt-2" value={description} onChange={(e) => setDescription(e.target.value)} /></div>
        <Button type="submit">{editing ? "Update" : "Create"} category</Button>
      </form>
      <div className="mt-10 space-y-3">
        {categories.map((c) => (
          <div key={c.id} className="flex items-center justify-between border border-[#111]/10 p-4">
            <div>
              <p>{c.name}</p>
              <p className="text-xs text-[#111]/50">/{c.slug}</p>
            </div>
            <button className="text-sm text-[#FF7A00]" onClick={() => { setEditing(c.id); setName(c.name); setDescription(c.description ?? ""); }}>Edit</button>
          </div>
        ))}
      </div>
    </div>
  );
}
