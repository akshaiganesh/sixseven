"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { formatInrPrice } from "@/data/demo-sneakers";
import { getWhatsAppHref, useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export default function OrderSuccessPage() {
  const { lastEnquiry } = useStore();

  const fallbackMessage =
    "Hello CHICKICKS, I would like to enquire about ordering sneakers from your boutique.";
  const message = lastEnquiry?.message ?? fallbackMessage;
  const whatsAppHref = getWhatsAppHref(message);

  return (
    <div className="editorial-fade-up flex min-h-[68vh] flex-col items-center justify-center bg-bg px-4 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-dark text-white">
        <Check className="h-9 w-9" strokeWidth={2.5} aria-hidden="true" />
      </div>

      <h1 className="mt-6 font-heading text-[28px] font-black uppercase tracking-[-0.03em] text-ink md:text-[36px]">
        ENQUIRY READY
      </h1>

      <p className="mt-3 max-w-[420px] text-[13.5px] leading-[1.6] text-ink-muted">
        Your WhatsApp order enquiry is formatted below. Send the message so our
        team can confirm size availability and finalize your order.
      </p>

      {lastEnquiry && lastEnquiry.items.length > 0 && (
        <p className="mt-3 font-mono text-[11.5px] font-semibold uppercase tracking-[0.06em] text-ink tabular-nums">
          {lastEnquiry.items.reduce((sum, i) => sum + i.quantity, 0)} PAIR(S)
          PREPARED · ESTIMATED TOTAL {formatInrPrice(lastEnquiry.totalInr)}
        </p>
      )}

      <div className="mt-8 w-full max-w-[360px] space-y-2.5">
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-[5px] bg-dark px-6 text-[11.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-black/80"
        >
          <WhatsAppIcon className="h-[17px] w-[17px]" />
          <span>OPEN WHATSAPP</span>
        </a>

        <Link
          href="/shop"
          className="flex h-11 w-full items-center justify-center gap-2 rounded-[5px] border border-border-strong bg-white px-6 text-[11.5px] font-bold uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:border-ink hover:bg-dark hover:text-white"
        >
          <span>CONTINUE SHOPPING</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
