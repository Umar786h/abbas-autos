import { cn } from "@/lib/utils";

/**
 * A stylised sports-car side profile rendered as SVG.
 * Used as a premium placeholder in place of real photography.
 * Swap for <Image> once real vehicle photos are supplied.
 */
export function CarSilhouette({
  className,
  spin = false,
  glow = true,
}: {
  className?: string;
  spin?: boolean;
  glow?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 480 200"
      className={cn("h-auto w-full", className)}
      role="img"
      aria-label="Luxury sports car"
    >
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a3f47" />
          <stop offset="45%" stopColor="#1b1f26" />
          <stop offset="100%" stopColor="#0a0b0d" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4FD1E0" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#4FD1E0" stopOpacity="0.05" />
        </linearGradient>
        <radialGradient id="head" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#E4C77A" />
          <stop offset="100%" stopColor="#C8A04B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {glow && (
        <ellipse
          cx="240"
          cy="178"
          rx="210"
          ry="14"
          fill="#000"
          opacity="0.55"
        />
      )}

      {/* Body */}
      <path
        d="M40 140 C60 110 90 100 120 98 L160 70 C175 60 200 56 230 56 L300 58 C330 60 360 74 388 96 L430 104 C452 108 460 120 458 140 L456 150 C456 154 452 156 448 156 L392 156 C392 132 372 116 350 116 C328 116 308 132 308 156 L172 156 C172 132 152 116 130 116 C108 116 88 132 88 156 L44 156 C38 156 34 150 36 144 Z"
        fill="url(#body)"
        stroke="#2a2f38"
        strokeWidth="1.5"
      />
      {/* Windows */}
      <path
        d="M168 78 C180 68 200 66 224 66 L290 68 C312 70 332 80 350 94 L300 94 L232 92 L200 92 Z"
        fill="url(#glass)"
      />
      {/* Headlight */}
      <circle cx="440" cy="120" r="20" fill="url(#head)" />
      <path d="M430 116 L452 116 L450 124 L432 124 Z" fill="#E4C77A" opacity="0.9" />

      {/* Wheels */}
      <g>
        <circle cx="130" cy="156" r="34" fill="#0a0b0d" stroke="#2a2f38" strokeWidth="2" />
        <circle cx="350" cy="156" r="34" fill="#0a0b0d" stroke="#2a2f38" strokeWidth="2" />
        <g className={spin ? "origin-center animate-wheel-spin" : ""} style={{ transformBox: "fill-box", transformOrigin: "130px 156px" }}>
          <circle cx="130" cy="156" r="20" fill="none" stroke="#C7CCD1" strokeWidth="2" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line
              key={a}
              x1="130"
              y1="156"
              x2={130 + 18 * Math.cos((a * Math.PI) / 180)}
              y2={156 + 18 * Math.sin((a * Math.PI) / 180)}
              stroke="#C8A04B"
              strokeWidth="2.5"
            />
          ))}
        </g>
        <g className={spin ? "origin-center animate-wheel-spin" : ""} style={{ transformBox: "fill-box", transformOrigin: "350px 156px" }}>
          <circle cx="350" cy="156" r="20" fill="none" stroke="#C7CCD1" strokeWidth="2" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line
              key={a}
              x1="350"
              y1="156"
              x2={350 + 18 * Math.cos((a * Math.PI) / 180)}
              y2={156 + 18 * Math.sin((a * Math.PI) / 180)}
              stroke="#C8A04B"
              strokeWidth="2.5"
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
