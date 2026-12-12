import type { SneakerProduct } from "@/data/demo-sneakers";
import { ProductCard } from "@/components/catalogue/ProductCard";

export type GridDensity = "default" | "overview";

interface ProductGridProps {
  products: SneakerProduct[];
  onResetFilters: () => void;
  density?: GridDensity;
}

export function ProductGrid({
  products,
  onResetFilters,
  density = "default",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-black/15 bg-card px-6 py-16 text-center">
        <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-ink">
          NO SNEAKERS MATCH YOUR CURRENT FILTERS.
        </p>
        <p className="mt-1.5 text-[12.5px] text-ink-muted">
          Try clearing one or more filters or adjusting your search query.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 h-9 rounded-[4px] border border-ink bg-bg px-5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:bg-dark hover:text-white"
        >
          RESET FILTERS
        </button>
      </div>
    );
  }

  const gridClass =
    density === "overview"
      ? "grid grid-cols-3 gap-x-[5px] gap-y-5 sm:grid-cols-4 lg:grid-cols-6"
      : "grid grid-cols-2 gap-x-[6px] gap-y-8 md:grid-cols-3";

  return (
    <div className={gridClass}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          compact={density === "overview"}
        />
      ))}
    </div>
  );
}
