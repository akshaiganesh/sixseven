import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-dark text-white">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
          <div className="space-y-4">
            <BrandLogo tone="light" />
            <p className="max-w-xs text-[14px] leading-relaxed text-dark-muted">
              Curated sneaker retail store. Browse pairs and order directly on
              WhatsApp.
            </p>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-white">
              Catalogue
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-dark-muted">
              <li>
                <Link
                  href="/sneakers"
                  className="transition-colors duration-150 hover:text-white"
                >
                  All Sneakers
                </Link>
              </li>
              <li>
                <Link
                  href="/sneakers?sort=newest"
                  className="transition-colors duration-150 hover:text-white"
                >
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link
                  href="/collections"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-white">
              Store
            </h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-dark-muted">
              <li>
                <Link
                  href="/about"
                  className="transition-colors duration-150 hover:text-white"
                >
                  About SIX7
                </Link>
              </li>
              <li>
                <Link
                  href="/policies"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Shipping and Returns
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-wider text-white">
              Ordering
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-dark-muted">
              Direct WhatsApp ordering and sizing support will be linked once
              store contact details are finalized.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 py-6 text-[12px] text-dark-muted sm:flex-row sm:items-center">
          <p>© 2026 SIX7. All rights reserved.</p>
          <a
            href="#main-content"
            className="transition-colors duration-150 hover:text-white"
          >
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
