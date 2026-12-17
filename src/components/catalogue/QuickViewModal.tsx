"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ArrowUpRight, Check, ShoppingBag, X } from "lucide-react";
import {
  ALL_UK_SIZES,
  formatInrPrice,
  getSneakerBySlug,
} from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { SneakerMedia } from "@/components/ui/SneakerMedia";
import { animateFlyToCart } from "@/components/cart/flyToCart";

export function QuickViewModal() {
  const {
    quickViewSlug,
    closeQuickView,
    addToCart,
    openCartDrawer,
    triggerCartBump,
  } = useStore();

  const product = quickViewSlug ? getSneakerBySlug(quickViewSlug) : undefined;
  const [selectedSize, setSelectedSize] = useState<number>(8);
  const [atcAdded, setAtcAdded] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!quickViewSlug) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeQuickView();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [quickViewSlug, closeQuickView]);

  if (!product || typeof document === "undefined") return null;

  const activeSize = product.sizesUk.includes(selectedSize)
    ? selectedSize
    : (product.sizesUk[0] ?? 8);

  function handleQuickAdd() {
    if (!product || !product.inStock) return;
    addToCart(product.slug, activeSize, 1);
    setAtcAdded(true);
    animateFlyToCart(btnRef.current, () => {
      triggerCartBump();
      closeQuickView();
      openCartDrawer();
      setAtcAdded(false);
    });
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
      onClick={closeQuickView}
      className="fixed inset-0 z-[75] flex items-center justify-center bg-dark/45 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="editorial-fade-up relative grid w-full max-w-[780px] grid-cols-1 gap-7 bg-white p-6 shadow-[0_24px_64px_rgba(10,10,10,0.18)] md:grid-cols-2 md:p-8"
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F5] text-ink transition-colors hover:bg-dark hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="aspect-square w-full overflow-hidden bg-[#F6F6F6]">
          <SneakerMedia
            src={product.image}
            alt={product.name}
            slug={product.slug}
            brand={product.brand}
            objectPosition={product.imageObjectPosition}
            meta={product.sku}
            zoomOnHover={false}
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
              {product.brand} · {product.category}
            </p>
            <h2 className="mt-1.5 text-[24px] font-semibold tracking-[-0.025em] text-ink">
              {product.name}
            </h2>
            <p className="mt-0.5 text-[13.5px] text-ink-muted">
              {product.colourway}
            </p>
            <p className="mt-3 font-mono text-[18px] font-semibold text-ink tabular-nums">
              {formatInrPrice(product.priceInr)}
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted">
              {product.description}
            </p>

            <div className="mt-6">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="font-semibold text-ink">Size (UK)</span>
                <span className="font-mono text-ink-muted tabular-nums">
                  UK {activeSize}
                </span>
              </div>

              <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                {ALL_UK_SIZES.map((sz) => {
                  const available = product.sizesUk.includes(sz);
                  const chosen = activeSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={!available}
                      onClick={() => setSelectedSize(sz)}
                      aria-pressed={chosen}
                      className={`h-9 rounded-full font-mono text-[12px] font-medium tabular-nums transition-colors ${
                        !available
                          ? "ck-size-unavailable cursor-not-allowed bg-[#F6F6F6] text-ink-subtle/60"
                          : chosen
                            ? "bg-dark text-white"
                            : "bg-[#F5F5F5] text-ink hover:bg-[#E7E7E7]"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              ref={btnRef}
              type="button"
              disabled={!product.inStock}
              onClick={handleQuickAdd}
              className={`atc-button relative flex h-11 w-full items-center justify-center overflow-hidden rounded-full px-5 text-[13px] font-semibold text-white transition-colors ${
                product.inStock
                  ? "bg-dark hover:bg-accent-hover"
                  : "cursor-not-allowed bg-[#E5E5E5] text-ink-muted"
              } ${atcAdded ? "atc-added" : ""}`}
            >
              {product.inStock ? (
                <>
                  <span className="atc-text-default inline-flex items-center gap-2">
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Bag · UK {activeSize}</span>
                  </span>
                  <span aria-hidden="true" className="atc-text-added">
                    <Check className="h-4 w-4" />
                    <span>Added</span>
                  </span>
                </>
              ) : (
                <span>Sold Out</span>
              )}
            </button>

            <Link
              href={`/sneakers/${product.slug}`}
              onClick={closeQuickView}
              className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-[#F5F5F5] text-[13px] font-semibold text-ink transition-colors hover:bg-[#EAEAEA]"
            >
              <span>View Full Pair Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
