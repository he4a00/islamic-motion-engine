import React from "react";
import type { PropProps } from "./types";

/**
 * Ancient Treasure Chest (صناديق الكنوز والمقتنيات) - Coffers of gold, treasures of Qarun, and precious gifts.
 */
export const TreasureChest: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const goldPulse = (Math.sin(t * 3) + 1) * 0.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Shadow */}
      <ellipse cx="0" cy="12" rx="42" ry="10" fill="#000000" opacity={0.4} />

      {/* Golden Treasure Glow around Keyhole / Rim */}
      <ellipse cx="0" cy="-14" rx="30" ry="16" fill="#facc15" opacity={0.25 + goldPulse * 0.15} filter="blur(6px)" />

      {/* Main Cedar Wood Chest Base */}
      <polygon
        points="-32,10 32,10 30,-18 -30,-18"
        fill="#78350f"
        stroke="#271105"
        strokeWidth={2.8}
        strokeLinejoin="round"
      />

      {/* Domed Arched Chest Lid */}
      <path
        d="M -30 -18
           C -32 -38 32 -38 30 -18 Z"
        fill="#92400e"
        stroke="#271105"
        strokeWidth={2.8}
        strokeLinejoin="round"
      />

      {/* Wrought Iron / Brass Reinforced Corner Straps */}
      {/* Left Strap */}
      <polygon points="-26,10 -20,10 -18,-35 -24,-35" fill="#451a03" stroke="#1c1917" strokeWidth={1.8} />
      {/* Right Strap */}
      <polygon points="20,10 26,10 24,-35 18,-35" fill="#451a03" stroke="#1c1917" strokeWidth={1.8} />

      {/* Brass Rivet Studs along Straps */}
      {[-30, -22, -14, -6, 2].map((sy, i) => (
        <React.Fragment key={i}>
          <circle cx="-21" cy={sy} r="1.6" fill="#facc15" />
          <circle cx="21" cy={sy} r="1.6" fill="#facc15" />
        </React.Fragment>
      ))}

      {/* Central Brass Lock Plate & Keyhole */}
      <g transform="translate(0, -18)">
        <polygon points="-8,-6 8,-6 6,8 -6,8" fill="#d97706" stroke="#451a03" strokeWidth={2} />
        <circle cx="0" cy="0" r="2.5" fill="#1c1917" />
        <line x1="0" y1="0" x2="0" y2="4" stroke="#1c1917" strokeWidth={1.6} />
      </g>
    </g>
  );
};
