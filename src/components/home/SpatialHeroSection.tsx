"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  DEMO_COLLECTIONS,
  DEMO_SNEAKERS,
  formatInrPrice,
} from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";

export function SpatialHeroSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeCollection = DEMO_COLLECTIONS[selectedIdx] ?? DEMO_COLLECTIONS[0];
  const collectionPairs = DEMO_SNEAKERS.filter((s) =>
    s.collectionSlugs.includes(activeCollection.slug),
  );
  const leadPair = collectionPairs[0] ?? DEMO_SNEAKERS[0];
  const brandsInCollection = Array.from(
    new Set(collectionPairs.map((s) => s.brand)),
  ).join(" · ");

  return (
    <section
      aria-label="CHICKICKS Featured Storefront"
      className="bg-bg pt-8 md:pt-12"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 pb-12 lg:grid-cols-12 lg:gap-12 lg:pb-16">
          {/* Left: Restrained Typography & Direct Retail CTAs */}
          <div className="lg:col-span-6">
            <h1 className="text-[36px] font-semibold leading-[1.04] tracking-[-0.04em] text-ink sm:text-[48px] xl:text-[56px]">
              Curated Sneakers. Built for Daily Rotation.
            </h1>

            <p className="mt-4 max-w-lg text-[15.5px] leading-[1.6] text-ink-muted">
              An edited sneaker retail room bringing together heritage court
              silhouettes, terrace classics, and cushioned runners. Browse pairs,
              pick your UK size, and confirm directly via WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex h-12 items-center gap-2 rounded-[5px] bg-dark px-6 text-[13px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-accent-hover"
              >
                <span>Shop Sneakers</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/sneakers"
                className="inline-flex h-12 items-center gap-2 rounded-[5px] border border-border-strong bg-bg px-6 text-[13px] font-semibold uppercase tracking-[0.05em] text-ink transition-colors hover:border-ink hover:bg-surface"
              >
                <span>Browse All ({DEMO_SNEAKERS.length})</span>
              </Link>
            </div>

            {/* Interactive 3-Collection Selector Strip */}
            <div className="mt-10 border-t border-border pt-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
                SELECT COLLECTION PREVIEW
              </p>

              <div
                role="tablist"
                aria-label="Featured collections"
                className="mt-3 grid grid-cols-3 gap-2"
              >
                {DEMO_COLLECTIONS.map((col, idx) => {
                  const active = idx === selectedIdx;
                  const count = DEMO_SNEAKERS.filter((s) =>
                    s.collectionSlugs.includes(col.slug),
                  ).length;

                  return (
                    <button
                      key={col.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedIdx(idx)}
                      className={`rounded-[4px] border p-3 text-left transition-colors ${
                        active
                          ? "border-dark bg-dark text-white"
                          : "border-border bg-surface text-ink hover:border-ink/40"
                      }`}
                    >
                      <span
                        className={`block font-mono text-[10px] ${
                          active ? "text-white/70" : "text-ink-subtle"
                        }`}
                      >
                        0{idx + 1} · {count} PAIRS
                      </span>
                      <span className="mt-1 block text-[13px] font-semibold leading-snug">
                        {col.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Clean Architectural Studio Stage (Zero AI Art / Illustrations) */}
          <div className="lg:col-span-6">
            <div className="border border-border bg-bg p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-subtle">
                <span>
                  COLLECTION 0{selectedIdx + 1} / {activeCollection.title.toUpperCase()}
                </span>
                <span>{collectionPairs.length} DEMO PAIRS</span>
              </div>

              <Link
                href={`/collections/${activeCollection.slug}`}
                className="group mt-4 block aspect-[16/10] w-full overflow-hidden bg-card focus-visible:outline-2 focus-visible:outline-ink"
              >
                <SneakerPlaceholder
                  slug={leadPair.slug}
                  angle="pair"
                  label={`${activeCollection.title.toUpperCase()} · PHOTO PENDING`}
                  meta={brandsInCollection}
                />
              </Link>

              <div className="mt-4 flex flex-col justify-between gap-4 border-t border-border pt-4 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-subtle">
                    HOUSES: {brandsInCollection}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-ink">
                    Lead Pair: {leadPair.name}
                  </p>
                  <p className="mt-0.5 text-[13px] text-ink-muted">
                    Starting from{" "}
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      {formatInrPrice(
                        Math.min(...collectionPairs.map((p) => p.priceInr)),
                      )}
                    </span>{" "}
                    · Sample demo listing
                  </p>
                </div>

                <Link
                  href={`/collections/${activeCollection.slug}`}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-[4px] border border-dark bg-bg px-4 text-[12px] font-semibold uppercase tracking-[0.05em] text-ink transition-colors hover:bg-dark hover:text-white"
                >
                  <span>Explore {activeCollection.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* StreetSole-inspired baseline retail bar */}
      <div className="border-y border-border bg-surface">
        <Container>
          <div className="flex flex-col justify-between gap-3 py-3.5 text-[12.5px] text-ink-muted sm:flex-row sm:items-center">
            <a
              href="#brands"
              className="inline-flex items-center gap-1.5 font-medium text-ink hover:underline"
            >
              <span>Browse by brand below</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-[12px] sm:flex sm:flex-wrap sm:items-center">
              <span>UK 6 – UK 12 sizing</span>
              <span className="hidden text-ink-subtle sm:inline">·</span>
              <span>Direct WhatsApp confirmation</span>
              <span className="hidden text-ink-subtle sm:inline">·</span>
              <span>Multi-pair enquiry bag</span>
              <span className="hidden text-ink-subtle sm:inline">·</span>
              <span>Development demo preview</span>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
