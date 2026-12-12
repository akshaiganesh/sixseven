"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, type ReadonlyURLSearchParams } from "next/navigation";
import {
  ArrowUpDown,
  Grid3x3,
  LayoutGrid,
  SlidersHorizontal,
} from "lucide-react";
import {
  ALL_BRANDS,
  DEMO_SNEAKERS,
  type SneakerCategory,
  type SneakerColour,
} from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import {
  FilterSidebar,
  MAX_PRICE_INR,
  type FilterState,
} from "@/components/catalogue/FilterSidebar";
import { MobileFilterSheet } from "@/components/catalogue/MobileFilterSheet";
import { ProductGrid, type GridDensity } from "@/components/catalogue/ProductGrid";
import { Pagination } from "@/components/catalogue/Pagination";

type SortOption = "newest" | "featured" | "price-asc" | "price-desc";

const VALID_CATEGORIES: SneakerCategory[] = [
  "basketball",
  "lifestyle",
  "running",
  "classics",
];

const CATEGORY_LABELS: Record<SneakerCategory, string> = {
  basketball: "Basketball",
  lifestyle: "Lifestyle",
  running: "Running",
  classics: "Classics",
};

const ITEMS_PER_PAGE = 9;

interface CatalogueShellProps {
  title: string;
  description?: string;
  collectionSlug?: string;
}

function parseCategoryParam(raw: string | null): SneakerCategory[] {
  if (!raw) return [];
  const lower = raw.toLowerCase() as SneakerCategory;
  return VALID_CATEGORIES.includes(lower) ? [lower] : [];
}

export function CatalogueShell(props: CatalogueShellProps) {
  const searchParams = useSearchParams();
  return <CatalogueShellInner key={searchParams.toString()} {...props} searchParams={searchParams} />;
}

interface CatalogueShellInnerProps extends CatalogueShellProps {
  searchParams: ReadonlyURLSearchParams;
}

