import React from "react";
import type { PropProps } from "./types";
import { mulberry32 } from "../random";

export interface CrowdLayerProps extends PropProps {
  count?: number;
  spread?: number;
  robePalette?: string[];
}

/**
 * Parametric Background Crowd / Congregation Generator (الصفوف / الجمع)
 * Renders a seeded group of dignified silhouettes with gentle breathing variation.
 */
export const CrowdLayer: React.FC<CrowdLayerProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 0.85,
  t,
  count = 7,
  spread = 420,
}) => {
  const rand = mulberry32(73);
  const robes = [pal.teal, pal.olive, pal.terracotta, pal.wood, pal.inkSoft];

  const members = Array.from({ length: count }, (_, idx) => {
    const u = count > 1 ? idx / (count - 1) - 0.5 : 0;
    const dx = u * spread + (rand() - 0.5) * 18;
    const dy = (rand() - 0.5) * 10;
    const s = 0.88 + rand() * 0.18;
    const robe = robes[Math.floor(rand() * robes.length)];
    const phase = rand() * Math.PI * 2;
    return { dx, dy, s, robe, phase };
  });

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {members.map((m, idx) => {
        const breathe = Math.sin(t * 1.6 + m.phase) * 1.4;
        return (
          <g key={idx} transform={`translate(${m.dx} ${m.dy + breathe}) scale(${m.s})`}>
            <ellipse cx="0" cy="4" rx="22" ry="6" fill={pal.ink} opacity={0.22} />
            <path
              d="M -18 -96 C -26 -64 -28 -26 -30 2 Q 0 8 30 2 C 28 -26 26 -64 18 -96 Z"
              fill={m.robe}
              stroke={pal.ink}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
            <path d="M -20 -58 Q 0 -53 20 -58" stroke={pal.saffron} strokeWidth={3.5} fill="none" />
            <circle cx="0" cy="-118" r="14" fill={pal.skinDeep} stroke={pal.ink} strokeWidth={1.8} />
            <path
              d="M -15 -122 Q 0 -138 15 -122 Q 12 -114 -12 -114 Z"
              fill={pal.cream}
              stroke={pal.ink}
              strokeWidth={1.5}
            />
          </g>
        );
      })}
    </g>
  );
};
