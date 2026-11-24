import React from "react";
import type { PropProps } from "./types";

/**
 * Sacrificial Ram (كبش الفداء العظيم)
 * "وَفَدَيْنَاهُ بِذِبْحٍ عَظِيمٍ" (سورة الصافات: 107)
 * Majestic horned ram from Paradise, with noble standing poise,
 * cloud-like textured ivory/cream fleece, and large spiral curled bronze horns.
 */
export const SacrificialRam: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const breathe = Math.sin(t * 2.0) * 1.5;
  const tailWag = Math.sin(t * 3.4) * 6;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Contact Shadow */}
      <ellipse cx="5" cy="10" rx="72" ry="16" fill="#000000" opacity={0.35} />

      {/* Back Hind & Fore Legs (Distant Layer) */}
      <g fill="#d6d3d1" stroke="#292524" strokeWidth={2.4} strokeLinejoin="round">
        {/* Back Hind Leg */}
        <path d="M -35 -20 L -42 6 L -35 8 L -28 -20 Z" />
        <ellipse cx="-38" cy="8" rx="6" ry="3" fill="#1c1917" />
        {/* Back Fore Leg */}
        <path d="M 28 -20 L 24 6 L 31 8 L 36 -20 Z" />
        <ellipse cx="27" cy="8" rx="6" ry="3" fill="#1c1917" />
      </g>

      {/* Main Body Fleece & Tail (Breathing Animation) */}
      <g transform={`translate(0 ${breathe * 0.4})`}>
        {/* Tail (Curled fleece tail) */}
        <g transform={`translate(-48, -25) rotate(${tailWag})`}>
          <ellipse cx="-6" cy="4" rx="8" ry="12" fill="#f5f5f4" stroke="#292524" strokeWidth={2.2} />
        </g>

        {/* Main Torso Fleece Mass (Layered Soft Cloud Lobes) */}
        <ellipse cx="-5" cy="-30" rx="46" ry="30" fill="#f5f5f4" stroke="#292524" strokeWidth={2.8} />

        {/* Textured Fleece Cloud Tufts */}
        <g fill="#fafaf9" stroke="#e7e5e4" strokeWidth={2}>
          <circle cx="-32" cy="-44" r="14" />
          <circle cx="-14" cy="-48" r="15" />
          <circle cx="8" cy="-47" r="15" />
          <circle cx="26" cy="-42" r="13" />
          <circle cx="-38" cy="-28" r="13" />
          <circle cx="34" cy="-24" r="12" />
          <circle cx="-20" cy="-15" r="14" />
          <circle cx="5" cy="-14" r="14" />
          <circle cx="22" cy="-16" r="13" />
        </g>

        {/* Front Fore & Hind Legs (Near Layer) */}
        <g fill="#f5f5f4" stroke="#292524" strokeWidth={2.4} strokeLinejoin="round">
          {/* Near Hind Leg */}
          <path d="M -22 -20 L -28 7 L -21 9 L -14 -20 Z" />
          <ellipse cx="-24" cy="9" rx="6.5" ry="3.5" fill="#292524" />
          {/* Near Fore Leg */}
          <path d="M 16 -20 L 12 7 L 19 9 L 24 -20 Z" />
          <ellipse cx="15" cy="9" rx="6.5" ry="3.5" fill="#292524" />
        </g>

        {/* Strong Muscular Neck & Chest */}
        <path
          d="M 20 -40 C 26 -65, 34 -72, 44 -78 L 56 -58 C 48 -40, 42 -25, 34 -15 Z"
          fill="#f5f5f4"
          stroke="#292524"
          strokeWidth={2.6}
          strokeLinejoin="round"
        />

        {/* Noble Ram Head (Facing Right +X) */}
        <g transform="translate(48, -74)">
          {/* Head Base Silhouette */}
          <path
            d="M -12 -12 C -6 -24, 14 -22, 22 -14 C 28 -8, 30 2, 22 10 C 12 18, -4 14, -12 2 Z"
            fill="#e7e5e4"
            stroke="#292524"
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          {/* Muzzle */}
          <ellipse cx="20" cy="2" rx="7" ry="5.5" fill="#d6d3d1" stroke="#292524" strokeWidth={1.8} />

          {/* Majestic Spiral Curled Horns (Bronze / Golden Ridges) */}
          {/* Left / Back Horn Base */}
          <path
            d="M 2 -16 C -8 -30, -26 -28, -32 -14 C -38 2, -26 18, -14 18 C -4 18, 4 10, 2 2 C 0 -4, -6 -10, -14 -8 C -20 -6, -22 2, -18 8"
            fill="none"
            stroke="#b45309"
            strokeWidth={8}
            strokeLinecap="round"
          />
          <path
            d="M 2 -16 C -8 -30, -26 -28, -32 -14 C -38 2, -26 18, -14 18 C -4 18, 4 10, 2 2 C 0 -4, -6 -10, -14 -8 C -20 -6, -22 2, -18 8"
            fill="none"
            stroke="#fbbf24"
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          {/* Ridged Horn Segments */}
          {[-24, -18, -10, -2, 4].map((hx, hIdx) => (
            <line
              key={`horn-ridge-${hIdx}`}
              x1={hx}
              y1={-24 + Math.abs(hx) * 0.4}
              x2={hx + 2}
              y2={-16 + Math.abs(hx) * 0.4}
              stroke="#451a03"
              strokeWidth={1.6}
            />
          ))}

          {/* Soft Drooping Ear Below Horn */}
          <ellipse
            cx="-8"
            cy="4"
            rx="5"
            ry="11"
            transform="rotate(35 -8 4)"
            fill="#d6d3d1"
            stroke="#292524"
            strokeWidth={1.8}
          />
        </g>
      </g>
    </g>
  );
};
