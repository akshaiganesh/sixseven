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
    <div className="grid grid-cols-3 gap-2">
      {ALL_UK_SIZES.map((size) => {
        const isSelected = selectedSizes.includes(size);
        return (
          <button
            key={size}
            type="button"
            onClick={() => onToggleSize(size)}
            aria-pressed={isSelected}
            className={`h-9 rounded-[4px] border text-[12px] font-medium tabular-nums transition-colors duration-150 ${
              isSelected
                ? "border-ink bg-ink text-white"
                : "border-border-strong bg-bg text-ink hover:border-ink"
            }`}
          >
            UK {size}
          </button>
        );
      })}
    </div>
  );
}
