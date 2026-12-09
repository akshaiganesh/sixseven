import Link from "next/link";
import { Search } from "lucide-react";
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
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg">
      <Container>
        <div className="flex h-14 items-center justify-between md:h-16">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {LEFT_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center lg:absolute lg:left-1/2 lg:-translate-x-1/2">
            <BrandLogo tone="dark" />
          </div>

          <div className="flex items-center gap-2 lg:gap-6 xl:gap-7">
            <nav
              aria-label="Secondary"
              className="hidden items-center gap-5 lg:flex xl:gap-7"
            >
              {RIGHT_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[13px] font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/sneakers"
              aria-label="Search sneakers"
              className="inline-flex h-10 items-center gap-2 rounded-[4px] px-2 text-[13px] font-medium text-ink-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-ink md:px-2.5"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden md:inline">Search</span>
            </Link>

            <MobileNavDrawer items={ALL_MOBILE_ITEMS} />
          </div>
        </div>
      </Container>
    </header>
  );
}
