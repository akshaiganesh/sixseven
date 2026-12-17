import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DEMO_COLLECTIONS, DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { SneakerMedia } from "@/components/ui/SneakerMedia";

export const metadata: Metadata = {
  title: "Collections — DANKIES",
  description: "Explore curated sneaker collections at DANKIES.",
};

export default function CollectionsPage() {
  return (
    <div className="bg-bg py-10 md:py-16">
      <Container>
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
            <li className="text-ink">Collections</li>
          </ol>
        </nav>

        <div className="mt-5 flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[32px] font-semibold tracking-[-0.03em] text-ink md:text-[42px]">
              Collections
            </h1>
            <p className="mt-2 max-w-2xl text-[14.5px] text-ink-muted">
              Curated multi-brand groupings across court classics, everyday low-tops,
              and archival runners.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-ink hover:underline"
          >
            <span>Open Shop Directory</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {DEMO_COLLECTIONS.map((collection, idx) => {
            const items = DEMO_SNEAKERS.filter((s) =>
              s.collectionSlugs.includes(collection.slug),
            );
            return (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F6F6F6]">
                  <SneakerMedia
                    src={collection.image}
                    alt={collection.title}
                    slug={items[0]?.slug}
                    objectPosition={collection.imageObjectPosition}
                    meta={`${items.length} PAIRS`}
                  />
                  <span className="pointer-events-none absolute left-3.5 top-3.5 bg-white/90 px-2 py-0.5 font-mono text-[10.5px] text-ink-muted backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-2">
                  <h2 className="text-[20px] font-semibold tracking-[-0.025em] text-ink group-hover:underline">
                    {collection.title}
                  </h2>
                  <span className="font-mono text-[11.5px] text-ink-muted tabular-nums">
                    {items.length} pairs
                  </span>
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-ink-muted">
                  {collection.description}
                </p>
              </Link>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
