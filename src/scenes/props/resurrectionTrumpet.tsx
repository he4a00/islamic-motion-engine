import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Resurrection Trumpet (الصُّور) — Radiant celestial golden horn emerging
 * from parted storm clouds with expanding concentric acoustic shockwave rings.
 */
export const ResurrectionTrumpet: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const pulse = (t * 1.4) % 1;
  const pulse2 = (t * 1.4 + 0.5) % 1;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`rt-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="40%" stopColor="#fbbf24" />
          <stop offset="80%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <radialGradient id={`rt-mouth-${uid}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </radialGradient>
      </defs>

      {/* Expanding Acoustic Shockwave Rings */}
      <circle
        cx="0"
        cy="75"
        r={55 + pulse * 240}
        fill="none"
        stroke="#fef08a"
        strokeWidth={4 * (1 - pulse)}
        opacity={(1 - pulse) * 0.72}
      />
      <circle
        cx="0"
        cy="75"
        r={55 + pulse2 * 240}
        fill="none"
        stroke="#fbbf24"
        strokeWidth={3.5 * (1 - pulse2)}
        opacity={(1 - pulse2) * 0.65}
      />

      {/* Radiant Noor Core Behind Bell */}
      <circle cx="0" cy="65" r="95" fill="#fef08a" opacity={0.28} />

      {/* Sculpted Curved Celestial Horn Body */}
      <path
        d="M -14 -165 C -18 -95 -28 -20 -68 55 L 68 55 C 28 -20 18 -95 14 -165 Z"
        fill={`url(#rt-gold-${uid})`}
        stroke="#78350f"
        strokeWidth={2}
      />
      {/* Fluted Ornamental Brass Rings */}
      <ellipse cx="0" cy="-65" rx="22" ry="6" fill="none" stroke="#fef3c7" strokeWidth={2.2} opacity={0.75} />
      <ellipse cx="0" cy="-15" rx="34" ry="8" fill="none" stroke="#fef3c7" strokeWidth={2.4} opacity={0.8} />

      {/* Luminous Horn Bell Mouth Facing Downward */}
      <ellipse
        cx="0"
        cy="58"
        rx="72"
        ry="24"
        fill={`url(#rt-mouth-${uid})`}
        stroke="#fde68a"
        strokeWidth={3}
      />
    </g>
  );
};
