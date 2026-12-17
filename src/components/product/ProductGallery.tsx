"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Heart, Maximize2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SneakerMedia } from "@/components/ui/SneakerMedia";

interface ProductGalleryProps {
  slug: string;
  productName: string;
  brand: string;
  sku: string;
  inStock: boolean;
  images?: string[];
  objectPosition?: string;
}

const FALLBACK_LABELS = ["Profile", "Detail", "Pair"];

export function ProductGallery({
  slug,
  productName,
  brand,
  sku,
  inStock,
  images = [],
  objectPosition = "50% 50%",
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const { hydrated, isWishlisted, toggleWishlist } = useStore();
  const wishlisted = hydrated && isWishlisted(slug);

  const hasPhotos = images.length > 0;
  const activeSrc = hasPhotos ? images[selectedIndex] ?? images[0] : undefined;

  useEffect(() => {
    if (!zoomOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setZoomOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen]);

  return (
    <>
      <div className="space-y-3">
        {/* Borderless 1:1 studio stage */}
        <div
          role="region"
          aria-label={`${productName} gallery`}
          className="relative aspect-square w-full overflow-hidden bg-[#F6F6F6]"
        >
          <SneakerMedia
            src={activeSrc}
            alt={`${productName} — view ${selectedIndex + 1}`}
            slug={slug}
            brand={brand}
            objectPosition={objectPosition}
            meta={sku}
            zoomOnHover={false}
          />

          {!inStock && (
            <span className="pointer-events-none absolute left-4 top-4 bg-white/90 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-ink-muted backdrop-blur-sm">
              SOLD OUT
            </span>
          )}

          <div className="absolute right-4 top-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleWishlist(slug)}
              aria-label={
                wishlisted
                  ? `Remove ${productName} from wishlist`
                  : `Add ${productName} to wishlist`
              }
              aria-pressed={wishlisted}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-ink shadow-[0_2px_10px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-transform hover:scale-105"
            >
              <Heart
                className={`h-4 w-4 ${
                  wishlisted ? "fill-ink text-ink" : "text-ink"
                }`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label={`Expand ${productName} view`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-ink shadow-[0_2px_10px_rgba(0,0,0,0.08)] backdrop-blur-sm transition-transform hover:scale-105"
            >
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Multi-angle thumbnails (shown when >1 photo or placeholder views) */}
        {(images.length > 1 || !hasPhotos) && (
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {(hasPhotos ? images : FALLBACK_LABELS).map((entry, index) => {
              const isSelected = index === selectedIndex;
              return (
                <button
                  key={`${entry}-${index}`}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`View angle ${index + 1}`}
                  aria-current={isSelected ? "true" : undefined}
                  className={`relative aspect-square overflow-hidden bg-[#F6F6F6] transition-opacity ${
                    isSelected
                      ? "opacity-100 ring-2 ring-ink ring-offset-2"
                      : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <SneakerMedia
                    src={hasPhotos ? entry : undefined}
                    alt={`${productName} thumbnail ${index + 1}`}
                    slug={slug}
                    brand={brand}
                    objectPosition={objectPosition}
                    compact
                    zoomOnHover={false}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {zoomOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} enlarged view`}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-dark/65 p-4 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-square w-full max-w-[680px] overflow-hidden bg-[#F6F6F6] shadow-[0_24px_64px_rgba(0,0,0,0.28)]"
            >
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close enlarged view"
                className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:bg-dark hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <SneakerMedia
                src={activeSrc}
                alt={`${productName} enlarged view`}
                slug={slug}
                brand={brand}
                objectPosition={objectPosition}
                meta={sku}
                zoomOnHover={false}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
