import React from "react";
import type { PropProps } from "./types";

export const FlameBrazier: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const flameWave1 = Math.sin(t * 8) * 4;
  const flameWave2 = Math.cos(t * 7) * 3;
  const flamePulse = (Math.sin(t * 6) + 1) * 0.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Shadow */}
      <ellipse cx="0" cy="8" rx="35" ry="9" fill="#0c0a09" opacity={0.4} />

      {/* Brazier Tripod Legs (Ancient Bronze) */}
      <path
        d="M -22 -10 L -28 6 L -20 6 L -16 -10 Z"
        fill="#451a03"
        stroke="#1c0902"
        strokeWidth={1.8}
      />
      <path
        d="M 22 -10 L 28 6 L 20 6 L 16 -10 Z"
        fill="#451a03"
        stroke="#1c0902"
        strokeWidth={1.8}
      />
      <path
        d="M -4 -8 L -6 8 L 6 8 L 4 -8 Z"
        fill="#341402"
        stroke="#1c0902"
        strokeWidth={1.8}
      />

      {/* Bronze Bowl Basin */}
      <path
        d="M -30 -18 C -32 0 32 0 30 -18 C 24 -12 -24 -12 -30 -18 Z"
        fill="#78350f"
        stroke="#1c0902"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {/* Golden Bronze Rim */}
      <ellipse
        cx="0"
        cy="-18"
        rx="30"
        ry="8"
        fill="#92400e"
        stroke="#f59e0b"
        strokeWidth={2}
      />

      {/* Glowing Coals Core */}
      <ellipse
        cx="0"
        cy="-18"
        rx="24"
        ry="6"
        fill="#ea580c"
        filter="drop-shadow(0 0 8px rgba(249, 115, 22, 0.9))"
      />

      {/* Live Flickering Smokeless Flames */}
      {/* Outer Crimson Flames */}
      <path
        d={`M -18 -18 Q ${-20 + flameWave1} -45 ${-10 + flameWave2} -65 Q 0 -45 6 -18 Z`}
        fill="#dc2626"
        opacity="0.85"
      />
      <path
        d={`M 18 -18 Q ${20 - flameWave2} -45 ${10 - flameWave1} -68 Q 0 -45 -6 -18 Z`}
        fill="#ea580c"
        opacity="0.9"
      />
      {/* Central Bright Amber Flame Spire */}
      <path
        d={`M -12 -18 Q ${flameWave2} -50 ${flameWave1} -82 Q ${10 - flameWave1} -48 12 -18 Z`}
        fill="#facc15"
        filter="drop-shadow(0 0 10px rgba(254, 240, 138, 0.95))"
      />
      {/* Inner White Hot Core */}
      <path
        d={`M -6 -18 Q 0 -35 ${flameWave1 * 0.5} -48 Q 5 -35 6 -18 Z`}
        fill="#ffffff"
        opacity={0.85 + flamePulse * 0.15}
      />
    </g>
  );
};
