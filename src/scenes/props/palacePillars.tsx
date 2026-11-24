import React from "react";
import type { PropProps } from "./types";

/**
 * Royal Palace Pillar (أعمدة الصروح والقصور) - Grand marble columns for palace halls of Sulayman, Bilqis, and ancient kingdoms.
 */
export const PalacePillars: React.FC<PropProps> = ({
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
      <ellipse cx="0" cy="8" rx="42" ry="12" fill="#000000" opacity={0.35} />

      {/* Stepped Pedestal Base */}
      <polygon points="-36,6 36,6 30,-12 -30,-12" fill="#cbd5e1" stroke="#334155" strokeWidth={2.4} />
      <polygon points="-28,-12 28,-12 24,-24 -24,-24" fill="#e2e8f0" stroke="#334155" strokeWidth={2.4} />

      {/* Column Shaft with Fluting Lines (Fluted Marble) */}
      <polygon points="-20,-24 20,-24 16,-220 -16,-220" fill="#f8fafc" stroke="#334155" strokeWidth={2.8} />
      {/* Flutes */}
      {[-12, -6, 0, 6, 12].map((fx, i) => (
        <line
          key={i}
          x1={fx}
          y1="-24"
          x2={fx * 0.8}
          y2="-220"
          stroke="#94a3b8"
          strokeWidth={1.8}
        />
      ))}

      {/* Ornate Capital (Lotus / Palm / Corinthian Crown) */}
      <g transform="translate(0, -220)">
        <polygon points="-22,0 22,0 28,-14 -28,-14" fill="#cbd5e1" stroke="#334155" strokeWidth={2.2} />
        {/* Golden Inset Band */}
        <line x1="-24" y1="-8" x2="24" y2="-8" stroke="#facc15" strokeWidth={3} />
        {/* Palm Frond Leaves Flaring Upward */}
        <path d="M -26 -14 C -34 -30 -18 -36 -12 -16" fill="#e2e8f0" stroke="#334155" strokeWidth={2} />
        <path d="M 26 -14 C 34 -30 18 -36 12 -16" fill="#e2e8f0" stroke="#334155" strokeWidth={2} />
        <path d="M -10 -14 C -12 -34 0 -38 0 -14" fill="#f1f5f9" stroke="#334155" strokeWidth={2} />
        <path d="M 10 -14 C 12 -34 0 -38 0 -14" fill="#f1f5f9" stroke="#334155" strokeWidth={2} />
        {/* Top Architrave Rest */}
        <polygon points="-38,-34 38,-34 34,-48 -34,-48" fill="#e2e8f0" stroke="#334155" strokeWidth={2.4} />
      </g>
    </g>
  );
};
