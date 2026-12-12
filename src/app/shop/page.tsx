import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MonochromeMarquee } from "@/components/home/MonochromeMarquee";
import {
  ALL_BRANDS,
  DEMO_COLLECTIONS,
  DEMO_SNEAKERS,
  type SneakerCategory,
} from "@/data/demo-sneakers";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";

export const metadata: Metadata = {
  title: "Shop Sneakers — CHICKICKS",
  description:
    "Explore CHICKICKS sneaker collections, silhouettes, and brands in an editorial directory.",
};

const COLLECTION_CARDS = [
  {
    key: "all-sneakers",
    title: "ALL SNEAKERS",
    subtitle: "COMPLETE ARCHIVE · DEMO LISTINGS",
    href: "/sneakers",
    image: EDITORIAL_IMAGES.lookbookBowlSbDunk,
    count: DEMO_SNEAKERS.length,
  },
  {
    key: "court-essentials",
    title: "COURT ESSENTIALS",
    subtitle: "BASKETBALL & HARDWOOD ICONS",
    href: "/collections/court-essentials",
    image: EDITORIAL_IMAGES.categoryCourtAj1,
    count: DEMO_SNEAKERS.filter((s) =>
      s.collectionSlugs.includes("court-essentials"),
    ).length,
  },
  {
    key: "daily-rotation",
    title: "DAILY ROTATION",
    subtitle: "LIFESTYLE & TERRACE CLASSICS",
    href: "/collections/daily-rotation",
    image: EDITORIAL_IMAGES.categoryDailyDunkPanda,
    count: DEMO_SNEAKERS.filter((s) =>
      s.collectionSlugs.includes("daily-rotation"),
    ).length,
  },
  {
    key: "archival-runners",
    title: "ARCHIVAL RUNNERS",
    subtitle: "TECHNICAL MESH & RETRO RUNNERS",
    href: "/collections/archival-runners",
    image: EDITORIAL_IMAGES.categoryRunnersSilver,
    count: DEMO_SNEAKERS.filter((s) =>
      s.collectionSlugs.includes("archival-runners"),
    ).length,
  },
];

const SILHOUETTE_CATEGORIES: {
  key: SneakerCategory;
  label: string;
  descriptor: string;
}[] = [
  {
    key: "basketball",
    label: "BASKETBALL",
    descriptor: "High & mid-cut court profiles",
  },
  {
    key: "lifestyle",
    label: "LIFESTYLE",
    descriptor: "Skate-ready & terrace rotations",
  },
  {
    key: "classics",
    label: "CLASSICS",
    descriptor: "Low-top archive staples",
  },
  {
    key: "running",
    label: "RUNNING",
    descriptor: "Mesh cushioning & retro wedges",
  },
];

export default function ShopPage() {
  return (
    <div className="editorial-fade-up bg-bg text-ink">
      <Container>
        {/* Top bar: back to home + breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/15 py-4 text-[11px] font-bold uppercase tracking-[0.08em]">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-ink transition-opacity duration-150 hover:opacity-60"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>BACK TO HOME</span>
          </Link>

          <nav aria-label="Breadcrumb" className="text-ink-subtle">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  HOME
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li className="text-ink">SHOP</li>
            </ol>
          </nav>
        </div>

        {/* Editorial Hero Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/15 py-8 md:flex-row md:items-end md:py-10">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-ink-subtle">
              CHICKICKS® DIRECTORY · CURATED CATEGORIES
            </p>
            <h1 className="mt-2 font-heading text-[36px] font-black uppercase leading-[0.96] tracking-[-0.035em] text-ink sm:text-[50px] lg:text-[60px]">
              SHOP SNEAKERS
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {DEMO_SNEAKERS.length} DEMO PAIRS · {DEMO_COLLECTIONS.length} COLLECTIONS ·{" "}
              {ALL_BRANDS.length} BRANDS
            </span>
            <Link
              href="/sneakers"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-[4px] bg-dark px-5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-ink-muted"
            >
              <span>VIEW ALL SNEAKERS</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 4:5 Editorial Collection Directory Grid */}
        <section
          aria-labelledby="shop-collections-heading"
          className="py-8 md:py-10"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="shop-collections-heading"
              className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
            >
              BROWSE BY COLLECTION
            </h2>
            <span className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-ink-subtle">
              DEVELOPMENT DEMO PREVIEW
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COLLECTION_CARDS.map((card) => (
              <Link
                key={card.key}
                href={card.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-none bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  style={{ objectPosition: card.image.objectPosition }}
                  className="origin-top-left scale-[1.07] object-cover transition-transform duration-300 ease-out group-hover:scale-[1.12]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"
                />

                <span className="absolute right-3 top-3 border border-white/25 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-white tabular-nums backdrop-blur-xs">
                  {card.count} PAIRS
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-white/70">
                    {card.subtitle}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <h3 className="font-heading text-[18px] font-black uppercase tracking-[-0.02em] text-white">
                      {card.title}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-white transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Silhouette Categories */}
        <section
          aria-labelledby="shop-silhouettes-heading"
          className="border-t border-black/15 py-8 md:py-10"
        >
          <h2
            id="shop-silhouettes-heading"
            className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
          >
            BROWSE BY SILHOUETTE CATEGORY
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-[1px] border border-black/15 bg-black/15 sm:grid-cols-2 lg:grid-cols-4">
            {SILHOUETTE_CATEGORIES.map((cat) => {
              const count = DEMO_SNEAKERS.filter(
                (item) => item.category === cat.key,
              ).length;

              return (
                <Link
                  key={cat.key}
                  href={`/sneakers?category=${encodeURIComponent(cat.key)}`}
                  className="group flex flex-col justify-between bg-white p-5 transition-colors duration-150 hover:bg-dark hover:text-white"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.08em]">
                      {cat.label}
                    </h3>
                    <span className="font-mono text-[11px] text-ink-subtle group-hover:text-white/70 tabular-nums">
                      ({count})
                    </span>
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-2">
                    <p className="text-[11.5px] text-ink-muted group-hover:text-white/75">
                      {cat.descriptor}
                    </p>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Brands Directory */}
        <section
          id="brands"
          aria-labelledby="shop-brands-heading"
          className="border-t border-black/15 py-8 md:py-12"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="shop-brands-heading"
              className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink"
            >
              SHOP BY BRAND
            </h2>
            <Link
              href="/sneakers"
              className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink-muted hover:text-ink"
            >
              RESET TO FULL CATALOGUE →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-[1px] border border-black/15 bg-black/15 sm:grid-cols-3 lg:grid-cols-6">
            {ALL_BRANDS.map((brand) => {
              const items = DEMO_SNEAKERS.filter((s) => s.brand === brand);
              const sampleNames = items
                .slice(0, 2)
                .map((s) => s.shortTitle)
                .join(" · ");

              return (
                <Link
                  key={brand}
                  href={`/sneakers?brand=${encodeURIComponent(brand)}`}
                  className="group flex flex-col justify-between bg-white p-5 transition-colors duration-150 hover:bg-dark hover:text-white"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-heading text-[16px] font-black uppercase tracking-[-0.02em]">
                      {brand}
                    </span>
                    <span className="font-mono text-[10.5px] text-ink-subtle group-hover:text-white/70 tabular-nums">
                      {items.length}
                    </span>
                  </div>
                  <p className="mt-8 text-[10.5px] uppercase tracking-[0.04em] text-ink-muted group-hover:text-white/75">
                    {sampleNames}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </Container>

      <MonochromeMarquee />
    </div>
  );
}
