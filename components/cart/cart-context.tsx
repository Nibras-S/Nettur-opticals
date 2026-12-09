"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export type CartItem = {
  id: string;
  slug: string;
  name: string;
  image: string;
  colorName: string;
  silhouette: string;
  basePrice: number;
  lensPrice: number;
  powerType: string;
  lensPackage: string;
  powerNote?: string;
  quantity: number;
};

export type WishlistItem = {
  slug: string;
  name: string;
  image: string;
  price: string;
  silhouette: string;
};

type CartContextValue = {
  items: CartItem[];
  totalCount: number;
  totalAmount: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "id" | "quantity">) => void;
  removeItem: (id: string) => void;
  repeatItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  wishlist: WishlistItem[];
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;
  toggleWishlist: (item: WishlistItem) => void;
  isWishlisted: (slug: string) => boolean;
};

const STORAGE_KEY = "nettur_cart_v1";
const WISHLIST_KEY = "nettur_wishlist_v1";

const CartContext = createContext<CartContextValue | null>(null);

export function parseInr(price: string): number {
  const numeric = Number(price.replace(/[^\d.]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const openCart = useCallback(() => {
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openWishlist = useCallback(() => {
    setIsCartOpen(false);
    setIsWishlistOpen(true);
  }, []);
  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const rawWish = window.localStorage.getItem(WISHLIST_KEY);
      if (rawWish) {
        const parsedWish = JSON.parse(rawWish);
        if (Array.isArray(parsedWish)) setWishlist(parsedWish);
      }
    } catch {
      // ignore invalid storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore quota errors
    }
  }, [items, wishlist, hydrated]);

  const addItem = useCallback((incoming: Omit<CartItem, "id" | "quantity">) => {
    const key = [
      incoming.slug,
      incoming.colorName,
      incoming.powerType,
      incoming.lensPackage,
      incoming.powerNote ?? "",
    ].join("|");

    setItems((prev) => {
      const existing = prev.find((item) => item.id === key);
      if (existing) {
        return prev.map((item) =>
          item.id === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { ...incoming, id: key, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const repeatItem = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const toggleWishlist = useCallback((incoming: WishlistItem) => {
    setWishlist((prev) => {
      const exists = prev.some((w) => w.slug === incoming.slug);
      return exists
        ? prev.filter((w) => w.slug !== incoming.slug)
        : [...prev, incoming];
    });
  }, []);

  const isWishlisted = useCallback(
    (slug: string) => wishlist.some((w) => w.slug === slug),
    [wishlist],
  );

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const totalAmount = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (item.basePrice + item.lensPrice) * item.quantity,
        0,
      ),
    [items],
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      totalAmount,
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      repeatItem,
      updateQuantity,
      clearCart,
      wishlist,
      isWishlistOpen,
      openWishlist,
      closeWishlist,
      toggleWishlist,
      isWishlisted,
    }),
    [
      items,
      totalCount,
      totalAmount,
      isCartOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      repeatItem,
      updateQuantity,
      clearCart,
      wishlist,
      isWishlistOpen,
      openWishlist,
      closeWishlist,
      toggleWishlist,
      isWishlisted,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
