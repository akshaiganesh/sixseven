"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Menu, Minus, Plus, Search, X } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { DEMO_COLLECTIONS } from "@/data/demo-sneakers";

interface BrandNavEntry {
  brand: string;
  href: string;
  count: number;
}

interface MobileNavDrawerProps {
  brandItems: BrandNavEntry[];
  lightTrigger?: boolean;
}

const PRIMARY_LINKS = [
  { num: "01", label: "Home", href: "/" },
  { num: "02", label: "All Sneakers", href: "/sneakers" },
  { num: "03", label: "Shop Directory", href: "/shop" },
  { num: "04", label: "Collections", href: "/collections" },
  { num: "05", label: "About DANKIES", href: "/about" },
];

export function MobileNavDrawer({
  brandItems,
  lightTrigger = false,
}: MobileNavDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(true);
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
        className={`inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-[13px] font-medium transition-colors ${
          lightTrigger
            ? "text-white hover:bg-white/10"
            : "text-ink hover:bg-[#F5F5F5]"
        }`}
      >
        <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-start bg-dark/40 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="DANKIES navigation"
          onClick={() => setIsOpen(false)}
        >
          <div
            id="mobile-navigation-drawer"
            className="flex h-full w-full max-w-[380px] flex-col overflow-y-auto bg-white px-6 py-6 shadow-[0_24px_64px_rgba(10,10,10,0.16)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-5">
              <BrandLogo tone="dark" size="sm" />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F5] text-ink transition-colors hover:bg-[#EAEAEA]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Search */}
            <form onSubmit={handleSearch} className="mt-2">
              <div className="flex items-center gap-2.5 rounded-full bg-[#F5F5F5] px-4 py-2.5">
                <Search className="h-4 w-4 shrink-0 text-ink-subtle" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sneakers or brands..."
                  className="w-full bg-transparent text-[13.5px] text-ink placeholder:text-ink-subtle focus:outline-none"
                />
              </div>
            </form>

            {/* Primary Links */}
            <nav className="mt-6 space-y-1">
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-baseline justify-between py-2.5 text-[18px] font-semibold tracking-[-0.02em] text-ink"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-ink-subtle">
                    {item.num}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Brands */}
            <div className="mt-6 pt-4">
              <button
                type="button"
                onClick={() => setBrandsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle"
              >
                <span>Brands</span>
                {brandsOpen ? (
                  <Minus className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </button>
              {brandsOpen && (
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {brandItems.map((entry) => (
                    <Link
                      key={entry.brand}
                      href={entry.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between rounded-[4px] bg-[#F7F7F7] px-3 py-2 text-[13px] font-medium text-ink"
                    >
                      <span>{entry.brand}</span>
                      <span className="font-mono text-[10.5px] text-ink-subtle">
                        {entry.count}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Collections */}
            <div className="mt-4 pt-2">
              <button
                type="button"
                onClick={() => setCollectionsOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-subtle"
              >
                <span>Collections</span>
                {collectionsOpen ? (
                  <Minus className="h-3.5 w-3.5" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
              </button>
              {collectionsOpen && (
                <div className="mt-2 space-y-2">
                  {DEMO_COLLECTIONS.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between py-1.5 text-[14px] font-medium text-ink"
                    >
                      <span>{col.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-auto pt-8 text-[12px] text-ink-subtle">
              <div className="flex gap-5">
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  Contact
                </Link>
                <Link href="/policies" onClick={() => setIsOpen(false)}>
                  Policies
                </Link>
                <Link href="/cart" onClick={() => setIsOpen(false)}>
                  Bag
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
