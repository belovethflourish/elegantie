import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-none text-sm font-medium tracking-wide uppercase transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4",
  {
    variants: {
      variant: {
        default: "bg-[#111111] text-white hover:bg-[#FF7A00]",
        orange: "bg-[#FF7A00] text-white hover:bg-[#111111]",
        outline: "border border-[#111111] bg-transparent text-[#111111] hover:bg-[#111111] hover:text-white",
        ghost: "text-[#111111] hover:text-[#FF7A00]",
        link: "text-[#111111] underline-offset-4 hover:underline hover:text-[#FF7A00] normal-case tracking-normal",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-10 text-sm",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />
  );
}

export { Button, buttonVariants };
