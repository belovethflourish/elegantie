"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { passwordSchema } from "@/lib/validators";
import type { z } from "zod";

export default function SecurityPage() {
  const form = useForm<z.infer<typeof passwordSchema>>({ resolver: zodResolver(passwordSchema) });

  return (
    <div>
      <h1 className="text-4xl">Security</h1>
      <p className="mt-2 text-sm text-[#111]/60">Update your password. Signing out of other devices happens from your email provider for Google accounts.</p>
      <form
        className="mt-8 max-w-md space-y-4"
        onSubmit={form.handleSubmit(async ({ password }) => {
          const supabase = createClient();
          const { error } = await supabase.auth.updateUser({ password });
          if (error) toast.error(error.message);
          else toast.success("Password updated");
        })}
      >
        <div><Label>New password</Label><Input className="mt-2" type="password" {...form.register("password")} /></div>
        <div><Label>Confirm</Label><Input className="mt-2" type="password" {...form.register("confirmPassword")} /></div>
        <Button type="submit">Update password</Button>
      </form>
    </div>
  );
}
