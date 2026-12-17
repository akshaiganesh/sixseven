import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import {
  DEMO_SNEAKERS,
  formatInrPrice,
  getSneakerBySlug,
} from "@/data/demo-sneakers";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductDetailActions } from "@/components/product/ProductDetailActions";
import { RecentlyViewedStrip } from "@/components/product/RecentlyViewedStrip";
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
    return { title: "Sneaker Not Found — DANKIES" };
  }
  return {
    title: `${product.name} — DANKIES`,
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

  const sameBrand = DEMO_SNEAKERS.filter(
    (item) => item.id !== product.id && item.brand === product.brand,
  );
  const others = DEMO_SNEAKERS.filter(
    (item) => item.id !== product.id && item.brand !== product.brand,
  );
  const related = [...sameBrand, ...others].slice(0, 4);

  return (
    <div className="py-6 md:py-10">
      <Container>
        <nav
          aria-label="Breadcrumb"
          className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-subtle"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/shop" className="hover:text-ink">
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`/sneakers?brand=${encodeURIComponent(product.brand)}`}
                className="hover:text-ink"
              >
                {product.brand}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-12 xl:gap-14">
          <div className="lg:sticky lg:top-20">
            <ProductGallery
              slug={product.slug}
              productName={product.name}
              brand={product.brand}
              sku={product.sku}
              inStock={product.inStock}
              images={
                product.galleryImages ??
                (product.image ? [product.image] : [])
              }
              objectPosition={product.imageObjectPosition}
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                {product.brand} / {product.category}
              </p>
              <span className="font-mono text-[11px] text-ink-subtle">
                {product.sku}
              </span>
            </div>

            <h1 className="mt-1.5 text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[34px]">
              {product.name}
            </h1>

            <p className="mt-1 text-[14px] text-ink-muted">
              {product.colourway}
            </p>

            <div className="mt-4 flex flex-wrap items-baseline gap-3 pb-4">
              <p className="font-mono text-[22px] font-semibold text-ink tabular-nums">
                {formatInrPrice(product.priceInr)}
              </p>
              <span className="text-[12px] text-ink-subtle">
                Demo sample price · Tax details confirmed via store
              </span>
            </div>

            <ProductDetailActions product={product} />

            {/* 2-column factual retail notes */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="bg-[#F7F7F7] p-4">
                <p className="text-[12.5px] font-semibold text-ink">
                  Direct WhatsApp check
                </p>
                <p className="mt-0.5 text-[12px] text-ink-muted">
                  Size availability verified prior to payment
                </p>
              </div>
              <div className="bg-[#F7F7F7] p-4">
                <p className="text-[12.5px] font-semibold text-ink">
                  Persistent enquiry bag
                </p>
                <p className="mt-0.5 text-[12px] text-ink-muted">
                  Compare multiple pairs and send together
                </p>
              </div>
            </div>

            {/* + / − Retail Accordions */}
            <div className="mt-8 space-y-2">
              <details open className="group bg-[#F9F9F9] px-4 py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[13.5px] font-semibold text-ink">
                  <span>Product Details</span>
                  <span className="text-[16px] font-normal text-ink-subtle transition-transform duration-150 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-ink-muted">
                  <p>{product.description}</p>
                  <p className="font-mono text-[11px] text-ink-subtle">
                    Colourway: {product.colourway} · Reference SKU: {product.sku}
                  </p>
                </div>
              </details>

              <details className="group bg-[#F9F9F9] px-4 py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[13.5px] font-semibold text-ink">
                  <span>Shipping &amp; Delivery</span>
                  <span className="text-[16px] font-normal text-ink-subtle transition-transform duration-150 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                  <p>
                    Delivery timelines and dispatch fees are confirmed directly
                    during WhatsApp order confirmation and will be published on
                    our Policies page once confirmed by the store owner.
                  </p>
                </div>
              </details>

              <details className="group bg-[#F9F9F9] px-4 py-3.5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-[13.5px] font-semibold text-ink">
                  <span>Size Exchanges &amp; Returns</span>
                  <span className="text-[16px] font-normal text-ink-subtle transition-transform duration-150 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-2.5 text-[13.5px] leading-relaxed text-ink-muted">
                  <p>
                    Review our{" "}
                    <Link
                      href="/policies"
                      className="font-medium text-ink underline underline-offset-2"
                    >
                      Shipping &amp; Returns
                    </Link>{" "}
                    page for exchange and verification rules.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Holy Kickss Recently Viewed Strip */}
        <RecentlyViewedStrip currentSlug={product.slug} />

        {/* Related Sneakers */}
        {related.length > 0 && (
          <section
            aria-labelledby="related-sneakers-heading"
            className="mt-16 pt-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
                  SIMILAR SILHOUETTES
                </p>
                <h2
                  id="related-sneakers-heading"
                  className="mt-1 text-[22px] font-semibold tracking-[-0.025em] text-ink"
                >
                  More Sneakers
                </h2>
              </div>

              <Link
                href="/sneakers"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-ink hover:underline"
              >
                <span>View all</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-5">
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
