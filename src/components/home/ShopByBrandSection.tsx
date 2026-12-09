import Link from "next/link";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";

const BRAND_TILES = [
  { name: "Nike", href: "/sneakers?brand=Nike" },
  { name: "Jordan", href: "/sneakers?brand=Jordan" },
  { name: "Adidas", href: "/sneakers?brand=Adidas" },
  { name: "New Balance", href: "/sneakers?brand=New%20Balance" },
  { name: "ASICS", href: "/sneakers?brand=ASICS" },
];

export function ShopByBrandSection() {
  return (
    <section aria-labelledby="shop-by-brand-heading" className="py-12 md:py-16">
      <Container>
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
          <h2
            id="shop-by-brand-heading"
            className="text-[20px] font-semibold tracking-tight text-ink md:text-[24px]"
          >
            Shop by Brand
          </h2>
          <Link
            href="/sneakers"
            className="text-[13px] font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            All Brands
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {BRAND_TILES.map((brand) => (
            <Link
              key={brand.name}
              href={brand.href}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <div className="relative flex aspect-square w-full flex-col items-center justify-center gap-2 bg-surface p-4 text-center transition-colors duration-150 group-hover:bg-[#ebebea]">
                <ImageIcon
                  className="h-5 w-5 text-ink-subtle"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-ink-subtle">
                  Brand visual pending
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <h3 className="text-[15px] font-semibold tracking-tight text-ink group-hover:underline group-hover:underline-offset-2">
                  {brand.name}
                </h3>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ink-muted transition-colors duration-150 group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
