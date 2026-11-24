import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Arabian Steed / Horse (الخيل / الجياد)
 * Anatomically sculpted neck crest, articulated legs & fetlocks, flowing mane/tail,
 * embroidered crimson-gold saddlecloth, and palette-aware shading.
 */
export const Horse: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const breathe = Math.sin(t * 2.2) * 1.4;
  const tailSway = Math.sin(t * 3.1) * 5;
  const headNod = Math.sin(t * 1.8) * 1.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`horseCoat-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#6b5e58" />
          <stop offset="50%" stopColor="#44403c" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>
        <linearGradient id={`horseFar-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>
      </defs>

      {/* Ground Contact Shadow */}
      <ellipse cx="6" cy="8" rx="76" ry="14" fill={pal.ink} opacity={0.32} />

      {/* Far-Side Legs (Shaded for Depth) */}
      <g fill={`url(#horseFar-${uid})`} stroke={pal.ink} strokeWidth={1.6} strokeLinejoin="round">
        {/* Hind Far Leg */}
        <path d="M -46 -38 C -50 -20 -55 -8 -52 5 L -44 6 C -44 -8 -40 -22 -36 -36 Z" />
        <ellipse cx="-48" cy="6" rx="6" ry="3" fill="#09090b" />
        {/* Fore Far Leg */}
        <path d="M 38 -32 C 36 -16 34 -4 36 5 L 43 6 C 44 -4 45 -18 48 -30 Z" />
        <ellipse cx="40" cy="6" rx="6" ry="3" fill="#09090b" />
      </g>

      {/* Main Horse Torso, Neck & Head */}
      <g transform={`translate(0 ${breathe * 0.35})`}>
        {/* Flowing Multi-Strand Tail */}
        <path
          d={`M -54 -38 C ${-74 + tailSway} -22 ${-82 + tailSway * 1.4} 8 ${-64 + tailSway} 26 C ${-66 + tailSway} 10 ${-64 + tailSway * 0.8} -12 -48 -34 Z`}
          fill="#1c1917"
          stroke={pal.ink}
          strokeWidth={1.2}
        />

        {/* Continuous Sculpted Torso & Near Legs */}
        <path
          d="M -54 -38
             C -58 -62 -42 -74 -18 -70
             C 8 -66 28 -66 48 -52
             C 62 -40 66 -26 58 -14
             C 52 -6 50 0 50 7 L 57 7 C 56 -6 56 -18 56 -24
             C 46 -18 42 -6 44 6 L 51 7 C 44 7 42 -6 38 -16
             C 14 -12 -14 -12 -28 -18
             C -32 -8 -34 0 -32 7 L -25 7 C -26 -6 -22 -20 -18 -28
             C -34 -24 -48 -24 -54 -38 Z"
          fill={`url(#horseCoat-${uid})`}
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <ellipse cx="-30" cy="7" rx="6" ry="3" fill="#09090b" />
        <ellipse cx="51" cy="7" rx="6" ry="3" fill="#09090b" />

        {/* Embroidered Crimson & Gold Saddlecloth */}
        <path
          d="M -20 -68 C -6 -73 14 -72 26 -58 L 24 -22 C 6 -17 -10 -18 -22 -24 Z"
          fill={pal.terracotta}
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path d="M -20 -26 Q 2 -21 23 -25" fill="none" stroke={pal.saffronLight} strokeWidth={2.6} />
        <line x1="-10" y1="-21" x2="14" y2="-21" stroke={pal.saffron} strokeWidth={2.5} />

        {/* Arched Muscular Neck & Noble Head */}
        <g transform={`translate(44, -46) rotate(${headNod * 0.4})`}>
          {/* Arched Neck */}
          <path
            d="M -6 10 C 6 -16 18 -46 24 -78 C 18 -90 28 -98 40 -92 C 46 -78 38 -46 26 -20 C 18 4 6 14 -6 10 Z"
            fill={`url(#horseCoat-${uid})`}
            stroke={pal.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          {/* Flowing Wind-Tossed Mane */}
          <path
            d="M 22 -80 Q 10 -56 4 -28 Q 12 -44 18 -60 Q 8 -38 -2 -12 Q 8 -26 16 -44 Z"
            fill="#1c1917"
          />

          {/* Sculpted Arabian Head */}
          <path
            d="M 26 -90 C 34 -100 50 -98 60 -88 C 66 -80 60 -72 48 -72 L 32 -76 Z"
            fill={`url(#horseCoat-${uid})`}
            stroke={pal.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Alert Pricked Ears */}
          <polygon points="32,-93 30,-106 37,-97" fill="#292524" stroke={pal.ink} strokeWidth={1.4} />
          <polygon points="38,-95 39,-105 43,-96" fill="#44403c" stroke={pal.ink} strokeWidth={1.2} />

          {/* Leather Bridle & Brass Bit */}
          <path d="M 36 -90 L 53 -82 L 44 -73" fill="none" stroke={pal.saffron} strokeWidth={1.6} />
          <circle cx="53" cy="-79" r="2.2" fill={pal.saffronLight} />

          {/* Muzzle & Intelligent Eye */}
          <ellipse cx="58" cy="-82" rx="5" ry="4" fill="#292524" />
          <ellipse cx="42" cy="-87" rx="2.2" ry="1.6" fill="#09090b" />
          <circle cx="42.8" cy="-87.6" r="0.7" fill="#ffffff" />
        </g>
      </g>
    </g>
  );
};
