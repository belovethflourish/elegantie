"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import type { Address } from "@/types";

const empty = { full_name: "", phone: "", line1: "", line2: "", city: "", state: "", postal_code: "", country: "United Kingdom", is_default: false };

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [form, setForm] = useState(empty);

  async function load() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase.from("addresses").select("*").eq("user_id", user.id);
    setAddresses((data as Address[]) ?? []);
  }

  useEffect(() => { load(); }, []);

  return (
    <div>
      <h1 className="text-4xl">Addresses</h1>
      <div className="mt-6 space-y-3">
        {addresses.map((address) => (
          <div key={address.id} className="flex items-start justify-between border border-[#111]/10 p-4 text-sm">
            <p>
              {address.full_name}<br />
              {address.line1}, {address.city} {address.postal_code}
              {address.is_default && <span className="ml-2 text-[#FF7A00]">Default</span>}
            </p>
            <button
              className="text-[#FF7A00]"
              onClick={async () => {
                const supabase = createClient();
                await supabase.from("addresses").delete().eq("id", address.id);
                toast.success("Removed");
                load();
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
      <form
        className="mt-10 grid max-w-xl gap-3 md:grid-cols-2"
        onSubmit={async (e) => {
          e.preventDefault();
          const supabase = createClient();
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) return;
          const { error } = await supabase.from("addresses").insert({ ...form, user_id: user.id });
          if (error) toast.error(error.message);
          else {
            toast.success("Address saved");
            setForm(empty);
            load();
          }
        }}
      >
        {Object.keys(empty).filter((k) => k !== "is_default").map((key) => (
          <div key={key} className={key === "line1" || key === "line2" ? "md:col-span-2" : ""}>
            <Label>{key.replace("_", " ")}</Label>
            <Input className="mt-2" value={String((form as unknown as Record<string, string | boolean>)[key] ?? "")} onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))} />
          </div>
        ))}
        <label className="md:col-span-2 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={form.is_default} onChange={(e) => setForm((f) => ({ ...f, is_default: e.target.checked }))} /> Default address
        </label>
        <Button type="submit" className="md:col-span-2">Save address</Button>
      </form>
    </div>
  );
}
