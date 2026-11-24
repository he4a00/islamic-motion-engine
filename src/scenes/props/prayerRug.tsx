import React from "react";
import type { PropProps } from "./types";

export const PrayerRug: React.FC<PropProps> = ({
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
      <polygon
        points="-115,-30 115,-30 125,35 -125,35"
        fill="#0b0805"
        opacity={0.35}
      />

      {/* Main Rug Cloth Base */}
      <polygon
        points="-110,-28 110,-28 120,32 -120,32"
        fill="#0f2b38"
        stroke="#d97706"
        strokeWidth={3}
        strokeLinejoin="round"
      />

      {/* Inner Rich Teal Carpet Inset */}
      <polygon
        points="-98,-22 98,-22 108,26 -108,26"
        fill="#134e4a"
        stroke="#fef08a"
        strokeWidth={1.8}
        strokeLinejoin="round"
      />

      {/* Sacred Mihrab Arch Motif pointing towards Qibla */}
      <path
        d="M -75 20 L -75 -10 C -75 -24 0 -28 0 -28 C 0 -28 75 -24 75 -10 L 75 20 Z"
        fill="#115e59"
        stroke="#facc15"
        strokeWidth={2.2}
      />

      {/* Mihrab Inner Ornamental Star */}
      <g transform="translate(0, -6) scale(0.65)">
        <polygon
          points="0,-16 12,-4 16,12 4,16 -12,12 -16,-4"
          fill="#042f2e"
          stroke="#fde047"
          strokeWidth={1.6}
        />
        <circle cx="0" cy="4" r="5" fill="#facc15" />
      </g>

      {/* Silk Fringes (Top & Bottom) */}
      {[-95, -76, -57, -38, -19, 0, 19, 38, 57, 76, 95].map((fx) => (
        <React.Fragment key={fx}>
          <line
            x1={fx}
            y1={-28}
            x2={fx * 0.98}
            y2={-35}
            stroke="#fef08a"
            strokeWidth={2}
            strokeLinecap="round"
          />
          <line
            x1={fx * 1.08}
            y1={32}
            x2={fx * 1.1}
            y2={39}
            stroke="#fef08a"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </React.Fragment>
      ))}
    </g>
  );
};
