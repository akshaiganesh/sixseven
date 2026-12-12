import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function WhatsAppCtaBand() {
  return (
    <section
      aria-labelledby="whatsapp-ordering-heading"
      className="border-t border-border bg-surface py-12 md:py-16"
    >
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <h2
              id="whatsapp-ordering-heading"
              className="text-[20px] font-semibold tracking-tight text-ink md:text-[24px]"
            >
              Order Directly on WhatsApp
            </h2>
            <p className="text-[15px] leading-relaxed text-ink-muted">
              Browse the catalogue, select your preferred size, and send an
              enquiry directly to the CHIC KICKS team to confirm availability
              and delivery.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[6px] bg-accent px-6 text-[13px] font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-accent-hover"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Contact Store</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
