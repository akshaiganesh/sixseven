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
export const MAX_PRICE_INR = 20000;

const PRICE_PRESETS = [
  { label: "Under ₹6k", max: 6000 },
  { label: "Up to ₹10k", max: 10000 },
  { label: "All", max: MAX_PRICE_INR },
];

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
    <div className="w-full space-y-6">
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between pb-3.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted tabular-nums">
            {activeFilterCount} active
          </span>
          <button
            type="button"
            onClick={onClearAll}
            className="text-[12.5px] font-medium text-ink underline underline-offset-2 hover:text-ink-muted"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Search */}
      <div className="py-4 first:pt-0">
        <label
          htmlFor="catalogue-search"
          className="block text-[13px] font-semibold text-ink"
        >
          Find your pair
        </label>
        <div className="relative mt-2">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={filters.query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Model, colourway..."
            className="h-10 w-full rounded-full bg-[#F6F6F6] pl-9 pr-3 text-[13px] text-ink placeholder:text-ink-subtle focus:bg-[#EFEFEF] focus:outline-none"
          />
        </div>
      </div>

      {/* Category */}
      {availableCategories.length > 0 && (
        <details open className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-ink">
            <span>Category</span>
            <span className="text-[14px] text-ink-subtle transition-transform duration-150 group-open:rotate-45">
              +
            </span>
          </summary>
          <ul className="mt-2.5 space-y-2">
            {availableCategories.map((cat) => {
              const checked = filters.categories.includes(cat.key);
              return (
                <li key={cat.key}>
                  <label className="flex cursor-pointer items-center justify-between text-[13.5px] text-ink-muted hover:text-ink">
                    <span className="flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleCategory(cat.key)}
                        className="h-3.5 w-3.5 rounded-[3px] border-border-strong accent-ink"
                      />
                      <span className={checked ? "font-semibold text-ink" : ""}>
                        {cat.label}
                      </span>
                    </span>
                    <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                      {cat.count}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </details>
      )}

      {/* Brand */}
      <details open className="group py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-ink">
          <span>Brand</span>
          <span className="text-[14px] text-ink-subtle transition-transform duration-150 group-open:rotate-45">
            +
          </span>
        </summary>
        <ul className="mt-2.5 space-y-2">
          {availableBrands.map((brand) => {
            const checked = filters.brands.includes(brand.name);
            return (
              <li key={brand.name}>
                <label className="flex cursor-pointer items-center justify-between text-[13.5px] text-ink-muted hover:text-ink">
                  <span className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleBrand(brand.name)}
                      className="h-3.5 w-3.5 rounded-[3px] border-border-strong accent-ink"
                    />
                    <span className={checked ? "font-semibold text-ink" : ""}>
                      {brand.name}
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                    {brand.count}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </details>

      {/* UK Size */}
      <details open className="group py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-ink">
          <span>Size (UK)</span>
          <span className="text-[14px] text-ink-subtle transition-transform duration-150 group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="mt-2.5">
          <SizeFilterGrid
            selectedSizes={filters.sizes}
            onToggleSize={onToggleSize}
          />
        </div>
      </details>

      {/* Price */}
      <details open className="group py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-ink">
          <span>Price</span>
          <span className="text-[14px] text-ink-subtle transition-transform duration-150 group-open:rotate-45">
            +
          </span>
        </summary>
        <div className="mt-3">
          <div className="mb-3 flex flex-wrap gap-1.5">
            {PRICE_PRESETS.map((preset) => {
              const active = filters.maxPrice === preset.max;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => onMaxPriceChange(preset.max)}
                  className={`rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-colors ${
                    active
                      ? "bg-dark text-white"
                      : "bg-[#F5F5F5] text-ink-muted hover:bg-[#EAEAEA] hover:text-ink"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <input
            id="price-range-slider"
            type="range"
            min={MIN_PRICE_INR}
            max={MAX_PRICE_INR}
            step={500}
            value={filters.maxPrice}
            aria-label="Maximum price in INR"
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            style={{
              background: `linear-gradient(to right, #0a0a0a 0%, #0a0a0a ${sliderPercent}%, #e5e5e5 ${sliderPercent}%, #e5e5e5 100%)`,
            }}
            className="six7-price-slider w-full"
          />
          <p className="mt-2 font-mono text-[11.5px] text-ink-muted tabular-nums">
            {formatInrPrice(MIN_PRICE_INR)} — {formatInrPrice(filters.maxPrice)}
          </p>
        </div>
      </details>

      {/* Availability */}
      <div className="py-4">
        <label className="flex cursor-pointer items-center justify-between text-[13.5px] text-ink-muted hover:text-ink">
          <span className={filters.inStockOnly ? "font-semibold text-ink" : ""}>
            In stock pairs only
          </span>
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={onToggleInStockOnly}
            className="h-4 w-4 rounded-[3px] border-border-strong accent-ink"
          />
        </label>
      </div>

      {/* Colour */}
      <div className="py-4">
        <h3 className="text-[13px] font-semibold text-ink">Colour</h3>
        <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
          {COLOUR_SWATCHES.map((swatch) => {
            const isSelected = filters.colours.includes(swatch.value);
            return (
              <button
                key={swatch.value}
                type="button"
                onClick={() => onToggleColour(swatch.value)}
                aria-label={`Filter by ${swatch.label}`}
                aria-pressed={isSelected}
                style={{ backgroundColor: swatch.hex }}
                className={`h-5 w-5 rounded-full transition-transform duration-150 ${
                  swatch.value === "white" ? "ring-1 ring-black/15" : ""
                } ${
                  isSelected
                    ? "ring-2 ring-ink ring-offset-2"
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
