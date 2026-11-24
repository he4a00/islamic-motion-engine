import React from "react";
import type { PropProps } from "./types";

export const QuranStand: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const glow = 0.5 + 0.15 * Math.sin(t * 2.5);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Soft Ground Shadow */}
      <ellipse cx="0" cy="18" rx="48" ry="12" fill="#0c0a09" opacity={0.35} />

      {/* Divine Aura radiating from the Holy Book */}
      <ellipse
        cx="0"
        cy="-35"
        rx="65"
        ry="45"
        fill="#fef08a"
        opacity={glow * 0.25}
      />

      {/* Wooden X-Frame Base (Rihal / X-stand) */}
      {/* Left Back Leg */}
      <polygon
        points="-32,16 -4,-18 4,-18 -24,16"
        fill="#3e2723"
        stroke="#1a0f0a"
        strokeWidth={2}
      />
      {/* Right Back Leg */}
      <polygon
        points="32,16 4,-18 -4,-18 24,16"
        fill="#4e342e"
        stroke="#1a0f0a"
        strokeWidth={2}
      />

      {/* Carved Arabesque Cutouts in Wood */}
      <circle cx="-14" cy="0" r="3" fill="#1a0f0a" />
      <circle cx="14" cy="0" r="3" fill="#1a0f0a" />

      {/* Open Holy Quran Manuscript */}
      {/* Left Page (Vellum / Parchment) */}
      <polygon
        points="-4,-18 -36,-42 -32,-68 0,-48"
        fill="#fdfbf7"
        stroke="#d97706"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {/* Left Page Golden Margin & Calligraphy Lines */}
      <polygon
        points="-6,-24 -32,-44 -28,-64 -2,-48"
        fill="none"
        stroke="#f59e0b"
        strokeWidth={1.2}
      />
      {[-38, -46, -54].map((ly, i) => (
        <line
          key={i}
          x1="-26"
          y1={ly}
          x2="-8"
          y2={ly + 8}
          stroke="#451a03"
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      ))}

      {/* Right Page (Vellum / Parchment) */}
      <polygon
        points="4,-18 36,-42 32,-68 0,-48"
        fill="#fffefb"
        stroke="#d97706"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {/* Right Page Golden Margin & Calligraphy Lines */}
      <polygon
        points="6,-24 32,-44 28,-64 2,-48"
        fill="none"
        stroke="#f59e0b"
        strokeWidth={1.2}
      />
      {[-38, -46, -54].map((ly, i) => (
        <line
          key={i}
          x1="8"
          y1={ly + 8}
          x2="26"
          y2={ly}
          stroke="#451a03"
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      ))}

      {/* Central Silk Ribbon Bookmark (Green/Gold) */}
      <path
        d="M 0 -48 C 2 -32 6 -12 2 8 L -2 8 C 2 -12 -2 -32 0 -48 Z"
        fill="#047857"
        stroke="#facc15"
        strokeWidth={1}
      />
    </g>
  );
};
