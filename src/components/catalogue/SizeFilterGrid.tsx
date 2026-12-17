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
            className={`h-8 rounded-full text-[12px] font-semibold tabular-nums transition-colors duration-150 ${
              isSelected
                ? "bg-ink text-white"
                : "bg-[#F5F5F5] text-ink hover:bg-[#E7E7E7]"
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
