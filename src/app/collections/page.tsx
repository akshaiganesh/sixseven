import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DEMO_COLLECTIONS, DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";

export const metadata: Metadata = {
  title: "Collections — CHICKICKS",
  description: "Explore curated sneaker collections at CHICKICKS.",
};

const COLLECTION_IMAGES = {
  "court-essentials": EDITORIAL_IMAGES.categoryCourtAj1,
  "daily-rotation": EDITORIAL_IMAGES.categoryDailyDunkPanda,
  "archival-runners": EDITORIAL_IMAGES.categoryRunnersSilver,
} as const;

export default function CollectionsPage() {
  return (
    <div className="editorial-fade-up bg-bg py-8 md:py-12">
      <Container>
        <nav aria-label="Breadcrumb" className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-subtle">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                HOME
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link href="/shop" className="hover:text-ink">
                SHOP
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li className="text-ink">COLLECTIONS</li>
          </ol>
        </nav>

        <div className="mt-4 flex flex-col justify-between gap-4 border-b border-black/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-heading text-[28px] font-black uppercase tracking-[-0.03em] text-ink md:text-[36px]">
              COLLECTIONS
            </h1>
            <p className="mt-1.5 max-w-2xl text-[13px] text-ink-muted">
              Curated sneaker groupings for browsing and category filtering.
            </p>
          </div>
          <Link
            href="/shop"
            className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink hover:opacity-60"
          >
            OPEN SHOP DIRECTORY →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {DEMO_COLLECTIONS.map((collection) => {
            const img =
              COLLECTION_IMAGES[
                collection.slug as keyof typeof COLLECTION_IMAGES
              ];
            const count = DEMO_SNEAKERS.filter((s) =>
              s.collectionSlugs.includes(collection.slug),
            ).length;

            return (
              <Link
                key={collection.slug}
                href={`/collections/${collection.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden bg-black focus-visible:outline-2 focus-visible:outline-ink"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  style={{ objectPosition: img.objectPosition }}
                  className="origin-top-left scale-[1.07] object-cover transition-transform duration-300 ease-out group-hover:scale-[1.12]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"
                />
                <span className="absolute right-3 top-3 border border-white/25 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-white tabular-nums">
                  {count} PAIRS
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-heading text-[20px] font-black uppercase tracking-[-0.02em]">
                      {collection.title}
                    </h2>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-white/75">
                    {collection.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
