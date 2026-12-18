import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/storefront";

export type CartLine = { productSlug: string; size: string; quantity: number };

type StorefrontValue = {
  cart: CartLine[];
  wishlist: string[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  removeFromCart: (productSlug: string, size: string) => void;
  setCartQuantity: (productSlug: string, size: string, quantity: number) => void;
  toggleWishlist: (productSlug: string) => void;
};

const StorefrontContext = createContext<StorefrontValue | null>(null);

function readCart(): CartLine[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem("auritva-cart") ?? "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter(
      (line): line is CartLine =>
        typeof line === "object" &&
        line !== null &&
        "productSlug" in line &&
        typeof line.productSlug === "string" &&
        "size" in line &&
        typeof line.size === "string" &&
        "quantity" in line &&
        typeof line.quantity === "number" &&
        line.quantity > 0,
    );
  } catch {
    return [];
  }
}

function readWishlist(): string[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem("auritva-wishlist") ?? "[]");
    return Array.isArray(stored) ? stored.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(readCart());
    setWishlist(readWishlist());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem("auritva-cart", JSON.stringify(cart));
    window.localStorage.setItem("auritva-wishlist", JSON.stringify(wishlist));
  }, [cart, hydrated, wishlist]);

  const addToCart = useCallback((product: Product, size: string, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((line) => line.productSlug === product.slug && line.size === size);
      if (existing) {
        return current.map((line) =>
          line.productSlug === product.slug && line.size === size
            ? { ...line, quantity: line.quantity + quantity }
            : line,
        );
      }
      return [...current, { productSlug: product.slug, size, quantity }];
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productSlug: string, size: string) => {
    setCart((current) => current.filter((line) => line.productSlug !== productSlug || line.size !== size));
  }, []);

  const setCartQuantity = useCallback((productSlug: string, size: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productSlug, size);
      return;
    }
    setCart((current) =>
      current.map((line) =>
        line.productSlug === productSlug && line.size === size ? { ...line, quantity } : line,
      ),
    );
  }, [removeFromCart]);

  const toggleWishlist = useCallback((productSlug: string) => {
    setWishlist((current) =>
      current.includes(productSlug)
        ? current.filter((slug) => slug !== productSlug)
        : [...current, productSlug],
    );
  }, []);

  const value = useMemo(
    () => ({ cart, wishlist, cartOpen, setCartOpen, addToCart, removeFromCart, setCartQuantity, toggleWishlist }),
    [addToCart, cart, cartOpen, removeFromCart, setCartQuantity, toggleWishlist, wishlist],
  );

  return <StorefrontContext.Provider value={value}>{children}</StorefrontContext.Provider>;
}

export function useStorefront(): StorefrontValue {
  const value = useContext(StorefrontContext);
  if (!value) throw new Error("useStorefront must be used within StorefrontProvider");
  return value;
}