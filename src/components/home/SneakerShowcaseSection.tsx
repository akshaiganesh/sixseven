import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { SneakerProduct } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/catalogue/ProductCard";

interface SneakerShowcaseSectionProps {
  id: string;
  title: string;
  products: SneakerProduct[];
  viewAllHref: string;
  viewAllLabel: string;
}

export function SneakerShowcaseSection({
  id,
  title,
  products,
  viewAllHref,
  viewAllLabel,
}: SneakerShowcaseSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-20 border-t border-border py-12 md:py-16"
    >
      <Container>
        <div className="flex flex-col justify-between gap-3 border-b border-border pb-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id={`${id}-heading`}
              className="text-[20px] font-semibold tracking-tight text-ink md:text-[24px]"
            >
              {title}
            </h2>
            <p className="mt-1 text-[12px] text-ink-subtle">
              Development demo entries — not live CHIC KICKS store inventory.
            </p>
          </div>

          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors duration-150 hover:text-ink-muted"
          >
            <span>{viewAllLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
