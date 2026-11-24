import React from "react";
import type { PropProps } from "./types";

export const StoneAltar: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Contact Shadow */}
      <ellipse cx="0" cy="12" rx="65" ry="14" fill="#000000" opacity={0.45} />

      {/* Layer 1: Weathered Bedrock Base */}
      <polygon
        points="-60,10 60,10 52,-12 -52,-12"
        fill="#1e293b"
        stroke="#0f172a"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Layer 2: Main Weathered Stone Plinth */}
      <polygon
        points="-48,-10 48,-10 42,-34 -42,-34"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Geological Cracks / Strata lines */}
      <line x1="-36" y1="-20" x2="-8" y2="-22" stroke="#0f172a" strokeWidth={1.8} strokeLinecap="round" />
      <line x1="6" y1="-22" x2="32" y2="-18" stroke="#0f172a" strokeWidth={1.8} strokeLinecap="round" />

      {/* Layer 3: Top Sacred Slab */}
      <polygon
        points="-52,-32 52,-32 46,-44 -46,-44"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {/* Polished Top Rim Reflection */}
      <line
        x1="-44"
        y1="-43"
        x2="44"
        y2="-43"
        stroke="#94a3b8"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </g>
  );
};
