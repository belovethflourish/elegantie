import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(value: number, currency = "GBP") {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

export function getDisplayPrice(price: number, discountPrice?: number | null) {
  const hasDiscount = Boolean(discountPrice && discountPrice > 0 && discountPrice < price);
  return {
    current: hasDiscount ? (discountPrice as number) : price,
    original: hasDiscount ? price : null,
    hasDiscount,
    percentOff: hasDiscount
      ? Math.round((1 - (discountPrice as number) / price) * 100)
      : 0,
  };
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
