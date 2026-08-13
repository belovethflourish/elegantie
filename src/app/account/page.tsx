"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function ProfilePage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [avatar, setAvatar] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      setEmail(user.email ?? "");
      const { data } = await supabase.from("profiles").select("*").eq("user_id", user.id).maybeSingle();
      if (data) {
        setFullName(data.full_name ?? "");
        setPhone(data.phone ?? "");
        setAvatar(data.avatar_url ?? "");
      }
    })();
  }, []);

  return (
    <div>
      <h1 className="text-4xl">Profile</h1>
      <form
        className="mt-8 max-w-lg space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const supabase = createClient();
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) return;
          const { error } = await supabase.from("profiles").update({
            full_name: fullName,
            phone,
            avatar_url: avatar,
          }).eq("user_id", user.id);
          if (error) toast.error(error.message);
          else toast.success("Profile updated");
        }}
      >
        <div><Label>Email</Label><Input className="mt-2" value={email} disabled /></div>
        <div><Label>Full name</Label><Input className="mt-2" value={fullName} onChange={(e) => setFullName(e.target.value)} /></div>
        <div><Label>Phone</Label><Input className="mt-2" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
        <div><Label>Avatar URL</Label><Input className="mt-2" value={avatar} onChange={(e) => setAvatar(e.target.value)} placeholder="Cloudinary or image URL" /></div>
        <Button type="submit">Save</Button>
      </form>
    </div>
  );
}
