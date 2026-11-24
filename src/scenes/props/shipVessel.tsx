import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Ancient Wooden Sailing Ship / Ark (الفلك المشحون / السفينة)
 * Sculpted timber planking, carved prow/sternpost, deck gunwale rail,
 * billowing canvas sail, rigging, and animated bow wake.
 */
export const ShipVessel: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 1.5) * 3.5;
  const heave = Math.cos(t * 1.5) * 4.5;
  const sailBillow = Math.sin(t * 2.1) * 4;

  return (
    <g
      transform={`translate(${x} ${y + heave}) scale(${flip ? -scale : scale} ${scale}) rotate(${sway * 0.4})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`hullGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c3e18" />
          <stop offset="55%" stopColor="#54280e" />
          <stop offset="100%" stopColor="#2e1305" />
        </linearGradient>
        <linearGradient id={`sailGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={pal.cream} />
          <stop offset="65%" stopColor={pal.paper} />
          <stop offset="100%" stopColor={pal.paperDeep} />
        </linearGradient>
      </defs>

      {/* Water Reflection & Animated Bow Foam Wake */}
      <ellipse cx="4" cy="24" rx="122" ry="15" fill={pal.waterDeep} opacity={0.42} />
      <path
        d={`M -118 14 Q -60 ${22 + Math.sin(t * 3) * 3} 0 18 Q 70 ${14 + Math.cos(t * 3) * 3} 138 10`}
        fill="none"
        stroke={pal.cream}
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.55}
      />

      {/* Deck Cabin / Quarterdeck Structure (Behind Gunwale) */}
      <path
        d="M -104 -18 L -98 -52 L -48 -52 L -44 -18 Z"
        fill="#6b3414"
        stroke={pal.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <rect x="-102" y="-56" width="58" height="7" rx="2" fill="#8b461c" stroke={pal.ink} strokeWidth={1.8} />
      <circle cx="-74" cy="-35" r="5.5" fill={pal.saffronLight} stroke={pal.ink} strokeWidth={1.8} />

      {/* Main Mast, Yardarm & Crow's Nest */}
      <line x1="15" y1="-18" x2="15" y2="-185" stroke="#3d1e08" strokeWidth={6} strokeLinecap="round" />
      <line x1="-42" y1="-142" x2="72" y2="-142" stroke="#451a03" strokeWidth={4} strokeLinecap="round" />
      <rect x="6" y="-164" width="18" height="6" rx="2" fill="#6b3414" stroke={pal.ink} strokeWidth={1.4} />

      {/* Billowing Linen Sail with Vertical Seams & Shading */}
      <path
        d={`M -36 -139
           C ${-24 + sailBillow * 0.5} -106 ${-28 + sailBillow} -70 -22 -52
           Q 20 -46 60 -52
           C ${56 + sailBillow} -70 ${62 + sailBillow * 0.5} -106 66 -139
           Q 15 -144 -36 -139 Z`}
        fill={`url(#sailGrad-${uid})`}
        stroke={pal.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {[-4, 15, 36].map((sx, idx) => (
        <path
          key={idx}
          d={`M ${sx} -140 Q ${sx + sailBillow * 0.7} -96 ${sx + 2} -50`}
          fill="none"
          stroke={pal.inkSoft}
          strokeWidth={1.2}
          opacity={0.35}
        />
      ))}

      {/* Rigging Stay Ropes */}
      <line x1="15" y1="-178" x2="-122" y2="-24" stroke={pal.date} strokeWidth={1.8} opacity={0.85} />
      <line x1="15" y1="-178" x2="148" y2="-32" stroke={pal.date} strokeWidth={1.8} opacity={0.85} />
      <line x1="-36" y1="-139" x2="-100" y2="-18" stroke={pal.date} strokeWidth={1.4} opacity={0.65} />
      <line x1="66" y1="-139" x2="128" y2="-18" stroke={pal.date} strokeWidth={1.4} opacity={0.65} />

      {/* Sculpted Timber Hull with Carved Prow & Sternpost */}
      <path
        d="M -132 -32
           C -122 -24 -116 -16 -112 -14
           C -88 28 -36 46 8 46
           C 56 46 112 24 148 -36
           C 138 -34 128 -22 118 -18
           C 60 -16 -45 -16 -108 -18
           C -118 -20 -126 -26 -132 -32 Z"
        fill={`url(#hullGrad-${uid})`}
        stroke={pal.ink}
        strokeWidth={3}
        strokeLinejoin="round"
      />

      {/* Hull Plank Strakes & Brass Rivets */}
      {[-6, 7, 20, 32].map((hy, i) => (
        <path
          key={i}
          d={`M ${-108 + i * 14} ${hy} Q 8 ${hy + 12} ${130 - i * 12} ${hy - 8}`}
          stroke="#271105"
          strokeWidth={1.8}
          fill="none"
          opacity={0.7}
        />
      ))}
      <path
        d="M -114 -17 Q 8 -14 124 -18"
        fill="none"
        stroke={pal.saffron}
        strokeWidth={2.2}
        opacity={0.75}
      />
    </g>
  );
};
