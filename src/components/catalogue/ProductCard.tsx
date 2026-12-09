import Link from "next/link";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { formatInrPrice, type SneakerProduct } from "@/data/demo-sneakers";

interface ProductCardProps {
  product: SneakerProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/sneakers/${product.slug}`}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <div className="relative aspect-square w-full bg-surface transition-colors duration-150 group-hover:bg-[#ebebea]">
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
          <ImageIcon
            className="h-6 w-6 text-ink-subtle"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-ink-subtle">
            Product image pending
          </span>
        </div>

        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-[4px] border border-border bg-bg text-ink transition-colors duration-150 group-hover:border-ink"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-3 space-y-1">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[12px] font-medium uppercase tracking-[0.04em] text-ink-muted">
            {product.brand}
          </span>
          <span className="text-[13px] font-semibold text-ink tabular-nums">
            {formatInrPrice(product.priceInr)}
          </span>
        </div>

        <h3 className="line-clamp-2 text-[14px] font-medium leading-snug text-ink group-hover:underline group-hover:underline-offset-2">
          {product.name}
        </h3>

        <p className="text-[12px] text-ink-subtle">{product.colourway}</p>
      </div>
    </Link>
  );
}
