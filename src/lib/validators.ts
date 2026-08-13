import { z } from "zod";

export const signUpSchema = z
  .object({
    fullName: z.string().min(2, "Please enter your full name"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
    remember: z.boolean().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  remember: z.boolean().optional(),
});

export const resetSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

export const passwordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10, "Please write a little more"),
});

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email"),
});

export const addressSchema = z.object({
  full_name: z.string().min(2),
  phone: z.string().min(7),
  line1: z.string().min(3),
  line2: z.string().optional(),
  city: z.string().min(2),
  state: z.string().optional(),
  postal_code: z.string().min(3),
  country: z.string().min(2),
  is_default: z.boolean().optional(),
});

export const profileSchema = z.object({
  full_name: z.string().min(2),
  phone: z.string().optional(),
});

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  title: z.string().min(3),
  comment: z.string().min(10),
});

export const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  category_id: z.string().uuid(),
  brand: z.string().optional(),
  sku: z.string().min(3),
  price: z.coerce.number().positive(),
  discount_price: z.coerce.number().optional().nullable(),
  stock_quantity: z.coerce.number().int().min(0),
  material: z.string().optional(),
  sizes: z.string().min(1),
  colors: z.string().min(1),
  tags: z.string().optional(),
  is_new: z.boolean().optional(),
  is_trending: z.boolean().optional(),
  is_bestseller: z.boolean().optional(),
  is_sale: z.boolean().optional(),
  image_url: z.string().url(),
});

export const couponSchema = z.object({
  code: z.string().min(3),
  description: z.string().optional(),
  discount_type: z.enum(["percent", "fixed"]),
  discount_value: z.coerce.number().positive(),
  min_order: z.coerce.number().min(0),
  max_uses: z.coerce.number().optional().nullable(),
});

export const categorySchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  description: z.string().optional(),
  image_url: z.string().url().optional().or(z.literal("")),
});
