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
    <div className="mx-auto w-full max-w-[680px] px-4 py-10 md:py-14">
      <div className="flex items-center gap-3">
        <Link
          href="/sneakers"
          aria-label="Back to catalogue"
          className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] text-ink transition-colors duration-150 hover:bg-surface-subtle"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </Link>
        <h1 className="font-heading text-[26px] font-extrabold tracking-[-0.02em] text-ink md:text-[32px]">
          Your Cart ({hydrated ? totalCartCount : 0})
        </h1>
      </div>

      <p className="mt-2 text-[12px] text-ink-subtle">
        Development preview cart — items use demo sneaker entries and route to a
        WhatsApp order enquiry.
      </p>

      {!hydrated ? (
        <div className="mt-8 border-t border-border py-12 text-[14px] text-ink-muted">
          Loading cart...
        </div>
      ) : cartLines.length === 0 ? (
        <div className="mt-8 rounded-[8px] border border-border bg-surface-subtle px-6 py-14 text-center">
          <p className="text-[16px] font-bold text-ink">Your cart is empty.</p>
          <p className="mt-1 text-[13.5px] text-ink-muted">
            Browse the catalogue to add sneakers and select your UK size.
          </p>
          <Link
            href="/sneakers"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-[8px] bg-dark px-6 text-[13px] font-bold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#1F1F1F]"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-6 divide-y divide-border border-b border-t border-border">
            {cartLines.map(({ item, product, lineTotalInr }) => (
              <li
                key={`${item.slug}-${item.sizeUk}`}
                className="flex flex-wrap items-center justify-between gap-4 py-5"
              >
                <div className="flex min-w-[200px] flex-1 items-center gap-4">
                  <Link
                    href={`/sneakers/${product.slug}`}
                    className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[8px] bg-card p-1.5"
                  >
                    <SneakerPlaceholder angle="side" compact />
                  </Link>
                  <div>
                    <Link
                      href={`/sneakers/${product.slug}`}
                      className="text-[14px] font-bold text-ink hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-[12.5px] text-ink-muted tabular-nums">
                      Size: UK {item.sizeUk}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 sm:gap-7">
                  <div className="inline-flex h-8 items-center rounded-[6px] border border-border-strong bg-bg">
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
                      className="inline-flex h-full w-8 items-center justify-center text-ink hover:bg-surface-subtle"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-7 text-center text-[13px] font-semibold text-ink tabular-nums">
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
                      className="inline-flex h-full w-8 items-center justify-center text-ink hover:bg-surface-subtle"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="min-w-[68px] text-right text-[14px] font-extrabold text-ink tabular-nums">
                    {formatInrPrice(lineTotalInr)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.slug, item.sizeUk)}
                    aria-label={`Remove ${product.name} from cart`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-ink-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-ink"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between text-[14px] text-ink-muted">
              <span>Subtotal ({totalCartCount} items)</span>
              <span className="font-semibold text-ink tabular-nums">
                {formatInrPrice(subtotalInr)}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-4 text-[18px] font-extrabold text-ink">
              <span>Total</span>
              <span className="tabular-nums">{formatInrPrice(subtotalInr)}</span>
            </div>

            <button
              type="button"
              onClick={handleOrderOnWhatsApp}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-dark px-6 text-[13px] font-bold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#1F1F1F]"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              <span>ORDER ON WHATSAPP</span>
            </button>

            <div className="pt-2">
              <Link
                href="/sneakers"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink hover:text-ink-muted"
              >
                <span aria-hidden="true">←</span>
                <span>Continue Shopping</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
