import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Shipping and Returns — CHIC KICKS",
  description: "CHIC KICKS store shipping, QC verification, and return policies.",
};

export default function PoliciesPage() {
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
            <li className="text-ink">Shipping and Returns</li>
          </ol>
        </nav>

        <div className="mt-4 max-w-2xl space-y-8">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[32px]">
            Shipping and Returns
          </h1>

          <section className="space-y-2 border-t border-border pt-6">
            <h2 className="text-[16px] font-semibold text-ink">
              Shipping Policy
            </h2>
            <p className="text-[14px] leading-relaxed text-ink-muted">
              Dispatch timelines, delivery regions, and shipping fee rules will
              be published here once confirmed by the store owner.
            </p>
          </section>

          <section className="space-y-2 border-t border-border pt-6">
            <h2 className="text-[16px] font-semibold text-ink">
              Returns and Exchanges
            </h2>
            <p className="text-[14px] leading-relaxed text-ink-muted">
              Return eligibility, QC verification, and exchange windows will be
              published here once confirmed by the store owner.
            </p>
          </section>
        </div>
      </Container>
    </div>
  );
}
