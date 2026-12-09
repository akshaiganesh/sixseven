import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  tone?: "dark" | "light";
}

export function BrandLogo({ tone = "dark" }: BrandLogoProps) {
  const src =
    tone === "light"
      ? "/images/six7-wordmark-white.png"
      : "/images/six7-wordmark-black.png";

  return (
    <Link
      href="/"
      aria-label="SIX7 Home"
      className="inline-flex items-center transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      <Image
        src={src}
        alt="SIX7"
        width={120}
        height={38}
        priority
        className="h-7 w-auto object-contain md:h-8"
      />
    </Link>
  );
}
