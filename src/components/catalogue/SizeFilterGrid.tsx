"use client";

import { ALL_UK_SIZES } from "@/data/demo-sneakers";

interface SizeFilterGridProps {
  selectedSizes: number[];
  onToggleSize: (size: number) => void;
}

export function SizeFilterGrid({
  selectedSizes,
  onToggleSize,
}: SizeFilterGridProps) {
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {ALL_UK_SIZES.map((size) => {
        const isSelected = selectedSizes.includes(size);
        return (
          <button
            key={size}
            type="button"
            onClick={() => onToggleSize(size)}
            aria-pressed={isSelected}
            className={`h-8 rounded-[5px] border text-[12px] font-semibold tabular-nums transition-colors duration-150 ${
              isSelected
                ? "border-ink bg-ink text-white"
                : "border-border-strong bg-bg text-ink hover:border-ink"
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
