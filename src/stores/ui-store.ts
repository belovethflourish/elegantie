import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types";

type WishlistState = {
  ids: string[];
  products: Product[];
  toggle: (product: Product) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
  setProducts: (products: Product[]) => void;
};

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      products: [],
      toggle: (product) => {
        const exists = get().ids.includes(product.id);
        set({
          ids: exists ? get().ids.filter((id) => id !== product.id) : [...get().ids, product.id],
          products: exists
            ? get().products.filter((item) => item.id !== product.id)
            : [...get().products, product],
        });
      },
      remove: (id) =>
        set({
          ids: get().ids.filter((item) => item !== id),
          products: get().products.filter((item) => item.id !== id),
        }),
      has: (id) => get().ids.includes(id),
      setProducts: (products) => set({ products, ids: products.map((p) => p.id) }),
    }),
    { name: "elegantie-wishlist" },
  ),
);

type CompareState = {
  ids: string[];
  products: Product[];
  toggle: (product: Product) => void;
  remove: (id: string) => void;
  clear: () => void;
};

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      ids: [],
      products: [],
      toggle: (product) => {
        const exists = get().ids.includes(product.id);
        if (!exists && get().ids.length >= 4) return;
        set({
          ids: exists ? get().ids.filter((id) => id !== product.id) : [...get().ids, product.id],
          products: exists
            ? get().products.filter((item) => item.id !== product.id)
            : [...get().products, product],
        });
      },
      remove: (id) =>
        set({
          ids: get().ids.filter((item) => item !== id),
          products: get().products.filter((item) => item.id !== id),
        }),
      clear: () => set({ ids: [], products: [] }),
    }),
    { name: "elegantie-compare" },
  ),
);

type RecentState = {
  products: Product[];
  add: (product: Product) => void;
};

export const useRecentlyViewedStore = create<RecentState>()(
  persist(
    (set, get) => ({
      products: [],
      add: (product) => {
        const rest = get().products.filter((item) => item.id !== product.id);
        set({ products: [product, ...rest].slice(0, 8) });
      },
    }),
    { name: "elegantie-recent" },
  ),
);

type SearchState = {
  history: string[];
  add: (term: string) => void;
  clear: () => void;
};

export const useSearchHistoryStore = create<SearchState>()(
  persist(
    (set, get) => ({
      history: [],
      add: (term) => {
        const value = term.trim();
        if (!value) return;
        set({
          history: [value, ...get().history.filter((item) => item !== value)].slice(0, 8),
        });
      },
      clear: () => set({ history: [] }),
    }),
    { name: "elegantie-search" },
  ),
);

type UIState = {
  cartOpen: boolean;
  navOpen: boolean;
  searchOpen: boolean;
  quickViewId: string | null;
  setCartOpen: (open: boolean) => void;
  setNavOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewId: (id: string | null) => void;
};

export const useUIStore = create<UIState>((set) => ({
  cartOpen: false,
  navOpen: false,
  searchOpen: false,
  quickViewId: null,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  setNavOpen: (navOpen) => set({ navOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setQuickViewId: (quickViewId) => set({ quickViewId }),
}));