function CatalogueShellInner({
  title,
  description,
  collectionSlug,
  searchParams,
}: CatalogueShellInnerProps) {
  const [filters, setFilters] = useState<FilterState>(() => {
    const brand = searchParams.get("brand");
    const cat = parseCategoryParam(searchParams.get("category"));
    const q = searchParams.get("q") || "";
    return {
      query: q,
      categories: cat,
      brands: brand ? [brand] : [],
      sizes: [],
      maxPrice: MAX_PRICE_INR,
      colours: [],
      inStockOnly: false,
    };
  });

  const [sortBy, setSortBy] = useState<SortOption>(
    (searchParams.get("sort") as SortOption) || "newest",
  );
  const [density, setDensity] = useState<GridDensity>("default");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const baseProducts = useMemo(() => {
    if (!collectionSlug) return DEMO_SNEAKERS;
    return DEMO_SNEAKERS.filter((item) =>
      item.collectionSlugs.includes(collectionSlug),
    );
  }, [collectionSlug]);

  const availableCategories = useMemo(() => {
    return VALID_CATEGORIES.map((key) => ({
      key,
      label: CATEGORY_LABELS[key],
      count: baseProducts.filter((item) => item.category === key).length,
    })).filter((c) => c.count > 0);
  }, [baseProducts]);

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
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(item.category)
      ) {
        return false;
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

  const itemsPerPage = density === "overview" ? 12 : ITEMS_PER_PAGE;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / itemsPerPage),
  );
  const safePage = Math.min(currentPage, totalPages);
  const paginatedProducts = filteredProducts.slice(
    (safePage - 1) * itemsPerPage,
    safePage * itemsPerPage,
  );

  const activeFilterCount =
    (filters.query.trim() ? 1 : 0) +
    filters.categories.length +
    filters.brands.length +
    filters.sizes.length +
    (filters.maxPrice < MAX_PRICE_INR ? 1 : 0) +
    filters.colours.length +
    (filters.inStockOnly ? 1 : 0);

  function resetAllFilters() {
    setFilters({
      query: "",
      categories: [],
      brands: [],
      sizes: [],
      maxPrice: MAX_PRICE_INR,
      colours: [],
      inStockOnly: false,
    });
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
      availableCategories={availableCategories}
      availableBrands={availableBrands}
      activeFilterCount={activeFilterCount}
      onQueryChange={(q) => {
        setFilters((prev) => ({ ...prev, query: q }));
        setCurrentPage(1);
      }}
      onToggleCategory={toggleCategory}
      onToggleBrand={toggleBrand}
      onToggleSize={toggleSize}
      onMaxPriceChange={(maxPrice) => {
        setFilters((prev) => ({ ...prev, maxPrice }));
        setCurrentPage(1);
      }}
      onToggleColour={toggleColour}
      onToggleInStockOnly={() => {
        setFilters((prev) => ({ ...prev, inStockOnly: !prev.inStockOnly }));
        setCurrentPage(1);
      }}
      onClearAll={resetAllFilters}
    />
  );

  return (
    <div className="editorial-fade-up py-6 md:py-8">
      <Container>
        {/* Breadcrumb row adapted from Dankies */}
        <nav
          aria-label="Breadcrumb"
          className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink-subtle"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                HOME
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link href="/shop" className="hover:text-ink">
                SHOP
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li className="text-ink">{title.toUpperCase()}</li>
          </ol>
        </nav>

        {/* Header + Sort + Grid Density row */}
        <div className="mt-4 flex flex-col justify-between gap-4 border-b border-black/15 pb-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-heading text-[28px] font-black uppercase tracking-[-0.03em] text-ink md:text-[36px]">
              {title}
            </h1>
            {description && (
              <p className="mt-1 max-w-2xl text-[12.5px] text-ink-muted">
                {description}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-subtle tabular-nums">
              {filteredProducts.length} ITEMS
            </span>

            <div className="hidden items-center gap-2 sm:flex">
              <label
                htmlFor="catalogue-sort"
                className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted"
              >
                SORT:
              </label>
              <select
                id="catalogue-sort"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setCurrentPage(1);
                }}
                className="h-8 rounded-[4px] border border-black/20 bg-white px-2.5 text-[11px] font-bold uppercase tracking-[0.05em] text-ink focus:border-ink focus:outline-none"
              >
                <option value="newest">Newest</option>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {/* Dankies Default vs Zoom-out Overview density switcher */}
            <div
              role="group"
              aria-label="Grid density view"
              className="inline-flex items-center border border-black/20 bg-white"
            >
              <button
                type="button"
                onClick={() => {
                  setDensity("default");
                  setCurrentPage(1);
                }}
                aria-label="Default studio grid"
                aria-pressed={density === "default"}
                className={`inline-flex h-8 w-8 items-center justify-center transition-colors duration-150 ${
                  density === "default"
                    ? "bg-dark text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setDensity("overview");
                  setCurrentPage(1);
                }}
                aria-label="Compact overview grid"
                aria-pressed={density === "overview"}
                className={`inline-flex h-8 w-8 items-center justify-center transition-colors duration-150 ${
                  density === "overview"
                    ? "bg-dark text-white"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                <Grid3x3 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Filters / Sort bar */}
        <div className="grid grid-cols-2 divide-x divide-black/15 border-b border-black/15 lg:hidden">
          <button
            type="button"
            onClick={() => setIsMobileFilterOpen(true)}
            className="flex h-11 items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.08em] text-ink"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              FILTERS{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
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
              className="bg-transparent text-[11px] font-bold uppercase tracking-[0.06em] text-ink focus:outline-none"
            >
              <option value="newest">SORT: NEWEST</option>
              <option value="featured">SORT: FEATURED</option>
              <option value="price-asc">PRICE: LOW–HIGH</option>
              <option value="price-desc">PRICE: HIGH–LOW</option>
            </select>
          </div>
        </div>

        <p className="mt-3 text-[11px] uppercase tracking-[0.06em] text-ink-subtle">
          DEVELOPMENT DEMO CATALOGUE — PLACEHOLDER GRAPHICS &amp; SAMPLE INR
          PRICES UNTIL VERIFIED INVENTORY IS SUPPLIED.
        </p>

        <div className="mt-6 flex items-start gap-8">
          <aside
            aria-label="Catalogue filters"
            className="hidden w-[220px] shrink-0 lg:block"
          >
            {filterSidebarElement}
          </aside>

          <div className="min-w-0 flex-1">
            <ProductGrid
              products={paginatedProducts}
              onResetFilters={resetAllFilters}
              density={density}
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
