"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Eye, Heart, ShoppingBag, X } from "lucide-react";
import { formatInrPrice, type SneakerProduct } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { SneakerMedia } from "@/components/ui/SneakerMedia";
import { animateFlyToCart } from "@/components/cart/flyToCart";

interface ProductCardProps {
  product: SneakerProduct;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const {
    hydrated,
    isWishlisted,
    toggleWishlist,
    openQuickView,
    addToCart,
    openCartDrawer,
    triggerCartBump,
  } = useStore();
  const wishlisted = hydrated && isWishlisted(product.slug);

  const [sizePickerOpen, setSizePickerOpen] = useState(false);
  const [quickAddedSize, setQuickAddedSize] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function handleQuickAddSize(
    sizeUk: number,
    buttonEl: HTMLButtonElement | null,
  ) {
    addToCart(product.slug, sizeUk, 1);
    setQuickAddedSize(sizeUk);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    animateFlyToCart(buttonEl, () => {
      triggerCartBump();
      openCartDrawer();
    });

    timerRef.current = window.setTimeout(() => {
      setQuickAddedSize(null);
      setSizePickerOpen(false);
      timerRef.current = null;
    }, 620);
  }

  return (
    <div className="group relative">
      {/* 1:1 borderless studio media frame */}
      <div className="relative aspect-square w-full overflow-hidden rounded-none bg-[#F6F6F6]">
        <Link
          href={`/sneakers/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <SneakerMedia
            src={product.image}
            alt={product.name}
            slug={product.slug}
            brand={product.brand}
            objectPosition={product.imageObjectPosition}
            compact={compact}
            meta={product.sku}
          />
        </Link>

        {/* Subtle status pill */}
        {!product.inStock ? (
          <span className="pointer-events-none absolute left-2.5 top-2.5 bg-white/90 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-ink-muted backdrop-blur-sm">
            SOLD OUT
          </span>
        ) : (
          product.isNewArrival &&
          !compact && (
            <span className="pointer-events-none absolute left-2.5 top-2.5 bg-dark/90 px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.06em] text-white backdrop-blur-sm">
              NEW
            </span>
          )
        )}

        {/* Top-right borderless utility pills */}
        {!compact && (
          <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5 transition-opacity duration-200 lg:opacity-0 lg:group-focus-within:opacity-100 lg:group-hover:opacity-100">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleWishlist(product.slug);
              }}
              aria-label={
                wishlisted
                  ? `Remove ${product.name} from wishlist`
                  : `Add ${product.name} to wishlist`
              }
              aria-pressed={wishlisted}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-ink shadow-[0_2px_10px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-transform duration-150 hover:scale-105"
            >
              <Heart
                className={`h-3.5 w-3.5 ${
                  wishlisted ? "fill-ink text-ink" : "text-ink"
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                openQuickView(product.slug);
              }}
              aria-label={`Quick view ${product.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-ink shadow-[0_2px_10px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-transform duration-150 hover:scale-105"
            >
              <Eye className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Bottom borderless Quick Add */}
        {!compact && product.inStock && !sizePickerOpen && (
          <div className="absolute inset-x-2.5 bottom-2.5 transition-all duration-200 lg:translate-y-1.5 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSizePickerOpen(true);
              }}
              aria-label={`Quick add ${product.name}`}
              className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-white/95 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink shadow-[0_4px_16px_rgba(0,0,0,0.1)] backdrop-blur-sm transition-colors hover:bg-dark hover:text-white"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Quick Add</span>
            </button>
          </div>
        )}

        {/* Inline UK Size Picker */}
        {!compact && product.inStock && sizePickerOpen && (
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute inset-x-2.5 bottom-2.5 z-20 bg-white p-3 shadow-[0_14px_36px_rgba(10,10,10,0.14)]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink">
                SELECT UK SIZE
              </span>
              <button
                type="button"
                onClick={() => setSizePickerOpen(false)}
                aria-label="Close quick size picker"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-2 grid grid-cols-4 gap-1.5">
              {product.sizesUk.map((size) => {
                const added = quickAddedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => handleQuickAddSize(size, e.currentTarget)}
                    className={`inline-flex h-7 items-center justify-center rounded-full font-mono text-[10.5px] font-medium tabular-nums transition-colors ${
                      added
                        ? "bg-dark text-white"
                        : "bg-[#F5F5F5] text-ink hover:bg-dark hover:text-white"
                    }`}
                  >
                    {added ? (
                      <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                    ) : (
                      `UK ${size}`
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Borderless metadata */}
      <Link
        href={`/sneakers/${product.slug}`}
        className="mt-3 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <div className="flex items-baseline justify-between gap-2">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-muted">
            {product.brand}
          </span>
          <span
            className={`font-mono font-semibold text-ink tabular-nums ${
              compact ? "text-[11px]" : "text-[13px]"
            }`}
          >
            {formatInrPrice(product.priceInr)}
          </span>
        </div>

        <h3
          className={`mt-1 font-medium tracking-[-0.015em] text-ink group-hover:underline group-hover:underline-offset-2 ${
            compact ? "truncate text-[12px]" : "text-[14.5px] leading-snug"
          }`}
        >
          {product.name}
        </h3>

        {!compact && (
          <p className="mt-0.5 truncate text-[12px] text-ink-subtle">
            {product.colourway}
          </p>
        )}
      </Link>
    </div>
  );
}
