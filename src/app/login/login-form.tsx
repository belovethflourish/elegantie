"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { loginSchema } from "@/lib/validators";
import type { z } from "zod";

type Form = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const next = useSearchParams().get("next") ?? "/account";
  const form = useForm<Form>({ resolver: zodResolver(loginSchema) });

  async function google() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=${next}` },
    });
  }

  return (
    <div className="container-page max-w-md py-20">
      <h1 className="text-4xl">Welcome back</h1>
      <p className="mt-2 text-sm text-[#111]/60">Sign in to your Elegantie account.</p>
      <form
        className="mt-8 space-y-4"
        onSubmit={form.handleSubmit(async (values) => {
          const supabase = createClient();
          const { error } = await supabase.auth.signInWithPassword({
            email: values.email,
            password: values.password,
          });
          if (error) {
            toast.error(error.message);
            return;
          }
          toast.success("Signed in");
          router.push(next);
          router.refresh();
        })}
      >
        <div><Label>Email</Label><Input className="mt-2" type="email" {...form.register("email")} /></div>
        <div><Label>Password</Label><Input className="mt-2" type="password" {...form.register("password")} /></div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" {...form.register("remember")} /> Remember me
        </label>
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
      <Button variant="outline" className="mt-3 w-full" onClick={google}>Continue with Google</Button>
      <div className="mt-6 flex justify-between text-sm">
        <Link href="/forgot-password" className="hover:text-[#FF7A00]">Forgot password</Link>
        <Link href="/signup" className="hover:text-[#FF7A00]">Create account</Link>
      </div>
    </div>
  );
}
