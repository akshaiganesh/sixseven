"use client";

import { useEffect } from "react";
import { DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/catalogue/ProductCard";

interface RecentlyViewedStripProps {
  currentSlug: string;
}

export function RecentlyViewedStrip({ currentSlug }: RecentlyViewedStripProps) {
  const { hydrated, recentlyViewedSlugs, recordRecentlyViewed } = useStore();

  useEffect(() => {
    recordRecentlyViewed(currentSlug);
  }, [currentSlug, recordRecentlyViewed]);

  if (!hydrated) return null;

  const recentProducts = recentlyViewedSlugs
    .filter((slug) => slug !== currentSlug)
    .map((slug) => DEMO_SNEAKERS.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 4);

  if (recentProducts.length === 0) return null;

  return (
    <section
      aria-labelledby="recently-viewed-heading"
      className="mt-16 pt-10"
    >
      <div className="flex items-baseline justify-between gap-4">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
            SESSION HISTORY
          </p>
          <h2
            id="recently-viewed-heading"
            className="mt-1 text-[22px] font-semibold tracking-[-0.025em] text-ink"
          >
            Recently Viewed
          </h2>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-5">
        {recentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
