"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  useSearchParams,
  type ReadonlyURLSearchParams,
} from "next/navigation";
import {
  ArrowUpDown,
  Check,
  Columns3,
  Columns4,
  Grid3x3,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  ALL_BRANDS,
  DEMO_SNEAKERS,
  formatInrPrice,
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
import {
  ProductGrid,
  type GridDensity,
} from "@/components/catalogue/ProductGrid";
import { Pagination } from "@/components/catalogue/Pagination";

type SortOption = "newest" | "featured" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "New arrivals" },
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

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
  return (
    <CatalogueShellInner
      key={searchParams.toString()}
      {...props}
      searchParams={searchParams}
    />
  );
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
  const [density, setDensity] = useState<GridDensity>("3col");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isMobileSortOpen, setIsMobileSortOpen] = useState(false);

  useEffect(() => {
    if (!isMobileSortOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsMobileSortOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMobileSortOpen]);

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

  const itemsPerPage =
    density === "compact" ? 12 : density === "4col" ? 12 : ITEMS_PER_PAGE;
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
    <>
      <div className="pb-20 pt-6 md:pb-16 md:pt-8">
        <Container>
          {/* Clean white-first StreetSole header strip */}
          <div className="pb-6">
            <nav
              aria-label="Breadcrumb"
              className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle"
            >
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-ink">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/shop" className="hover:text-ink">
                    Shop
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-ink">{title}</li>
              </ol>
            </nav>

            <div className="mt-4 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <h1 className="text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[38px]">
                  {title}
                </h1>
                <p className="mt-1.5 max-w-2xl text-[14px] text-ink-muted">
                  {description ??
                    "Development demo catalogue with neutral placeholder frames and sample INR pricing until verified store inventory is supplied."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[12px] text-ink-muted tabular-nums">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "pair" : "pairs"}
                </span>

                <div className="hidden items-center gap-2 lg:flex">
                  <label
                    htmlFor="catalogue-sort"
                    className="text-[12.5px] text-ink-muted"
                  >
                    Sort:
                  </label>
                  <select
                    id="catalogue-sort"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as SortOption);
                      setCurrentPage(1);
                    }}
                    className="h-9 rounded-full bg-[#F5F5F5] px-4 text-[13px] font-medium text-ink focus:outline-none"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Holy Kickss VIEW AS density switcher */}
                <div
                  role="group"
                  aria-label="View as grid layout"
                  className="inline-flex items-center overflow-hidden rounded-full bg-[#F5F5F5] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setDensity("3col");
                      setCurrentPage(1);
                    }}
                    aria-label="3-column grid"
                    aria-pressed={density === "3col"}
                    className={`inline-flex h-9 w-9 items-center justify-center transition-colors ${
                      density === "3col"
                        ? "bg-dark text-white"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <Columns3 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDensity("4col");
                      setCurrentPage(1);
                    }}
                    aria-label="4-column grid"
                    aria-pressed={density === "4col"}
                    className={`hidden h-9 w-9 items-center justify-center transition-colors xl:inline-flex ${
                      density === "4col"
                        ? "bg-dark text-white"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <Columns4 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDensity("compact");
                      setCurrentPage(1);
                    }}
                    aria-label="Compact overview grid"
                    aria-pressed={density === "compact"}
                    className={`inline-flex h-9 w-9 items-center justify-center transition-colors ${
                      density === "compact"
                        ? "bg-dark text-white"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <Grid3x3 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Active removable filter chips */}
          {activeFilterCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {filters.query.trim() && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, query: "" }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3 py-1 text-[12px] font-medium text-ink hover:bg-[#EAEAEA]"
                >
                  <span>&ldquo;{filters.query.trim()}&rdquo;</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
              {filters.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3 py-1 text-[12px] font-medium text-ink hover:bg-[#EAEAEA]"
                >
                  <span>{CATEGORY_LABELS[cat]}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ))}
              {filters.brands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => toggleBrand(brand)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3 py-1 text-[12px] font-medium text-ink hover:bg-[#EAEAEA]"
                >
                  <span>{brand}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ))}
              {filters.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => toggleSize(sz)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3 py-1 text-[12px] font-medium text-ink hover:bg-[#EAEAEA]"
                >
                  <span>UK {sz}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ))}
              {filters.maxPrice < MAX_PRICE_INR && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({
                      ...prev,
                      maxPrice: MAX_PRICE_INR,
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3 py-1 text-[12px] font-medium text-ink hover:bg-[#EAEAEA]"
                >
                  <span>Up to {formatInrPrice(filters.maxPrice)}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
              {filters.inStockOnly && (
                <button
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, inStockOnly: false }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F5] px-3 py-1 text-[12px] font-medium text-ink hover:bg-[#EAEAEA]"
                >
                  <span>In stock</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={resetAllFilters}
                className="ml-1 text-[12px] font-medium text-ink-muted underline underline-offset-2 hover:text-ink"
              >
                Reset all
              </button>
            </div>
          )}

          <div className="mt-8 flex items-start gap-9">
            <aside
              aria-label="Catalogue filters"
              className="hidden w-[240px] shrink-0 lg:sticky lg:top-20 lg:block"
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
      </div>

      {/* Mobile fixed bottom 50/50 Sort | Filter action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-2 bg-white shadow-[0_-8px_24px_rgba(10,10,10,0.06)] lg:hidden">
        <button
          type="button"
          onClick={() => setIsMobileSortOpen(true)}
          className="flex items-center justify-center gap-2 text-[13px] font-semibold text-ink"
        >
          <ArrowUpDown className="h-4 w-4 text-ink-muted" aria-hidden="true" />
          <span>Sort</span>
        </button>

        <button
          type="button"
          onClick={() => setIsMobileFilterOpen(true)}
          className="flex items-center justify-center gap-2 text-[13px] font-semibold text-ink"
        >
          <SlidersHorizontal
            className="h-4 w-4 text-ink-muted"
            aria-hidden="true"
          />
          <span>
            Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
          </span>
        </button>
      </div>

      {/* Mobile Sort Slide-Up Sheet */}
      {isMobileSortOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sort sneakers"
          onClick={() => setIsMobileSortOpen(false)}
          className="fixed inset-0 z-[70] flex items-end bg-dark/45 lg:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="ck-bottom-sheet w-full bg-white px-5 pb-6 pt-5 shadow-[0_-16px_48px_rgba(10,10,10,0.16)]"
          >
            <div className="flex items-center justify-between pb-4">
              <span className="text-[15px] font-semibold text-ink">
                Sort Sneakers
              </span>
              <button
                type="button"
                onClick={() => setIsMobileSortOpen(false)}
                aria-label="Close sort sheet"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F5] text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {SORT_OPTIONS.map((opt) => {
                const active = sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.value);
                      setCurrentPage(1);
                      setIsMobileSortOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-full px-4 py-3 text-[13.5px] font-medium transition-colors ${
                      active
                        ? "bg-dark text-white"
                        : "bg-[#F6F6F6] text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && (
                      <Check
                        className="h-4 w-4 text-ink"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <MobileFilterSheet
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        onClearAll={resetAllFilters}
        resultCount={filteredProducts.length}
      >
        {filterSidebarElement}
      </MobileFilterSheet>
    </>
  );
}
