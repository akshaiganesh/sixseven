"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import {
  DEMO_SNEAKERS,
  type SneakerCategory,
} from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import {
  FilterSidebar,
  type FilterState,
} from "@/components/catalogue/FilterSidebar";
import { MobileFilterSheet } from "@/components/catalogue/MobileFilterSheet";
import { ProductGrid } from "@/components/catalogue/ProductGrid";
import { Pagination } from "@/components/catalogue/Pagination";

type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

const ITEMS_PER_PAGE = 8;

const CATEGORY_LABELS: { key: SneakerCategory; label: string }[] = [
  { key: "basketball", label: "Basketball" },
  { key: "lifestyle", label: "Lifestyle" },
  { key: "running", label: "Running" },
  { key: "classics", label: "Classics" },
];

interface CatalogueShellProps {
  title: string;
  description?: string;
  breadcrumbLabel: string;
  collectionSlug?: string;
}

export function CatalogueShell({
  title,
  description,
  breadcrumbLabel,
  collectionSlug,
}: CatalogueShellProps) {
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get("category") as SneakerCategory | null;
  const initialBrand = searchParams.get("brand");
  const initialSort = (searchParams.get("sort") as SortOption) || "featured";
  const initialQuery = searchParams.get("q") || "";

  const [filters, setFilters] = useState<FilterState>(() => ({
    query: initialQuery,
    brands: initialBrand ? [initialBrand] : [],
    categories:
      initialCategory &&
      CATEGORY_LABELS.some((c) => c.key === initialCategory)
        ? [initialCategory]
        : [],
    sizes: [],
    minPrice: "",
    maxPrice: "",
    inStockOnly: false,
  }));

  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const baseProducts = useMemo(() => {
    if (!collectionSlug) return DEMO_SNEAKERS;
    return DEMO_SNEAKERS.filter((item) =>
      item.collectionSlugs.includes(collectionSlug),
    );
  }, [collectionSlug]);

  const availableBrands = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of baseProducts) {
      counts.set(item.brand, (counts.get(item.brand) || 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [baseProducts]);

  const availableCategories = useMemo(() => {
    return CATEGORY_LABELS.map((cat) => ({
      ...cat,
      count: baseProducts.filter((item) => item.category === cat.key).length,
    })).filter((cat) => cat.count > 0);
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const queryLower = filters.query.trim().toLowerCase();
    const min = filters.minPrice ? Number(filters.minPrice) : null;
    const max = filters.maxPrice ? Number(filters.maxPrice) : null;

    const result = baseProducts.filter((item) => {
      if (queryLower) {
        const haystack =
          `${item.name} ${item.brand} ${item.colourway} ${item.category}`.toLowerCase();
        if (!haystack.includes(queryLower)) return false;
      }
      if (
        filters.brands.length > 0 &&
        !filters.brands.includes(item.brand)
      ) {
        return false;
      }
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(item.category)
      ) {
        return false;
      }
      if (
        filters.sizes.length > 0 &&
        !filters.sizes.some((s) => item.sizesUk.includes(s))
      ) {
        return false;
      }
      if (min !== null && !Number.isNaN(min) && item.priceInr < min) {
        return false;
      }
      if (max !== null && !Number.isNaN(max) && item.priceInr > max) {
        return false;
      }
      if (filters.inStockOnly && !item.inStock) {
        return false;
      }
      return true;
    });

    const sorted = [...result];
    if (sortBy === "newest") {
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    } else if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.priceInr - b.priceInr);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.priceInr - a.priceInr);
    }

    return sorted;
  }, [baseProducts, filters, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE,
  );

  const activeFilterCount =
    (filters.query.trim() ? 1 : 0) +
    filters.brands.length +
    filters.categories.length +
    filters.sizes.length +
    (filters.minPrice || filters.maxPrice ? 1 : 0) +
    (filters.inStockOnly ? 1 : 0);

  function resetAllFilters() {
    setFilters({
      query: "",
      brands: [],
      categories: [],
      sizes: [],
      minPrice: "",
      maxPrice: "",
      inStockOnly: false,
    });
    setCurrentPage(1);
  }

  function toggleBrand(brand: string) {
    setFilters((prev) => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter((b) => b !== brand)
        : [...prev.brands, brand],
    }));
    setCurrentPage(1);
  }

  function toggleCategory(category: SneakerCategory) {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
    setCurrentPage(1);
  }

  function toggleSize(size: number) {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
    setCurrentPage(1);
  }

  const filterSidebarElement = (
    <FilterSidebar
      filters={filters}
      availableBrands={availableBrands}
      availableCategories={availableCategories}
      activeFilterCount={activeFilterCount}
      onQueryChange={(q) => {
        setFilters((prev) => ({ ...prev, query: q }));
        setCurrentPage(1);
      }}
      onToggleBrand={toggleBrand}
      onToggleCategory={toggleCategory}
      onToggleSize={toggleSize}
      onPriceChange={(field, value) => {
        setFilters((prev) => ({ ...prev, [field]: value }));
        setCurrentPage(1);
      }}
      onToggleInStock={(inStockOnly) => {
        setFilters((prev) => ({ ...prev, inStockOnly }));
        setCurrentPage(1);
      }}
      onClearAll={resetAllFilters}
    />
  );

  return (
    <div className="pb-20 pt-6 lg:pb-16 lg:pt-8">
      <Container>
        <nav aria-label="Breadcrumb" className="text-[12px] text-ink-subtle">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{breadcrumbLabel}</li>
          </ol>
        </nav>

        <div className="mt-4 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[32px]">
              {title}
            </h1>
            {description && (
              <p className="mt-1.5 max-w-2xl text-[14px] text-ink-muted">
                {description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[13px] text-ink-muted tabular-nums">
              {filteredProducts.length} pairs
            </span>
            <label htmlFor="catalogue-sort" className="sr-only">
              Sort sneakers
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setCurrentPage(1);
              }}
              className="h-9 rounded-[4px] border border-border-strong bg-bg px-3 text-[13px] font-medium text-ink focus:border-ink focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="mt-4 border border-border bg-surface-subtle px-4 py-2.5 text-[12px] text-ink-muted">
          Development preview: Displayed sneakers are temporary demo entries for
          layout and filter testing, not live SIX7 store inventory.
        </div>

        <div className="mt-8 flex items-start gap-8">
          <aside
            aria-label="Catalogue filters"
            className="hidden w-[256px] shrink-0 border-r border-border pr-6 lg:block"
          >
            {filterSidebarElement}
          </aside>

          <div className="min-w-0 flex-1">
            <ProductGrid
              products={paginatedProducts}
              onResetFilters={resetAllFilters}
            />
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </div>
        </div>
      </Container>

      {/* Mobile sticky filter bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg px-4 py-3 lg:hidden">
        <button
          type="button"
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[6px] border border-ink bg-bg text-[13px] font-semibold text-ink"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
          </span>
        </button>
      </div>

      <MobileFilterSheet
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        onClearAll={resetAllFilters}
        resultCount={filteredProducts.length}
      >
        {filterSidebarElement}
      </MobileFilterSheet>
    </div>
  );
}
