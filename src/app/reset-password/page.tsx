"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { passwordSchema } from "@/lib/validators";
import type { z } from "zod";

export default function ResetPasswordPage() {
  const router = useRouter();
  const form = useForm<z.infer<typeof passwordSchema>>({ resolver: zodResolver(passwordSchema) });
  return (
    <div className="container-page max-w-md py-20">
      <h1 className="text-4xl">New password</h1>
      <form
        className="mt-8 space-y-4"
        onSubmit={form.handleSubmit(async ({ password }) => {
          const supabase = createClient();
          const { error } = await supabase.auth.updateUser({ password });
          if (error) toast.error(error.message);
          else {
            toast.success("Password updated");
            router.push("/account");
          }
        })}
      >
        <div><Label>Password</Label><Input className="mt-2" type="password" {...form.register("password")} /></div>
        <div><Label>Confirm</Label><Input className="mt-2" type="password" {...form.register("confirmPassword")} /></div>
        <Button type="submit" className="w-full">Update password</Button>
      </form>
    </div>
  );
}
