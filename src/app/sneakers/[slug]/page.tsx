import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import {
  DEMO_SNEAKERS,
  formatInrPrice,
  getSneakerBySlug,
} from "@/data/demo-sneakers";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductDetailActions } from "@/components/product/ProductDetailActions";
import { ProductCard } from "@/components/catalogue/ProductCard";

export function generateStaticParams() {
  return DEMO_SNEAKERS.map((s) => ({ slug: s.slug }));
}

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getSneakerBySlug(slug);
  if (!product) {
    return { title: "Sneaker Not Found — CHIC KICKS" };
  }
  return {
    title: `${product.name} — CHIC KICKS`,
    description: `${product.brand} ${product.name} (${product.colourway}).`,
  };
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getSneakerBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = DEMO_SNEAKERS.filter((item) => item.id !== product.id).slice(
    0,
    4,
  );

  return (
    <div className="py-6 md:py-10">
      <Container>
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-ink-subtle">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/sneakers" className="hover:text-ink">
                All Sneakers
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li>
              <Link
                href={`/sneakers?brand=${encodeURIComponent(product.brand)}`}
                className="hover:text-ink"
              >
                {product.brand}
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li className="font-medium text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px] xl:gap-10">
          <ProductGallery slug={product.slug} productName={product.name} />

          <div>
            <p className="text-[13px] font-extrabold uppercase tracking-[0.04em] text-accent">
              {product.brand}
            </p>

            <h1 className="mt-1 font-heading text-[28px] font-black uppercase leading-[1.06] tracking-[-0.02em] text-ink xl:text-[34px]">
              {product.name}
            </h1>

            <p className="mt-3 text-[22px] font-extrabold text-ink tabular-nums">
              {formatInrPrice(product.priceInr)}
            </p>

            <p className="mt-3 text-[13.5px] leading-[1.6] text-ink-muted">
              {product.description}
            </p>

            <ProductDetailActions product={product} />

            <p className="mt-4 text-[11.5px] text-ink-subtle">
              Development demo entry ({product.sku}) — placeholder imagery until
              store-supplied product photos are added.
            </p>
          </div>
        </div>

        {related.length > 0 && (
          <section
            aria-labelledby="related-sneakers-heading"
            className="mt-16 border-t border-border pt-10"
          >
            <div className="flex items-baseline justify-between">
              <h2
                id="related-sneakers-heading"
                className="font-heading text-[20px] font-extrabold tracking-[-0.02em] text-ink"
              >
                More Sneakers
              </h2>
              <Link
                href="/sneakers"
                className="text-[13px] font-bold text-ink hover:text-ink-muted"
              >
                View All →
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-12 text-[14px] text-ink-muted sm:px-6 xl:px-8">
          Loading sneaker details...
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
