import React, { useId } from "react";
import { interpolateColors } from "remotion";
import type { Palette } from "./palette";
import { mulberry32 } from "./random";

const TREE_CANOPY =
  "M-95 -230 C-130 -235 -146 -196 -132 -166 C-162 -140 -150 -96 -118 -92 C-108 -58 -70 -44 -38 -62 C-12 -32 36 -34 62 -64 C102 -52 138 -86 130 -120 C162 -146 148 -190 116 -198 C108 -234 64 -254 30 -238 C0 -268 -68 -262 -95 -230 Z";

export const Tree: React.FC<{
  pal: Palette;
  x: number;
  y: number;
  s: number;
  t: number;
  seed?: number;
}> = ({ pal, x, y, s, t, seed = 11 }) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 0.7 + seed) * 2.2;
  const woodLight = interpolateColors(0.28, [0, 1], [pal.wood, pal.cream]);
  const woodDark = interpolateColors(0.32, [0, 1], [pal.wood, pal.ink]);
  const leafMid = pal.olive;
  const leafLight = pal.oliveLight;
  const leafDark = interpolateColors(0.35, [0, 1], [pal.olive, pal.ink]);

  const clusters = React.useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: 18 }, () => ({
      cx: (rand() - 0.5) * 250,
      cy: -250 + (rand() - 0.5) * 150,
      r: 8 + rand() * 18,
      light: rand() > 0.55,
    }));
  }, [seed]);

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="8" rx="78" ry="13" fill={pal.ink} opacity="0.16" />
      <defs>
        <linearGradient id={`trunk-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={woodLight} />
          <stop offset="45%" stopColor={pal.wood} />
          <stop offset="100%" stopColor={woodDark} />
        </linearGradient>
        <linearGradient id={`canopy-${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={leafLight} />
          <stop offset="45%" stopColor={leafMid} />
          <stop offset="100%" stopColor={leafDark} />
        </linearGradient>
        <clipPath id={`clip-${uid}`}>
          <path d={TREE_CANOPY} />
        </clipPath>
      </defs>

      <path
        d="M-18 0 C-14 -40 -10 -82 -4 -122 C-2 -140 -2 -150 0 -160 L13 -160 C15 -150 15 -140 17 -122 C23 -82 27 -40 31 0 Z"
        fill={`url(#trunk-${uid})`}
        stroke={pal.ink}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d="M-2 -140 C-28 -168 -48 -188 -62 -204 M4 -140 C24 -166 42 -190 56 -206 M0 -150 C-16 -176 -22 -196 -22 -214"
        fill="none"
        stroke={pal.wood}
        strokeWidth={9}
        strokeLinecap="round"
      />
      <path
        d="M-14 -6 C-6 -18 18 -18 27 -6"
        fill="none"
        stroke={pal.ink}
        strokeWidth={2}
        opacity="0.2"
      />

      <g transform={`translate(${sway} 0)`}>
        <path
          d={TREE_CANOPY}
          fill={`url(#canopy-${uid})`}
          stroke={pal.ink}
          strokeWidth={4.2}
          strokeLinejoin="round"
        />
        <g clipPath={`url(#clip-${uid})`}>
          <path
            d="M-140 -120 C-110 -40 40 -20 140 -90 L140 -260 L-140 -260 Z"
            fill={leafDark}
            opacity="0.35"
          />
          {clusters.map((cluster, index) => (
            <circle
              key={index}
              cx={cluster.cx}
              cy={cluster.cy}
              r={cluster.r}
              fill={cluster.light ? leafLight : leafDark}
              opacity={cluster.light ? 0.35 : 0.28}
            />
          ))}
          <ellipse cx="-54" cy="-300" rx="78" ry="46" fill={pal.cream} opacity="0.28" />
          <ellipse cx="34" cy="-268" rx="52" ry="30" fill={pal.cream} opacity="0.18" />
        </g>
      </g>
    </g>
  );
};

