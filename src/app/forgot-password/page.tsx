"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { resetSchema } from "@/lib/validators";
import type { z } from "zod";

export default function ForgotPasswordPage() {
  const form = useForm<z.infer<typeof resetSchema>>({ resolver: zodResolver(resetSchema) });
  return (
    <div className="container-page max-w-md py-20">
      <h1 className="text-4xl">Reset password</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={form.handleSubmit(async ({ email }) => {
          const supabase = createClient();
          const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: `${window.location.origin}/reset-password`,
          });
          if (error) toast.error(error.message);
          else toast.success("Reset link sent if the account exists.");
        })}
      >
        <div><Label>Email</Label><Input className="mt-2" type="email" {...form.register("email")} /></div>
        <Button type="submit" className="w-full">Send reset link</Button>
      </form>
    </div>
  );
}
