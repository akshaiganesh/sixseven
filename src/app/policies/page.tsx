import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Shipping & Returns — DANKIES",
  description: "DANKIES shipping, dispatch verification, and size exchange guidelines.",
};

export default function PoliciesPage() {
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
            <li className="text-ink">Policies</li>
          </ol>
        </nav>

        <div className="mt-6 max-w-2xl">
          <h1 className="text-[32px] font-semibold tracking-[-0.03em] text-ink md:text-[42px]">
            Store Policies
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
            Final shipping timelines, fees, accepted payment methods, and return or
            size-exchange policies are awaiting owner confirmation.
          </p>

          <div className="mt-10 space-y-6">
            <section className="bg-[#F6F6F6] p-6">
              <h2 className="text-[16px] font-semibold text-ink">
                WhatsApp Order Confirmation
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                All pairs are verified manually for size availability prior to
                payment confirmation. Demo products on this preview site do not
                represent live stock.
              </p>
            </section>

            <section className="bg-[#F6F6F6] p-6">
              <h2 className="text-[16px] font-semibold text-ink">
                Delivery &amp; Size Exchanges
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                Official courier timelines, dispatch charges, and exchange windows
                will be updated here before store launch.
              </p>
            </section>
          </div>

          <div className="mt-8">
            <Link
              href="/sneakers"
              className="inline-flex h-11 items-center rounded-full bg-dark px-6 text-[13px] font-semibold text-white hover:bg-accent-hover"
            >
              Browse Sneakers
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
