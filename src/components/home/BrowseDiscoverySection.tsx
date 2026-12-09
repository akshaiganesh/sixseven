import Link from "next/link";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";

interface DiscoveryTile {
  title: string;
  subtitle: string;
  href: string;
}

const DISCOVERY_TILES: DiscoveryTile[] = [
  {
    title: "Court Essentials",
    subtitle: "Performance & court-inspired pairs",
    href: "/collections/court-essentials",
  },
  {
    title: "Daily Rotation",
    subtitle: "Everyday street silhouettes",
    href: "/collections/daily-rotation",
  },
  {
    title: "Archival Runners",
    subtitle: "Technical & heritage runners",
    href: "/collections/archival-runners",
  },
  {
    title: "All Footwear",
    subtitle: "Browse the full catalogue",
    href: "/sneakers",
  },
];

export function BrowseDiscoverySection() {
  return (
    <section
      aria-labelledby="browse-discovery-heading"
      className="py-12 md:py-16"
    >
      <Container>
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
          <h2
            id="browse-discovery-heading"
            className="text-[20px] font-semibold tracking-tight text-ink md:text-[24px]"
          >
            Browse by Style
          </h2>
          <Link
            href="/collections"
            className="text-[13px] font-medium text-ink-muted transition-colors duration-150 hover:text-ink"
          >
            All Collections
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {DISCOVERY_TILES.map((tile) => (
            <Link
              key={tile.title}
              href={tile.href}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-surface p-4 text-center transition-colors duration-150 group-hover:bg-[#ebebea]">
                <ImageIcon
                  className="h-5 w-5 text-ink-subtle"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-ink-subtle">
                  Visual pending
                </span>
              </div>

              <div className="mt-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[15px] font-semibold tracking-tight text-ink group-hover:underline group-hover:underline-offset-2">
                    {tile.title}
                  </h3>
                  <p className="mt-0.5 text-[12px] text-ink-muted">
                    {tile.subtitle}
                  </p>
                </div>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted transition-colors duration-150 group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
