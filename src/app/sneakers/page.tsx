import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueShell } from "@/components/catalogue/CatalogueShell";

export const metadata: Metadata = {
  title: "All Sneakers — DANKIES",
  description:
    "Browse the DANKIES multi-brand sneaker catalogue across New Balance, Nike, Converse, Adidas, and Jordan.",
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
