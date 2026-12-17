import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About — DANKIES",
  description: "About the DANKIES multi-brand sneaker store.",
};

export default function AboutPage() {
  return (
    <div className="bg-bg py-10 md:py-16">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle"
        >
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">About</li>
          </ol>
        </nav>

        <div className="mt-6 max-w-2xl">
          <h1 className="text-[32px] font-semibold tracking-[-0.03em] text-ink md:text-[42px]">
            About DANKIES
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
            DANKIES is a multi-brand sneaker store built around borderless product
            presentation, straightforward UK size discovery across New Balance,
            Nike, Converse, Adidas, Jordan, and direct WhatsApp ordering.
          </p>

          <div className="mt-8 bg-[#F6F6F6] p-6">
            <h2 className="text-[14px] font-semibold text-ink">
              Store Profile Pending Confirmation
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
              Store location details, founding background, and verified brand
              stockists will be published here once confirmed by the store owner.
              Products currently displayed are clearly marked development demo entries.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/sneakers"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-dark px-6 text-[13px] font-semibold text-white hover:bg-accent-hover"
            >
              <span>Browse Sneakers</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-full bg-[#F5F5F5] px-6 text-[13px] font-semibold text-ink hover:bg-[#EAEAEA]"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
