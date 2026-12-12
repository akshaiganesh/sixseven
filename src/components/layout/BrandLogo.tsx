import Link from "next/link";

interface BrandLogoProps {
  tone?: "dark" | "light";
}

export function BrandLogo({ tone = "dark" }: BrandLogoProps) {
  const colorClass = tone === "light" ? "text-white" : "text-ink";

  return (
    <Link
      href="/"
      aria-label="CHIC KICKS Home"
      className={`inline-flex items-start font-heading text-[20px] font-black italic uppercase leading-none tracking-[-0.045em] transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:text-[23px] ${colorClass}`}
    >
      <span className="inline-block scale-x-[1.06] origin-left">CHICKICKS</span>
      <span className="ml-1 text-[9px] font-bold not-italic leading-none tracking-normal">
        ®
      </span>
    </Link>
  );
}
