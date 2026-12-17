"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Heart,
  Minus,
  Plus,
  Ruler,
  Share2,
  X,
} from "lucide-react";
import {
  ALL_UK_SIZES,
  formatInrPrice,
  type SneakerProduct,
} from "@/data/demo-sneakers";
import {
  buildWhatsAppMessage,
  getWhatsAppHref,
  useStore,
} from "@/context/StoreContext";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { animateFlyToCart } from "@/components/cart/flyToCart";

const REFERENCE_SIZE_CHART = [
  { uk: "6", us: "7", eu: "40", cm: "25.0" },
  { uk: "7", us: "8", eu: "41", cm: "26.0" },
  { uk: "8", us: "9", eu: "42.5", cm: "27.0" },
  { uk: "9", us: "10", eu: "44", cm: "28.0" },
  { uk: "10", us: "11", eu: "45", cm: "29.0" },
  { uk: "11", us: "12", eu: "46", cm: "30.0" },
  { uk: "12", us: "13", eu: "47.5", cm: "31.0" },
];

interface ProductDetailActionsProps {
  product: SneakerProduct;
}

export function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const defaultSize = product.sizesUk.includes(8)
    ? 8
    : (product.sizesUk[0] ?? 8);
  const [selectedSize, setSelectedSize] = useState<number>(defaultSize);
  const [quantity, setQuantity] = useState<number>(1);
  const [atcAdded, setAtcAdded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const atcButtonRef = useRef<HTMLButtonElement | null>(null);
  const atcTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const router = useRouter();
  const {
    hydrated,
    isWishlisted,
    toggleWishlist,
    addToCart,
    openCartDrawer,
    triggerCartBump,
    prepareWhatsAppEnquiry,
  } = useStore();

  const wishlisted = hydrated && isWishlisted(product.slug);

  useEffect(() => {
    return () => {
      if (atcTimerRef.current !== null) window.clearTimeout(atcTimerRef.current);
      if (copyTimerRef.current !== null)
        window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!sizeGuideOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setSizeGuideOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [sizeGuideOpen]);

  const subtotalInr = product.priceInr * quantity;
  const liveEnquiryMessage = buildWhatsAppMessage([
    {
      name: product.name,
      brand: product.brand,
      sizeUk: selectedSize,
      quantity,
      priceInr: product.priceInr,
    },
  ]);
  const directWhatsAppHref = getWhatsAppHref(liveEnquiryMessage);

  function handlePrepareWhatsApp() {
    prepareWhatsAppEnquiry([
      {
        name: product.name,
        brand: product.brand,
        sizeUk: selectedSize,
        quantity,
        priceInr: product.priceInr,
      },
    ]);
    router.push("/order-success");
  }

  function handleAddToCart() {
    if (!product.inStock) return;
    addToCart(product.slug, selectedSize, quantity);

    if (atcTimerRef.current !== null) {
      window.clearTimeout(atcTimerRef.current);
    }
    setAtcAdded(true);
    atcTimerRef.current = window.setTimeout(() => {
      setAtcAdded(false);
      atcTimerRef.current = null;
    }, 2000);

    animateFlyToCart(atcButtonRef.current, () => {
      triggerCartBump();
      openCartDrawer();
    });
  }

  async function handleShareLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 1800);
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <>
      <div className="mt-6">
        {/* UK Size Grid + Size Guide trigger (Holy Kickss retail clarity) */}
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-semibold text-ink">
              Size (UK):{" "}
              <span className="font-mono font-medium text-ink-muted">
                UK {selectedSize}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setSizeGuideOpen(true)}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-muted underline underline-offset-4 hover:text-ink"
            >
              <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Size Guide</span>
            </button>
          </div>

          <div className="mt-2.5 grid grid-cols-7 gap-1.5">
            {ALL_UK_SIZES.map((size) => {
              const isAvailable = product.sizesUk.includes(size);
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  disabled={!isAvailable}
                  onClick={() => {
                    setSelectedSize(size);
                    setAtcAdded(false);
                  }}
                  aria-pressed={isSelected}
                  className={`h-10 rounded-[4px] border font-mono text-[12.5px] font-medium tabular-nums transition-colors ${
                    !isAvailable
                      ? "ck-size-unavailable cursor-not-allowed border-border bg-surface text-ink-subtle/60"
                      : isSelected
                        ? "border-dark bg-dark text-white"
                        : "border-border-strong bg-bg text-ink hover:border-ink"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity Stepper + Live Subtotal (Holy Kickss) */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-border py-3.5">
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-semibold text-ink">Quantity</span>
            <div className="inline-flex h-9 items-center rounded-[4px] border border-border-strong bg-bg">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="inline-flex h-full w-8 items-center justify-center text-ink hover:bg-surface"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="w-8 text-center font-mono text-[13px] font-semibold text-ink tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(6, q + 1))}
                aria-label="Increase quantity"
                className="inline-flex h-full w-8 items-center justify-center text-ink hover:bg-surface"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[12px] text-ink-muted">Subtotal: </span>
            <span className="font-mono text-[15px] font-semibold text-ink tabular-nums">
              {formatInrPrice(subtotalInr)}
            </span>
          </div>
        </div>

        {/* Primary Dankies ATC + Concierge Actions */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-stretch gap-2">
            <button
              ref={atcButtonRef}
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className={`atc-button relative flex h-12 flex-1 items-center justify-center overflow-hidden rounded-[5px] px-5 text-[12px] font-bold uppercase tracking-[0.06em] text-white transition-colors ${
                product.inStock
                  ? "bg-dark hover:bg-accent-hover"
                  : "cursor-not-allowed bg-border-strong text-ink-muted"
              } ${atcAdded ? "atc-added" : ""}`}
            >
              {product.inStock ? (
                <>
                  <span className="atc-text-default inline-flex items-center justify-center gap-2">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0"
                    >
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M16.608 9.421V6.906H3.392v8.016c0 .567.224 1.112.624 1.513.4.402.941.627 1.506.627H8.63M8.818 3h2.333c.618 0 1.212.247 1.649.686a2.35 2.35 0 0 1 .683 1.658v1.562H6.486V5.344c0-.622.246-1.218.683-1.658A2.33 2.33 0 0 1 8.82 3"
                      />
                      <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="1.5"
                        d="M14.608 12.563v5m2.5-2.5h-5"
                      />
                    </svg>
                    <span>ADD TO CART · UK {selectedSize}</span>
                  </span>

                  <span aria-hidden="true" className="atc-text-added">
                    <Check className="h-4 w-4" strokeWidth={2.2} />
                    <span>ADDED</span>
                  </span>
                </>
              ) : (
                <span>SOLD OUT</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wishlisted}
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[5px] border border-border-strong bg-bg text-ink transition-colors hover:border-ink"
            >
              <Heart
                className={`h-4 w-4 ${wishlisted ? "fill-ink text-ink" : "text-ink"}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={handleShareLink}
              aria-label="Copy product link"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[5px] border border-border-strong bg-bg text-ink transition-colors hover:border-ink"
            >
              {copied ? (
                <Check className="h-4 w-4 text-ink" aria-hidden="true" />
              ) : (
                <Share2 className="h-4 w-4 text-ink" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={handlePrepareWhatsApp}
              className="flex h-11 items-center justify-center gap-2 rounded-[5px] border border-border-strong bg-bg px-4 text-[12px] font-semibold uppercase tracking-[0.05em] text-ink transition-colors hover:border-ink hover:bg-surface"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Order on WhatsApp</span>
            </button>

            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 items-center justify-center gap-1.5 rounded-[5px] border border-border-strong bg-surface px-4 text-[12px] font-semibold uppercase tracking-[0.05em] text-ink transition-colors hover:border-ink"
            >
              <span>Direct WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="flex items-center justify-between pt-1 text-[12px] text-ink-subtle">
            <span>Size &amp; availability verified via WhatsApp before payment.</span>
            <Link href="/cart" className="font-medium text-ink hover:underline">
              View Bag →
            </Link>
          </div>
        </div>
      </div>

      {/* Reference Size Guide Modal */}
      {sizeGuideOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Sneaker size guide"
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-dark/50 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="editorial-fade-up w-full max-w-md rounded-[6px] border border-border bg-bg p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h2 className="text-[16px] font-semibold text-ink">
                    Sneaker Size Reference
                  </h2>
                  <p className="text-[12px] text-ink-muted">
                    General reference guide — confirm exact pair fit on
                    WhatsApp.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-border text-ink hover:border-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 overflow-hidden border border-border">
                <table className="w-full text-left font-mono text-[12px] tabular-nums">
                  <thead className="border-b border-border bg-surface text-ink-muted">
                    <tr>
                      <th className="px-3 py-2 font-semibold">UK</th>
                      <th className="px-3 py-2 font-semibold">US (M)</th>
                      <th className="px-3 py-2 font-semibold">EU</th>
                      <th className="px-3 py-2 font-semibold">CM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-bg">
                    {REFERENCE_SIZE_CHART.map((row) => (
                      <tr key={row.uk}>
                        <td className="px-3 py-2 font-semibold text-ink">
                          {row.uk}
                        </td>
                        <td className="px-3 py-2 text-ink-muted">{row.us}</td>
                        <td className="px-3 py-2 text-ink-muted">{row.eu}</td>
                        <td className="px-3 py-2 text-ink-muted">{row.cm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
