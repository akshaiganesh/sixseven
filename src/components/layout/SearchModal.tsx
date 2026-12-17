"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, X } from "lucide-react";
import { DEMO_SNEAKERS, formatInrPrice } from "@/data/demo-sneakers";
import { SneakerMedia } from "@/components/ui/SneakerMedia";

const QUICK_CHIPS = [
  "New Balance",
  "Nike",
  "Converse",
  "Adidas",
  "Jordan 1",
];

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_SNEAKERS.slice(0, 5);
    return DEMO_SNEAKERS.filter((item) => {
      const hay =
        `${item.name} ${item.brand} ${item.colourway} ${item.category}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [query]);

  if (!open) return null;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    onClose();
    router.push(
      trimmed ? `/sneakers?q=${encodeURIComponent(trimmed)}` : "/sneakers",
    );
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search DANKIES catalogue"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-start justify-center bg-dark/45 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="editorial-fade-up w-full max-w-[740px] bg-white p-6 shadow-[0_24px_64px_rgba(10,10,10,0.18)] sm:p-8"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-subtle">
            SEARCH DANKIES
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F5] text-ink transition-colors hover:bg-dark hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5">
          <div className="flex items-center gap-3 rounded-full bg-[#F6F6F6] px-4 py-3">
            <Search
              className="h-5 w-5 shrink-0 text-ink-subtle"
              aria-hidden="true"
            />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search New Balance, Nike, Converse, Adidas..."
              className="w-full bg-transparent text-[16px] text-ink placeholder:text-ink-subtle focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-dark px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Search
            </button>
          </div>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className="rounded-full bg-[#F5F5F5] px-3.5 py-1.5 text-[12px] font-medium text-ink transition-colors hover:bg-dark hover:text-white"
            >
              {chip}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between pb-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-subtle">
              {query.trim()
                ? `${matches.length} MATCHES`
                : "FEATURED DEMO PAIRS"}
            </span>
            <Link
              href="/sneakers"
              onClick={onClose}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-ink hover:underline"
            >
              <span>Browse all</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {matches.length === 0 ? (
            <p className="py-8 text-center text-[13.5px] text-ink-muted">
              No demo sneakers matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {matches.map((item) => (
                <Link
                  key={item.slug}
                  href={`/sneakers/${item.slug}`}
                  onClick={onClose}
                  className="group flex items-center gap-3.5 p-2 transition-colors hover:bg-[#F6F6F6]"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden bg-[#F6F6F6]">
                    <SneakerMedia
                      src={item.image}
                      alt={item.name}
                      slug={item.slug}
                      brand={item.brand}
                      objectPosition={item.imageObjectPosition}
                      compact
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-subtle">
                      {item.brand}
                    </p>
                    <p className="truncate text-[13.5px] font-medium text-ink">
                      {item.name}
                    </p>
                    <p className="font-mono text-[12px] text-ink-muted tabular-nums">
                      {formatInrPrice(item.priceInr)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
