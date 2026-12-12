import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact — CHIC KICKS",
  description: "Contact CHIC KICKS for sneaker sizing and WhatsApp ordering.",
};

export default function ContactPage() {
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
            <li className="text-ink">Contact</li>
          </ol>
        </nav>

        <div className="mt-4 max-w-2xl space-y-6">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[32px]">
            Contact CHIC KICKS
          </h1>
          <p className="text-[15px] leading-relaxed text-ink-muted">
            Orders and size enquiries are handled directly via WhatsApp.
          </p>

          <div className="border border-border bg-surface p-6 space-y-3">
            <h2 className="text-[15px] font-semibold text-ink">
              WhatsApp Business Number Pending
            </h2>
            <p className="text-[14px] leading-relaxed text-ink-muted">
              The official CHIC KICKS WhatsApp phone number, store email,
              operating hours, and social links have not yet been supplied by
              the store owner. Once configured, direct WhatsApp order links
              will activate across all product pages.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}
