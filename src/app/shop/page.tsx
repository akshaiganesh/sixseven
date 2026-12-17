import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SneakerMedia } from "@/components/ui/SneakerMedia";
import {
  ALL_BRANDS,
  DEMO_COLLECTIONS,
  DEMO_SNEAKERS,
  type SneakerCategory,
} from "@/data/demo-sneakers";

export const metadata: Metadata = {
  title: "Shop Directory — DANKIES",
  description:
    "Browse DANKIES multi-brand sneaker collections, categories, and footwear brands.",
};

const COLLECTION_DIRECTORY = [
  {
    key: "all-sneakers",
    num: "01",
    title: "All Sneakers",
    subtitle: `Complete demo archive across all ${ALL_BRANDS.length} brands`,
    href: "/sneakers",
    count: DEMO_SNEAKERS.length,
    image: "/images/hero/nb-2000-pair.jpg",
    objectPosition: "50% 48%",
    sampleSlug: "new-balance-abzorb-2000",
  },
  ...DEMO_COLLECTIONS.map((col, idx) => {
    const items = DEMO_SNEAKERS.filter((s) =>
      s.collectionSlugs.includes(col.slug),
    );
    return {
      key: col.slug,
      num: `0${idx + 2}`,
      title: col.title,
      subtitle: col.description,
      href: `/collections/${col.slug}`,
      count: items.length,
      image: col.image,
      objectPosition: col.imageObjectPosition,
      sampleSlug: items[0]?.slug ?? "new-balance-abzorb-2000",
    };
  }),
];

const CATEGORIES: {
  key: SneakerCategory;
  label: string;
  descriptor: string;
}[] = [
  {
    key: "basketball",
    label: "Basketball",
    descriptor: "Court high-tops and padded mid profiles",
  },
  {
    key: "lifestyle",
    label: "Lifestyle",
    descriptor: "Everyday suede and cupsole rotations",
  },
  {
    key: "classics",
    label: "Classics",
    descriptor: "Low-top heritage silhouettes",
  },
  {
    key: "running",
    label: "Running",
    descriptor: "Retro wedges and technical mesh runners",
  },
];

export default function ShopPage() {
  return (
    <div className="bg-bg pb-16 pt-8 text-ink md:pb-24 md:pt-12">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 text-[12.5px] text-ink-muted">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-ink hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle"
          >
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink">Shop Directory</li>
            </ol>
          </nav>
        </div>

        {/* Header */}
        <div className="flex flex-col justify-between gap-6 py-8 lg:flex-row lg:items-end lg:py-10">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-subtle">
              DANKIES DIRECTORY
            </p>
            <h1 className="mt-2 text-[34px] font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[48px]">
              Shop Sneakers
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-[11.5px] uppercase tracking-[0.06em] text-ink-muted tabular-nums">
              {DEMO_SNEAKERS.length} Demo Pairs · {DEMO_COLLECTIONS.length}{" "}
              Collections · {ALL_BRANDS.length} Brands
            </span>
            <Link
              href="/sneakers"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-dark px-6 text-[12.5px] font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <span>Browse Full Catalogue</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* 01 / Curated Collections */}
        <section
          aria-labelledby="shop-collections-heading"
          className="py-10 md:py-14"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="shop-collections-heading"
              className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle"
            >
              01 / COLLECTIONS
            </h2>
            <Link
              href="/collections"
              className="text-[12.5px] font-medium text-ink hover:underline"
            >
              View collections page ↗
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COLLECTION_DIRECTORY.map((entry) => (
              <Link
                key={entry.key}
                href={entry.href}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F6F6F6]">
                  <SneakerMedia
                    src={entry.image}
                    alt={entry.title}
                    slug={entry.sampleSlug}
                    objectPosition={entry.objectPosition}
                    meta={`${entry.count} PAIRS`}
                  />
                  <span className="pointer-events-none absolute left-3 top-3 bg-white/90 px-2 py-0.5 font-mono text-[10.5px] text-ink-muted backdrop-blur-sm">
                    {entry.num}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-ink group-hover:underline">
                    {entry.title}
                  </h3>
                  <span className="font-mono text-[11.5px] text-ink-muted tabular-nums">
                    {entry.count} pairs
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-muted">
                  {entry.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 02 / Categories */}
        <section
          aria-labelledby="shop-categories-heading"
          className="py-10 md:py-14"
        >
          <h2
            id="shop-categories-heading"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle"
          >
            02 / SILHOUETTE CATEGORIES
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const count = DEMO_SNEAKERS.filter(
                (s) => s.category === cat.key,
              ).length;
              return (
                <Link
                  key={cat.key}
                  href={`/sneakers?category=${encodeURIComponent(cat.key)}`}
                  className="group flex flex-col justify-between bg-[#F7F7F7] p-6 transition-colors hover:bg-[#EFEFEF]"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[17px] font-semibold text-ink">
                      {cat.label}
                    </h3>
                    <span className="font-mono text-[11.5px] text-ink-subtle tabular-nums">
                      {count}
                    </span>
                  </div>
                  <div className="mt-8 flex items-center justify-between gap-2 text-[12.5px] text-ink-muted">
                    <span>{cat.descriptor}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink-subtle group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 03 / Brands */}
        <section
          id="brands"
          aria-labelledby="shop-brands-heading"
          className="pt-10 md:pt-14"
        >
          <h2
            id="shop-brands-heading"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle"
          >
            03 / BRANDS IN CATALOGUE
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {ALL_BRANDS.map((brand) => {
              const items = DEMO_SNEAKERS.filter((s) => s.brand === brand);
              const models = items
                .slice(0, 2)
                .map((s) => s.shortTitle)
                .join(" · ");

              return (
                <Link
                  key={brand}
                  href={`/sneakers?brand=${encodeURIComponent(brand)}`}
                  className="group flex flex-col justify-between bg-[#F7F7F7] p-5 transition-colors hover:bg-dark hover:text-white"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[15px] font-semibold">{brand}</span>
                    <span className="font-mono text-[11px] text-ink-subtle group-hover:text-white/70 tabular-nums">
                      0{items.length}
                    </span>
                  </div>
                  <p className="mt-6 truncate text-[12px] text-ink-muted group-hover:text-white/75">
                    {models}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      </Container>
    </div>
  );
}
