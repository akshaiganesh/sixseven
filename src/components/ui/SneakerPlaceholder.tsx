export type SneakerAngle = "side" | "pair" | "sole" | "heel" | "detail";

interface SneakerPlaceholderProps {
  slug?: string;
  brand?: string;
  angle?: SneakerAngle;
  compact?: boolean;
  label?: string;
  meta?: string;
  className?: string;
}

/**
 * Borderless neutral studio placeholder for demo SKUs without product photography.
 */
export function SneakerPlaceholder({
  slug,
  brand,
  angle: _angle,
  compact = false,
  label,
  meta,
  className = "",
}: SneakerPlaceholderProps) {
  void _angle;
  const slotCode = slug ? slug.slice(0, 18).toUpperCase() : "STUDIO SLOT";

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center bg-[#F6F6F6] select-none ${
        compact ? "px-3 py-4" : "px-6 py-8"
      } ${className}`}
    >
      {brand && !compact && (
        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle/75">
          {brand}
        </span>
      )}
      <span
        className={`mt-1 text-center font-mono uppercase tracking-[0.1em] text-ink-subtle ${
          compact ? "text-[9px] leading-tight" : "text-[10.5px]"
        }`}
      >
        {label ?? (compact ? "IMAGE PENDING" : "STUDIO PHOTO PENDING")}
      </span>
      {!compact && (
        <span className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-ink-subtle/60">
          {meta ?? slotCode}
        </span>
      )}
    </div>
  );
}
