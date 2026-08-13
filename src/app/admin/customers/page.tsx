"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

type Row = { id: string; email: string; role: string; created_at: string };

export default function AdminCustomersPage() {
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      let request = supabase.from("users").select("id,email,role,created_at").order("created_at", { ascending: false });
      if (query) request = request.ilike("email", `%${query}%`);
      const { data } = await request;
      setRows((data as Row[]) ?? []);
    })();
  }, [query]);

  return (
    <div>
      <h1 className="text-4xl">Customers</h1>
      <Input className="mt-6 max-w-sm" placeholder="Search email" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="mt-6 space-y-3">
        {rows.map((row) => (
          <div key={row.id} className="flex justify-between border border-[#111]/10 p-4 text-sm">
            <span>{row.email}</span>
            <span className="capitalize text-[#111]/50">{row.role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
