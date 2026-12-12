"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { formatInrPrice } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export default function CartPage() {
  const router = useRouter();
  const {
    hydrated,
    cartLines,
    totalCartCount,
    subtotalInr,
    updateQuantity,
    removeFromCart,
    prepareWhatsAppEnquiry,
  } = useStore();

  function handleOrderOnWhatsApp() {
    if (cartLines.length === 0) return;
    prepareWhatsAppEnquiry(
      cartLines.map((line) => ({
        name: line.product.name,
        brand: line.product.brand,
        sizeUk: line.item.sizeUk,
        quantity: line.item.quantity,
        priceInr: line.product.priceInr,
      })),
    );
    router.push("/order-success");
  }

  return (
    <div className="editorial-fade-up mx-auto w-full max-w-[700px] px-4 py-10 md:py-14">
      <div className="flex items-center gap-3">
        <Link
          href="/shop"
          aria-label="Back to shop directory"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] border border-black/15 bg-white text-ink transition-colors duration-150 hover:border-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
        <h1 className="font-heading text-[24px] font-black uppercase tracking-[-0.02em] text-ink md:text-[30px]">
          YOUR CART ({hydrated ? totalCartCount : 0})
        </h1>
      </div>

      <p className="mt-2.5 text-[11px] uppercase tracking-[0.06em] text-ink-subtle">
        DEVELOPMENT PREVIEW CART — ITEMS USE DEMO SNEAKER ENTRIES AND ROUTE TO A
        WHATSAPP ORDER ENQUIRY.
      </p>

      {!hydrated ? (
        <div className="mt-8 border-t border-black/15 py-12 text-[13px] text-ink-muted">
          Loading cart...
        </div>
      ) : cartLines.length === 0 ? (
        <div className="mt-8 border border-black/15 bg-white px-6 py-14 text-center">
          <p className="text-[14px] font-bold uppercase tracking-[0.06em] text-ink">
            YOUR CART IS EMPTY.
          </p>
          <p className="mt-1.5 text-[12.5px] text-ink-muted">
            Browse collections to add sneakers and select your UK size.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex h-10 items-center justify-center rounded-[5px] bg-dark px-6 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-black/80"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-6 divide-y divide-black/15 border-b border-t border-black/15">
            {cartLines.map(({ item, product, lineTotalInr }) => (
              <li
                key={`${item.slug}-${item.sizeUk}`}
                className="flex flex-wrap items-center justify-between gap-4 py-5"
              >
                <div className="flex min-w-[200px] flex-1 items-center gap-4">
                  <Link
                    href={`/sneakers/${product.slug}`}
                    className="h-[72px] w-[72px] shrink-0 overflow-hidden border border-black/10 bg-white p-1.5"
                  >
                    <SneakerPlaceholder angle="side" compact />
                  </Link>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-subtle">
                      {product.brand}
                    </p>
                    <Link
                      href={`/sneakers/${product.slug}`}
                      className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-ink hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-[11.5px] uppercase tracking-[0.04em] text-ink-muted tabular-nums">
                      SIZE: UK {item.sizeUk}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 sm:gap-7">
                  <div className="inline-flex h-8 items-center rounded-[4px] border border-black/20 bg-white">
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.slug,
                          item.sizeUk,
                          item.quantity - 1,
                        )
                      }
                      aria-label={`Decrease quantity for ${product.name}`}
                      className="inline-flex h-full w-8 items-center justify-center text-ink hover:bg-black/5"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-7 text-center text-[12px] font-bold text-ink tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateQuantity(
                          item.slug,
                          item.sizeUk,
                          item.quantity + 1,
                        )
                      }
                      aria-label={`Increase quantity for ${product.name}`}
                      className="inline-flex h-full w-8 items-center justify-center text-ink hover:bg-black/5"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="min-w-[68px] text-right text-[13px] font-bold text-ink tabular-nums">
                    {formatInrPrice(lineTotalInr)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.slug, item.sizeUk)}
                    aria-label={`Remove ${product.name} from cart`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-ink-muted transition-colors duration-150 hover:bg-black/5 hover:text-ink"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between text-[12.5px] uppercase tracking-[0.06em] text-ink-muted">
              <span>SUBTOTAL ({totalCartCount} ITEMS)</span>
              <span className="font-bold text-ink tabular-nums">
                {formatInrPrice(subtotalInr)}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-black/15 pt-4 text-[16px] font-black uppercase tracking-[0.04em] text-ink">
              <span>ESTIMATED TOTAL</span>
              <span className="tabular-nums">{formatInrPrice(subtotalInr)}</span>
            </div>

            <button
              type="button"
              onClick={handleOrderOnWhatsApp}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-[5px] bg-dark px-6 text-[11.5px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-black/80"
            >
              <WhatsAppIcon className="h-[17px] w-[17px]" />
              <span>ORDER ON WHATSAPP</span>
            </button>

            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink hover:opacity-60"
              >
                <span aria-hidden="true">←</span>
                <span>CONTINUE SHOPPING</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
