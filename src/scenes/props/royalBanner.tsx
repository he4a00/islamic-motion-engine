import React from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Royal Banner (راية جند سليمان) — Polished bronze staff with crescent
 * finial and multi-fold flowing emerald-gold silk standard.
 */
export const RoyalBanner: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const wave = Math.sin(t * 3.2) * 8;
  const wave2 = Math.cos(t * 2.8) * 6;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id="rb-silk" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#065f46" />
          <stop offset="55%" stopColor="#047857" />
          <stop offset="100%" stopColor="#022c22" />
        </linearGradient>
        <linearGradient id="rb-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>

      {/* Pole */}
      <rect x="-3" y="-210" width="6" height="215" rx="3" fill="url(#rb-gold)" stroke="#451a03" strokeWidth={1.2} />
      {/* Spearhead finial */}
      <path d="M 0 -232 L 7 -214 L 0 -206 L -7 -214 Z" fill="url(#rb-gold)" stroke="#451a03" strokeWidth={1.2} />

      {/* Flowing Silk Banner */}
      <path
        d={`M 3 -202 Q ${48 + wave * 0.4} ${-210 + wave * 0.3} ${92 + wave} ${-196 + wave2 * 0.5} L ${76 + wave * 0.8} -156 L ${94 + wave * 1.1} ${-116 + wave2 * 0.4} Q ${46 + wave * 0.4} ${-128 + wave * 0.3} 3 -118 Z`}
        fill="url(#rb-silk)"
        stroke="#fbbf24"
        strokeWidth={2}
      />
      {/* Embroidered geometric diamond emblem */}
      <path
        d={`M 36 -174 L ${48 + wave * 0.25} -160 L 36 -146 L ${24 + wave * 0.25} -160 Z`}
        fill="none"
        stroke="#fde68a"
        strokeWidth={2}
      />
    </g>
  );
};
