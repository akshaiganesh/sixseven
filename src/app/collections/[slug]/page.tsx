import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DEMO_COLLECTIONS, getCollectionBySlug } from "@/data/demo-sneakers";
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
    return { title: "Collection Not Found — CHIC KICKS" };
  }
  return {
    title: `${collection.title} — CHIC KICKS`,
    description: collection.description,
  };
}

async function CollectionContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  return (
    <CatalogueShell
      title={collection.title}
      description={collection.description}
      collectionSlug={collection.slug}
    />
  );
}

export default function CollectionDetailPage({
  params,
}: CollectionDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-12 text-[14px] text-ink-muted sm:px-6 xl:px-8">
          Loading collection...
        </div>
      }
    >
      <CollectionContent params={params} />
    </Suspense>
  );
}
