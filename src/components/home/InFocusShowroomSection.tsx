"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import {
  ALL_UK_SIZES,
  DEMO_SNEAKERS,
  formatInrPrice,
} from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { Container } from "@/components/ui/Container";
import {
  SneakerPlaceholder,
  type SneakerAngle,
} from "@/components/ui/SneakerPlaceholder";
import { animateFlyToCart } from "@/components/cart/flyToCart";

const SHOWROOM_SLUGS = [
  "asics-gel-nyc-cream",
  "air-jordan-4-bred",
  "new-balance-550-grey",
  "nike-sb-dunk-grey-gum",
];

const ANGLES: { key: SneakerAngle; label: string }[] = [
  { key: "side", label: "Profile" },
  { key: "detail", label: "Detail" },
  { key: "pair", label: "Pair" },
  { key: "sole", label: "Outsole" },
];

export function InFocusShowroomSection() {
  const pairs = SHOWROOM_SLUGS.map(
    (slug) => DEMO_SNEAKERS.find((s) => s.slug === slug)!,
  ).filter(Boolean);

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [angle, setAngle] = useState<SneakerAngle>("side");
  const [selectedSize, setSelectedSize] = useState<number>(8);
  const [atcAdded, setAtcAdded] = useState(false);
  const addBtnRef = useRef<HTMLButtonElement | null>(null);

  const { addToCart, openCartDrawer, triggerCartBump } = useStore();

  const activePair = pairs[selectedIdx] ?? pairs[0];
  const validSize = activePair.sizesUk.includes(selectedSize)
    ? selectedSize
    : (activePair.sizesUk[0] ?? 8);

  function handleQuickBag() {
    addToCart(activePair.slug, validSize, 1);
    setAtcAdded(true);
    window.setTimeout(() => setAtcAdded(false), 1800);
    animateFlyToCart(addBtnRef.current, () => {
      triggerCartBump();
      openCartDrawer();
    });
  }

  return (
    <section
      id="in-focus"
      aria-labelledby="in-focus-heading"
      className="border-y border-border bg-surface py-14 md:py-20"
    >
      <Container>
        <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
          <span>02 / SELECTED PAIRS</span>
          <span>COMPARE ANGLES &amp; UK SIZING</span>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="in-focus-heading"
            className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[42px]"
          >
            In Focus
          </h2>

          <Link
            href="/collections/archival-runners"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink hover:underline"
          >
            <span>Explore Archival Runners</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* StreetSole 7/5 Interactive Split Showroom */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Studio Inspection Stage + Buy Controls */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <div className="border border-border bg-bg p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                  PAIR 0{selectedIdx + 1} · {activePair.sku}
                </span>

                <div
                  role="group"
                  aria-label="Inspect sneaker angle"
                  className="inline-flex items-center gap-1 rounded-[4px] border border-border bg-surface p-0.5"
                >
                  {ANGLES.map((item) => {
                    const active = angle === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setAngle(item.key)}
                        aria-pressed={active}
                        className={`rounded-[3px] px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                          active
                            ? "bg-dark text-white"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="my-4 aspect-[16/10] w-full overflow-hidden bg-card">
                <SneakerPlaceholder
                  slug={activePair.slug}
                  angle={angle}
                  label={`${activePair.name.toUpperCase()} · DEMO`}
                  meta={activePair.colourway.toUpperCase()}
                />
              </div>

              {/* Holy Kickss UK Size Selector inside Showroom */}
              <div className="border-t border-border pt-4">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="font-semibold text-ink">
                    Available UK Sizes
                  </span>
                  <span className="font-mono text-ink-muted">
                    Selected: UK {validSize}
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-7 gap-1.5">
                  {ALL_UK_SIZES.map((sz) => {
                    const available = activePair.sizesUk.includes(sz);
                    const chosen = sz === validSize;
                    return (
                      <button
                        key={sz}
                        type="button"
                        disabled={!available}
                        onClick={() => setSelectedSize(sz)}
                        aria-pressed={chosen}
                        className={`h-9 rounded-[4px] border font-mono text-[12px] font-medium tabular-nums transition-colors ${
                          !available
                            ? "ck-size-unavailable cursor-not-allowed border-border bg-surface text-ink-subtle/60"
                            : chosen
                              ? "border-dark bg-dark text-white"
                              : "border-border-strong bg-bg text-ink hover:border-ink"
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
                  {activePair.name}
                </h3>
                <p className="mt-0.5 text-[13.5px] text-ink-muted">
                  {activePair.colourway} ·{" "}
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {formatInrPrice(activePair.priceInr)}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  ref={addBtnRef}
                  type="button"
                  onClick={handleQuickBag}
                  className={`atc-button relative flex h-11 items-center justify-center overflow-hidden rounded-[5px] bg-dark px-5 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover ${
                    atcAdded ? "atc-added" : ""
                  }`}
                >
                  <span className="atc-text-default">
                    Add to Bag · UK {validSize}
                  </span>
                  <span aria-hidden="true" className="atc-text-added">
                    <Check className="h-4 w-4" />
                    <span>Added</span>
                  </span>
                </button>

                <Link
                  href={`/sneakers/${activePair.slug}`}
                  className="inline-flex h-11 items-center gap-1.5 rounded-[5px] border border-border-strong bg-bg px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-ink"
                >
                  <span>View Pair</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: 4 Stacked Selector Rows */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="flex items-center justify-between pb-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
              <span>CHOOSE YOUR PAIR</span>
              <span>0{pairs.length} PAIRS</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-1 lg:gap-3">
              {pairs.map((pair, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-start gap-3 border p-3 text-left transition-colors lg:flex-row lg:items-center lg:justify-between lg:p-3.5 ${
                      isSelected
                        ? "border-dark bg-bg"
                        : "border-border bg-bg/70 hover:border-ink/40 hover:bg-bg"
                    }`}
                  >
                    <div className="flex w-full items-center gap-3">
                      <div className="h-14 w-14 shrink-0 overflow-hidden bg-card">
                        <SneakerPlaceholder slug={pair.slug} compact />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-subtle">
                          0{idx + 1} · {pair.brand}
                        </p>
                        <p className="truncate text-[14px] font-semibold text-ink">
                          {pair.shortTitle}
                        </p>
                        <p className="hidden truncate text-[12px] text-ink-muted lg:block">
                          {pair.colourway}
                        </p>
                      </div>
                    </div>

                    <div className="flex w-full items-center justify-between lg:w-auto lg:shrink-0 lg:gap-3">
                      <span className="font-mono text-[12.5px] font-semibold text-ink tabular-nums">
                        {formatInrPrice(pair.priceInr)}
                      </span>
                      <span
                        className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-dark bg-dark text-white"
                            : "border-border-strong text-transparent"
                        }`}
                      >
                        <Check className="h-3 w-3" strokeWidth={2.3} aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
