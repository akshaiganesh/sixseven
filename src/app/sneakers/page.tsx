import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogueShell } from "@/components/catalogue/CatalogueShell";

export const metadata: Metadata = {
  title: "All Sneakers — SIX7",
  description: "Browse the SIX7 sneaker catalogue by brand, category, size, and price.",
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
      <CatalogueShell
        title="All Sneakers"
        description="Browse footwear by brand, category, UK size, and price range."
        breadcrumbLabel="Sneakers"
      />
    </Suspense>
  );
}
