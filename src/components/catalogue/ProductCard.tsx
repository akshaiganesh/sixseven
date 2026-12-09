"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { formatInrPrice, type SneakerProduct } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";

interface ProductCardProps {
  product: SneakerProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { hydrated, isWishlisted, toggleWishlist } = useStore();
  const wishlisted = hydrated && isWishlisted(product.slug);

  return (
    <div className="group relative">
      <div className="relative aspect-square w-full overflow-hidden rounded-[8px] bg-card transition-colors duration-150 group-hover:bg-[#ECECEC]">
        <Link
          href={`/sneakers/${product.slug}`}
          aria-label={`View ${product.name}`}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <SneakerPlaceholder angle="side" />
        </Link>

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
          className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors duration-150 hover:bg-white/80"
        >
          <Heart
            className={`h-[18px] w-[18px] ${
              wishlisted ? "fill-accent text-accent" : "text-ink"
            }`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      </div>

      <Link
        href={`/sneakers/${product.slug}`}
        className="mt-2.5 block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        <h3 className="text-[13.5px] font-bold leading-snug text-ink group-hover:underline group-hover:underline-offset-2">
          {product.shortTitle}
        </h3>
        <p className="text-[13px] leading-snug text-ink-muted">
          {product.subtitle}
        </p>
        <p className="mt-1 text-[14px] font-extrabold text-ink tabular-nums">
          {formatInrPrice(product.priceInr)}
        </p>
      </Link>
    </div>
  );
}
