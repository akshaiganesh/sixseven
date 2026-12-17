import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_SNEAKERS, formatInrPrice } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const POPULAR_SLUGS = [
  "new-balance-abzorb-2000",
  "converse-chuck-70-high-black",
  "nike-p-6000-metallic-silver",
  "adidas-samba-og",
  "nike-sb-dunk-grey-gum",
];

export function PopularConciergeSection() {
  const popular = POPULAR_SLUGS.map((slug) =>
    DEMO_SNEAKERS.find((item) => item.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      aria-labelledby="popular-sneakers-heading"
      className="bg-bg py-16 md:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <ScrollReveal variant="text">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                POPULAR SILHOUETTES
              </p>
              <h2
                id="popular-sneakers-heading"
                className="mt-3 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]"
              >
                Most requested across the multi-brand lineup.
              </h2>
              <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-ink-muted">
                Every pair shown is part of DANKIES&apos; demo rotation. Select a
                silhouette to inspect available UK sizes, add to your bag, or
                enquire via WhatsApp.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:underline"
              >
                <span>Read About DANKIES</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </ScrollReveal>
          </div>

          <div className="space-y-2 lg:col-span-7">
            {popular.map((item, idx) => (
              <ScrollReveal
                key={item.slug}
                variant="fade-up"
                delayMs={idx * 55}
              >
                <Link
                  href={`/sneakers/${item.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-[4px] px-4 py-4 transition-colors duration-200 hover:bg-[#F7F7F7]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
                        {item.brand}
                      </span>
                      <p className="text-[16px] font-medium tracking-[-0.015em] text-ink group-hover:underline">
                        {item.name}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[13px] font-medium text-ink tabular-nums">
                      {formatInrPrice(item.priceInr)}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
