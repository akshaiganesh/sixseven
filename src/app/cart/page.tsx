"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import { formatInrPrice } from "@/data/demo-sneakers";
import { useStore } from "@/context/StoreContext";
import { SneakerMedia } from "@/components/ui/SneakerMedia";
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
    <div className="mx-auto w-full max-w-[720px] px-4 py-10 md:py-14">
      <div className="flex items-center gap-3">
        <Link
          href="/sneakers"
          aria-label="Back to catalogue"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5F5F5] text-ink transition-colors hover:bg-[#EAEAEA]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
        <h1 className="text-[26px] font-semibold tracking-[-0.025em] text-ink md:text-[32px]">
          Your Bag ({hydrated ? totalCartCount : 0})
        </h1>
      </div>

      <p className="mt-2 text-[13px] text-ink-muted">
        Development demo bag — pairs format into a single WhatsApp availability
        enquiry.
      </p>

      {!hydrated ? (
        <div className="mt-8 py-12 text-[14px] text-ink-muted">
          Loading bag...
        </div>
      ) : cartLines.length === 0 ? (
        <div className="mt-8 bg-[#F6F6F6] px-6 py-14 text-center">
          <p className="text-[16px] font-semibold text-ink">Your bag is empty.</p>
          <p className="mt-1 text-[13.5px] text-ink-muted">
            Browse the catalogue to select sneakers and UK sizes.
          </p>
          <Link
            href="/sneakers"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-dark px-6 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-accent-hover"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          <ul className="mt-8 space-y-5">
            {cartLines.map(({ item, product, lineTotalInr }) => (
              <li
                key={`${item.slug}-${item.sizeUk}`}
                className="flex flex-wrap items-center justify-between gap-4 py-2"
              >
                <div className="flex min-w-[200px] flex-1 items-center gap-4">
                  <Link
                    href={`/sneakers/${product.slug}`}
                    className="h-20 w-20 shrink-0 overflow-hidden bg-[#F6F6F6]"
                  >
                    <SneakerMedia
                      src={product.image}
                      alt={product.name}
                      slug={product.slug}
                      brand={product.brand}
                      objectPosition={product.imageObjectPosition}
                      compact
                      zoomOnHover={false}
                    />
                  </Link>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-subtle">
                      {product.brand}
                    </p>
                    <Link
                      href={`/sneakers/${product.slug}`}
                      className="text-[14.5px] font-semibold text-ink hover:underline"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 font-mono text-[12px] text-ink-muted tabular-nums">
                      Size: UK {item.sizeUk}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 sm:gap-7">
                  <div className="inline-flex h-8 items-center rounded-full bg-[#F5F5F5]">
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
                      className="inline-flex h-full w-8 items-center justify-center text-ink hover:bg-surface"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-7 text-center font-mono text-[13px] font-semibold text-ink tabular-nums">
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
                      className="inline-flex h-full w-8 items-center justify-center text-ink hover:bg-surface"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <span className="min-w-[72px] text-right font-mono text-[14px] font-semibold text-ink tabular-nums">
                    {formatInrPrice(lineTotalInr)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.slug, item.sizeUk)}
                    aria-label={`Remove ${product.name} from bag`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 space-y-4 bg-[#F6F6F6] p-6 sm:p-8">
            <div className="flex items-center justify-between text-[13.5px] text-ink-muted">
              <span>Subtotal ({totalCartCount} pairs)</span>
              <span className="font-mono font-semibold text-ink tabular-nums">
                {formatInrPrice(subtotalInr)}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2 text-[17px] font-semibold text-ink">
              <span>Estimated Total</span>
              <span className="font-mono tabular-nums">
                {formatInrPrice(subtotalInr)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleOrderOnWhatsApp}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-dark px-6 text-[12.5px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </button>

            <div className="pt-2 text-center">
              <Link
                href="/sneakers"
                className="text-[13px] font-medium text-ink hover:underline"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
