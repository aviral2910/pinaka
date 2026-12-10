export default function Logo({
  className = "w-56 h-auto",
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const id = dark ? "dark" : "light";
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 680 150"
      className={className}
      fill="none"
      role="img"
      aria-label="Pinaka Advisory LLP"
    >
      <defs>
        <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="680" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A6823F" />
          <stop offset="50%" stopColor="#DFC285" />
          <stop offset="100%" stopColor="#C6A15B" />
        </linearGradient>
        <linearGradient id={`goldV-${id}`} x1="0" y1="10" x2="0" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFC285" />
          <stop offset="55%" stopColor="#C6A15B" />
          <stop offset="100%" stopColor="#9E7B3A" />
        </linearGradient>
      </defs>

      {/* Sculpted Pinaka P + Growth Bars + Diagonal Golden Arrow Emblem */}
      <g transform="translate(56, 75) scale(0.42)">
        <path
          d="M -98 -82 A 126 126 0 1 0 112 42"
          fill="none"
          stroke={`url(#goldV-${id})`}
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M -96 -108 L 18 -108 C 78 -108, 114 -76, 114 -32 C 114 -16, 108 -2, 98 10 L 64 -4 C 72 -12, 76 -22, 76 -32 C 76 -58, 54 -76, 14 -76 L -54 -76 L -54 34 L -96 64 Z"
          fill={dark ? `url(#goldV-${id})` : "#101010"}
        />
        <path
          d="M 108 12 C 114 36, 94 74, 34 86 L 28 54 C 62 46, 76 28, 76 12 Z"
          fill={`url(#goldV-${id})`}
        />
        <path
          d="M -52 54 L -26 39 L -26 98 L -52 98 Z"
          fill={dark ? "#1A1A1A" : "#101010"}
          stroke="#C6A15B"
          strokeWidth="3.5"
        />
        <path
          d="M -16 33 L 10 18 L 10 98 L -16 98 Z"
          fill={dark ? "#1A1A1A" : "#101010"}
          stroke="#C6A15B"
          strokeWidth="3.5"
        />
        <path
          d="M 20 12 L 46 -3 L 46 98 L 20 98 Z"
          fill={dark ? "#1A1A1A" : "#101010"}
          stroke="#C6A15B"
          strokeWidth="3.5"
        />
        <path
          d="M -126 106 Q -32 14, 152 -92 Q -16 32, -126 106 Z"
          fill={dark ? "#DFC285" : "#C6A15B"}
        />
        <polygon points="168,-104 128,-90 148,-84 146,-64" fill={dark ? "#DFC285" : "#C6A15B"} />
      </g>

      {/* Wordmark */}
      <g transform="translate(132, 74)">
        <text
          x="0"
          y="0"
          fontFamily="Georgia, Times New Roman, serif"
          fontWeight="700"
          fontSize="50"
          letterSpacing="4"
          fill={dark ? "#FFFFFF" : "#101010"}
        >
          PINAKA
        </text>
        <text
          x="244"
          y="0"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="600"
          fontSize="28"
          letterSpacing="5"
          fill={`url(#gold-${id})`}
        >
          ADVISORY LLP
        </text>
        <rect x="0" y="14" width="520" height="1.8" rx="0.9" fill={`url(#gold-${id})`} />
        <text
          x="0"
          y="42"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="600"
          fontSize="14.5"
          letterSpacing="4.5"
          fill={dark ? "#A3A3A3" : "#525252"}
        >
          BUILDING BUSINESSES. ENABLING GROWTH.
        </text>
      </g>
    </svg>
  );
}
