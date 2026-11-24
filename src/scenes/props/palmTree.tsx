import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Date Palm Tree (النخلة) with pinnate leaflets, shaded trunk sheaths,
 * golden date racemes, and palette-aware ink/foliage harmony.
 */
export const PalmTree: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 1.45) * 2.8;

  const fronds = [
    { angle: -162, len: 122, droop: 34, c: "#1e4d2b", phase: 0.2 },
    { angle: -136, len: 142, droop: 42, c: pal.olive, phase: 0.9 },
    { angle: -108, len: 152, droop: 38, c: pal.oliveLight, phase: 1.5 },
    { angle: -82, len: 156, droop: 36, c: pal.oliveLight, phase: 2.1 },
    { angle: -54, len: 144, droop: 42, c: pal.olive, phase: 2.8 },
    { angle: -24, len: 124, droop: 34, c: "#1e4d2b", phase: 3.4 },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`palmTrunk-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4a2810" />
          <stop offset="55%" stopColor={pal.wood} />
          <stop offset="100%" stopColor="#3d1f0a" />
        </linearGradient>
      </defs>

      {/* Soft Contact Ground Shadow */}
      <ellipse cx="6" cy="5" rx="44" ry="10" fill={pal.ink} opacity={0.28} />

      {/* Tapered Curved Trunk */}
      <path
        d="M -13 6 C -9 -62 -2 -142 11 -214 L 22 -214 C 12 -142 8 -62 14 6 Z"
        fill={`url(#palmTrunk-${uid})`}
        stroke={pal.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Overlapping Diamond Leaf-Scar Sheaths */}
      {[-24, -52, -80, -108, -136, -164, -190].map((sy, i) => {
        const cx = -3 + i * 2.5;
        const w = 13 - i * 0.7;
        return (
          <path
            key={i}
            d={`M ${cx - w} ${sy} Q ${cx} ${sy - 7} ${cx + w} ${sy} Q ${cx} ${sy + 5} ${cx - w} ${sy} Z`}
            fill="#5c3518"
            stroke={pal.ink}
            strokeWidth={1.3}
            opacity={0.78}
          />
        );
      })}

      {/* Golden Date Clusters Hanging from Crown */}
      <g transform={`translate(${16 + sway * 0.45}, -208)`}>
        <path d="M -3 -4 Q -14 4 -16 14" stroke={pal.saffron} strokeWidth={2.4} fill="none" />
        <path d="M 3 -4 Q 14 4 16 14" stroke={pal.saffron} strokeWidth={2.4} fill="none" />
        {[
          { dx: -17, dy: 14, r: 4.4, c: pal.date },
          { dx: -11, dy: 18, r: 4.8, c: pal.saffron },
          { dx: -15, dy: 23, r: 4.2, c: pal.date },
          { dx: 15, dy: 14, r: 4.4, c: pal.date },
          { dx: 10, dy: 19, r: 4.8, c: pal.saffron },
          { dx: 16, dy: 23, r: 4.2, c: pal.date },
        ].map((d, idx) => (
          <ellipse
            key={idx}
            cx={d.dx}
            cy={d.dy}
            rx={d.r * 0.78}
            ry={d.r}
            fill={d.c}
            stroke={pal.ink}
            strokeWidth={1.1}
          />
        ))}
      </g>

      {/* Pinnate Crown Fronds with Individual Leaflets */}
      <g transform={`translate(${16 + sway}, -214)`}>
        {fronds.map((f, fIdx) => {
          const rad = (f.angle * Math.PI) / 180;
          const tipX = Math.cos(rad) * f.len;
          const tipY = Math.sin(rad) * f.len + f.droop;
          const midX = Math.cos(rad) * f.len * 0.55;
          const midY = Math.sin(rad) * f.len * 0.55;
          const localSway = Math.sin(t * 1.6 + f.phase) * 3;
          const leafletCount = 9;

          return (
            <g key={fIdx} transform={`rotate(${localSway})`}>
              {/* Central Rachis Spine */}
              <path
                d={`M 0 0 Q ${midX} ${midY - 8} ${tipX} ${tipY}`}
                fill="none"
                stroke={f.c}
                strokeWidth={3.2}
                strokeLinecap="round"
              />
              {/* Pinnate Leaflets along Rachis */}
              {Array.from({ length: leafletCount }, (_, lIdx) => {
                const u = (lIdx + 1) / (leafletCount + 1);
                const bx = (1 - u) * (1 - u) * 0 + 2 * (1 - u) * u * midX + u * u * tipX;
                const by =
                  (1 - u) * (1 - u) * 0 + 2 * (1 - u) * u * (midY - 8) + u * u * tipY;
                const leafLen = 28 * Math.sin(u * Math.PI * 0.9 + 0.15);
                const dir = tipX >= 0 ? 1 : -1;
                return (
                  <g key={lIdx}>
                    <path
                      d={`M ${bx} ${by} Q ${bx + dir * 6} ${by - leafLen * 0.55} ${bx + dir * 14} ${by + leafLen * 0.45} Q ${bx + dir * 5} ${by + 2} ${bx} ${by} Z`}
                      fill={f.c}
                      stroke={pal.ink}
                      strokeWidth={0.9}
                      opacity={0.92}
                    />
                    <path
                      d={`M ${bx} ${by} Q ${bx - dir * 4} ${by - leafLen * 0.45} ${bx - dir * 10} ${by + leafLen * 0.55} Q ${bx - dir * 2} ${by + 2} ${bx} ${by} Z`}
                      fill={f.c}
                      opacity={0.82}
                    />
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
    </g>
  );
};
