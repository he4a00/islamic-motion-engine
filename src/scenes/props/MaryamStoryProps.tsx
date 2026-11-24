import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 LuminousKitabProp — Radiant open heavenly scripture / Injil scroll
 * descending in golden light beside Maryam & infant Isa (19:30b).
 */
export const LuminousKitabProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const hover = Math.sin(t * 2.6) * 6;
  const glow = 0.72 + 0.28 * Math.sin(t * 4.2);

  return (
    <g
      transform={`translate(${x} ${y + hover}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`lk-halo-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.85 * glow} />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity={0.32 * glow} />
          <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`lk-page-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
      </defs>

      <circle cx="0" cy="0" r="76" fill={`url(#lk-halo-${uid})`} />

      {/* Open golden scripture */}
      <path
        d="M-50 -24 C-26 -30 -8 -24 0 -16 C8 -24 26 -30 50 -24 L54 24 C28 18 10 24 0 32 C-10 24 -28 18 -54 24 Z"
        fill={`url(#lk-page-${uid})`}
        stroke="#b45309"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      <line x1="0" y1="-16" x2="0" y2="32" stroke="#b45309" strokeWidth={2.2} />
      {/* Illuminated script lines */}
      {[-12, -2, 8].map((ly, i) => (
        <g key={i} stroke="#d97706" strokeWidth={2} strokeLinecap="round" opacity={0.78}>
          <line x1="-38" y1={ly} x2="-10" y2={ly + 2} />
          <line x1="10" y1={ly + 2} x2="38" y2={ly} />
        </g>
      ))}
    </g>
  );
};

/**
 * Gen-2 InfantNoorHalo — Gentle warm prophetic glow placed right over
 * the swaddled infant cradled in Maryam's arms.
 */
export const InfantNoorHalo: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const pulse = 0.78 + 0.22 * Math.sin(t * 4.5);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id={`inh-glow-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="38%" stopColor="#fef9c3" stopOpacity={0.98 * pulse} />
          <stop offset="70%" stopColor="#fbbf24" stopOpacity={0.55 * pulse} />
          <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx="0" cy="0" rx="46" ry="52" fill={`url(#inh-glow-${uid})`} />
      <ellipse cx="0" cy="0" rx="22" ry="25" fill="#ffffff" opacity={0.96} />
    </g>
  );
};
