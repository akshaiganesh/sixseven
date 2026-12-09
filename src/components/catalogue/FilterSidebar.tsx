"use client";

import { Search } from "lucide-react";
import type { SneakerCategory } from "@/data/demo-sneakers";
import { FilterAccordion } from "@/components/catalogue/FilterAccordion";
import { SizeFilterGrid } from "@/components/catalogue/SizeFilterGrid";

export interface FilterState {
  query: string;
  brands: string[];
  categories: SneakerCategory[];
  sizes: number[];
  minPrice: string;
  maxPrice: string;
  inStockOnly: boolean;
}

interface FilterSidebarProps {
  filters: FilterState;
  availableBrands: { name: string; count: number }[];
  availableCategories: { key: SneakerCategory; label: string; count: number }[];
  activeFilterCount: number;
  onQueryChange: (q: string) => void;
  onToggleBrand: (brand: string) => void;
  onToggleCategory: (category: SneakerCategory) => void;
  onToggleSize: (size: number) => void;
  onPriceChange: (field: "minPrice" | "maxPrice", value: string) => void;
  onToggleInStock: (inStockOnly: boolean) => void;
  onClearAll: () => void;
  hideCategoryFilter?: boolean;
}

export function FilterSidebar({
  filters,
  availableBrands,
  availableCategories,
  activeFilterCount,
  onQueryChange,
  onToggleBrand,
  onToggleCategory,
  onToggleSize,
  onPriceChange,
  onToggleInStock,
  onClearAll,
  hideCategoryFilter = false,
}: FilterSidebarProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <h2 className="text-[14px] font-semibold text-ink">Filters</h2>
          {activeFilterCount > 0 && (
            <p className="text-[12px] text-ink-subtle tabular-nums">
              {activeFilterCount} active
            </p>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-[12px] font-medium text-ink underline underline-offset-2 transition-colors duration-150 hover:text-ink-muted"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="border-b border-border py-4">
        <label
          htmlFor="catalogue-search"
          className="block text-[13px] font-semibold text-ink"
        >
          Find your pair
        </label>
        <div className="relative mt-2">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={filters.query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search brand or model"
            className="h-10 w-full rounded-[4px] border border-border-strong bg-bg pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      <FilterAccordion title="Brands" activeCount={filters.brands.length}>
        <ul className="space-y-2">
          {availableBrands.map((brand) => {
            const checked = filters.brands.includes(brand.name);
            return (
              <li key={brand.name}>
                <label className="flex cursor-pointer items-center justify-between text-[13px] text-ink-muted hover:text-ink">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleBrand(brand.name)}
                      className="h-4 w-4 rounded-[4px] border-border-strong accent-ink"
                    />
                    <span className={checked ? "font-medium text-ink" : ""}>
                      {brand.name}
                    </span>
                  </span>
                  <span className="text-[12px] text-ink-subtle tabular-nums">
                    {brand.count}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </FilterAccordion>

      {!hideCategoryFilter && (
        <FilterAccordion
          title="Category"
          activeCount={filters.categories.length}
        >
          <ul className="space-y-2">
            {availableCategories.map((cat) => {
              const checked = filters.categories.includes(cat.key);
              return (
                <li key={cat.key}>
                  <label className="flex cursor-pointer items-center justify-between text-[13px] text-ink-muted hover:text-ink">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleCategory(cat.key)}
                        className="h-4 w-4 rounded-[4px] border-border-strong accent-ink"
                      />
                      <span className={checked ? "font-medium text-ink" : ""}>
                        {cat.label}
                      </span>
                    </span>
                    <span className="text-[12px] text-ink-subtle tabular-nums">
                      {cat.count}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </FilterAccordion>
      )}

      <FilterAccordion title="Size (UK)" activeCount={filters.sizes.length}>
        <SizeFilterGrid
          selectedSizes={filters.sizes}
          onToggleSize={onToggleSize}
        />
      </FilterAccordion>

      <FilterAccordion
        title="Price (INR)"
        activeCount={filters.minPrice || filters.maxPrice ? 1 : 0}
      >
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              htmlFor="price-min"
              className="block text-[11px] text-ink-subtle"
            >
              From
            </label>
            <input
              id="price-min"
              type="number"
              min={0}
              inputMode="numeric"
              value={filters.minPrice}
              onChange={(e) => onPriceChange("minPrice", e.target.value)}
              placeholder="₹ 0"
              className="mt-1 h-9 w-full rounded-[4px] border border-border-strong bg-bg px-2.5 text-[13px] text-ink tabular-nums placeholder:text-ink-subtle"
            />
          </div>
          <div>
            <label
              htmlFor="price-max"
              className="block text-[11px] text-ink-subtle"
            >
              To
            </label>
            <input
              id="price-max"
              type="number"
              min={0}
              inputMode="numeric"
              value={filters.maxPrice}
              onChange={(e) => onPriceChange("maxPrice", e.target.value)}
              placeholder="No limit"
              className="mt-1 h-9 w-full rounded-[4px] border border-border-strong bg-bg px-2.5 text-[13px] text-ink tabular-nums placeholder:text-ink-subtle"
            />
          </div>
        </div>
      </FilterAccordion>

      <FilterAccordion
        title="Availability"
        activeCount={filters.inStockOnly ? 1 : 0}
        defaultOpen={false}
      >
        <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-ink-muted hover:text-ink">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onToggleInStock(e.target.checked)}
            className="h-4 w-4 rounded-[4px] border-border-strong accent-ink"
          />
          <span>Demo in-stock only</span>
        </label>
      </FilterAccordion>
    </div>
  );
}
