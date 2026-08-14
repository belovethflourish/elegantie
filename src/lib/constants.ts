export const SITE = {
  name: "Elegantie",
  tagline: "Quiet luxury. Considered fashion.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: "hello@elegantie.com",
  phone: "+44 20 7946 0958",
  address: "18 Savile Row, Mayfair, London W1S 3PW",
  currency: "GBP",
} as const;

export const NAV_LINKS = [
  { href: "/women", label: "Women" },
  { href: "/men", label: "Men" },
  { href: "/teenagers", label: "Teenagers" },
  { href: "/children", label: "Children" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/sale", label: "Sale" },
] as const;

export const FOOTER_LINKS = {
  shop: [
    { href: "/women", label: "Women" },
    { href: "/men", label: "Men" },
    { href: "/teenagers", label: "Teenagers" },
    { href: "/children", label: "Children" },
    { href: "/new-arrivals", label: "New Arrivals" },
    { href: "/best-sellers", label: "Best Sellers" },
    { href: "/sale", label: "Sale" },
  ],
  support: [
    { href: "/contact", label: "Contact Us" },
    { href: "/faq", label: "FAQ" },
    { href: "/shipping", label: "Shipping Policy" },
    { href: "/returns", label: "Returns Policy" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
  ],
} as const;

export const SHIPPING_OPTIONS = [
  { id: "standard" as const, name: "Standard", eta: "3–5 business days", price: 4.95 },
  { id: "express" as const, name: "Express", eta: "1–2 business days", price: 9.95 },
  { id: "overnight" as const, name: "Overnight", eta: "Next business day", price: 14.95 },
];

export const FREE_SHIPPING_THRESHOLD = 150;

export const COLLECTIONS = [
  {
    slug: "women",
    title: "Women",
    subtitle: "Tailoring, silk, and African traditionals.",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "men",
    title: "Men",
    subtitle: "Tailoring, agbada, and senator sets.",
    image:
      "https://images.unsplash.com/photo-1490578474895-699c2d73bb0d?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "teenagers",
    title: "Teenagers",
    subtitle: "Street essentials and modern heritage.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1600&q=80",
  },
  {
    slug: "children",
    title: "Children",
    subtitle: "Celebration pieces, including mini agbada.",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1600&q=80",
  },
] as const;

export const LOOKBOOK = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1589156229687-482c8856512b?auto=format&fit=crop&w=900&q=80",
];

export const TESTIMONIALS = [
  {
    name: "Amelia Hart",
    location: "London",
    quote:
      "The wool blazer is impeccable. Fit, fabric, and finish feel like a private atelier rather than a high-street order.",
    rating: 5,
  },
  {
    name: "James Okonkwo",
    location: "Manchester",
    quote:
      "Quiet luxury done properly. The overcoat arrived beautifully packed and the cut is exceptional.",
    rating: 5,
  },
  {
    name: "Sofia Rahman",
    location: "Edinburgh",
    quote:
      "Elegantie has become our family’s wardrobe. The children’s pieces wash well and still look considered.",
    rating: 5,
  },
  {
    name: "Chioma Adeyemi",
    location: "Lagos / London",
    quote:
      "The aso oke iro and buba was perfect for my sister’s wedding. Traditional, but cut like couture.",
    rating: 5,
  },
  {
    name: "Clara Nguyen",
    location: "Bristol",
    quote:
      "From checkout to the silk wrap dress on my doorstep — a seamless, premium experience.",
    rating: 4,
  },
];
