"use client";

import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

const DEMO_ANGLES = [
  "Side Profile",
  "Three-Quarter",
  "Top Down",
  "Outsole",
] as const;

interface ProductGalleryProps {
  productName: string;
}

export function ProductGallery({ productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <div className="space-y-3">
      <div
        role="region"
        aria-label={`${productName} image gallery`}
        className="flex aspect-square w-full flex-col items-center justify-center gap-2 bg-surface p-8 text-center"
      >
        <ImageIcon
          className="h-8 w-8 text-ink-subtle"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-ink-subtle">
          {DEMO_ANGLES[selectedIndex]} — Image pending
        </span>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {DEMO_ANGLES.map((angle, index) => {
          const isSelected = index === selectedIndex;
          return (
            <button
              key={angle}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`View ${angle}`}
              aria-pressed={isSelected}
              className={`flex aspect-square flex-col items-center justify-center gap-1 border bg-surface p-2 text-center transition-colors duration-150 ${
                isSelected
                  ? "border-ink"
                  : "border-border hover:border-border-strong"
              }`}
            >
              <ImageIcon
                className="h-4 w-4 text-ink-subtle"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="text-[10px] font-medium text-ink-muted">
                {angle}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
