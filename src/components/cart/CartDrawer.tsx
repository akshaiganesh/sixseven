"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatInrPrice } from "@/data/demo-sneakers";
import { SneakerMedia } from "@/components/ui/SneakerMedia";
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
    }, 150);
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
      className={`cart-drawer-backdrop fixed inset-0 z-[70] flex justify-end ${
        isClosing ? "cart-drawer-backdrop--closing" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag drawer"
      onClick={handleAnimatedClose}
    >
      <div
        className={`cart-drawer-panel flex h-full w-full max-w-[400px] flex-col bg-white text-ink shadow-2xl ${
          isClosing ? "cart-drawer-panel--closing" : ""
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[14px] font-bold uppercase tracking-[0.06em] text-ink">
              YOUR BAG
            </h2>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F5F5F5] px-1.5 font-mono text-[11px] font-semibold text-ink tabular-nums">
              {totalCartCount}
            </span>
          </div>
          <button
            type="button"
            onClick={handleAnimatedClose}
            aria-label="Close bag drawer"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F5F5] text-ink transition-colors hover:bg-[#EAEAEA]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartLines.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-[14px] font-semibold text-ink">
                Your bag is empty.
              </p>
              <p className="mt-1 text-[13px] text-ink-muted">
                Browse sneakers and select your UK size.
              </p>
              <Link
                href="/sneakers"
                onClick={closeCartDrawer}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-[5px] bg-dark px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white"
              >
                Browse Sneakers
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cartLines.map((line) => {
                const lineKey = `${line.product.slug}-${line.item.sizeUk}`;
                const isRemoving = removingKey === lineKey;

                return (
                  <div
                    key={lineKey}
                    className={`flex gap-3.5 py-2 transition-all duration-150 ${
                      isRemoving ? "translate-x-3 opacity-0" : "opacity-100"
                    }`}
                  >
                    <Link
                      href={`/sneakers/${line.product.slug}`}
                      onClick={closeCartDrawer}
                      className="h-20 w-20 shrink-0 overflow-hidden bg-[#F6F6F6]"
                    >
                      <SneakerMedia
                        src={line.product.image}
                        alt={line.product.name}
                        slug={line.product.slug}
                        brand={line.product.brand}
                        objectPosition={line.product.imageObjectPosition}
                        compact
                        zoomOnHover={false}
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink-subtle">
                            {line.product.brand}
                          </p>
                          <Link
                            href={`/sneakers/${line.product.slug}`}
                            onClick={closeCartDrawer}
                            className="block truncate text-[13.5px] font-semibold text-ink hover:underline"
                          >
                            {line.product.name}
                          </Link>
                          <p className="mt-0.5 font-mono text-[11.5px] text-ink-muted">
                            Size: UK {line.item.sizeUk}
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
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[4px] text-ink-subtle transition-colors hover:bg-surface hover:text-ink"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex h-7 items-center rounded-full bg-[#F5F5F5]">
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
                            className="inline-flex h-full w-7 items-center justify-center text-ink hover:bg-surface"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center font-mono text-[12px] font-semibold text-ink tabular-nums">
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
                            className="inline-flex h-full w-7 items-center justify-center text-ink hover:bg-surface"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="font-mono text-[13px] font-semibold text-ink tabular-nums">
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
          <div className="bg-white px-6 py-5 shadow-[0_-10px_30px_rgba(10,10,10,0.04)]">
            <div className="flex items-center justify-between">
              <span className="text-[12.5px] font-medium text-ink-muted">
                Estimated Subtotal
              </span>
              <span className="font-mono text-[16px] font-semibold text-ink tabular-nums">
                {formatInrPrice(subtotalInr)}
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-dark px-5 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-accent-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </button>

              <Link
                href="/cart"
                onClick={closeCartDrawer}
                className="flex h-10 w-full items-center justify-center rounded-full bg-[#F5F5F5] px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink transition-colors hover:bg-[#EAEAEA]"
              >
                View Full Bag
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
