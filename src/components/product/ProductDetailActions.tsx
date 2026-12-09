"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { ALL_UK_SIZES, type SneakerProduct } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface ProductDetailActionsProps {
  product: SneakerProduct;
}

export function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const defaultSize = product.sizesUk.includes(8)
    ? 8
    : (product.sizesUk[0] ?? 8);
  const [selectedSize, setSelectedSize] = useState<number>(defaultSize);
  const [addedJustNow, setAddedJustNow] = useState(false);

  const router = useRouter();
  const {
    hydrated,
    isWishlisted,
    toggleWishlist,
    addToCart,
    prepareWhatsAppEnquiry,
  } = useStore();

  const wishlisted = hydrated && isWishlisted(product.slug);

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
    addToCart(product.slug, selectedSize, 1);
    setAddedJustNow(true);
  }

  return (
    <div className="mt-6">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-bold text-ink">Size (UK)</span>
          <span className="text-[12px] text-ink-muted tabular-nums">
            Selected: UK {selectedSize}
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-7 gap-2">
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
                  setAddedJustNow(false);
                }}
                aria-pressed={isSelected}
                className={`h-10 rounded-[6px] border text-[13px] font-bold tabular-nums transition-colors duration-150 ${
                  !isAvailable
                    ? "cursor-not-allowed border-border bg-surface-subtle text-ink-subtle line-through"
                    : isSelected
                      ? "border-ink bg-ink text-white"
                      : "border-border-strong bg-bg text-ink hover:border-ink"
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
          type="button"
          onClick={handleWhatsAppOrder}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-dark px-6 text-[13px] font-bold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#1F1F1F]"
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" />
          <span>ORDER ON WHATSAPP</span>
        </button>

        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-pressed={wishlisted}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[8px] border border-border-strong bg-bg px-6 text-[12.5px] font-bold uppercase tracking-[0.04em] text-ink transition-colors duration-150 hover:border-ink"
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted ? "fill-accent text-accent" : "text-ink"
            }`}
            aria-hidden="true"
          />
          <span>{wishlisted ? "SAVED IN WISHLIST" : "ADD TO WISHLIST"}</span>
        </button>

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink underline underline-offset-4 hover:text-ink-muted"
          >
            {addedJustNow ? (
              <>
                <Check className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                <span>Added UK {selectedSize} to Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add UK {selectedSize} to Cart</span>
              </>
            )}
          </button>

          <Link
            href="/cart"
            className="text-[12.5px] font-semibold text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            View Cart →
          </Link>
        </div>
      </div>
    </div>
  );
}
