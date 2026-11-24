import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Luminous Crescent Moon (الهلال)
 * Sculpted crescent horn with subtle earthshine dark limb, craters, and ambient halo.
 */
export const CrescentMoon: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const pulse = 0.9 + Math.sin(t * 1.8) * 0.1;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`crescentHalo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.45 * pulse} />
          <stop offset="60%" stopColor={pal.saffronLight} stopOpacity={0.14 * pulse} />
          <stop offset="100%" stopColor={pal.saffronLight} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`crescentBody-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor={pal.cream} />
          <stop offset="100%" stopColor={pal.saffronLight} />
        </linearGradient>
      </defs>

      <circle cx="0" cy="0" r={95 * pulse} fill={`url(#crescentHalo-${uid})`} />

      {/* Subtle Earthshine Dark Limb */}
      <circle cx="0" cy="0" r="46" fill="#1e293b" opacity={0.28} />

      {/* Luminous Crescent */}
      <path
        d="M 18 -42 A 46 46 0 1 0 18 42 A 36 38 0 1 1 18 -42 Z"
        fill={`url(#crescentBody-${uid})`}
        stroke={pal.ink}
        strokeWidth={1.2}
        strokeOpacity={0.35}
      />

      {/* Subtle Lunar Craters on Lit Rim */}
      <ellipse cx="-24" cy="-12" rx="4.5" ry="3" fill={pal.inkSoft} opacity={0.18} />
      <ellipse cx="-28" cy="14" rx="5.5" ry="3.5" fill={pal.inkSoft} opacity={0.16} />
      <circle cx="-12" cy="28" r="2.5" fill={pal.inkSoft} opacity={0.15} />
    </g>
  );
};
