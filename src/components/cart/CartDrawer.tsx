"use client";

import { useCallback, useEffect, useState } from "react";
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

  const [isClosing, setIsClosing] = useState(false);
  const [removingKey, setRemovingKey] = useState<string | null>(null);

  const handleAnimatedClose = useCallback(() => {
    setIsClosing(true);
    window.setTimeout(() => {
      setIsClosing(false);
      closeCartDrawer();
    }, 140);
  }, [closeCartDrawer]);

  useEffect(() => {
    if (!cartDrawerOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        handleAnimatedClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [cartDrawerOpen, handleAnimatedClose]);

  if (!cartDrawerOpen) return null;

  function handleAnimatedRemove(slug: string, sizeUk: number) {
    const key = `${slug}-${sizeUk}`;
    setRemovingKey(key);
    window.setTimeout(() => {
      removeFromCart(slug, sizeUk);
      setRemovingKey(null);
    }, 150);
  }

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
      className={`cart-drawer-backdrop fixed inset-0 z-50 flex justify-end ${
        isClosing ? "cart-drawer-backdrop--closing" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart drawer"
      onClick={handleAnimatedClose}
    >
      <div
        className={`cart-drawer-panel flex h-full w-full max-w-[400px] flex-col border-l border-black/10 text-ink shadow-2xl ${
          isClosing ? "cart-drawer-panel--closing" : ""
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[13px] font-bold uppercase tracking-[0.08em] text-ink">
              CART
            </h2>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-bg px-1.5 text-[10px] font-bold text-ink tabular-nums">
              {totalCartCount}
            </span>
          </div>
          <button
            type="button"
            onClick={handleAnimatedClose}
            aria-label="Close cart drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[4px] text-ink transition-colors duration-150 hover:bg-black/5"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartLines.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[13px] font-bold uppercase tracking-[0.06em] text-ink">
                YOUR CART IS EMPTY.
              </p>
              <p className="mt-1.5 text-[12px] text-ink-muted">
                Browse curated silhouettes and select your UK size.
              </p>
              <Link
                href="/shop"
                onClick={closeCartDrawer}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-[5px] bg-dark px-5 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-black/80"
              >
                CONTINUE SHOPPING
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-black/10">
              {cartLines.map((line) => {
                const lineKey = `${line.product.slug}-${line.item.sizeUk}`;
                const isRemoving = removingKey === lineKey;

                return (
                  <div
                    key={lineKey}
                    className={`flex gap-3.5 py-4 transition-all duration-150 ${
                      isRemoving ? "translate-x-3 opacity-0" : "opacity-100"
                    }`}
                  >
                    <Link
                      href={`/sneakers/${line.product.slug}`}
                      onClick={closeCartDrawer}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-none border border-black/10 bg-white"
                    >
                      <SneakerPlaceholder angle="side" compact />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-subtle">
                            {line.product.brand}
                          </p>
                          <Link
                            href={`/sneakers/${line.product.slug}`}
                            onClick={closeCartDrawer}
                            className="block truncate text-[12px] font-bold uppercase tracking-[0.03em] text-ink hover:underline"
                          >
                            {line.product.name}
                          </Link>
                          <p className="mt-0.5 text-[11px] uppercase tracking-[0.04em] text-ink-muted">
                            SIZE: UK {line.item.sizeUk}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleAnimatedRemove(
                              line.product.slug,
                              line.item.sizeUk,
                            )
                          }
                          aria-label={`Remove ${line.product.name} UK ${line.item.sizeUk}`}
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-ink-subtle transition-colors duration-150 hover:bg-black/5 hover:text-ink"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex h-7 items-center rounded-[4px] border border-black/20 bg-white/80">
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
                          <span className="w-7 text-center text-[11.5px] font-bold text-ink tabular-nums">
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

                        <p className="text-[12.5px] font-bold text-ink tabular-nums">
                          {formatInrPrice(line.lineTotalInr)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cartLines.length > 0 && (
          <div className="border-t border-black/10 bg-white/60 px-6 py-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-muted">
                ESTIMATED TOTAL
              </span>
              <span className="text-[15px] font-black text-ink tabular-nums">
                {formatInrPrice(subtotalInr)}
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-[5px] bg-dark px-5 text-[11px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-black/80"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>ORDER ON WHATSAPP</span>
              </button>

              <Link
                href="/cart"
                onClick={closeCartDrawer}
                className="flex h-10 w-full items-center justify-center rounded-[5px] border border-border-strong bg-white/80 px-5 text-[11px] font-bold uppercase tracking-[0.08em] text-ink transition-colors duration-150 hover:border-ink"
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
