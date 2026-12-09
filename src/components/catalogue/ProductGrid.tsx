import type { SneakerProduct } from "@/data/demo-sneakers";
import { ProductCard } from "@/components/catalogue/ProductCard";

interface ProductGridProps {
  products: SneakerProduct[];
  onResetFilters: () => void;
}

export function ProductGrid({ products, onResetFilters }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-[8px] border border-border bg-surface-subtle px-6 py-16 text-center">
        <p className="text-[15px] font-semibold text-ink">
          No sneakers match your current filters.
        </p>
        <p className="mt-1 text-[13px] text-ink-muted">
          Try clearing one or more filters or adjusting your search query.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 h-10 rounded-[6px] border border-ink bg-bg px-5 text-[13px] font-semibold text-ink transition-colors duration-150 hover:bg-ink hover:text-white"
        >
          Reset Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 lg:gap-x-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
