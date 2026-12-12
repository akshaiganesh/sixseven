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
    return { title: "Sneaker Not Found — CHICKICKS" };
  }
  return {
    title: `${product.name} — CHICKICKS`,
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
    <div className="editorial-fade-up py-6 md:py-10">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink-subtle"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                HOME
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link href="/shop" className="hover:text-ink">
                SHOP
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li>
              <Link
                href={`/sneakers?brand=${encodeURIComponent(product.brand)}`}
                className="hover:text-ink"
              >
                {product.brand.toUpperCase()}
              </Link>
            </li>
            <li aria-hidden="true">›</li>
            <li className="text-ink">{product.name.toUpperCase()}</li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="lg:sticky lg:top-8">
            <ProductGallery
              slug={product.slug}
              productName={product.name}
              inStock={product.inStock}
            />
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-muted">
              {product.brand} · {product.category}
            </p>

            <h1 className="mt-1.5 font-heading text-[26px] font-black uppercase leading-[1.04] tracking-[-0.025em] text-ink xl:text-[34px]">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <p className="text-[20px] font-extrabold text-ink tabular-nums">
                {formatInrPrice(product.priceInr)}
              </p>
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-ink-subtle">
                INCLUSIVE OF TAXES · DEMO LISTING
              </span>
            </div>

            <ProductDetailActions product={product} />

            {/* Dankies-style crisp details accordions */}
            <div className="mt-8 border-t border-black/15">
              <details open className="group border-b border-black/15 py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                  <span>ABOUT THE SNEAKER</span>
                  <span className="text-[15px] font-normal group-open:hidden">
                    +
                  </span>
                  <span className="hidden text-[15px] font-normal group-open:inline">
                    −
                  </span>
                </summary>
                <div className="mt-3 space-y-2 text-[13px] leading-relaxed text-ink-muted">
                  <p>{product.description}</p>
                  <p className="font-mono text-[11px] uppercase text-ink-subtle">
                    COLOURWAY: {product.colourway} · SKU: {product.sku}
                  </p>
                </div>
              </details>

              <details className="group border-b border-black/15 py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                  <span>WHATSAPP ORDERING &amp; DISPATCH</span>
                  <span className="text-[15px] font-normal group-open:hidden">
                    +
                  </span>
                  <span className="hidden text-[15px] font-normal group-open:inline">
                    −
                  </span>
                </summary>
                <div className="mt-3 text-[13px] leading-relaxed text-ink-muted">
                  <p>
                    Orders are confirmed manually via WhatsApp concierge before
                    payment. Store WhatsApp phone routing is pending final
                    owner setup in this demo build.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section
            aria-labelledby="related-sneakers-heading"
            className="mt-16 border-t border-black/15 pt-10"
          >
            <div className="flex items-baseline justify-between">
              <h2
                id="related-sneakers-heading"
                className="text-[12px] font-bold uppercase tracking-[0.1em] text-ink"
              >
                RELATED STYLES
              </h2>
              <Link
                href="/shop"
                className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink hover:opacity-60"
              >
                VIEW SHOP DIRECTORY →
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-x-[6px] gap-y-8 lg:grid-cols-4">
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
