import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/catalogue/ProductCard";

const COLUMN_OFFSETS = [
  "lg:mt-0",
  "lg:mt-14",
  "lg:mt-5",
  "lg:mt-20",
];

export function StaggeredRotationSection() {
  const curatedFour = DEMO_SNEAKERS.slice(0, 4);

  return (
    <section
      aria-labelledby="rotation-heading"
      className="bg-bg py-14 md:py-20"
    >
      <Container>
        <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
          <span>01 / CURATED COLLECTION</span>
          <span className="hidden sm:inline">
            DEVELOPMENT DEMO ENTRIES · SAMPLE PRICING
          </span>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2
              id="rotation-heading"
              className="text-[32px] font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[42px]"
            >
              Key Silhouettes
            </h2>
            <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-ink-muted">
              Four foundational models from our demo rotation—ready for Quick
              View inspection or direct Quick Add by UK size.
            </p>
          </div>

          <Link
            href="/sneakers"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[5px] bg-dark px-5 text-[12.5px] font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            <span>View All Sneakers</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Staggered 4-column StreetSole contact sheet powered by retail ProductCard */}
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {curatedFour.map((pair, idx) => (
            <div key={pair.id} className={COLUMN_OFFSETS[idx]}>
              <div className="mb-2 flex items-center justify-between border-t border-ink/20 pt-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-subtle">
                <span>(0{idx + 1})</span>
                <span>{pair.category}</span>
              </div>
              <ProductCard product={pair} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
