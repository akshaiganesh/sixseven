import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About — CHIC KICKS",
  description: "About the CHIC KICKS sneaker boutique.",
};

export default function AboutPage() {
  return (
    <div className="py-8 md:py-12">
      <Container>
        <nav aria-label="Breadcrumb" className="text-[12px] text-ink-subtle">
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

        <div className="mt-4 max-w-2xl space-y-6">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[32px]">
            About CHIC KICKS
          </h1>
          <p className="text-[15px] leading-relaxed text-ink-muted">
            CHIC KICKS is a sneaker retail store built around a clean,
            product-first catalogue and direct WhatsApp ordering.
          </p>
          <p className="text-[15px] leading-relaxed text-ink-muted">
            Store history, physical location details, and brand background will
            be added here once provided by the store owner.
          </p>
          <div className="pt-2">
            <Link
              href="/sneakers"
              className="inline-flex h-11 items-center justify-center rounded-[6px] bg-ink px-6 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-ink/90"
            >
              Browse Sneakers
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
