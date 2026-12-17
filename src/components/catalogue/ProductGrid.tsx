import type { SneakerProduct } from "@/data/demo-sneakers";
import { ProductCard } from "@/components/catalogue/ProductCard";

export type GridDensity = "3col" | "4col" | "compact";

interface ProductGridProps {
  products: SneakerProduct[];
  onResetFilters: () => void;
  density?: GridDensity;
}

export function ProductGrid({
  products,
  onResetFilters,
  density = "3col",
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center bg-[#F7F7F7] px-6 py-16 text-center">
        <p className="text-[16px] font-semibold tracking-[-0.01em] text-ink">
          No sneakers match your current filters.
        </p>
        <p className="mt-1.5 max-w-sm text-[13.5px] text-ink-muted">
          Try clearing active filters or expanding your price and UK size
          range.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 h-10 rounded-[5px] bg-dark px-5 text-[12.5px] font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  const gridClass =
    density === "compact"
      ? "grid grid-cols-3 gap-x-3 gap-y-6 sm:grid-cols-4 lg:grid-cols-5"
      : density === "4col"
        ? "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4"
        : "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:gap-x-5 lg:gap-y-10";

  return (
    <div className={gridClass}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          compact={density === "compact"}
        />
      ))}
    </div>
  );
}
