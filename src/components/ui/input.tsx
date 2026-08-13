import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full border border-[#111111]/15 bg-white px-4 text-sm outline-none transition placeholder:text-[#111111]/40 focus:border-[#FF7A00]",
        className,
      )}
      {...props}
    />
  );
}

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-32 w-full border border-[#111111]/15 bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#111111]/40 focus:border-[#FF7A00]",
        className,
      )}
      {...props}
    />
  );
}

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("text-xs uppercase tracking-[0.2em] text-[#111111]/70", className)}
      {...props}
    />
  );
}

export { Input, Textarea, Label };
