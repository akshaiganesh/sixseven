import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCollectionBySlug, DEMO_COLLECTIONS } from "@/data/demo-sneakers";
import { CatalogueShell } from "@/components/catalogue/CatalogueShell";

export function generateStaticParams() {
  return DEMO_COLLECTIONS.map((c) => ({ slug: c.slug }));
}

interface CollectionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CollectionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) {
    return { title: "Collection Not Found — SIX7" };
  }
  return {
    title: `${collection.title} — SIX7`,
    description: collection.description,
  };
}

export default async function CollectionDetailPage({
  params,
}: CollectionDetailPageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-12 text-[14px] text-ink-muted sm:px-6 xl:px-8">
          Loading collection...
        </div>
      }
    >
      <CatalogueShell
        title={collection.title}
        description={collection.description}
        breadcrumbLabel={collection.title}
        collectionSlug={collection.slug}
      />
    </Suspense>
  );
}
