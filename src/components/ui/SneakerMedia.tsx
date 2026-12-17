import { SneakerPlaceholder } from "@/components/ui/SneakerPlaceholder";

interface SneakerMediaProps {
  src?: string;
  alt: string;
  slug?: string;
  brand?: string;
  objectPosition?: string;
  compact?: boolean;
  meta?: string;
  className?: string;
  zoomOnHover?: boolean;
}

/**
 * Borderless sneaker image frame with seamless fallback to a clean #F6F6F6 studio slot.
 */
export function SneakerMedia({
  src,
  alt,
  slug,
  brand,
  objectPosition = "50% 50%",
  compact = false,
  meta,
  className = "",
  zoomOnHover = true,
}: SneakerMediaProps) {
  if (!src) {
    return (
      <SneakerPlaceholder
        slug={slug}
        brand={brand}
        compact={compact}
        meta={meta}
        className={className}
      />
    );
  }

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#F6F6F6] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition }}
        className={`h-full w-full object-cover ${
          zoomOnHover
            ? "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
            : ""
        }`}
      />
    </div>
  );
}
