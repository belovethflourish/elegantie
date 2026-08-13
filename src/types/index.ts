export type UserRole = "customer" | "admin";
export type AvailabilityStatus = "in_stock" | "low_stock" | "out_of_stock" | "preorder";
export type OrderStatus =
  | "pending"
  | "paid"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";
export type ShippingStatus =
  | "not_shipped"
  | "preparing"
  | "in_transit"
  | "out_for_delivery"
  | "delivered"
  | "returned";
export type DiscountType = "percent" | "fixed";
export type DeliveryMethod = "standard" | "express" | "overnight";
export type PaymentMethod = "card" | "apple_pay" | "google_pay";

export type ProductColor = {
  name: string;
  hex: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  parent_id: string | null;
  sort_order: number;
};

export type ProductImage = {
  id: string;
  product_id: string;
  url: string;
  alt: string | null;
  sort_order: number;
  cloudinary_id: string | null;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category_id: string;
  brand: string | null;
  sku: string;
  price: number;
  discount_price: number | null;
  stock_quantity: number;
  sizes: string[];
  colors: ProductColor[];
  material: string | null;
  tags: string[];
  availability_status: AvailabilityStatus;
  is_new: boolean;
  is_trending: boolean;
  is_bestseller: boolean;
  is_sale: boolean;
  created_at: string;
  category?: Category | null;
  images?: ProductImage[];
};

export type CartLine = {
  id: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  price: number;
  originalPrice?: number | null;
  size?: string;
  color?: string;
  quantity: number;
  savedForLater?: boolean;
  sku: string;
  stock: number;
};

export type Address = {
  id: string;
  user_id: string;
  full_name: string;
  phone: string | null;
  line1: string;
  line2: string | null;
  city: string;
  state: string | null;
  postal_code: string;
  country: string;
  is_default: boolean;
};

export type Coupon = {
  id: string;
  code: string;
  description: string | null;
  discount_type: DiscountType;
  discount_value: number;
  min_order: number;
  max_uses: number | null;
  used_count: number;
  expires_at: string | null;
  is_active: boolean;
};

export type Review = {
  id: string;
  product_id: string;
  user_id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  photos: string[];
  is_verified: boolean;
  created_at: string;
  profiles?: { full_name: string | null; avatar_url: string | null };
};

export type Order = {
  id: string;
  user_id: string;
  status: OrderStatus;
  shipping_status: ShippingStatus;
  delivery_method: DeliveryMethod;
  payment_method: PaymentMethod | null;
  payment_intent_id: string | null;
  subtotal: number;
  shipping_cost: number;
  discount: number;
  total: number;
  coupon_id: string | null;
  shipping_address: Record<string, string>;
  tracking_number: string | null;
  notes: string | null;
  created_at: string;
  order_items?: OrderItem[];
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  name: string;
  sku: string | null;
  price: number;
  quantity: number;
  size: string | null;
  color: string | null;
  image_url: string | null;
};

export type Profile = {
  id: string;
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  date_of_birth: string | null;
};

export type AppUser = {
  id: string;
  email: string;
  role: UserRole;
  is_active: boolean;
};
