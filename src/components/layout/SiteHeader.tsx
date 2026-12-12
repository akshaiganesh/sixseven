"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, Search, ShoppingBag, X } from "lucide-react";
import { ALL_BRANDS, DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { MobileNavDrawer } from "@/components/layout/MobileNavDrawer";

const DESKTOP_NAV_ITEMS = [
  { label: "SHOP", href: "/shop" },
  { label: "ALL SNEAKERS", href: "/sneakers" },
  { label: "COURT", href: "/collections/court-essentials" },
  { label: "DAILY ROTATION", href: "/collections/daily-rotation" },
  { label: "RUNNERS", href: "/collections/archival-runners" },
];

export function SiteHeader() {
  const { hydrated, totalCartCount, cartBumpSeq, openCartDrawer } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [brandsOpen, setBrandsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const closeTimerRef = useRef<number | null>(null);
  const router = useRouter();

  const brandItems = useMemo(
    () =>
      ALL_BRANDS.map((brand) => ({
        brand,
        href: `/sneakers?brand=${encodeURIComponent(brand)}`,
        count: DEMO_SNEAKERS.filter((item) => item.brand === brand).length,
      })),
    [],
  );

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  function openBrandsMenu() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setBrandsOpen(true);
  }

  function scheduleCloseBrandsMenu() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setBrandsOpen(false);
      closeTimerRef.current = null;
    }, 120);
  }

  function handleSearchSubmit(event: FormEvent) {
    event.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    if (trimmed) {
      router.push(`/sneakers?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/sneakers");
    }
  }

  return (
    <header
      data-site-header="true"
      className="sticky top-0 z-40 border-b border-black/10 bg-bg"
      onMouseLeave={scheduleCloseBrandsMenu}
    >
      <Container>
        <div className="relative flex h-14 items-center justify-between">
          {/* Mobile menu trigger on left */}
          <div className="flex items-center lg:hidden">
            <MobileNavDrawer brandItems={brandItems} />
          </div>

          {/* Logo: centered on mobile, left-aligned on desktop */}
          <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <BrandLogo tone="dark" />
          </div>

          {/* Desktop centered navigation */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {DESKTOP_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setBrandsOpen(false)}
                className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink transition-opacity duration-150 hover:opacity-60"
              >
                {item.label}
              </Link>
            ))}

            <div
              onMouseEnter={openBrandsMenu}
              onMouseLeave={scheduleCloseBrandsMenu}
              className="relative flex items-center"
            >
              <button
                type="button"
                aria-expanded={brandsOpen}
                aria-controls="desktop-brands-dropdown"
                onClick={() => setBrandsOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 py-2 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink transition-opacity duration-150 hover:opacity-60"
              >
                <span>BRANDS</span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-150 ${
                    brandsOpen ? "rotate-180" : ""
                  }`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>
          </nav>

          {/* Right utilities: Search + Cart Drawer trigger */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setBrandsOpen(false);
                setSearchOpen((prev) => !prev);
              }}
              aria-label="Toggle sneaker search"
              aria-expanded={searchOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink transition-colors duration-150 hover:bg-black/5"
            >
              {searchOpen ? (
                <X className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Search className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setBrandsOpen(false);
                openCartDrawer();
              }}
              data-cart-icon="true"
              aria-label={`Open cart drawer${hydrated && totalCartCount > 0 ? `, ${totalCartCount} items` : ""}`}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink transition-colors duration-150 hover:bg-black/5"
            >
              <ShoppingBag className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
              {hydrated && totalCartCount > 0 && (
                <span
                  key={cartBumpSeq}
                  className={`absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center overflow-hidden rounded-full bg-dark px-1 text-[10px] font-bold leading-none text-white tabular-nums ${
                    cartBumpSeq > 0 ? "cart-bubble--animating" : ""
                  }`}
                >
                  <span className="cart-bubble__text">{totalCartCount}</span>
                </span>
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Full-width Brands hover panel adapted from Dankies mega-menu */}
      {brandsOpen && (
        <div
          id="desktop-brands-dropdown"
          onMouseEnter={openBrandsMenu}
          onMouseLeave={scheduleCloseBrandsMenu}
          className="absolute inset-x-0 top-full z-30 hidden border-b border-black/15 bg-bg py-6 shadow-sm transition-all duration-200 lg:block"
        >
          <Container>
            <div className="flex items-start justify-between gap-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-ink-subtle">
                  BROWSE ARCHIVE BY BRAND
                </p>
                <div className="mt-3 grid grid-cols-3 gap-x-10 gap-y-2.5">
                  {brandItems.map((entry) => (
                    <Link
                      key={entry.brand}
                      href={entry.href}
                      onClick={() => setBrandsOpen(false)}
                      className="group inline-flex items-baseline gap-2 text-[12px] font-bold uppercase tracking-[0.06em] text-ink transition-opacity duration-150 hover:opacity-60"
                    >
                      <span>{entry.brand}</span>
                      <span className="text-[10px] font-medium text-ink-subtle tabular-nums">
                        ({entry.count})
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href="/shop#brands"
                onClick={() => setBrandsOpen(false)}
                className="inline-flex h-9 items-center gap-2 rounded-[4px] border border-border-strong bg-bg px-4 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:border-ink hover:bg-dark hover:text-white"
              >
                <span>VIEW ALL BRANDS IN SHOP</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </div>
      )}

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-black/10 bg-bg py-3">
          <Container>
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-2xl items-center gap-2"
            >
              <label htmlFor="header-search-input" className="sr-only">
                Search sneakers
              </label>
              <input
                id="header-search-input"
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="SEARCH NIKE, JORDAN, ADIDAS, NEW BALANCE, ASICS..."
                className="h-10 flex-1 rounded-[4px] border border-border-strong bg-white px-3.5 text-[12px] font-medium uppercase tracking-[0.04em] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 rounded-[4px] bg-dark px-5 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-ink-muted"
              >
                SEARCH
              </button>
            </form>
          </Container>
        </div>
      )}
    </header>
  );
}
