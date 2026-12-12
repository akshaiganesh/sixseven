"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { ALL_UK_SIZES, type SneakerProduct } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { animateFlyToCart } from "@/components/cart/flyToCart";

interface ProductDetailActionsProps {
  product: SneakerProduct;
}

export function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const defaultSize = product.sizesUk.includes(8)
    ? 8
    : (product.sizesUk[0] ?? 8);
  const [selectedSize, setSelectedSize] = useState<number>(defaultSize);
  const [atcAdded, setAtcAdded] = useState(false);

  const atcButtonRef = useRef<HTMLButtonElement | null>(null);
  const atcTimerRef = useRef<number | null>(null);

  const router = useRouter();
  const {
    hydrated,
    isWishlisted,
    toggleWishlist,
    addToCart,
    openCartDrawer,
    triggerCartBump,
    prepareWhatsAppEnquiry,
  } = useStore();

  const wishlisted = hydrated && isWishlisted(product.slug);

  useEffect(() => {
    return () => {
      if (atcTimerRef.current !== null) {
        window.clearTimeout(atcTimerRef.current);
      }
    };
  }, []);

  function handleWhatsAppOrder() {
    prepareWhatsAppEnquiry([
      {
        name: product.name,
        brand: product.brand,
        sizeUk: selectedSize,
        quantity: 1,
        priceInr: product.priceInr,
      },
    ]);
    router.push("/order-success");
  }

  function handleAddToCart() {
    if (!product.inStock) return;
    addToCart(product.slug, selectedSize, 1);

    if (atcTimerRef.current !== null) {
      window.clearTimeout(atcTimerRef.current);
    }
    setAtcAdded(true);
    atcTimerRef.current = window.setTimeout(() => {
      setAtcAdded(false);
      atcTimerRef.current = null;
    }, 2010);

    animateFlyToCart(atcButtonRef.current, () => {
      triggerCartBump();
      openCartDrawer();
    });
  }

  return (
    <div className="mt-6">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
            SIZE (UK)
          </span>
          <span className="font-mono text-[11px] uppercase text-ink-muted tabular-nums">
            SELECTED: UK {selectedSize}
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-7 gap-1.5">
          {ALL_UK_SIZES.map((size) => {
            const isAvailable = product.sizesUk.includes(size);
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                disabled={!isAvailable}
                onClick={() => {
                  setSelectedSize(size);
                  setAtcAdded(false);
                }}
                aria-pressed={isSelected}
                className={`h-10 rounded-[4px] border text-[12px] font-bold tabular-nums transition-colors duration-150 ${
                  !isAvailable
                    ? "cursor-not-allowed border-black/10 bg-surface text-ink-subtle line-through"
                    : isSelected
                      ? "border-ink bg-dark text-white"
                      : "border-black/25 bg-white text-ink hover:border-ink"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 space-y-2.5">
        <button
          ref={atcButtonRef}
          type="button"
          disabled={!product.inStock}
          onClick={handleAddToCart}
          className={`atc-button relative flex h-12 w-full items-center justify-center overflow-hidden rounded-[5px] px-6 text-[11.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 ${
            product.inStock
              ? "bg-dark hover:bg-black/75"
              : "cursor-not-allowed bg-[#c8c8c8] text-black/60"
          } ${atcAdded ? "atc-added" : ""}`}
        >
          {product.inStock ? (
            <>
              <span className="atc-text-default inline-flex items-center justify-center gap-2">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M16.608 9.421V6.906H3.392v8.016c0 .567.224 1.112.624 1.513.4.402.941.627 1.506.627H8.63M8.818 3h2.333c.618 0 1.212.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.344c0-.622.246-1.218.683-1.658A2.33 2.33 0 0 1 8.82 3"
                  />
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.5"
                    d="M14.608 12.563v5m2.5-2.5h-5"
                  />
                </svg>
                <span>ADD TO CART · UK {selectedSize}</span>
              </span>

              <span aria-hidden="true" className="atc-text-added">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[18px] w-[18px] shrink-0"
                >
                  <path
                    d="M4.75439 10.7485L7.68601 14.5888C7.79288 14.7288 7.84632 14.7988 7.91174 14.8242C7.96907 14.8466 8.03262 14.8469 8.09022 14.8253C8.15596 14.8007 8.21026 14.7314 8.31886 14.5927L15.2475 5.74658"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>ADDED</span>
              </span>
            </>
          ) : (
            <span>SOLD OUT · RESTOCK ENQUIRY VIA WHATSAPP</span>
          )}
        </button>

        <button
          type="button"
          onClick={handleWhatsAppOrder}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[5px] border border-border-strong bg-white px-6 text-[11.5px] font-bold uppercase tracking-[0.06em] text-ink transition-colors duration-150 hover:border-ink hover:bg-dark hover:text-white"
        >
          <WhatsAppIcon className="h-[16px] w-[16px]" />
          <span>
            {product.inStock ? "ORDER ON WHATSAPP" : "ENQUIRE AVAILABILITY ON WHATSAPP"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-pressed={wishlisted}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[5px] border border-black/20 bg-bg px-6 text-[11.5px] font-bold uppercase tracking-[0.06em] text-ink transition-colors duration-150 hover:border-ink"
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted ? "fill-black text-black" : "text-ink"
            }`}
            aria-hidden="true"
          />
          <span>{wishlisted ? "SAVED IN WISHLIST" : "ADD TO WISHLIST"}</span>
        </button>

        <div className="flex items-center justify-end pt-1">
          <Link
            href="/cart"
            className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            VIEW FULL CART →
          </Link>
        </div>
      </div>
    </div>
  );
}
