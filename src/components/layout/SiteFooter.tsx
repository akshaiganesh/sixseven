import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-dark text-white">
      <Container>
        <div className="grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-14">
          <div className="space-y-4">
            <BrandLogo tone="light" />
            <p className="max-w-xs text-[13.5px] leading-relaxed text-dark-muted">
              Curated sneaker boutique. Browse pairs and send order enquiries
              directly via WhatsApp.
            </p>
          </div>

          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-white">
              Brands
            </h2>
            <ul className="mt-4 space-y-2 text-[13.5px] text-dark-muted">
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
                  href="/sneakers?brand=Nike"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Nike
                </Link>
              </li>
              <li>
                <Link
                  href="/sneakers?brand=Jordan"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Jordan
                </Link>
              </li>
              <li>
                <Link
                  href="/sneakers?brand=Adidas"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Adidas
                </Link>
              </li>
              <li>
                <Link
                  href="/sneakers?brand=New%20Balance"
                  className="transition-colors duration-150 hover:text-white"
                >
                  New Balance
                </Link>
              </li>
              <li>
                <Link
                  href="/sneakers?brand=ASICS"
                  className="transition-colors duration-150 hover:text-white"
                >
                  ASICS
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-white">
              Store
            </h2>
            <ul className="mt-4 space-y-2 text-[13.5px] text-dark-muted">
              <li>
                <Link
                  href="/collections"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Collections
                </Link>
              </li>
              <li>
                <Link
                  href="/cart"
                  className="transition-colors duration-150 hover:text-white"
                >
                  Your Cart
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors duration-150 hover:text-white"
                >
                  About CHIC KICKS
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
            <h2 className="text-[12px] font-bold uppercase tracking-wider text-white">
              Ordering
            </h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-dark-muted">
              Order enquiries are prepared for WhatsApp. Store phone number
              configuration is pending final owner setup.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/15 py-5 text-[12px] text-dark-muted sm:flex-row sm:items-center">
          <p>© 2026 CHIC KICKS. Development Demo Preview.</p>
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
