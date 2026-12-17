import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_SNEAKERS, formatInrPrice } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { SneakerMedia } from "@/components/ui/SneakerMedia";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const FEATURED_SLUGS = [
  "new-balance-abzorb-2000",
  "converse-chuck-70-high-black",
  "nike-p-6000-metallic-silver",
  "adidas-samba-og",
];

export function FeaturedRotationSection() {
  const featured = FEATURED_SLUGS.map((slug) =>
    DEMO_SNEAKERS.find((item) => item.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      aria-labelledby="featured-sneakers-heading"
      className="bg-bg py-16 md:py-24"
    >
      <Container>
        <ScrollReveal variant="text">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                FEATURED SNEAKERS · DEMO INVENTORY
              </p>
              <h2
                id="featured-sneakers-heading"
                className="mt-2.5 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]"
              >
                Across New Balance, Converse, Nike &amp; Adidas
              </h2>
            </div>

            <Link
              href="/sneakers"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:underline"
            >
              <span>View All Pairs</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <ScrollReveal
              key={product.slug}
              variant="scale"
              delayMs={index * 70}
              className={index % 2 === 1 ? "lg:translate-y-6" : ""}
            >
              <Link
                href={`/sneakers/${product.slug}`}
                className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#F6F6F6]">
                  <SneakerMedia
                    src={product.image}
                    alt={product.name}
                    slug={product.slug}
                    brand={product.brand}
                    objectPosition={product.imageObjectPosition}
                    meta={product.sku}
                  />
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
                      {product.brand}
                    </p>
                    <h3 className="mt-1 truncate text-[15.5px] font-medium tracking-[-0.015em] text-ink group-hover:underline">
                      {product.name}
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-[13px] font-medium text-ink tabular-nums">
                    {formatInrPrice(product.priceInr)}
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
