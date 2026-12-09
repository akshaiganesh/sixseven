"use client";

import { useState } from "react";
import { Heart, Maximize2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import {
  SneakerPlaceholder,
  type SneakerAngle,
} from "@/components/ui/SneakerPlaceholder";

const GALLERY_ANGLES: { angle: SneakerAngle; label: string }[] = [
  { angle: "side", label: "Side Profile" },
  { angle: "pair", label: "Pair View" },
  { angle: "sole", label: "Outsole" },
  { angle: "heel", label: "Heel Profile" },
  { angle: "detail", label: "Upper Detail" },
];

interface ProductGalleryProps {
  slug: string;
  productName: string;
}

export function ProductGallery({ slug, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const { hydrated, isWishlisted, toggleWishlist } = useStore();
  const wishlisted = hydrated && isWishlisted(slug);
  const active = GALLERY_ANGLES[selectedIndex];

  return (
    <>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[76px_minmax(0,1fr)] xl:grid-cols-[84px_minmax(0,1fr)]">
        {/* Thumbnail strip: horizontal below on mobile, vertical left on desktop */}
        <div className="order-2 grid grid-cols-5 gap-2.5 lg:order-1 lg:flex lg:flex-col">
          {GALLERY_ANGLES.map((item, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={item.angle}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View ${item.label}`}
                aria-pressed={isSelected}
                className={`aspect-square w-full overflow-hidden rounded-[6px] bg-card p-1.5 transition-colors duration-150 ${
                  isSelected
                    ? "border-2 border-accent"
                    : "border border-border hover:border-border-strong"
                }`}
              >
                <SneakerPlaceholder angle={item.angle} compact />
              </button>
            );
          })}
        </div>

        {/* Main stage */}
        <div
          role="region"
          aria-label={`${productName} gallery`}
          className="relative order-1 aspect-square w-full overflow-hidden rounded-[8px] bg-stage lg:order-2"
        >
          <SneakerPlaceholder
            angle={active.angle}
            label={`${active.label} · DEMO PLACEHOLDER`}
          />

          <button
            type="button"
            onClick={() => toggleWishlist(slug)}
            aria-label={
              wishlisted
                ? `Remove ${productName} from wishlist`
                : `Add ${productName} to wishlist`
            }
            aria-pressed={wishlisted}
            className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors duration-150 hover:bg-white/80"
          >
            <Heart
              className={`h-[22px] w-[22px] ${
                wishlisted ? "fill-accent text-accent" : "text-ink"
              }`}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={`Expand ${productName} view`}
            className="absolute bottom-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-[6px] border border-border bg-bg text-ink transition-colors duration-150 hover:border-ink"
          >
            <Maximize2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} expanded view`}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[8px] bg-stage p-6"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close expanded view"
              className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-border bg-bg text-ink hover:border-ink"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="aspect-square w-full">
              <SneakerPlaceholder
                angle={active.angle}
                label={`${productName} — ${active.label} · DEMO`}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
