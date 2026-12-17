"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { ALL_BRANDS, DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";

export function BrandDiscoverySection() {
  const [expanded, setExpanded] = useState(true);

  const brandCards = useMemo(() => {
    return ALL_BRANDS.map((brand) => {
      const pairs = DEMO_SNEAKERS.filter((s) => s.brand === brand);
      const models = pairs
        .slice(0, 2)
        .map((p) => p.shortTitle)
        .join(" · ");
      return {
        brand,
        count: pairs.length,
        leadSlug: pairs[0]?.slug,
        models,
        href: `/sneakers?brand=${encodeURIComponent(brand)}`,
      };
    });
  }, []);

  return (
    <section
      id="brands"
      aria-labelledby="brands-heading"
      className="border-b border-border bg-bg py-12 md:py-16"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-subtle">
              THE BRANDS IN STORE
            </p>
            <h2
              id="brands-heading"
              className="mt-1 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[34px]"
            >
              Shop by Brand
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex h-9 items-center gap-1.5 rounded-[4px] border border-border-strong bg-bg px-3.5 text-[12.5px] font-medium text-ink transition-colors hover:border-ink"
          >
            <span>{expanded ? "Compact Strip" : "All 6 Brands"}</span>
            {expanded ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {expanded ? (
          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {brandCards.map((card) => (
              <Link
                key={card.brand}
                href={card.href}
                className="group flex flex-col justify-between border border-border bg-bg p-3.5 transition-colors hover:border-ink"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[14.5px] font-semibold tracking-[-0.015em] text-ink">
                    {card.brand}
                  </span>
                  <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                    ({card.count})
                  </span>
                </div>

                <div className="my-3 aspect-[4/3] w-full overflow-hidden bg-card">
                  <SneakerPlaceholder slug={card.leadSlug} compact />
                </div>

                <div className="flex items-center justify-between gap-1 text-[11.5px] text-ink-muted">
                  <span className="truncate">{card.models}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-ink-subtle group-hover:text-ink"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap gap-2">
            {brandCards.map((card) => (
              <Link
                key={card.brand}
                href={card.href}
                className="inline-flex h-10 items-center gap-2.5 rounded-[4px] border border-border bg-surface px-4 text-[13px] font-medium text-ink transition-colors hover:border-ink hover:bg-dark hover:text-white"
              >
                <span>{card.brand}</span>
                <span className="font-mono text-[11px] opacity-65 tabular-nums">
                  {card.count}
                </span>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
