import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 CosmicScalesProp — Glowing golden cosmic Scales of Justice
 * representing Yaum al-Din (70:26).
 */
export const CosmicScalesProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 2.2) * 3.5;
  const glow = 0.75 + 0.25 * Math.sin(t * 3.8);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`cs-halo-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.78 * glow} />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity={0.28 * glow} />
          <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`cs-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      <circle cx="0" cy="-60" r="95" fill={`url(#cs-halo-${uid})`} />

      {/* Central pillar & base */}
      <path
        d="M-34 8 L34 8 L24 -8 L-24 -8 Z"
        fill={`url(#cs-gold-${uid})`}
        stroke="#451a03"
        strokeWidth={2}
      />
      <line x1="0" y1="-8" x2="0" y2="-115" stroke={`url(#cs-gold-${uid})`} strokeWidth={7} strokeLinecap="round" />
      <circle cx="0" cy="-118" r="9" fill="#fef9c3" stroke="#b45309" strokeWidth={2.5} />

      {/* Balanced beam & suspended pans */}
      <g transform={`translate(0 -106) rotate(${sway})`}>
        <line x1="-74" y1="0" x2="74" y2="0" stroke={`url(#cs-gold-${uid})`} strokeWidth={5.5} strokeLinecap="round" />
        {/* Left pan */}
        <line x1="-68" y1="0" x2="-82" y2="54" stroke="#fde68a" strokeWidth={2} />
        <line x1="-68" y1="0" x2="-54" y2="54" stroke="#fde68a" strokeWidth={2} />
        <path
          d="M-88 54 C-78 68 -58 68 -48 54 Z"
          fill={`url(#cs-gold-${uid})`}
          stroke="#451a03"
          strokeWidth={1.8}
        />
        {/* Right pan */}
        <line x1="68" y1="0" x2="54" y2="54" stroke="#fde68a" strokeWidth={2} />
        <line x1="68" y1="0" x2="82" y2="54" stroke="#fde68a" strokeWidth={2} />
        <path
          d="M48 54 C58 68 78 68 88 54 Z"
          fill={`url(#cs-gold-${uid})`}
          stroke="#451a03"
          strokeWidth={1.8}
        />
      </g>
    </g>
  );
};
