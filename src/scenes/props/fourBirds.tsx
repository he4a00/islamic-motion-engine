import React from "react";
import type { PropProps } from "./types";

/**
 * Four Birds on Mountain Peaks (طيور إبراهيم الأربعة على رؤوس الجبال)
 * "فَخُذْ أَرْبَعَةً مِّنَ الطَّيْرِ فَصُرْهُنَّ إِلَيْكَ ثُمَّ اجْعَلْ عَلَىٰ كُلِّ جَبَلٍ مِّنْهُنَّ جُزْءًا ثُمَّ ادْعُهُنَّ يَأْتِينَكَ سَعْيًا" (سورة البقرة: 260)
 * Four distinct noble Quranic birds perched upon mountain peaks:
 * 1. Golden Eagle / Falcon (العقاب)
 * 2. Pure White Dove (الحمامة)
 * 3. Majestic Emerald Peacock (الطاووس)
 * 4. Obsidian Raven (الغراب)
 */
export const FourBirds: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const eagleFlutter = Math.sin(t * 3.2) * 5;
  const doveFlutter = Math.sin(t * 4.0) * 4;
  const peacockBreathe = Math.sin(t * 1.8) * 3;
  const ravenHop = Math.sin(t * 2.8) * 3;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Mountain Peak 1 (Leftmost): Falcon / Eagle Perch */}
      <g>
        {/* Mountain Pinnacle */}
        <polygon
          points="-140,25 -95,-45 -55,25"
          fill="#57534e"
          stroke="#292524"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <polygon points="-110,25 -95,-45 -85,25" fill="#78716c" opacity={0.6} />

        {/* Golden Eagle / Falcon (العقاب / الصقر) */}
        <g transform={`translate(-95, -50)`}>
          {/* Perched Talons */}
          <line x1="-4" y1="6" x2="-2" y2="0" stroke="#f59e0b" strokeWidth={2.2} strokeLinecap="round" />
          <line x1="2" y1="6" x2="4" y2="0" stroke="#f59e0b" strokeWidth={2.2} strokeLinecap="round" />
          {/* Raptor Body */}
          <ellipse cx="0" cy="-14" rx="9" ry="16" fill="#78350f" stroke="#292524" strokeWidth={2} />
          {/* Folded Wings & Feathers */}
          <path
            d={`M -6 -24 L ${-14 + eagleFlutter * 0.4} -6 L -4 -2 Z`}
            fill="#451a03"
            stroke="#292524"
            strokeWidth={1.8}
          />
          {/* Raptor Head & Hooked Golden Beak */}
          <circle cx="2" cy="-30" r="7.5" fill="#92400e" stroke="#292524" strokeWidth={1.8} />
          <polygon points="8,-32 16,-30 9,-26" fill="#f59e0b" stroke="#78350f" strokeWidth={1.2} />
        </g>
      </g>

      {/* Mountain Peak 2 (Center Left): Pure White Dove Perch */}
      <g>
        {/* Mountain Pinnacle */}
        <polygon
          points="-65,25 -30,-65 5,25"
          fill="#44403c"
          stroke="#292524"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <polygon points="-45,25 -30,-65 -20,25" fill="#78716c" opacity={0.5} />

        {/* Pure White Dove (الحمامة البيضاء) */}
        <g transform={`translate(-30, -70)`}>
          {/* Dove Pink Feet */}
          <line x1="-3" y1="5" x2="-2" y2="0" stroke="#f43f5e" strokeWidth={1.8} />
          <line x1="2" y1="5" x2="3" y2="0" stroke="#f43f5e" strokeWidth={1.8} />
          {/* Serene White Body */}
          <ellipse cx="0" cy="-12" rx="8" ry="14" fill="#fafaf9" stroke="#78716c" strokeWidth={1.8} />
          {/* Soft Wing Flap */}
          <path
            d={`M -5 -20 C ${-15 - doveFlutter} -10, ${-12 - doveFlutter} 0, -2 -2 Z`}
            fill="#ffffff"
            stroke="#a8a29e"
            strokeWidth={1.4}
          />
          {/* Dove Head & Olive Sprig */}
          <circle cx="3" cy="-26" r="6.5" fill="#ffffff" stroke="#78716c" strokeWidth={1.6} />
          <polygon points="8,-27 14,-25 9,-23" fill="#fbbf24" stroke="#d97706" strokeWidth={1} />
          {/* Tiny Green Olive Leaf */}
          <ellipse cx="14" cy="-27" rx="3.5" ry="1.8" fill="#15803d" transform="rotate(-20 14 -27)" />
        </g>
      </g>

      {/* Mountain Peak 3 (Center Right): Emerald Peacock Perch */}
      <g>
        {/* Mountain Pinnacle */}
        <polygon
          points="-5,25 35,-55 75,25"
          fill="#57534e"
          stroke="#292524"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <polygon points="15,25 35,-55 45,25" fill="#a8a29e" opacity={0.4} />

        {/* Majestic Peacock (الطاووس ذو الريش الزمردي) */}
        <g transform={`translate(35, -60)`}>
          {/* Talons */}
          <line x1="-3" y1="6" x2="-2" y2="0" stroke="#d97706" strokeWidth={2} />
          <line x1="3" y1="6" x2="4" y2="0" stroke="#d97706" strokeWidth={2} />
          {/* Shimmering Tail Fan behind */}
          <g transform={`translate(-8, -10) scale(${1 + peacockBreathe * 0.02})`}>
            {[-28, -16, -4, 8, 20].map((ang, aIdx) => (
              <g key={`peacock-fan-${aIdx}`} transform={`rotate(${ang} -10 10)`}>
                <line x1="-10" y1="10" x2="-24" y2="-18" stroke="#047857" strokeWidth={2.4} />
                <circle cx="-24" cy="-18" r="4.5" fill="#0284c7" stroke="#10b981" strokeWidth={1.2} />
                <circle cx="-24" cy="-18" r="2" fill="#fbbf24" />
              </g>
            ))}
          </g>
          {/* Radiant Sapphire Torso */}
          <ellipse cx="0" cy="-14" rx="7.5" ry="15" fill="#0284c7" stroke="#292524" strokeWidth={2} />
          {/* Slender Royal Neck & Head */}
          <path d="M 0 -22 C 2 -32 6 -36 8 -40" stroke="#0369a1" strokeWidth={4} strokeLinecap="round" fill="none" />
          <circle cx="8" cy="-40" r="5.5" fill="#0284c7" stroke="#292524" strokeWidth={1.6} />
          <polygon points="12,-41 18,-39 13,-37" fill="#fbbf24" stroke="#d97706" strokeWidth={0.9} />
          {/* 3-Plume Crest Fan */}
          <line x1="8" y1="-45" x2="6" y2="-51" stroke="#10b981" strokeWidth={1.2} />
          <circle cx="6" cy="-51" r="1.5" fill="#fbbf24" />
          <line x1="9" y1="-45" x2="10" y2="-52" stroke="#10b981" strokeWidth={1.2} />
          <circle cx="10" cy="-52" r="1.5" fill="#fbbf24" />
        </g>
      </g>

      {/* Mountain Peak 4 (Rightmost): Obsidian Raven Perch */}
      <g>
        {/* Mountain Pinnacle */}
        <polygon
          points="65,25 105,-42 145,25"
          fill="#292524"
          stroke="#1c1917"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <polygon points="85,25 105,-42 115,25" fill="#44403c" opacity={0.5} />

        {/* Obsidian Raven (غراب إبراهيم المهيب) */}
        <g transform={`translate(105, ${-46 + ravenHop * 0.3})`}>
          {/* Obsidian Talons */}
          <line x1="-3" y1="5" x2="-2" y2="0" stroke="#1c1917" strokeWidth={2} />
          <line x1="3" y1="5" x2="4" y2="0" stroke="#1c1917" strokeWidth={2} />
          {/* Sleek Black Body */}
          <ellipse cx="0" cy="-12" rx="8" ry="14" fill="#18181b" stroke="#09090b" strokeWidth={2} />
          {/* Glossy Obsidian Wing Highlight */}
          <path d="M -6 -18 C -14 -10 -10 2 -2 2" fill="none" stroke="#3f3f46" strokeWidth={2.2} />
          {/* Raven Head & Strong Black Beak */}
          <circle cx="2" cy="-26" r="6.5" fill="#18181b" stroke="#09090b" strokeWidth={1.8} />
          <polygon points="7,-28 17,-25 8,-23" fill="#27272a" stroke="#09090b" strokeWidth={1.4} />
        </g>
      </g>
    </g>
  );
};
