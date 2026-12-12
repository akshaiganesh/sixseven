"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Heart, ShoppingBag, X } from "lucide-react";
import { formatInrPrice, type SneakerProduct } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";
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
    }, 650);
  }

  return (
    <div className="editorial-fade-up group relative transition-transform duration-200 ease-out hover:-translate-y-0.5">
      <div className="relative aspect-square w-full overflow-hidden rounded-none bg-card">
        <Link
          href={`/sneakers/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {/* Primary view */}
          <div className="h-full w-full transition-opacity duration-250 ease-out group-hover:opacity-0">
            <SneakerPlaceholder angle="side" compact={compact} />
          </div>

          {/* Secondary angle crossfade on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-250 ease-out group-hover:opacity-100"
          >
            <SneakerPlaceholder angle="pair" compact={compact} />
          </div>
        </Link>

        {/* Top-left stock / new arrival badge */}
        {!product.inStock ? (
          <span className="pointer-events-none absolute left-2 top-2 border border-black/15 bg-bg px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-border-strong">
            SOLD OUT
          </span>
        ) : (
          product.isNewArrival &&
          !compact && (
            <span className="pointer-events-none absolute left-2 top-2 bg-dark px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-white">
              NEW
            </span>
          )
        )}

        {/* Top-right monochrome wishlist toggle */}
        {!compact && (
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
            className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors duration-150 hover:bg-bg"
          >
            <Heart
              className={`h-[17px] w-[17px] ${
                wishlisted ? "fill-black text-black" : "text-ink"
              }`}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </button>
        )}

        {/* Dankies-style bottom-right Quick-Add bag trigger */}
        {!compact && product.inStock && !sizePickerOpen && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setSizePickerOpen(true);
            }}
            aria-label={`Quick add ${product.name}`}
            className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-black/15 bg-bg/95 text-ink transition-all duration-150 hover:border-ink hover:bg-dark hover:text-white lg:translate-y-1.5 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          </button>
        )}

        {/* Compact inline UK size picker overlay */}
        {!compact && product.inStock && sizePickerOpen && (
          <div
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            className="absolute inset-x-0 bottom-0 z-20 border-t border-black/15 bg-white/95 p-2.5 backdrop-blur-md"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[9.5px] font-bold uppercase tracking-[0.08em] text-ink">
                SELECT UK SIZE
              </span>
              <button
                type="button"
                onClick={() => setSizePickerOpen(false)}
                aria-label="Close quick size picker"
                className="inline-flex h-5 w-5 items-center justify-center text-ink-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-1.5 grid grid-cols-4 gap-1">
              {product.sizesUk.map((size) => {
                const added = quickAddedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => handleQuickAddSize(size, e.currentTarget)}
                    className={`inline-flex h-7 items-center justify-center rounded-[3px] border text-[10px] font-bold uppercase tabular-nums transition-colors duration-150 ${
                      added
                        ? "border-black bg-dark text-white"
                        : "border-black/20 bg-bg text-ink hover:border-black hover:bg-dark hover:text-white"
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

      {/* Flush-left monochrome product metadata */}
      <Link
        href={`/sneakers/${product.slug}`}
        className="mt-2 block px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <h3
          className={`font-bold uppercase tracking-[0.03em] text-ink group-hover:underline group-hover:underline-offset-2 ${
            compact ? "truncate text-[10px]" : "text-[11px] leading-snug"
          }`}
        >
          {product.name}
        </h3>
        {!compact && (
          <p className="mt-0.5 text-[10.5px] uppercase tracking-[0.04em] text-ink-subtle">
            {product.brand} · {product.subtitle}
          </p>
        )}
        <p
          className={`mt-1 font-bold text-ink tabular-nums ${
            compact ? "text-[10.5px]" : "text-[11.5px]"
          }`}
        >
          {formatInrPrice(product.priceInr)}
        </p>
      </Link>
    </div>
  );
}
