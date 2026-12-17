import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DEMO_SNEAKERS, formatInrPrice } from "@/data/demo-sneakers";
import { Container } from "@/components/ui/Container";
import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";

const LEDGER_SLUGS = [
  "air-jordan-1-chicago",
  "nike-dunk-low-panda",
  "adidas-samba-og",
  "nike-air-force-1-white",
  "new-balance-327-black",
];

export function MostWantedLedgerSection() {
  const rankedPairs = LEDGER_SLUGS.map(
    (slug) => DEMO_SNEAKERS.find((s) => s.slug === slug)!,
  ).filter(Boolean);

  return (
    <section
      id="most-wanted"
      aria-labelledby="most-wanted-heading"
      className="bg-bg py-14 md:py-20"
    >
      <Container>
        <div className="flex items-center justify-between border-b border-border pb-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-subtle">
          <span>03 / ON REPEAT</span>
          <span>MOST REQUESTED SILHOUETTES · DEMO</span>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="most-wanted-heading"
            className="text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[42px]"
          >
            Best Sellers
          </h2>

          <Link
            href="/sneakers?sort=featured"
            className="inline-flex h-10 items-center gap-1.5 rounded-[5px] border border-border-strong bg-bg px-4 text-[12.5px] font-semibold text-ink transition-colors hover:border-ink hover:bg-dark hover:text-white"
          >
            <span>View Full Catalogue</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* StreetSole 5-row ranked editorial ledger */}
        <div className="mt-8 border-t border-border">
          {rankedPairs.map((pair, idx) => (
            <Link
              key={pair.id}
              href={`/sneakers/${pair.slug}`}
              className="group grid grid-cols-[36px_72px_1fr_auto] items-center gap-4 border-b border-border py-4 transition-colors hover:bg-surface sm:grid-cols-[64px_96px_1fr_auto_44px] sm:gap-6 sm:px-3"
            >
              <span className="font-mono text-[18px] font-semibold text-ink-subtle transition-colors group-hover:text-ink sm:text-[24px]">
                0{idx + 1}
              </span>

              <div className="h-18 w-18 overflow-hidden bg-card sm:h-24 sm:w-24">
                <SneakerPlaceholder slug={pair.slug} compact />
              </div>

              <div className="min-w-0">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-subtle">
                  {pair.brand} · UK {pair.sizesUk[0]}–
                  {pair.sizesUk[pair.sizesUk.length - 1]}
                </p>
                <h3 className="mt-0.5 truncate text-[16px] font-semibold tracking-[-0.015em] text-ink group-hover:underline sm:text-[18px]">
                  {pair.name}
                </h3>
                <p className="hidden truncate text-[13px] text-ink-muted sm:block">
                  {pair.colourway}
                </p>
              </div>

              <span className="font-mono text-[14px] font-semibold text-ink tabular-nums sm:text-[15px]">
                {formatInrPrice(pair.priceInr)}
              </span>

              <span className="hidden h-10 w-10 items-center justify-center rounded-[4px] border border-border-strong bg-bg text-ink transition-colors group-hover:border-dark group-hover:bg-dark group-hover:text-white sm:inline-flex">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
