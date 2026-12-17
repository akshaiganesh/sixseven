"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEMO_SNEAKERS,
  formatInrPrice,
  type SneakerProduct,
} from "@/data/demo-sneakers";

export interface CartItem {
  slug: string;
  sizeUk: number;
  quantity: number;
}

export interface CartLine {
  item: CartItem;
  product: SneakerProduct;
  lineTotalInr: number;
}

export interface EnquiryItem {
  name: string;
  brand: string;
  sizeUk: number;
  quantity: number;
  priceInr: number;
}

export interface WhatsAppEnquiry {
  items: EnquiryItem[];
  totalInr: number;
  message: string;
}

interface StoreContextValue {
  hydrated: boolean;
  cartItems: CartItem[];
  cartLines: CartLine[];
  totalCartCount: number;
  subtotalInr: number;
  wishlistSlugs: string[];
  recentlyViewedSlugs: string[];
  lastEnquiry: WhatsAppEnquiry | null;
  cartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  quickViewSlug: string | null;
  openQuickView: (slug: string) => void;
  closeQuickView: () => void;
  cartBumpSeq: number;
  triggerCartBump: () => void;
  addToCart: (slug: string, sizeUk: number, quantity?: number) => void;
  updateQuantity: (slug: string, sizeUk: number, quantity: number) => void;
  removeFromCart: (slug: string, sizeUk: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  recordRecentlyViewed: (slug: string) => void;
  prepareWhatsAppEnquiry: (items: EnquiryItem[]) => WhatsAppEnquiry;
}

const CART_STORAGE_KEY = "dankies_cart_v1";
const WISHLIST_STORAGE_KEY = "dankies_wishlist_v1";
const RECENT_STORAGE_KEY = "dankies_recent_v1";
const ENQUIRY_STORAGE_KEY = "dankies_enquiry_v1";

const INITIAL_DEMO_CART: CartItem[] = [
  { slug: "new-balance-abzorb-2000", sizeUk: 8, quantity: 1 },
  { slug: "converse-chuck-70-high-black", sizeUk: 9, quantity: 1 },
];

const StoreContext = createContext<StoreContextValue | null>(null);

export function getWhatsAppHref(message: string): string {
  const rawNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  const digits = rawNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  if (digits) {
    return `https://wa.me/${digits}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function buildWhatsAppMessage(items: EnquiryItem[]): string {
  const lines = items.map(
    (entry) =>
      `- ${entry.name} (${entry.brand}) | Size: UK ${entry.sizeUk} | Qty: ${entry.quantity} | ${formatInrPrice(entry.priceInr * entry.quantity)}`,
  );
  const total = items.reduce(
    (sum, entry) => sum + entry.priceInr * entry.quantity,
    0,
  );
  return [
    "Hello DANKIES, I would like to enquire about ordering:",
    ...lines,
    `Estimated Total: ${formatInrPrice(total)}`,
    "(Note: Demo website preview enquiry)",
  ].join("\n");
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistSlugs, setWishlistSlugs] = useState<string[]>([]);
  const [recentlyViewedSlugs, setRecentlyViewedSlugs] = useState<string[]>([]);
  const [lastEnquiry, setLastEnquiry] = useState<WhatsAppEnquiry | null>(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [quickViewSlug, setQuickViewSlug] = useState<string | null>(null);
  const [cartBumpSeq, setCartBumpSeq] = useState(0);

  const openCartDrawer = useCallback(() => setCartDrawerOpen(true), []);
  const closeCartDrawer = useCallback(() => setCartDrawerOpen(false), []);
  const openQuickView = useCallback((slug: string) => setQuickViewSlug(slug), []);
  const closeQuickView = useCallback(() => setQuickViewSlug(null), []);
  const triggerCartBump = useCallback(
    () => setCartBumpSeq((prev) => prev + 1),
    [],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart === null) {
          setCartItems(INITIAL_DEMO_CART);
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_CART));
        } else {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) {
            setCartItems(parsed);
          }
        }

        const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (savedWishlist) {
          const parsed = JSON.parse(savedWishlist);
          if (Array.isArray(parsed)) {
            setWishlistSlugs(parsed);
          }
        }

        const savedRecent = localStorage.getItem(RECENT_STORAGE_KEY);
        if (savedRecent) {
          const parsed = JSON.parse(savedRecent);
          if (Array.isArray(parsed)) {
            setRecentlyViewedSlugs(parsed);
          }
        }

        const savedEnquiry = sessionStorage.getItem(ENQUIRY_STORAGE_KEY);
        if (savedEnquiry) {
          const parsed = JSON.parse(savedEnquiry);
          if (parsed && Array.isArray(parsed.items)) {
            setLastEnquiry(parsed);
          }
        }
      } catch {
        setCartItems(INITIAL_DEMO_CART);
      }
      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const persistCart = useCallback((next: CartItem[]) => {
    setCartItems(next);
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  }, []);

  const addToCart = useCallback(
    (slug: string, sizeUk: number, quantity = 1) => {
      setCartItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.slug === slug && item.sizeUk === sizeUk,
        );
        let next: CartItem[];
        if (existingIndex >= 0) {
          next = prev.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        } else {
          next = [...prev, { slug, sizeUk, quantity }];
        }
        try {
          localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [],
  );

  const updateQuantity = useCallback(
    (slug: string, sizeUk: number, quantity: number) => {
      if (quantity <= 0) {
        persistCart(
          cartItems.filter(
            (item) => !(item.slug === slug && item.sizeUk === sizeUk),
          ),
        );
        return;
      }
      persistCart(
        cartItems.map((item) =>
          item.slug === slug && item.sizeUk === sizeUk
            ? { ...item, quantity }
            : item,
        ),
      );
    },
    [cartItems, persistCart],
  );

  const removeFromCart = useCallback(
    (slug: string, sizeUk: number) => {
      persistCart(
        cartItems.filter(
          (item) => !(item.slug === slug && item.sizeUk === sizeUk),
        ),
      );
    },
    [cartItems, persistCart],
  );

  const clearCart = useCallback(() => {
    persistCart([]);
  }, [persistCart]);

  const toggleWishlist = useCallback((slug: string) => {
    setWishlistSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const isWishlisted = useCallback(
    (slug: string) => wishlistSlugs.includes(slug),
    [wishlistSlugs],
  );

  const recordRecentlyViewed = useCallback((slug: string) => {
    setRecentlyViewedSlugs((prev) => {
      const filtered = prev.filter((s) => s !== slug);
      const next = [slug, ...filtered].slice(0, 6);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const prepareWhatsAppEnquiry = useCallback((items: EnquiryItem[]) => {
    const totalInr = items.reduce(
      (sum, entry) => sum + entry.priceInr * entry.quantity,
      0,
    );
    const enquiry: WhatsAppEnquiry = {
      items,
      totalInr,
      message: buildWhatsAppMessage(items),
    };
    setLastEnquiry(enquiry);
    try {
      sessionStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(enquiry));
    } catch {
      // ignore
    }
    return enquiry;
  }, []);

  const cartLines = useMemo<CartLine[]>(() => {
    return cartItems
      .map((item) => {
        const product = DEMO_SNEAKERS.find((s) => s.slug === item.slug);
        if (!product) return null;
        return {
          item,
          product,
          lineTotalInr: product.priceInr * item.quantity,
        };
      })
      .filter((line): line is CartLine => line !== null);
  }, [cartItems]);

  const totalCartCount = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.item.quantity, 0),
    [cartLines],
  );

  const subtotalInr = useMemo(
    () => cartLines.reduce((sum, line) => sum + line.lineTotalInr, 0),
    [cartLines],
  );

  const value: StoreContextValue = {
    hydrated,
    cartItems,
    cartLines,
    totalCartCount,
    subtotalInr,
    wishlistSlugs,
    recentlyViewedSlugs,
    lastEnquiry,
    cartDrawerOpen,
    openCartDrawer,
    closeCartDrawer,
    quickViewSlug,
    openQuickView,
    closeQuickView,
    cartBumpSeq,
    triggerCartBump,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    prepareWhatsAppEnquiry,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