export const PalmIllustration: React.FC<{
  pal: Palette;
  x: number;
  y: number;
  s: number;
  t: number;
  dates?: boolean;
}> = ({ pal, x, y, s, t, dates = false }) => {
  const uid = useId().replace(/:/g, "");
  const crownX = 15;
  const crownY = -360;
  const woodLight = interpolateColors(0.28, [0, 1], [pal.wood, pal.cream]);
  const woodDark = interpolateColors(0.32, [0, 1], [pal.wood, pal.ink]);
  const frondDark = interpolateColors(0.32, [0, 1], [pal.olive, pal.ink]);
  const dateDark = interpolateColors(0.35, [0, 1], [pal.date, pal.ink]);

  const fronds = React.useMemo(() => {
    const rand = mulberry32(23);
    return Array.from({ length: 16 }, (_, index) => ({
      angle: -Math.PI * 0.98 + (index / 15) * Math.PI * 1.12,
      length: 108 + rand() * 46,
      phase: rand() * Math.PI * 2,
      droop: rand() * 12,
    }));
  }, []);

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="4" cy="8" rx="56" ry="12" fill={pal.ink} opacity="0.16" />
      <defs>
        <linearGradient id={`ptrunk-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={woodLight} />
          <stop offset="48%" stopColor={pal.wood} />
          <stop offset="100%" stopColor={woodDark} />
        </linearGradient>
        <radialGradient id={`pfrond-${uid}`} cx="50%" cy="50%" r="62%">
          <stop offset="0%" stopColor={frondDark} />
          <stop offset="55%" stopColor={pal.olive} />
          <stop offset="100%" stopColor={pal.oliveLight} />
        </radialGradient>
        <linearGradient id={`pdates-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pal.date} />
          <stop offset="100%" stopColor={dateDark} />
        </linearGradient>
      </defs>

      <path
        d="M-18 0 C-12 -80 -4 -170 -2 -250 C0 -300 4 -335 8 -360 L22 -360 C26 -335 30 -300 28 -250 C26 -170 32 -80 38 0 Z"
        fill={`url(#ptrunk-${uid})`}
        stroke={pal.ink}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d="M-24 4 C-8 -8 22 -8 44 4 L40 13 L-20 13 Z"
        fill={woodDark}
        stroke={pal.ink}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {Array.from({ length: 11 }, (_, index) => {
        const ringY = -20 - index * 31;
        return (
          <path
            key={index}
            d={`M ${-12 + index * 2.4} ${ringY} Q 8 ${ringY + 8} ${28 + index * 0.8} ${ringY}`}
            fill="none"
            stroke={pal.ink}
            strokeWidth={1.6}
            opacity={0.22}
          />
        );
      })}
      <path
        d="M-10 -150 C-2 -230 8 -300 12 -352"
        fill="none"
        stroke={pal.cream}
        strokeWidth={3}
        opacity="0.28"
      />

      <ellipse
        cx={crownX}
        cy={crownY + 4}
        rx="34"
        ry="22"
        fill={frondDark}
        opacity="0.75"
      />

      <g transform={`translate(${crownX} ${crownY})`}>
        {fronds.map((frond, index) => {
          const sway = Math.sin(t * 0.85 + frond.phase) * 0.018;
          const angle = frond.angle + sway;
          const tipX = Math.cos(angle) * frond.length;
          const tipY = Math.sin(angle) * frond.length * 0.82 + frond.droop;
          const c1x = Math.cos(angle - 0.32) * frond.length * 0.55;
          const c1y = Math.sin(angle - 0.32) * frond.length * 0.45;
          const c2x = tipX * 0.78;
          const c2y = tipY * 0.86;
          const d = `M 0 0 C ${c1x} ${c1y} ${c2x} ${c2y} ${tipX} ${tipY} C ${tipX * 0.72 - 8} ${tipY * 0.78 + 14} ${c1x * 0.5 - 5} ${c1y * 0.55 + 12} 0 0 Z`;
          return (
            <g key={index}>
              <path
                d={d}
                fill={`url(#pfrond-${uid})`}
                stroke={pal.ink}
                strokeWidth={2.6}
                strokeLinejoin="round"
                opacity={0.96}
              />
              {Array.from({ length: 7 }, (_, k) => {
                const tt = 0.18 + k * 0.11;
                const x1 = c1x * tt * 2;
                const y1 = c1y * tt * 2;
                return (
                  <line
                    key={k}
                    x1={x1}
                    y1={y1}
                    x2={x1 + Math.cos(angle + Math.PI / 2) * 10}
                    y2={y1 + Math.sin(angle + Math.PI / 2) * 10}
                    stroke={frondDark}
                    strokeWidth={1.8}
                    strokeLinecap="round"
                    opacity={0.28}
                  />
                );
              })}
            </g>
          );
        })}

        {dates && (
          <g transform="translate(0 6)">
            <path
              d="M0 0 C 2 12 4 24 6 36"
              stroke={pal.ink}
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
            />
            {Array.from({ length: 16 }, (_, index) => (
              <g key={index}>
                <ellipse
                  cx={(index % 4) * 15 - 22}
                  cy={16 + Math.floor(index / 4) * 16}
                  rx="7.4"
                  ry="9.4"
                  fill={`url(#pdates-${uid})`}
                  stroke={pal.ink}
                  strokeWidth={1.8}
                />
                <ellipse
                  cx={(index % 4) * 15 - 25}
                  cy={13 + Math.floor(index / 4) * 16}
                  rx="2.4"
                  ry="3.2"
                  fill={pal.saffronLight}
                  opacity="0.6"
                />
              </g>
            ))}
          </g>
        )}
      </g>
    </g>
  );
};
