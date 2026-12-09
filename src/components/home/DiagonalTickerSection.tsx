import Link from "next/link";

const TICKER_ITEMS = [
  { label: "Air Jordan", href: "/sneakers?brand=Jordan" },
  { label: "Dunks", href: "/sneakers?q=Dunk" },
  { label: "Vans", href: "/sneakers?brand=Vans" },
  { label: "Yeezy", href: "/sneakers?q=Yeezy" },
  { label: "Originals", href: "/sneakers?brand=Adidas" },
];

function TickerTrack({ textColor }: { textColor: string }) {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="flex w-max items-center whitespace-nowrap">
      {repeated.map((item, idx) => (
        <span key={`${item.label}-${idx}`} className="inline-flex items-center">
          <Link
            href={item.href}
            className={`px-4 text-[15px] font-bold tracking-[-0.01em] transition-opacity duration-150 hover:opacity-75 md:px-5 md:text-[17px] ${textColor}`}
          >
            {item.label}
          </Link>
          <span
            aria-hidden="true"
            className={`text-[15px] font-bold md:text-[17px] ${textColor}`}
          >
            +
          </span>
        </span>
      ))}
    </div>
  );
}

export function DiagonalTickerSection() {
  return (
    <section
      aria-label="Featured sneaker categories"
      className="relative w-full overflow-hidden py-8 md:py-12"
    >
      {/* Back black ribbon with lime text */}
      <div className="-ml-[8%] w-[116%] -rotate-[3.2deg] bg-dark py-3 md:py-3.5">
        <TickerTrack textColor="text-lime" />
      </div>

      {/* Front crossing lime ribbon with black text */}
      <div className="-ml-[8%] -mt-10 w-[116%] rotate-[3.2deg] bg-lime py-3 md:-mt-11 md:py-3.5">
        <TickerTrack textColor="text-ink" />
      </div>
    </section>
  );
}
