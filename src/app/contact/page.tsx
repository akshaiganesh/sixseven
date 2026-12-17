import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact — DANKIES",
  description: "Contact DANKIES for sneaker sizing and WhatsApp ordering.",
};

export default function ContactPage() {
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
            <li className="text-ink">Contact</li>
          </ol>
        </nav>

        <div className="mt-6 max-w-2xl">
          <h1 className="text-[32px] font-semibold tracking-[-0.03em] text-ink md:text-[42px]">
            Contact DANKIES
          </h1>
          <p className="mt-4 text-[15.5px] leading-relaxed text-ink-muted">
            Orders and UK size enquiries are handled personally over WhatsApp once
            final store contact details are configured.
          </p>

          <div className="mt-8 bg-[#F6F6F6] p-6">
            <h2 className="text-[14px] font-semibold text-ink">
              WhatsApp Business Number Pending
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
              The official DANKIES WhatsApp phone number, store email, physical
              address, and operating hours will appear here once supplied by the
              store owner.
            </p>
          </div>

          <div className="mt-8">
            <Link
              href="/sneakers"
              className="inline-flex h-11 items-center rounded-full bg-dark px-6 text-[13px] font-semibold text-white hover:bg-accent-hover"
            >
              Back to Catalogue
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
