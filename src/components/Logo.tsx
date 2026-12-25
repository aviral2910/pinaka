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
      </defs>

      {/* New Pinaka Shield & Growth Arrow Emblem (icon only, transparent PNG) */}
      <image
        href="/pinaka-emblem.png"
        x="6"
        y="8"
        width="112"
        height="134"
        preserveAspectRatio="xMidYMid meet"
      />

      {/* Wordmark (unchanged) */}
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
