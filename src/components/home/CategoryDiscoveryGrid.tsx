import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface CategoryItem {
  name: string;
  href: string;
  description: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    name: "Basketball",
    href: "/sneakers?category=basketball",
    description: "Court-ready silhouettes and performance pairs.",
  },
  {
    name: "Lifestyle",
    href: "/sneakers?category=lifestyle",
    description: "Everyday rotation and street-focused staples.",
  },
  {
    name: "Running",
    href: "/sneakers?category=running",
    description: "Lightweight cushioning and technical runners.",
  },
  {
    name: "Classics",
    href: "/sneakers?category=classics",
    description: "Heritage models and archival colourways.",
  },
];

export function CategoryDiscoveryGrid() {
  return (
    <section
      aria-labelledby="category-discovery-heading"
      className="py-12 md:py-16"
    >
      <Container>
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
          <h2
            id="category-discovery-heading"
            className="text-[20px] font-semibold tracking-tight text-ink md:text-[24px]"
          >
            Browse by Category
          </h2>
          <Link
            href="/sneakers"
            className="text-[13px] font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            View All
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {CATEGORIES.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group flex flex-col justify-between border border-border bg-surface p-5 transition-colors duration-150 hover:border-ink md:p-6"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[16px] font-semibold tracking-tight text-ink md:text-[18px]">
                  {category.name}
                </h3>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ink-muted transition-colors duration-150 group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-8 text-[13px] leading-relaxed text-ink-muted">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
