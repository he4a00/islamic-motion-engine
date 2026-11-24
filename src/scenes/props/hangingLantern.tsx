import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Pierced Brass Islamic Hanging Lantern (المصباح / الفانوس)
 * Gentle pendulum sway with warm golden radial glow and pierced geometric filigree.
 */
export const HangingLantern: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 1.4) * 2.2;
  const flicker = 0.88 + Math.sin(t * 6.5) * 0.12;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale}) rotate(${sway})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`lanternGlow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95 * flicker} />
          <stop offset="30%" stopColor={pal.saffronLight} stopOpacity={0.65 * flicker} />
          <stop offset="70%" stopColor={pal.saffron} stopOpacity={0.22 * flicker} />
          <stop offset="100%" stopColor={pal.saffron} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Suspension Chain */}
      <line x1="0" y1="-90" x2="0" y2="0" stroke={pal.ink} strokeWidth={2.2} strokeDasharray="4 3" />

      {/* Warm Ambient Light Bloom */}
      <circle cx="0" cy="48" r={72 * flicker} fill={`url(#lanternGlow-${uid})`} />

      {/* Brass Dome Cap */}
      <path
        d="M -14 14 Q 0 -4 14 14 Z"
        fill={pal.saffron}
        stroke={pal.ink}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-2" r="3.5" fill={pal.saffronLight} stroke={pal.ink} strokeWidth={1.4} />

      {/* Pierced Hexagonal Glass & Brass Body */}
      <polygon
        points="-18,14 18,14 22,52 14,76 -14,76 -22,52"
        fill="#fef3c7"
        fillOpacity={0.88 * flicker}
        stroke={pal.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <line x1="-8" y1="14" x2="-6" y2="76" stroke={pal.ink} strokeWidth={1.6} />
      <line x1="8" y1="14" x2="6" y2="76" stroke={pal.ink} strokeWidth={1.6} />
      <circle cx="0" cy="45" r="7" fill="#ffffff" opacity={0.95 * flicker} />

      {/* Lower Finial */}
      <polygon points="-8,76 8,76 0,92" fill={pal.saffron} stroke={pal.ink} strokeWidth={1.8} />
    </g>
  );
};
