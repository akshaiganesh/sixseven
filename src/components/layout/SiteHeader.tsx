"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Search, ShoppingBag } from "lucide-react";
import {
  ALL_BRANDS,
  DEMO_COLLECTIONS,
  DEMO_SNEAKERS,
} from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { MobileNavDrawer } from "@/components/layout/MobileNavDrawer";
import { SearchModal } from "@/components/layout/SearchModal";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { hydrated, totalCartCount, cartBumpSeq, openCartDrawer } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [pastHeroDark, setPastHeroDark] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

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
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      setPastHeroDark(y > 380);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  function openShopPopover() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setShopOpen(true);
  }

  function scheduleCloseShopPopover() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setShopOpen(false);
      closeTimerRef.current = null;
    }, 120);
  }

  const transparentOverHero = isHome && !pastHeroDark && !shopOpen;
  const headerToneClass = transparentOverHero
    ? "bg-transparent text-white"
    : "bg-white/95 backdrop-blur-md text-ink";

  return (
    <>
      <header
        data-site-header="true"
        onMouseLeave={scheduleCloseShopPopover}
        className={`${
          isHome ? "fixed inset-x-0 top-0" : "sticky top-0"
        } z-40 transition-colors duration-300 ${headerToneClass} ${
          !transparentOverHero && scrolled
            ? "shadow-[0_1px_18px_rgba(10,10,10,0.04)]"
            : ""
        }`}
      >
        <Container>
          <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4">
            {/* Left Nav */}
            <div className="flex items-center">
              <MobileNavDrawer
                brandItems={brandItems}
                lightTrigger={transparentOverHero}
              />

              <nav
                aria-label="Primary"
                className="hidden items-center gap-6 lg:flex xl:gap-7"
              >
                <button
                  type="button"
                  onMouseEnter={openShopPopover}
                  onClick={() => setShopOpen((prev) => !prev)}
                  aria-expanded={shopOpen}
                  aria-haspopup="true"
                  className="ck-nav-link inline-flex items-center gap-1 text-[13.5px] font-medium"
                >
                  <span>Shop</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      shopOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <Link
                  href="/sneakers?brand=New%20Balance"
                  onMouseEnter={() => setShopOpen(false)}
                  className="ck-nav-link text-[13.5px] font-medium"
                >
                  New Balance
                </Link>
                <Link
                  href="/sneakers?brand=Nike"
                  onMouseEnter={() => setShopOpen(false)}
                  className="ck-nav-link text-[13.5px] font-medium"
                >
                  Nike
                </Link>
                <Link
                  href="/sneakers?brand=Converse"
                  onMouseEnter={() => setShopOpen(false)}
                  className="ck-nav-link text-[13.5px] font-medium"
                >
                  Converse
                </Link>
                <Link
                  href="/sneakers?brand=Adidas"
                  onMouseEnter={() => setShopOpen(false)}
                  className="ck-nav-link hidden text-[13.5px] font-medium xl:inline-block"
                >
                  Adidas
                </Link>
              </nav>
            </div>

            {/* Center Wordmark */}
            <div className="flex justify-center">
              <BrandLogo
                tone={transparentOverHero ? "light" : "dark"}
                size="md"
              />
            </div>

            {/* Right Utilities */}
            <div className="flex items-center justify-end gap-5 xl:gap-6">
              <Link
                href="/collections"
                onMouseEnter={() => setShopOpen(false)}
                className="ck-nav-link hidden text-[13.5px] font-medium lg:inline-block"
              >
                Collections
              </Link>
              <Link
                href="/about"
                onMouseEnter={() => setShopOpen(false)}
                className="ck-nav-link hidden text-[13.5px] font-medium lg:inline-block"
              >
                About
              </Link>

              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search sneakers"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                  transparentOverHero
                    ? "text-white hover:bg-white/10"
                    : "text-ink hover:bg-[#F5F5F5]"
                }`}
              >
                <Search className="h-[17px] w-[17px]" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-cart-icon="true"
                onClick={openCartDrawer}
                aria-label={`Open bag (${hydrated ? totalCartCount : 0} items)`}
                className={`relative inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 transition-colors ${
                  transparentOverHero
                    ? "text-white hover:bg-white/10"
                    : "text-ink hover:bg-[#F5F5F5]"
                }`}
              >
                <ShoppingBag
                  className="h-[17px] w-[17px]"
                  aria-hidden="true"
                />
                {hydrated && totalCartCount > 0 && (
                  <span
                    key={cartBumpSeq}
                    className={`inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-semibold tabular-nums ${
                      transparentOverHero
                        ? "bg-white text-ink"
                        : "bg-dark text-white"
                    } ${cartBumpSeq > 0 ? "cart-bubble--animating" : ""}`}
                  >
                    <span className="cart-bubble__text">{totalCartCount}</span>
                  </span>
                )}
              </button>
            </div>
          </div>
        </Container>

        {/* Borderless Elevated Shop Mega Popover */}
        {shopOpen && (
          <div
            onMouseEnter={openShopPopover}
            onMouseLeave={scheduleCloseShopPopover}
            className="hidden lg:block"
          >
            <div className="absolute inset-x-0 top-full bg-white text-ink shadow-[0_24px_64px_rgba(10,10,10,0.08)]">
              <Container className="py-8">
                <div className="grid grid-cols-12 gap-10">
                  <div className="col-span-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                      BRANDS
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
                      {brandItems.map((item) => (
                        <Link
                          key={item.brand}
                          href={item.href}
                          onClick={() => setShopOpen(false)}
                          className="group flex items-baseline justify-between py-1 text-[14px] font-medium text-ink transition-opacity hover:opacity-65"
                        >
                          <span>{item.brand}</span>
                          <span className="font-mono text-[11px] text-ink-subtle tabular-nums">
                            {item.count}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                      COLLECTIONS
                    </p>
                    <div className="mt-4 space-y-3">
                      {DEMO_COLLECTIONS.map((col) => (
                        <Link
                          key={col.slug}
                          href={`/collections/${col.slug}`}
                          onClick={() => setShopOpen(false)}
                          className="block py-0.5 transition-opacity hover:opacity-65"
                        >
                          <span className="block text-[14px] font-medium text-ink">
                            {col.title}
                          </span>
                          <span className="block text-[12px] text-ink-subtle">
                            {col.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 flex flex-col justify-between bg-[#F6F6F6] p-6">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                        FULL ARCHIVE
                      </p>
                      <p className="mt-2 text-[18px] font-semibold tracking-[-0.025em] text-ink">
                        Explore all {DEMO_SNEAKERS.length} silhouettes across 7
                        brands.
                      </p>
                    </div>
                    <Link
                      href="/sneakers"
                      onClick={() => setShopOpen(false)}
                      className="mt-6 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink hover:underline"
                    >
                      <span>Open All Sneakers</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Container>
            </div>
          </div>
        )}
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
