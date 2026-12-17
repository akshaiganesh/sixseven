import Link from "next/link";

interface BrandLogoProps {
  tone?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "text-[20px]",
  md: "text-[24px] sm:text-[26px]",
  lg: "text-[34px] sm:text-[42px]",
};

/**
 * Bold upright geometric sans-serif DANKIES wordmark.
 */
export function BrandLogo({
  tone = "dark",
  size = "md",
  className = "",
}: BrandLogoProps) {
  const colorClass = tone === "light" ? "text-white" : "text-ink";

  return (
    <Link
      href="/"
      aria-label="DANKIES Home"
      className={`group inline-flex items-baseline select-none whitespace-nowrap leading-none focus-visible:outline-2 focus-visible:outline-offset-4 ${
        tone === "light"
          ? "focus-visible:outline-white"
          : "focus-visible:outline-ink"
      } ${className}`}
    >
      <span
        className={`font-wordmark font-black uppercase tracking-[-0.045em] transition-opacity duration-200 group-hover:opacity-75 ${SIZE_CLASSES[size]} ${colorClass}`}
      >
        DANKIES
      </span>
    </Link>
  );
}
