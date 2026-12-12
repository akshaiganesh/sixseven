"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatInrPrice } from "@/data/demo-sneakers";
import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function CartDrawer() {
  const router = useRouter();
  const {
    cartDrawerOpen,
    closeCartDrawer,
    cartLines,
    totalCartCount,
    subtotalInr,
    updateQuantity,
    removeFromCart,
    prepareWhatsAppEnquiry,
  } = useStore();

  useEffect(() => {
    if (!cartDrawerOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeCartDrawer();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [cartDrawerOpen, closeCartDrawer]);

  if (!cartDrawerOpen) return null;

  function handleWhatsAppOrder() {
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
    closeCartDrawer();
    router.push("/order-success");
  }

  return (
    <div
      className="cart-drawer-backdrop fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
      onClick={closeCartDrawer}
    >
      <div
        className="cart-drawer-panel flex h-full w-full max-w-[400px] flex-col border-l border-black/10 text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
          <h2 className="font-heading text-[15px] font-black uppercase tracking-[0.04em] text-ink">
            YOUR CART ({totalCartCount})
          </h2>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close cart drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink transition-colors duration-150 hover:bg-black/5"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartLines.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[14px] font-medium text-ink-muted">
                Your cart is empty.
              </p>
              <Link
                href="/sneakers"
                onClick={closeCartDrawer}
                className="mt-4 inline-flex h-10 items-center justify-center rounded-[6px] bg-dark px-5 text-[12px] font-bold uppercase tracking-[0.04em] text-white"
              >
                Browse Sneakers
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-black/10">
              {cartLines.map((line) => (
                <div
                  key={`${line.product.slug}-${line.item.sizeUk}`}
                  className="flex gap-3.5 py-4"
                >
                  <Link
                    href={`/sneakers/${line.product.slug}`}
                    onClick={closeCartDrawer}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-[6px] bg-surface"
                  >
                    <SneakerPlaceholder angle="side" compact />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10.5px] font-bold uppercase tracking-[0.04em] text-accent">
                          {line.product.brand}
                        </p>
                        <Link
                          href={`/sneakers/${line.product.slug}`}
                          onClick={closeCartDrawer}
                          className="block truncate text-[13.5px] font-bold text-ink hover:underline"
                        >
                          {line.product.name}
                        </Link>
                        <p className="mt-0.5 text-[12px] text-ink-muted">
                          Size: UK {line.item.sizeUk}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(line.product.slug, line.item.sizeUk)
                        }
                        aria-label={`Remove ${line.product.name} UK ${line.item.sizeUk}`}
                        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-ink-subtle transition-colors duration-150 hover:bg-black/5 hover:text-ink"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex h-7 items-center rounded-[4px] border border-border-strong bg-white/80">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              line.product.slug,
                              line.item.sizeUk,
                              line.item.quantity - 1,
                            )
                          }
                          aria-label="Decrease quantity"
                          className="inline-flex h-full w-7 items-center justify-center text-ink hover:bg-black/5"
                        >
                          <Minus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-7 text-center text-[12px] font-bold text-ink tabular-nums">
                          {line.item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(
                              line.product.slug,
                              line.item.sizeUk,
                              line.item.quantity + 1,
                            )
                          }
                          aria-label="Increase quantity"
                          className="inline-flex h-full w-7 items-center justify-center text-ink hover:bg-black/5"
                        >
                          <Plus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-[13.5px] font-extrabold text-ink tabular-nums">
                        {formatInrPrice(line.lineTotalInr)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartLines.length > 0 && (
          <div className="border-t border-black/10 bg-white/60 px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-ink-muted">
                Estimated Subtotal
              </span>
              <span className="text-[16px] font-black text-ink tabular-nums">
                {formatInrPrice(subtotalInr)}
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-[6px] bg-dark px-5 text-[12.5px] font-bold uppercase tracking-[0.04em] text-white transition-colors duration-150 hover:bg-[#1F1F1F]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>ORDER ON WHATSAPP</span>
              </button>

              <Link
                href="/cart"
                onClick={closeCartDrawer}
                className="flex h-10 w-full items-center justify-center rounded-[6px] border border-border-strong bg-white/80 px-5 text-[12px] font-bold uppercase tracking-[0.04em] text-ink transition-colors duration-150 hover:border-ink"
              >
                VIEW FULL CART
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
