import React from "react";
import type { PropProps } from "./types";

/**
 * Hoopoe / Sacred Bird (الهدهد) - The messenger bird in Sulayman's story.
 * Characterized by crowned striped crest, slender curved bill, and warm ochre plumage.
 */
export const Hoopoe: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const bob = Math.sin(t * 3.5) * 2;
  const crestFlutter = Math.sin(t * 4.2) * 3;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Contact Shadow */}
      <ellipse cx="0" cy="8" rx="22" ry="5" fill="#000000" opacity={0.25} />

      {/* Slender Claws / Feet */}
      <g stroke="#1c1917" strokeWidth={2} strokeLinecap="round">
        <line x1="-4" y1="0" x2="-6" y2="7" />
        <line x1="4" y1="0" x2="6" y2="7" />
        <line x1="-8" y1="7" x2="-3" y2="7" />
        <line x1="3" y1="7" x2="8" y2="7" />
      </g>

      {/* Main Body Torso (Warm Cinnamon / Ochre) */}
      <g transform={`translate(0 ${bob})`}>
        {/* Body Base */}
        <path
          d="M -18 -8 C -22 -22 -14 -32 4 -32 C 16 -32 26 -22 22 -6 C 18 4 -4 4 -18 -8 Z"
          fill="#d97706"
          stroke="#1c1917"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />

        {/* Folded Wings with Black and White Zebra Stripes */}
        <g transform="translate(-8, -18)">
          <path
            d="M 0 0 C 12 -6 22 2 24 16 L 4 16 Z"
            fill="#09090b"
            stroke="#1c1917"
            strokeWidth={2}
          />
          {/* White Wing Bars */}
          <line x1="6" y1="0" x2="4" y2="14" stroke="#ffffff" strokeWidth={2.5} />
          <line x1="12" y1="2" x2="10" y2="14" stroke="#ffffff" strokeWidth={2.5} />
          <line x1="18" y1="6" x2="16" y2="14" stroke="#ffffff" strokeWidth={2.5} />
        </g>

        {/* Tail Feathers (Black with White Band) */}
        <polygon points="-16,-6 -34,10 -26,12 -12,-2" fill="#09090b" stroke="#1c1917" strokeWidth={2} />
        <line x1="-22" y1="3" x2="-26" y2="7" stroke="#ffffff" strokeWidth={2.5} />

        {/* Head & Crowned Crest (تاج الهدهد) */}
        <g transform="translate(14, -28)">
          {/* Slender Long Curved Bill (Beak) */}
          <path
            d="M 6 -2 Q 22 0 32 8 Q 18 3 4 2 Z"
            fill="#27272a"
            stroke="#1c1917"
            strokeWidth={1.6}
          />

          {/* Head Base */}
          <circle cx="2" cy="-2" r="8" fill="#d97706" stroke="#1c1917" strokeWidth={2} />

          {/* Magnificent Crowned Crest Feathers */}
          <g transform={`rotate(${crestFlutter})`}>
            {[-12, -7, -2, 3].map((ang, i) => (
              <g key={i} transform={`translate(-2 -6) rotate(${ang * 6})`}>
                <line x1="0" y1="0" x2="-2" y2="-16" stroke="#ea580c" strokeWidth={3} strokeLinecap="round" />
                <line x1="-1.5" y1="-12" x2="-2" y2="-16" stroke="#000000" strokeWidth={3.5} strokeLinecap="round" />
                <circle cx="-2" cy="-16" r="1.5" fill="#ffffff" />
              </g>
            ))}
          </g>

          {/* Intelligent Bird Eye */}
          <circle cx="2" cy="-3" r="2.2" fill="#1c1917" />
          <circle cx="2.6" cy="-3.6" r="0.8" fill="#ffffff" />
        </g>
      </g>
    </g>
  );
};
