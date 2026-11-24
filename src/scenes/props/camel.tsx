import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Arabian Camel (الجمل / الناقة)
 * Unified continuous dromedary anatomy matching MiracleSheCamel, with warm desert coat
 * gradients, embroidered saddlecloth, leather halter, and palette-aware ink/accent harmony.
 */
export const Camel: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const breathe = Math.sin(t * 1.6) * 1.2;
  const tailSway = Math.sin(t * 2.2) * 4;
  const headSway = Math.sin(t * 1.3) * 1.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`camelCoat-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#d99044" />
          <stop offset="55%" stopColor="#b4631c" />
          <stop offset="100%" stopColor="#7c3e10" />
        </linearGradient>
        <linearGradient id={`camelFar-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#924a12" />
          <stop offset="100%" stopColor="#5e2c09" />
        </linearGradient>
      </defs>

      {/* Ground Contact Shadow */}
      <ellipse cx="8" cy="9" rx="92" ry="16" fill={pal.ink} opacity={0.3} />

      {/* Far-Side Legs (Shaded) */}
      <g fill={`url(#camelFar-${uid})`} stroke={pal.ink} strokeWidth={1.6} strokeLinejoin="round">
        <path d="M -54 -48 C -58 -24 -64 -10 -60 5 L -51 6 C -50 -10 -46 -26 -42 -44 Z" />
        <ellipse cx="-56" cy="6" rx="8.5" ry="3.8" fill="#451a03" />
        <path d="M 44 -44 C 42 -22 40 -8 42 5 L 50 6 C 51 -8 52 -24 55 -40 Z" />
        <ellipse cx="46" cy="6" rx="8.5" ry="3.8" fill="#451a03" />
      </g>

      {/* Unified Sculpted Torso, Hump, Near Legs & S-Neck */}
      <g transform={`translate(0 ${breathe * 0.4})`}>
        {/* Tail with Tuft */}
        <path
          d={`M -70 -36 Q ${-82 + tailSway} -15 ${-76 + tailSway * 1.2} 10`}
          stroke="#6b3410"
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx={-76 + tailSway * 1.2} cy="11" rx="4" ry="5.5" fill="#451a03" />

        {/* Continuous Body + Hump + Near Legs */}
        <path
          d="M -72 -48
             C -68 -78 -44 -118 -10 -118
             C 16 -118 32 -72 48 -50
             C 66 -50 76 -40 72 -22
             C 66 -12 58 -10 56 6 L 64 7 C 62 -10 62 -24 62 -30
             C 52 -24 46 -12 48 6 L 56 7 C 50 7 46 -8 42 -18
             C 14 -12 -14 -12 -32 -18
             C -36 -8 -38 2 -36 7 L -28 7 C -28 -8 -24 -22 -20 -30
             C -42 -24 -68 -24 -72 -48 Z"
          fill={`url(#camelCoat-${uid})`}
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <ellipse cx="-36" cy="7" rx="8.5" ry="3.8" fill="#451a03" />
        <ellipse cx="58" cy="7" rx="8.5" ry="3.8" fill="#451a03" />

        {/* Woven Desert Saddlecloth with Geometric Trim & Tassels */}
        <path
          d="M -32 -86 C -12 -92 12 -90 26 -70 L 28 -24 C 2 -20 -20 -21 -36 -25 Z"
          fill="#1e3a8a"
          stroke={pal.saffron}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path d="M -34 -30 Q -2 -26 26 -30" stroke={pal.saffronLight} strokeWidth={2.8} fill="none" />
        {[-24, -12, 0, 12, 20].map((fx, i) => (
          <line
            key={i}
            x1={fx}
            y1={-25}
            x2={fx}
            y2={-16}
            stroke={pal.saffronLight}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        ))}

        {/* Graceful Curved Camel Neck & Head */}
        <g transform={`translate(66, -38) rotate(${headSway})`}>
          <path
            d="M -12 10 C 14 -12 24 -52 18 -96 C 10 -116 26 -126 44 -118 C 54 -110 48 -84 34 -58 C 26 -24 8 15 -12 10 Z"
            fill={`url(#camelCoat-${uid})`}
            stroke={pal.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />

          {/* Noble Head Silhouette */}
          <path
            d="M 30 -115 C 38 -126 56 -126 66 -115 C 72 -107 65 -97 52 -97 L 34 -102 Z"
            fill={`url(#camelCoat-${uid})`}
            stroke={pal.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <ellipse cx="62" cy="-109" rx="6.5" ry="4.5" fill="#7c3e10" stroke={pal.ink} strokeWidth={1.4} />
          <circle cx="64" cy="-110" r="1.2" fill="#1c1917" />
          <ellipse cx="44" cy="-114" rx="2.5" ry="1.3" fill="#1c1917" />
          <path d="M 34 -122 L 31 -132 L 38 -126 Z" fill="#7c3e10" stroke={pal.ink} strokeWidth={1.4} />

          {/* Halter & Lead Cord */}
          <path d="M 42 -116 L 60 -108 L 48 -98 Z" fill="none" stroke={pal.terracotta} strokeWidth={1.8} />
          <path d="M 50 -98 C 44 -70 30 -40 18 -14" fill="none" stroke={pal.terracotta} strokeWidth={1.6} strokeDasharray="4 2" />
        </g>
      </g>
    </g>
  );
};
