"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { formatInrPrice } from "@/data/demo-sneakers";
import { getWhatsAppHref, useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export default function OrderSuccessPage() {
  const { lastEnquiry } = useStore();

  const fallbackMessage =
    "Hello CHIC KICKS, I would like to enquire about ordering sneakers from your boutique.";
  const message = lastEnquiry?.message ?? fallbackMessage;
  const whatsAppHref = getWhatsAppHref(message);

  return (
    <div className="flex min-h-[68vh] flex-col items-center justify-center bg-bg px-4 py-16 text-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-lime">
        <Check className="h-10 w-10 text-ink" strokeWidth={3} aria-hidden="true" />
      </div>

      <h1 className="mt-6 font-heading text-[32px] font-extrabold tracking-[-0.03em] text-ink md:text-[38px]">
        Enquiry Ready
      </h1>

      <p className="mt-3 max-w-[420px] text-[15px] leading-[1.55] text-ink-muted">
        Your order enquiry details are prepared for WhatsApp. Send the message
        so our team can confirm stock availability and finalize your order.
      </p>

      {lastEnquiry && lastEnquiry.items.length > 0 && (
        <p className="mt-3 text-[13px] font-semibold text-ink tabular-nums">
          {lastEnquiry.items.reduce((sum, i) => sum + i.quantity, 0)} pair(s)
          prepared · Estimated Total {formatInrPrice(lastEnquiry.totalInr)}
        </p>
      )}

      <div className="mt-8 w-full max-w-[360px] space-y-3">
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-dark px-6 text-[13px] font-bold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#1F1F1F]"
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" />
          <span>OPEN WHATSAPP</span>
        </a>

        <Link
          href="/sneakers"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-[8px] border border-border-strong bg-bg px-6 text-[13px] font-bold uppercase tracking-[0.04em] text-ink transition-colors duration-150 hover:border-ink"
        >
          <span>CONTINUE SHOPPING</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
