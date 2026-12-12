import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-black/15 bg-bg text-ink">
      <Container>
        {/* Top editorial concierge bar */}
        <div className="flex flex-col justify-between gap-5 border-b border-black/15 py-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink">
              WHATSAPP CONCIERGE ORDERING
            </p>
            <p className="mt-1.5 max-w-md text-[12px] leading-relaxed text-ink-muted">
              Browse curated pairs, confirm UK sizing availability, and send
              your order enquiry directly through WhatsApp. Store phone number
              setup is pending owner confirmation.
            </p>
          </div>

          <Link
            href="/shop"
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-[4px] border border-border-strong bg-bg px-5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:border-ink hover:bg-dark hover:text-white"
          >
            <span>BROWSE SHOP DIRECTORY</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* 50 / 50 Dankies-inspired footer split */}
        <div className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-6">
            <Link
              href="/"
              aria-label="CHIC KICKS Home"
              className="inline-flex items-start font-heading text-[44px] font-black italic uppercase leading-none tracking-[-0.045em] text-ink sm:text-[64px] xl:text-[76px]"
            >
              <span className="inline-block origin-left scale-x-[1.06]">
                CHICKICKS
              </span>
              <span className="ml-1.5 text-[14px] font-bold not-italic leading-none tracking-normal sm:text-[18px]">
                ®
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-[12px] uppercase tracking-[0.06em] text-ink-muted">
              CURATED SNEAKER ARCHIVE · BUILT FOR DAILY ROTATION
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            <details open className="group border-b border-black/15 pb-4 sm:border-none sm:pb-0">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-bold uppercase tracking-[0.1em] text-ink">
                <span>SHOP</span>
                <span className="text-[13px] sm:hidden group-open:hidden">+</span>
                <span className="hidden text-[13px] sm:hidden group-open:inline">−</span>
              </summary>
              <ul className="mt-3.5 space-y-2 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                <li>
                  <Link href="/shop" className="hover:text-ink">
                    Shop Directory
                  </Link>
                </li>
                <li>
                  <Link href="/sneakers" className="hover:text-ink">
                    All Sneakers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/court-essentials"
                    className="hover:text-ink"
                  >
                    Court Essentials
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/daily-rotation"
                    className="hover:text-ink"
                  >
                    Daily Rotation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/archival-runners"
                    className="hover:text-ink"
                  >
                    Archival Runners
                  </Link>
                </li>
                <li>
                  <Link href="/sneakers?brand=Nike" className="hover:text-ink">
                    Nike
                  </Link>
                </li>
                <li>
                  <Link href="/sneakers?brand=Jordan" className="hover:text-ink">
                    Jordan
                  </Link>
                </li>
              </ul>
            </details>

            <details open className="group border-b border-black/15 pb-4 sm:border-none sm:pb-0">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-bold uppercase tracking-[0.1em] text-ink">
                <span>CUSTOMER CARE</span>
                <span className="text-[13px] sm:hidden group-open:hidden">+</span>
                <span className="hidden text-[13px] sm:hidden group-open:inline">−</span>
              </summary>
              <ul className="mt-3.5 space-y-2 text-[11px] font-bold uppercase tracking-[0.06em] text-ink-muted">
                <li>
                  <Link href="/cart" className="hover:text-ink">
                    Your Cart
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-ink">
                    About CHICKICKS
                  </Link>
                </li>
                <li>
                  <Link href="/policies" className="hover:text-ink">
                    Shipping &amp; Returns
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-ink">
                    Contact Store
                  </Link>
                </li>
                <li>
                  <Link href="/collections" className="hover:text-ink">
                    Collections Index
                  </Link>
                </li>
              </ul>
            </details>
          </div>
        </div>

        {/* Bottom metadata bar */}
        <div className="flex flex-col items-start justify-between gap-3 border-t border-black/15 py-4 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink-muted sm:flex-row sm:items-center">
          <p>© 2026 CHICKICKS. DEVELOPMENT DEMO PREVIEW.</p>
          <a href="#main-content" className="hover:text-ink">
            BACK TO TOP ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
