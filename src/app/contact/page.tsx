"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { contactSchema } from "@/lib/validators";
import { SITE } from "@/lib/constants";
import type { z } from "zod";

type Form = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const form = useForm<Form>({ resolver: zodResolver(contactSchema) });

  return (
    <div className="container-page grid gap-12 py-16 lg:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-[#FF7A00]">Concierge</p>
        <h1 className="mt-2 text-5xl">Contact us</h1>
        <p className="mt-4 text-[#111]/70">Our client team is available Monday to Saturday, 10:00–18:00 GMT.</p>
        <p className="mt-6 text-sm">{SITE.address}</p>
        <p className="text-sm">{SITE.email}</p>
        <p className="text-sm">{SITE.phone}</p>
      </div>
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(async (values) => {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          });
          if (res.ok) {
            toast.success("Message received. We will reply shortly.");
            form.reset();
          } else toast.error("Please try again.");
        })}
      >
        <div><Label>Name</Label><Input className="mt-2" {...form.register("name")} /></div>
        <div><Label>Email</Label><Input className="mt-2" type="email" {...form.register("email")} /></div>
        <div><Label>Subject</Label><Input className="mt-2" {...form.register("subject")} /></div>
        <div><Label>Message</Label><Textarea className="mt-2" {...form.register("message")} /></div>
        <Button type="submit">Send message</Button>
      </form>
    </div>
  );
}
