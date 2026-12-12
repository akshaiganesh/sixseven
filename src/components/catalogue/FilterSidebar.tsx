"use client";

import { Search } from "lucide-react";
import {
  COLOUR_SWATCHES,
  formatInrPrice,
  type SneakerCategory,
  type SneakerColour,
} from "@/data/demo-sneakers";
import { SizeFilterGrid } from "@/components/catalogue/SizeFilterGrid";

export interface FilterState {
  query: string;
  categories: SneakerCategory[];
  brands: string[];
  sizes: number[];
  maxPrice: number;
  colours: SneakerColour[];
  inStockOnly: boolean;
}

export const MIN_PRICE_INR = 3000;
export const MAX_PRICE_INR = 15000;

interface FilterSidebarProps {
  filters: FilterState;
  availableCategories: { key: SneakerCategory; label: string; count: number }[];
  availableBrands: { name: string; count: number }[];
  activeFilterCount: number;
  onQueryChange: (q: string) => void;
  onToggleCategory: (category: SneakerCategory) => void;
  onToggleBrand: (brand: string) => void;
  onToggleSize: (size: number) => void;
  onMaxPriceChange: (value: number) => void;
  onToggleColour: (colour: SneakerColour) => void;
  onToggleInStockOnly: () => void;
  onClearAll: () => void;
}

export function FilterSidebar({
  filters,
  availableCategories,
  availableBrands,
  activeFilterCount,
  onQueryChange,
  onToggleCategory,
  onToggleBrand,
  onToggleSize,
  onMaxPriceChange,
  onToggleColour,
  onToggleInStockOnly,
  onClearAll,
}: FilterSidebarProps) {
  const sliderPercent =
    ((filters.maxPrice - MIN_PRICE_INR) / (MAX_PRICE_INR - MIN_PRICE_INR)) * 100;

  return (
    <div className="w-full divide-y divide-black/15">
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted tabular-nums">
            {activeFilterCount} ACTIVE
          </span>
          <button
            type="button"
            onClick={onClearAll}
            className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink underline underline-offset-2 hover:opacity-60"
          >
            CLEAR ALL
          </button>
        </div>
      )}

      <div className="py-4 first:pt-0">
        <label
          htmlFor="catalogue-search"
          className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink"
        >
          SEARCH
        </label>
        <div className="relative mt-2.5">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={filters.query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="SEARCH MODEL..."
            className="h-9 w-full rounded-[4px] border border-black/20 bg-white pl-8 pr-2.5 text-[11.5px] font-medium uppercase tracking-[0.04em] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      {availableCategories.length > 0 && (
        <div className="py-4">
          <h2 className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
            CATEGORY
          </h2>
          <ul className="mt-2.5 space-y-2">
            {availableCategories.map((cat) => {
              const checked = filters.categories.includes(cat.key);
              return (
                <li key={cat.key}>
                  <label className="flex cursor-pointer items-center gap-2.5 text-[11.5px] uppercase tracking-[0.04em] text-ink-muted hover:text-ink">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleCategory(cat.key)}
                      className="h-3.5 w-3.5 rounded-[2px] border-black/30 accent-ink"
                    />
                    <span className={checked ? "font-bold text-ink" : ""}>
                      {cat.label}{" "}
                      <span className="text-ink-subtle tabular-nums">
                        ({cat.count})
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="py-4">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
          BRAND
        </h2>
        <ul className="mt-2.5 space-y-2">
          {availableBrands.map((brand) => {
            const checked = filters.brands.includes(brand.name);
            return (
              <li key={brand.name}>
                <label className="flex cursor-pointer items-center gap-2.5 text-[11.5px] uppercase tracking-[0.04em] text-ink-muted hover:text-ink">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleBrand(brand.name)}
                    className="h-3.5 w-3.5 rounded-[2px] border-black/30 accent-ink"
                  />
                  <span className={checked ? "font-bold text-ink" : ""}>
                    {brand.name}{" "}
                    <span className="text-ink-subtle tabular-nums">
                      ({brand.count})
                    </span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="py-4">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
          UK SIZE
        </h2>
        <div className="mt-2.5">
          <SizeFilterGrid
            selectedSizes={filters.sizes}
            onToggleSize={onToggleSize}
          />
        </div>
      </div>

      <div className="py-4">
        <label
          htmlFor="price-range-slider"
          className="block text-[11px] font-bold uppercase tracking-[0.08em] text-ink"
        >
          PRICE
        </label>
        <div className="mt-3">
          <input
            id="price-range-slider"
            type="range"
            min={MIN_PRICE_INR}
            max={MAX_PRICE_INR}
            step={500}
            value={filters.maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            style={{
              background: `linear-gradient(to right, #000000 0%, #000000 ${sliderPercent}%, #d4d4d4 ${sliderPercent}%, #d4d4d4 100%)`,
            }}
            className="six7-price-slider w-full"
          />
          <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.04em] text-ink-muted tabular-nums">
            {formatInrPrice(MIN_PRICE_INR)} — {formatInrPrice(filters.maxPrice)}
          </p>
        </div>
      </div>

      <div className="py-4">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
          AVAILABILITY
        </h2>
        <label className="mt-2.5 flex cursor-pointer items-center gap-2.5 text-[11.5px] uppercase tracking-[0.04em] text-ink-muted hover:text-ink">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={onToggleInStockOnly}
            className="h-3.5 w-3.5 rounded-[2px] border-black/30 accent-ink"
          />
          <span className={filters.inStockOnly ? "font-bold text-ink" : ""}>
            IN STOCK ONLY
          </span>
        </label>
      </div>

      <div className="py-4">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
          COLOUR
        </h2>
        <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
          {COLOUR_SWATCHES.map((swatch) => {
            const isSelected = filters.colours.includes(swatch.key);
            return (
              <button
                key={swatch.key}
                type="button"
                onClick={() => onToggleColour(swatch.key)}
                aria-label={`Filter by ${swatch.label}`}
                aria-pressed={isSelected}
                style={{ backgroundColor: swatch.hex }}
                className={`h-5 w-5 rounded-full transition-transform duration-150 ${
                  swatch.bordered ? "border border-black/25" : ""
                } ${
                  isSelected
                    ? "ring-2 ring-ink ring-offset-2 ring-offset-bg"
                    : "hover:scale-110"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
