import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DEMO_COLLECTIONS } from "@/data/demo-sneakers";

export const metadata: Metadata = {
  title: "Collections — CHIC KICKS",
  description: "Explore curated sneaker collections at CHIC KICKS.",
};

export default function CollectionsPage() {
  return (
    <div className="py-8 md:py-12">
      <Container>
        <nav aria-label="Breadcrumb" className="text-[12px] text-ink-subtle">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">Collections</li>
          </ol>
        </nav>

        <div className="mt-4 border-b border-border pb-6">
          <h1 className="text-[26px] font-semibold tracking-tight text-ink md:text-[32px]">
            Collections
          </h1>
          <p className="mt-1.5 max-w-2xl text-[14px] text-ink-muted">
            Curated sneaker groupings for development and navigation testing.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DEMO_COLLECTIONS.map((collection) => (
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="group flex flex-col justify-between border border-border bg-surface p-6 transition-colors duration-150 hover:border-ink"
            >
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-[18px] font-semibold tracking-tight text-ink">
                  {collection.title}
                </h2>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-8 text-[14px] leading-relaxed text-ink-muted">
                {collection.description}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
