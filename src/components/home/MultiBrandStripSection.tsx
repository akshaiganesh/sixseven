import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const FEATURED_BRANDS = [
  {
    name: "New Balance",
    tagline: "Y2K technical runners & 550 leather classics",
  },
  {
    name: "Nike",
    tagline: "Dunk lows, Pegasus-era P-6000 & SB silhouettes",
  },
  {
    name: "Converse",
    tagline: "Heavyweight Chuck 70 canvas high-tops",
  },
  {
    name: "Adidas",
    tagline: "Indoor-sport icons from Samba OG to Spezial",
  },
  {
    name: "Jordan",
    tagline: "Heritage hardwood highs and low-top editions",
  },
  {
    name: "ASICS",
    tagline: "Archival mesh and cushioned street runners",
  },
] as const;

export function MultiBrandStripSection() {
  return (
    <section
      id="brands"
      aria-labelledby="multi-brand-heading"
      className="bg-bg py-20 md:py-28"
    >
      <Container>
        <ScrollReveal variant="text">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                MULTI-BRAND HOUSE
              </p>
              <h2
                id="multi-brand-heading"
                className="mt-3 text-[30px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[42px]"
              >
                Four pillars of footwear, one curated floor.
              </h2>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:underline"
            >
              <span>Open Full Brand Directory</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_BRANDS.map((brand, idx) => {
            const count = DEMO_SNEAKERS.filter(
              (item) => item.brand === brand.name,
            ).length;

            return (
              <ScrollReveal
                key={brand.name}
                variant="fade-up"
                delayMs={idx * 55}
              >
                <Link
                  href={`/sneakers?brand=${encodeURIComponent(brand.name)}`}
                  className="group block py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[24px] font-semibold tracking-[-0.03em] text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-[28px]">
                      {brand.name}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle tabular-nums">
                      {count} {count === 1 ? "pair" : "pairs"}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                    {brand.tagline}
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
