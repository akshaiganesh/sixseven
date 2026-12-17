import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_COLLECTIONS, DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { SneakerMedia } from "@/components/ui/SneakerMedia";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function CollectionsEditorialSection() {
  return (
    <section
      aria-labelledby="collections-editorial-heading"
      className="bg-bg py-16 md:py-24"
    >
      <Container>
        <ScrollReveal variant="text">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                CURATED COLLECTIONS
              </p>
              <h2
                id="collections-editorial-heading"
                className="mt-2.5 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]"
              >
                Browse by silhouette &amp; era
              </h2>
            </div>

            <Link
              href="/collections"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:underline"
            >
              <span>All Collections</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {DEMO_COLLECTIONS.map((collection, idx) => {
            const count = DEMO_SNEAKERS.filter((item) =>
              item.collectionSlugs.includes(collection.slug),
            ).length;

            return (
              <ScrollReveal
                key={collection.slug}
                variant="scale"
                delayMs={idx * 80}
              >
                <Link
                  href={`/collections/${collection.slug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#F6F6F6]">
                    <SneakerMedia
                      src={collection.image}
                      alt={collection.title}
                      slug={collection.slug}
                      objectPosition={collection.imageObjectPosition}
                    />
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-2">
                    <h3 className="text-[20px] font-semibold tracking-[-0.025em] text-ink group-hover:underline">
                      {collection.title}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-subtle tabular-nums">
                      {count} pairs
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
                    {collection.description}
                  </p>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
