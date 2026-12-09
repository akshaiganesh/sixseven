"use client";

import { Search } from "lucide-react";
import {
  COLOUR_SWATCHES,
  formatInrPrice,
  type SneakerColour,
} from "@/data/demo-sneakers";
import { SizeFilterGrid } from "@/components/catalogue/SizeFilterGrid";

export interface FilterState {
  query: string;
  brands: string[];
  sizes: number[];
  maxPrice: number;
  colours: SneakerColour[];
}

export const MIN_PRICE_INR = 3000;
export const MAX_PRICE_INR = 15000;

interface FilterSidebarProps {
  filters: FilterState;
  availableBrands: { name: string; count: number }[];
  activeFilterCount: number;
  onQueryChange: (q: string) => void;
  onToggleBrand: (brand: string) => void;
  onToggleSize: (size: number) => void;
  onMaxPriceChange: (value: number) => void;
  onToggleColour: (colour: SneakerColour) => void;
  onClearAll: () => void;
}

export function FilterSidebar({
  filters,
  availableBrands,
  activeFilterCount,
  onQueryChange,
  onToggleBrand,
  onToggleSize,
  onMaxPriceChange,
  onToggleColour,
  onClearAll,
}: FilterSidebarProps) {
  const sliderPercent =
    ((filters.maxPrice - MIN_PRICE_INR) / (MAX_PRICE_INR - MIN_PRICE_INR)) * 100;

  return (
    <div className="w-full space-y-6">
      {activeFilterCount > 0 && (
        <div className="flex items-center justify-between border-b border-border pb-3">
          <span className="text-[12px] font-semibold text-ink-muted tabular-nums">
            {activeFilterCount} active
          </span>
          <button
            type="button"
            onClick={onClearAll}
            className="text-[12px] font-semibold text-ink underline underline-offset-2 hover:text-ink-muted"
          >
            Clear all
          </button>
        </div>
      )}

      <div>
        <label
          htmlFor="catalogue-search"
          className="block text-[13px] font-bold text-ink"
        >
          Search
        </label>
        <div className="relative mt-2">
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle"
            aria-hidden="true"
          />
          <input
            id="catalogue-search"
            type="search"
            value={filters.query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search sneakers..."
            className="h-9 w-full rounded-[5px] border border-border-strong bg-bg pl-8 pr-2.5 text-[12.5px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
          />
        </div>
      </div>

      <div>
        <h2 className="text-[13px] font-bold text-ink">Brand</h2>
        <ul className="mt-2.5 space-y-2">
          {availableBrands.map((brand) => {
            const checked = filters.brands.includes(brand.name);
            return (
              <li key={brand.name}>
                <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-ink-muted hover:text-ink">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleBrand(brand.name)}
                    className="h-3.5 w-3.5 rounded-[3px] border-border-strong accent-ink"
                  />
                  <span className={checked ? "font-semibold text-ink" : ""}>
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

      <div>
        <h2 className="text-[13px] font-bold text-ink">Size (UK)</h2>
        <div className="mt-2.5">
          <SizeFilterGrid
            selectedSizes={filters.sizes}
            onToggleSize={onToggleSize}
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="price-range-slider" className="text-[13px] font-bold text-ink">
            Price
          </label>
        </div>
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
              background: `linear-gradient(to right, #e10502 0%, #e10502 ${sliderPercent}%, #e5e5e5 ${sliderPercent}%, #e5e5e5 100%)`,
            }}
            className="six7-price-slider w-full"
          />
          <p className="mt-2 text-[12px] font-medium text-ink-muted tabular-nums">
            {formatInrPrice(MIN_PRICE_INR)} — {formatInrPrice(filters.maxPrice)}
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-[13px] font-bold text-ink">Colour</h2>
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
                  swatch.bordered ? "border border-border-strong" : ""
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
