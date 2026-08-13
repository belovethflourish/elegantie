import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & {
  variant?: "default" | "sale" | "new" | "outline";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em]",
        variant === "default" && "bg-[#111111] text-white",
        variant === "sale" && "bg-[#FF7A00] text-white",
        variant === "new" && "bg-white text-[#111111]",
        variant === "outline" && "border border-current",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
