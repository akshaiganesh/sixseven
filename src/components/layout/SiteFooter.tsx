import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function SiteFooter() {
  const enquiryHref =
    "https://wa.me/?text=" +
    encodeURIComponent(
      "Hello DANKIES, I would like to check UK size availability on a pair from your store. (Demo website preview)",
    );

  return (
    <footer className="relative z-10 bg-bg text-ink">
      <Container>
        {/* Seamless Pre-Footer Concierge Band */}
        <div className="flex flex-col justify-between gap-8 pt-20 pb-14 lg:flex-row lg:items-end lg:pt-28 lg:pb-16">
          <div className="max-w-xl">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-subtle">
              DIRECT WHATSAPP CONCIERGE
            </p>
            <h2 className="mt-3 text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[36px]">
              Sizing questions or pair requests? Message the desk.
            </h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-muted">
              Every pair is confirmed personally on WhatsApp so you can verify
              UK sizing and availability before payment. Store phone routing is
              pending owner configuration.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={enquiryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-dark px-6 text-[13px] font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <Link
              href="/sneakers"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#F5F5F5] px-6 text-[13px] font-semibold text-ink transition-colors hover:bg-[#EAEAEA]"
            >
              <span>Browse All Sneakers</span>
            </Link>
          </div>
        </div>

        {/* Wordmark + Clean Columns */}
        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-6">
            <BrandLogo tone="dark" size="lg" />
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-ink-muted">
              Multi-brand sneaker store curating New Balance, Nike, Converse,
              Adidas, Jordan, and archival runners. Currently displaying clearly
              marked demo entries.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6">
            <div>
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                BRANDS
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink-muted">
                <li>
                  <Link
                    href="/sneakers?brand=New%20Balance"
                    className="hover:text-ink"
                  >
                    New Balance
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sneakers?brand=Nike"
                    className="hover:text-ink"
                  >
                    Nike
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sneakers?brand=Converse"
                    className="hover:text-ink"
                  >
                    Converse
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sneakers?brand=Adidas"
                    className="hover:text-ink"
                  >
                    Adidas
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sneakers?brand=Jordan"
                    className="hover:text-ink"
                  >
                    Jordan
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                DISCOVER
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink-muted">
                <li>
                  <Link href="/sneakers" className="hover:text-ink">
                    All Sneakers
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-ink">
                    Shop Directory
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
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
                INFO
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-ink-muted">
                <li>
                  <Link href="/about" className="hover:text-ink">
                    About DANKIES
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-ink">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/policies" className="hover:text-ink">
                    Store Policies
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-ink">
                    Shopping Bag
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 py-8 text-[12px] text-ink-subtle sm:flex-row sm:items-center">
          <p>DANKIES — Multi-brand sneaker storefront (Demo catalogue).</p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.06em]">
            Demo inventory only — no real stock or live pricing claimed.
          </p>
        </div>
      </Container>
    </footer>
  );
}
