import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import {
  DEMO_SNEAKERS,
  formatInrPrice,
  getSneakerBySlug,
} from "@/data/demo-sneakers";

export function generateStaticParams() {
  return DEMO_SNEAKERS.map((s) => ({ slug: s.slug }));
}
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductDetailActions } from "@/components/product/ProductDetailActions";
import { DetailAccordion } from "@/components/product/DetailAccordion";
import { ProductCard } from "@/components/catalogue/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getSneakerBySlug(slug);
  if (!product) {
    return { title: "Sneaker Not Found — SIX7" };
  }
  return {
    title: `${product.name} — SIX7`,
    description: `${product.brand} ${product.name} (${product.colourway}).`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getSneakerBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = DEMO_SNEAKERS.filter(
    (item) => item.id !== product.id && item.brand === product.brand,
  ).slice(0, 4);

  return (
    <div className="py-8 md:py-12">
      <Container>
        <nav aria-label="Breadcrumb" className="text-[12px] text-ink-subtle">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/sneakers" className="hover:text-ink">
                Sneakers
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">{product.name}</li>
          </ol>
        </nav>

        <div className="mt-4 border border-border bg-surface-subtle px-4 py-2.5 text-[12px] text-ink-muted">
          Development preview: This product entry uses temporary demo data and
          does not represent live SIX7 store inventory.
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ProductGallery productName={product.name} />
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium uppercase tracking-[0.06em] text-ink-muted">
                {product.brand} / {product.category}
              </span>
              <span className="text-[12px] text-ink-subtle tabular-nums">
                {product.sku}
              </span>
            </div>

            <h1 className="mt-2 text-[26px] font-semibold leading-tight tracking-tight text-ink md:text-[32px]">
              {product.name}
            </h1>

            <p className="mt-3 text-[20px] font-semibold text-ink tabular-nums">
              {formatInrPrice(product.priceInr)}
            </p>

            <p className="mt-1 text-[13px] text-ink-muted">
              Colourway: {product.colourway}
            </p>

            <ProductDetailActions
              productName={product.name}
              availableSizesUk={product.sizesUk}
            />

            <DetailAccordion
              sections={[
                {
                  title: "Product Details",
                  content: product.description,
                  defaultOpen: true,
                },
                {
                  title: "Shipping and Delivery",
                  content:
                    "Delivery timelines, shipping fees, and dispatch regions will be published once confirmed by the SIX7 store owner.",
                },
                {
                  title: "Authenticity and Returns",
                  content:
                    "QC verification and return/exchange terms will be published once finalized by the SIX7 store owner.",
                },
              ]}
            />
          </div>
        </div>

        {related.length > 0 && (
          <section
            aria-labelledby="related-sneakers-heading"
            className="mt-16 border-t border-border pt-12"
          >
            <div className="flex items-end justify-between">
              <h2
                id="related-sneakers-heading"
                className="text-[20px] font-semibold tracking-tight text-ink"
              >
                More from {product.brand}
              </h2>
              <Link
                href="/sneakers"
                className="text-[13px] font-medium text-ink-muted hover:text-ink"
              >
                View All
              </Link>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-5">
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
