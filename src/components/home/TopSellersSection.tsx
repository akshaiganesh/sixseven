import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/catalogue/ProductCard";

export function TopSellersSection() {
  const topSellers = DEMO_SNEAKERS.filter((item) => item.isTopSeller).slice(
    0,
    4,
  );

  return (
    <section
      aria-labelledby="top-sellers-heading"
      className="bg-bg pb-16 pt-8 md:pb-20 md:pt-12"
    >
      <Container>
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h2
              id="top-sellers-heading"
              className="font-heading text-[22px] font-extrabold tracking-[-0.02em] text-ink md:text-[26px]"
            >
              Top Sellers
            </h2>
            <p className="mt-1 text-[12px] text-ink-subtle">
              Development demo entries — placeholder imagery until verified
              store inventory is supplied.
            </p>
          </div>

          <Link
            href="/sneakers"
            className="inline-flex shrink-0 items-center gap-1.5 text-[13.5px] font-bold text-ink transition-colors duration-150 hover:text-ink-muted"
          >
            <span>View All</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {topSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
