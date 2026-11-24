import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Empty Hourglass (الساعة الرملية الفارغة) — Carved mahogany & gilded brass
 * hourglass with 100% of its golden sand already fallen to the lower bulb,
 * symbolizing spent worldly time ("لَعَلِّي أَعْمَلُ صَالِحًا فِيمَا تَرَكْتُ").
 */
export const EmptyHourglass: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const glint = 0.45 + 0.25 * Math.sin(t * 2.2);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`eh-brass-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="35%" stopColor="#fbbf24" />
          <stop offset="65%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id={`eh-glass-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.32" />
          <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="6" rx="34" ry="8" fill="#090d1e" opacity={0.4} />

      {/* Brass Side Pillars */}
      <rect x="-26" y="-102" width="5" height="102" rx="2" fill={`url(#eh-brass-${uid})`} />
      <rect x="21" y="-102" width="5" height="102" rx="2" fill={`url(#eh-brass-${uid})`} />

      {/* Top & Bottom Carved Mahogany & Brass Caps */}
      <rect x="-34" y="-108" width="68" height="10" rx="3" fill={`url(#eh-brass-${uid})`} stroke="#270e07" strokeWidth={1.4} />
      <rect x="-34" y="-4" width="68" height="10" rx="3" fill={`url(#eh-brass-${uid})`} stroke="#270e07" strokeWidth={1.4} />

      {/* Hourglass Glass Bulbs (Empty Upper Bulb, Settled Sand in Lower Bulb) */}
      <path
        d="M -20 -98 C -20 -66 -4 -56 -3 -51 C -4 -46 -20 -36 -20 -4 L 20 -4 C 20 -36 4 -46 3 -51 C 4 -56 20 -66 20 -98 Z"
        fill={`url(#eh-glass-${uid})`}
        stroke="#bae6fd"
        strokeWidth={1.5}
        strokeOpacity={0.55}
      />

      {/* Settled Sand Mound at Bottom (0% left at top) */}
      <path
        d="M -18 -5 Q -8 -24 0 -26 Q 8 -24 18 -5 Z"
        fill="#d97706"
        stroke="#92400e"
        strokeWidth={1}
      />
      <path d="M -10 -12 Q 0 -24 10 -12" fill="none" stroke="#fde68a" strokeWidth={1.4} strokeOpacity={0.65} />

      {/* Specular Glass Glint */}
      <path
        d="M -13 -88 Q -13 -70 -6 -60 M -13 -28 Q -13 -16 -13 -10"
        fill="none"
        stroke="#ffffff"
        strokeWidth={1.8}
        strokeLinecap="round"
        opacity={glint}
      />
    </g>
  );
};
