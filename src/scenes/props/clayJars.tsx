import React from "react";
import type { PropProps } from "./types";

/**
 * Clay Amphorae & Grain Sacks (الجرار الفخارية والمتاع) - Marketplaces, grain stores of Yusuf, and caravan cargo.
 */
export const ClayJars: React.FC<PropProps> = ({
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
      {/* Ground Shadow */}
      <ellipse cx="0" cy="8" rx="48" ry="12" fill="#000000" opacity={0.35} />

      {/* Woven Burlap Grain Sack (Left) */}
      <g transform="translate(-24, 0)">
        <path
          d="M -16 6 C -20 -15 -18 -32 -2 -34 C 14 -32 16 -15 12 6 Z"
          fill="#a16207"
          stroke="#451a03"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        {/* Tied Neck of Sack */}
        <polygon points="-6,-34 2,-34 6,-42 -10,-42" fill="#ca8a04" stroke="#451a03" strokeWidth={1.8} />
        <line x1="-8" y1="-34" x2="4" y2="-34" stroke="#451a03" strokeWidth={2.5} />
      </g>

      {/* Large Terracotta Oil / Water Amphora (Center) */}
      <g transform="translate(4, -4)">
        {/* Main Bulbous Body */}
        <path
          d="M -16 -10
             C -24 -24 -20 -44 -6 -50
             L -6 -58
             L 6 -58
             L 6 -50
             C 20 -44 24 -24 16 -10
             C 10 4 -10 4 -16 -10 Z"
          fill="#c2410c"
          stroke="#431407"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
        {/* Neck Rim */}
        <ellipse cx="0" cy="-58" rx="8" ry="3" fill="#ea580c" stroke="#431407" strokeWidth={2} />
        {/* Twin Handles */}
        <path d="M -6 -50 C -18 -46 -18 -32 -10 -28" fill="none" stroke="#431407" strokeWidth={2.6} />
        <path d="M 6 -50 C 18 -46 18 -32 10 -28" fill="none" stroke="#431407" strokeWidth={2.6} />
        {/* Geometric Painted Band */}
        <path d="M -16 -32 Q 0 -28 16 -32" fill="none" stroke="#facc15" strokeWidth={2.5} />
      </g>

      {/* Smaller Glazed Turquoise / Bronze Jar (Right) */}
      <g transform="translate(24, 2)">
        <path
          d="M -10 -5 C -15 -15 -12 -28 -3 -30 L -3 -35 L 3 -35 L 3 -30 C 12 -28 15 -15 10 -5 Z"
          fill="#0f766e"
          stroke="#134e4a"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <ellipse cx="0" cy="-35" rx="5" ry="2" fill="#14b8a6" stroke="#134e4a" strokeWidth={1.6} />
      </g>
    </g>
  );
};
