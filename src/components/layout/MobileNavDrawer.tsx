"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Menu, Minus, Plus, Search } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { DEMO_COLLECTIONS } from "@/data/demo-sneakers";

interface BrandNavEntry {
  brand: string;
  href: string;
  count: number;
}

interface MobileNavDrawerProps {
  brandItems: BrandNavEntry[];
}

export function MobileNavDrawer({ brandItems }: MobileNavDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setIsOpen(false);
    router.push(
      trimmed ? `/sneakers?q=${encodeURIComponent(trimmed)}` : "/sneakers",
    );
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink transition-colors duration-150 hover:bg-black/5"
      >
        <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-start bg-black/35 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={() => setIsOpen(false)}
        >
          <div
            id="mobile-navigation-drawer"
            className="flex h-full w-full max-w-[340px] flex-col overflow-y-auto border-r border-black/15 bg-bg/95 px-5 py-4 backdrop-blur-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top close bar matching Dankies mobile drawer */}
            <div className="flex items-center justify-between border-b border-black/15 pb-3.5">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>CLOSE</span>
              </button>
              <BrandLogo tone="dark" />
            </div>

            {/* Inline drawer search */}
            <form onSubmit={handleSearch} className="mt-4">
              <label htmlFor="mobile-drawer-search" className="sr-only">
                Search sneakers
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-subtle"
                  aria-hidden="true"
                />
                <input
                  id="mobile-drawer-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SEARCH SNEAKERS..."
                  className="h-10 w-full rounded-[4px] border border-border-strong bg-white pl-9 pr-3 text-[11px] font-medium uppercase tracking-[0.05em] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>
            </form>

            {/* Primary navigation list */}
            <nav aria-label="Mobile" className="mt-5 flex flex-col divide-y divide-black/10 border-y border-black/10">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="py-3 text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
              >
                HOME
              </Link>
              <Link
                href="/shop"
                onClick={() => setIsOpen(false)}
                className="py-3 text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
              >
                SHOP SNEAKERS
              </Link>
              <Link
                href="/sneakers"
                onClick={() => setIsOpen(false)}
                className="py-3 text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
              >
                ALL SNEAKERS
              </Link>

              {/* Expandable Collections group */}
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => setCollectionsOpen((prev) => !prev)}
                  aria-expanded={collectionsOpen}
                  className="flex w-full items-center justify-between py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
                >
                  <span>COLLECTIONS</span>
                  {collectionsOpen ? (
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                {collectionsOpen && (
                  <div className="mb-2 flex flex-col gap-1.5 pl-3">
                    <Link
                      href="/collections"
                      onClick={() => setIsOpen(false)}
                      className="py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted hover:text-ink"
                    >
                      All Collections
                    </Link>
                    {DEMO_COLLECTIONS.map((col) => (
                      <Link
                        key={col.slug}
                        href={`/collections/${col.slug}`}
                        onClick={() => setIsOpen(false)}
                        className="py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted hover:text-ink"
                      >
                        {col.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Expandable Brands group */}
              <div className="py-1">
                <button
                  type="button"
                  onClick={() => setBrandsOpen((prev) => !prev)}
                  aria-expanded={brandsOpen}
                  className="flex w-full items-center justify-between py-2 text-[12px] font-bold uppercase tracking-[0.08em] text-ink"
                >
                  <span>BRANDS</span>
                  {brandsOpen ? (
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                {brandsOpen && (
                  <div className="mb-2 flex flex-col gap-1.5 pl-3">
                    {brandItems.map((entry) => (
                      <Link
                        key={entry.brand}
                        href={entry.href}
                        onClick={() => setIsOpen(false)}
                        className="py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted hover:text-ink"
                      >
                        {entry.brand} ({entry.count})
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Muted utility links */}
            <div className="mt-auto space-y-2 pt-6 text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted">
              <Link
                href="/cart"
                onClick={() => setIsOpen(false)}
                className="block py-1 hover:text-ink"
              >
                YOUR CART
              </Link>
              <Link
                href="/about"
                onClick={() => setIsOpen(false)}
                className="block py-1 hover:text-ink"
              >
                ABOUT CHICKICKS
              </Link>
              <Link
                href="/policies"
                onClick={() => setIsOpen(false)}
                className="block py-1 hover:text-ink"
              >
                SHIPPING &amp; POLICIES
              </Link>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="block py-1 hover:text-ink"
              >
                CONTACT
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
