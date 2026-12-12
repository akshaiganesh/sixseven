"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { MobileNavDrawer } from "@/components/layout/MobileNavDrawer";

const LEFT_NAV_ITEMS = [
  { label: "All Sneakers", href: "/sneakers" },
  { label: "Nike", href: "/sneakers?brand=Nike" },
  { label: "Jordan", href: "/sneakers?brand=Jordan" },
  { label: "Adidas", href: "/sneakers?brand=Adidas" },
];

const RIGHT_NAV_ITEMS = [
  { label: "New Balance", href: "/sneakers?brand=New%20Balance" },
  { label: "ASICS", href: "/sneakers?brand=ASICS" },
  { label: "Collections", href: "/collections" },
];

const ALL_MOBILE_ITEMS = [
  { label: "Home", href: "/" },
  ...LEFT_NAV_ITEMS,
  ...RIGHT_NAV_ITEMS,
  { label: "Your Cart", href: "/cart" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const { hydrated, totalCartCount, cartBumpSeq } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [badgeAnimating, setBadgeAnimating] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (cartBumpSeq === 0) return;
    setBadgeAnimating(true);
    const timer = window.setTimeout(() => setBadgeAnimating(false), 220);
    return () => window.clearTimeout(timer);
  }, [cartBumpSeq]);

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
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <Container>
        <div className="relative flex h-14 items-center justify-between md:h-16">
          <div className="flex items-center gap-1 lg:hidden">
            <MobileNavDrawer items={ALL_MOBILE_ITEMS} />
          </div>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex xl:gap-7"
          >
            {LEFT_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-ink transition-colors duration-150 hover:text-ink-muted"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="absolute left-1/2 -translate-x-1/2">
            <BrandLogo tone="dark" />
          </div>

          <div className="flex items-center gap-1.5 lg:gap-5 xl:gap-6">
            <nav
              aria-label="Secondary"
              className="hidden items-center gap-6 lg:flex xl:gap-7"
            >
              {RIGHT_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[13.5px] font-medium text-ink transition-colors duration-150 hover:text-ink-muted"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle sneaker search"
              aria-expanded={searchOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink transition-colors duration-150 hover:bg-surface-subtle"
            >
              {searchOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Search className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/cart"
              data-cart-icon="true"
              aria-label={`Your cart${hydrated && totalCartCount > 0 ? `, ${totalCartCount} items` : ""}`}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink transition-colors duration-150 hover:bg-surface-subtle"
            >
              <ShoppingCart className="h-[18px] w-[18px]" aria-hidden="true" />
              {hydrated && totalCartCount > 0 && (
                <span
                  className={`absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center overflow-hidden rounded-full bg-dark px-1 text-[10px] font-bold leading-none text-white tabular-nums ${
                    badgeAnimating ? "cart-bubble--animating" : ""
                  }`}
                >
                  <span key={cartBumpSeq} className="cart-bubble__text">
                    {totalCartCount}
                  </span>
                </span>
              )}
            </Link>
          </div>
        </div>
      </Container>

      {searchOpen && (
        <div className="border-t border-border bg-bg py-3">
          <Container>
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-xl items-center gap-2"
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
                placeholder="Search Nike, Jordan, Adidas, New Balance, ASICS..."
                className="h-10 flex-1 rounded-[4px] border border-border-strong bg-bg px-3.5 text-[13.5px] text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 rounded-[6px] bg-dark px-4 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-dark/90"
              >
                Search
              </button>
            </form>
          </Container>
        </div>
      )}
    </header>
  );
}
