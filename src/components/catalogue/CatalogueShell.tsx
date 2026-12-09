"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpDown, SlidersHorizontal } from "lucide-react";
import {
  ALL_BRANDS,
  DEMO_SNEAKERS,
  type SneakerColour,
} from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import {
  FilterSidebar,
  MAX_PRICE_INR,
  type FilterState,
} from "@/components/catalogue/FilterSidebar";
import { MobileFilterSheet } from "@/components/catalogue/MobileFilterSheet";
import { ProductGrid } from "@/components/catalogue/ProductGrid";
import { Pagination } from "@/components/catalogue/Pagination";

type SortOption = "newest" | "featured" | "price-asc" | "price-desc";

const ITEMS_PER_PAGE = 9;

interface CatalogueShellProps {
  title: string;
  description?: string;
  collectionSlug?: string;
}

export function CatalogueShell({
  title,
  description,
  collectionSlug,
}: CatalogueShellProps) {
  const searchParams = useSearchParams();

  const initialBrand = searchParams.get("brand");
  const initialSort = (searchParams.get("sort") as SortOption) || "newest";
  const initialQuery = searchParams.get("q") || "";

  const [filters, setFilters] = useState<FilterState>(() => ({
    query: initialQuery,
    brands: initialBrand ? [initialBrand] : [],
    sizes: [],
    maxPrice: MAX_PRICE_INR,
    colours: [],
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
    return ALL_BRANDS.map((name) => ({
      name,
      count: baseProducts.filter((item) => item.brand === name).length,
    })).filter((b) => b.count > 0);
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const queryLower = filters.query.trim().toLowerCase();

    const result = baseProducts.filter((item) => {
      if (queryLower) {
        const haystack =
          `${item.name} ${item.brand} ${item.colourway} ${item.category}`.toLowerCase();
        if (!haystack.includes(queryLower)) return false;
      }
      if (filters.brands.length > 0 && !filters.brands.includes(item.brand)) {
        return false;
      }
      if (
        filters.sizes.length > 0 &&
        !filters.sizes.some((s) => item.sizesUk.includes(s))
      ) {
        return false;
      }
      if (item.priceInr > filters.maxPrice) {
        return false;
      }
      if (
        filters.colours.length > 0 &&
        !filters.colours.includes(item.colour)
      ) {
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
    filters.sizes.length +
    (filters.maxPrice < MAX_PRICE_INR ? 1 : 0) +
    filters.colours.length;

  function resetAllFilters() {
    setFilters({
      query: "",
      brands: [],
      sizes: [],
      maxPrice: MAX_PRICE_INR,
      colours: [],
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

  function toggleSize(size: number) {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
    setCurrentPage(1);
  }

  function toggleColour(colour: SneakerColour) {
    setFilters((prev) => ({
      ...prev,
      colours: prev.colours.includes(colour)
        ? prev.colours.filter((c) => c !== colour)
        : [...prev.colours, colour],
    }));
    setCurrentPage(1);
  }

  const filterSidebarElement = (
    <FilterSidebar
      filters={filters}
      availableBrands={availableBrands}
      activeFilterCount={activeFilterCount}
      onQueryChange={(q) => {
        setFilters((prev) => ({ ...prev, query: q }));
        setCurrentPage(1);
      }}
      onToggleBrand={toggleBrand}
      onToggleSize={toggleSize}
      onMaxPriceChange={(maxPrice) => {
        setFilters((prev) => ({ ...prev, maxPrice }));
        setCurrentPage(1);
      }}
      onToggleColour={toggleColour}
      onClearAll={resetAllFilters}
    />
  );

  return (
    <div className="py-8 md:py-10">
      <Container>
        {/* Header row matching reference */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="font-heading text-[30px] font-extrabold tracking-[-0.03em] text-ink md:text-[36px]">
              {title}
            </h1>
            <span className="text-[13.5px] font-medium text-ink-subtle tabular-nums">
              ({filteredProducts.length} Products)
            </span>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <label htmlFor="catalogue-sort" className="text-[13px] text-ink-muted">
              Sort:
            </label>
            <select
              id="catalogue-sort"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setCurrentPage(1);
              }}
              className="h-9 rounded-[5px] border border-transparent bg-bg px-2 text-[13.5px] font-bold text-ink focus:border-ink focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {description && (
          <p className="mt-1.5 max-w-2xl text-[13.5px] text-ink-muted">
            {description}
          </p>
        )}

        {/* Mobile Filters / Sort bar matching reference */}
        <div className="mt-4 grid grid-cols-2 divide-x divide-border border-y border-border lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex h-11 items-center justify-center gap-2 text-[13px] font-semibold text-ink"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </span>
          </button>

          <div className="flex h-11 items-center justify-center gap-1.5 px-2">
            <ArrowUpDown className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
            <label htmlFor="mobile-catalogue-sort" className="sr-only">
              Sort sneakers
            </label>
            <select
              id="mobile-catalogue-sort"
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setCurrentPage(1);
              }}
              className="bg-transparent text-[13px] font-semibold text-ink focus:outline-none"
            >
              <option value="newest">Sort: Newest</option>
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low–High</option>
              <option value="price-desc">Price: High–Low</option>
            </select>
          </div>
        </div>

        <p className="mt-3 text-[12px] text-ink-subtle">
          Development demo catalogue — placeholder sneaker graphics and sample
          prices until real store inventory is supplied.
        </p>

        <div className="mt-6 flex items-start gap-8">
          <aside
            aria-label="Catalogue filters"
            className="hidden w-[210px] shrink-0 lg:block"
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
