export default function BackgroundDecorations() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 1440 1000"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* Flowing circular lines */}
        <g stroke="white" strokeWidth="1" opacity="0.2">
          <path d="M-200 350 C150 50 400 50 650 300 S1100 650 1650 200" />
          <path d="M-200 390 C150 90 400 90 650 340 S1100 690 1650 240" />
          <path d="M-250 850 C100 500 450 500 750 750 S1200 1050 1650 650" />
          <path d="M-250 890 C100 540 450 540 750 790 S1200 1090 1650 690" />
          <circle cx="1150" cy="200" r="180" />
          <circle cx="1150" cy="200" r="220" />
        </g>

        {/* Delicate four-point sparkles */}
        <g fill="white" opacity="0.65">
          {/* Upper left */}
          <path d="M250 177 Q252 193 266 196 Q252 199 250 215 Q248 199 234 196 Q248 193 250 177Z" />
          <circle cx="274" cy="177" r="1.5" />

          {/* Upper right */}
          <path d="M900 117 Q902 130 914 133 Q902 136 900 149 Q898 136 886 133 Q898 130 900 117Z" />
          <path d="M925 105 Q926 113 933 115 Q926 117 925 125 Q924 117 917 115 Q924 113 925 105Z" />

          {/* Lower middle */}
          <path d="M500 746 Q502 759 513 762 Q502 765 500 778 Q498 765 487 762 Q498 759 500 746Z" />
          <circle cx="523" cy="737" r="1.5" />
        </g>
      </svg>
    </div>
  );
}
