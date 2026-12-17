import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

const NEW_ARRIVAL_SLUGS = [
  "air-jordan-1-low-reverse-mocha",
  "air-jordan-1-chicago",
  "nike-dunk-low-navy",
  "new-balance-550-grey",
];

export function NewArrivalsSection() {
  const arrivals = NEW_ARRIVAL_SLUGS.map((slug) =>
    DEMO_SNEAKERS.find((item) => item.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      aria-labelledby="new-arrivals-heading"
      className="bg-bg py-20 md:py-28"
    >
      <Container>
        <ScrollReveal variant="text">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
                NEW ARRIVALS
              </p>
              <h2
                id="new-arrivals-heading"
                className="mt-2.5 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]"
              >
                Fresh on the floor
              </h2>
            </div>

            <Link
              href="/sneakers?sort=newest"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:underline"
            >
              <span>Shop New Arrivals</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {arrivals.map((product, index) => (
            <ScrollReveal
              key={product.id}
              variant="scale"
              delayMs={index * 65}
            >
              <ProductCard product={product} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
