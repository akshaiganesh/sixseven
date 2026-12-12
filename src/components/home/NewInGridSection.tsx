import Link from "next/link";
import { DEMO_SNEAKERS } from "@/data/demo-sneakers";
import { ProductCard } from "@/components/catalogue/ProductCard";

export function NewInGridSection() {
  const newInSneakers = DEMO_SNEAKERS.slice(0, 8);

  return (
    <section
      aria-labelledby="new-in-heading"
      className="bg-bg px-[6px] pb-12 pt-7 sm:px-4 xl:px-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-3 px-0.5">
        <div>
          <p className="text-[10.5px] font-medium italic uppercase tracking-[0.08em] text-ink-muted">
            NEW IN
          </p>
          <h2
            id="new-in-heading"
            className="text-[13px] font-bold uppercase tracking-[0.06em] text-ink sm:text-[14px]"
          >
            CURATED ROTATION
          </h2>
        </div>

        <p className="text-[10.5px] font-medium uppercase tracking-[0.06em] text-ink-subtle">
          DEVELOPMENT DEMO CATALOGUE · GRAPHIC PLACEHOLDERS
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-x-[6px] gap-y-8 lg:grid-cols-4">
        {newInSneakers.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/shop"
          className="inline-flex h-8 min-w-[140px] items-center justify-center rounded-[4px] border border-border-strong bg-bg px-5 text-[10px] font-bold uppercase tracking-[0.08em] text-border-strong transition-colors duration-150 hover:border-ink hover:bg-dark hover:text-white"
        >
          DISCOVER MORE
        </Link>
      </div>
    </section>
  );
}
