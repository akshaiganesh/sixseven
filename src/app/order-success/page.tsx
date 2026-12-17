"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { formatInrPrice } from "@/data/demo-sneakers";
import { getWhatsAppHref, useStore } from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export default function OrderSuccessPage() {
  const { lastEnquiry } = useStore();

  const fallbackMessage =
    "Hello DANKIES, I would like to enquire about ordering sneakers from your store.";
  const message = lastEnquiry?.message ?? fallbackMessage;
  const whatsAppHref = getWhatsAppHref(message);

  return (
    <div className="flex min-h-[68vh] flex-col items-center justify-center bg-bg px-4 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-dark text-white">
        <Check className="h-7 w-7" strokeWidth={2.5} aria-hidden="true" />
      </div>

      <h1 className="mt-6 text-[30px] font-semibold tracking-[-0.03em] text-ink md:text-[38px]">
        Enquiry Ready
      </h1>

      <p className="mt-3 max-w-[420px] text-[14.5px] leading-relaxed text-ink-muted">
        Your order details are prepared for WhatsApp. Send the message so our
        team can confirm stock availability before payment.
      </p>

      {lastEnquiry && lastEnquiry.items.length > 0 && (
        <p className="mt-3 font-mono text-[12px] font-medium text-ink tabular-nums">
          {lastEnquiry.items.reduce((sum, i) => sum + i.quantity, 0)} pair(s)
          prepared · Estimated Total {formatInrPrice(lastEnquiry.totalInr)}
        </p>
      )}

      <div className="mt-8 w-full max-w-[360px] space-y-2.5">
        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-dark px-6 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover"
        >
          <WhatsAppIcon className="h-4 w-4" />
          <span>Open WhatsApp</span>
        </a>

        <Link
          href="/sneakers"
          className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F5] px-6 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-ink transition-colors hover:bg-[#EAEAEA]"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
