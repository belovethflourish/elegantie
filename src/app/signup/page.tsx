"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";
import { signUpSchema } from "@/lib/validators";
import type { z } from "zod";

type Form = z.infer<typeof signUpSchema>;

export default function SignupPage() {
  const form = useForm<Form>({ resolver: zodResolver(signUpSchema) });

  return (
    <div className="container-page max-w-md py-20">
      <h1 className="text-4xl">Create account</h1>
      <p className="mt-2 text-sm text-[#111]/60">Join Elegantie for orders, wishlist, and early access.</p>
      <form
        className="mt-8 space-y-4"
        onSubmit={form.handleSubmit(async (values) => {
          const supabase = createClient();
          const { error } = await supabase.auth.signUp({
            email: values.email,
            password: values.password,
            options: {
              data: { full_name: values.fullName },
              emailRedirectTo: `${window.location.origin}/auth/callback`,
            },
          });
          if (error) {
            toast.error(error.message);
            return;
          }
          toast.success("Check your email to verify your account.");
        })}
      >
        <div><Label>Full name</Label><Input className="mt-2" {...form.register("fullName")} /></div>
        <div><Label>Email</Label><Input className="mt-2" type="email" {...form.register("email")} /></div>
        <div><Label>Password</Label><Input className="mt-2" type="password" {...form.register("password")} /></div>
        <div><Label>Confirm password</Label><Input className="mt-2" type="password" {...form.register("confirmPassword")} /></div>
        <Button type="submit" className="w-full">Create account</Button>
      </form>
      <Button
        variant="outline"
        className="mt-3 w-full"
        onClick={async () => {
          const supabase = createClient();
          await supabase.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: `${window.location.origin}/auth/callback` },
          });
        }}
      >
        Continue with Google
      </Button>
      <p className="mt-6 text-sm">
        Already a client? <Link href="/login" className="text-[#FF7A00]">Sign in</Link>
      </p>
    </div>
  );
}
