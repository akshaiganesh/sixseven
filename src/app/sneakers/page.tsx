import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueShell } from "@/components/catalogue/CatalogueShell";

export const metadata: Metadata = {
  title: "All Sneakers — CHIC KICKS",
  description:
    "Browse the CHIC KICKS sneaker catalogue by brand, UK size, price, and colour.",
};

export default function SneakersPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-12 text-[14px] text-ink-muted sm:px-6 xl:px-8">
          Loading catalogue...
        </div>
      }
    >
      <CatalogueShell title="All Sneakers" />
    </Suspense>
  );
}
