"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { ALL_UK_SIZES } from "@/data/demo-sneakers";

interface ProductDetailActionsProps {
  productName: string;
  availableSizesUk: number[];
}

export function ProductDetailActions({
  productName,
  availableSizesUk,
}: ProductDetailActionsProps) {
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  return (
    <div className="mt-6 space-y-5">
      <div>
        <div className="flex items-center justify-between">
          <span className="text-[13px] font-semibold text-ink">
            Select Size (UK)
          </span>
          {selectedSize !== null && (
            <span className="text-[12px] font-medium text-ink-muted tabular-nums">
              Selected: UK {selectedSize}
            </span>
          )}
        </div>

        <div className="mt-2.5 grid grid-cols-4 gap-2">
          {ALL_UK_SIZES.map((size) => {
            const isAvailable = availableSizesUk.includes(size);
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                disabled={!isAvailable}
                onClick={() => setSelectedSize(size)}
                aria-pressed={isSelected}
                className={`h-11 rounded-[4px] border text-[13px] font-medium tabular-nums transition-colors duration-150 ${
                  !isAvailable
                    ? "cursor-not-allowed border-border bg-surface-subtle text-ink-subtle line-through"
                    : isSelected
                      ? "border-ink bg-ink text-white"
                      : "border-border-strong bg-bg text-ink hover:border-ink"
                }`}
              >
                UK {size}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className="flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-[6px] border border-border-strong bg-surface-subtle px-6 text-[13px] font-semibold text-ink-muted"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp Ordering Unavailable (Store Number Pending)</span>
        </button>

        <p className="text-[12px] leading-relaxed text-ink-subtle">
          Direct WhatsApp ordering for {productName}
          {selectedSize !== null ? ` (UK ${selectedSize})` : ""} will be enabled
          once the store owner provides the official WhatsApp Business number.
        </p>
      </div>
    </div>
  );
}
