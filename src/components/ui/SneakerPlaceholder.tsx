export type SneakerAngle = "side" | "pair" | "sole" | "heel" | "detail";

interface SneakerPlaceholderProps {
  angle?: SneakerAngle;
  compact?: boolean;
  label?: string;
  className?: string;
}

const ANGLE_LABELS: Record<SneakerAngle, string> = {
  side: "SIDE PROFILE",
  pair: "PAIR VIEW",
  sole: "OUTSOLE",
  heel: "HEEL PROFILE",
  detail: "UPPER DETAIL",
};

export function SneakerPlaceholder({
  angle = "side",
  compact = false,
  label,
  className = "",
}: SneakerPlaceholderProps) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center select-none ${className}`}
    >
      <svg
        viewBox="0 0 180 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={compact ? "h-10 w-14 text-[#A1A1AA]" : "h-[46%] w-[68%] text-[#A1A1AA]"}
      >
        {angle === "sole" ? (
          <>
            <rect
              x="26"
              y="32"
              width="128"
              height="44"
              rx="22"
              fill="#E5E5E7"
              stroke="currentColor"
              strokeWidth="2.5"
            />
            <path
              d="M52 38v32M72 34v40M92 34v40M112 34v40M132 38v32"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        ) : angle === "heel" ? (
          <>
            <path
              d="M62 24h56l8 52c1 6-3 12-10 12H64c-7 0-11-6-10-12l8-52Z"
              fill="#E5E5E7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M56 76h68"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M78 30h24v34H78z"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </>
        ) : angle === "pair" ? (
          <>
            <path
              d="M18 68c4-14 14-26 24-30l12 10c10 8 22 10 34 10h12c10 0 16 6 16 14v8H18v-12Z"
              fill="#E5E5E7"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinejoin="round"
            />
            <path
              d="M54 78c4-14 14-26 24-30l12 10c10 8 22 10 34 10h12c10 0 16 6 16 14v8H54v-12Z"
              fill="#ECECEE"
              stroke="currentColor"
              strokeWidth="2.25"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <path
              d="M22 76c0-20 8-38 22-46l16 14c12 10 26 14 44 14h24c16 0 28 8 30 22l1 6H22v-10Z"
              fill="#E5E5E7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M22 86h137v7c0 3-3 5-6 5H28c-3 0-6-2-6-5v-7Z"
              fill="#D4D4D8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M66 50l14-6M78 58l14-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {angle === "detail" && (
              <circle
                cx="50"
                cy="62"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />
            )}
          </>
        )}
      </svg>

      {!compact && (
        <span className="mt-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8E8E93]">
          {label ?? `${ANGLE_LABELS[angle]} · DEMO`}
        </span>
      )}
    </div>
  );
}
