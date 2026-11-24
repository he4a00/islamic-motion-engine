import React, { useId } from "react";
import type { Palette } from "../palette";

export type PropProps = {
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  t?: number;
  flip?: boolean;
};

/**
 * Prophetic Chainmail Armor & Armory Stand (أَنِ اعْمَلْ سَابِغَاتٍ وَقَدِّرْ فِي السَّرْدِ)
 * Highly detailed coat of interlocking ring-mail suspended upon a cedar armorer's stand,
 * accompanied by a stone quenching water trough and wooden crate of raw iron ingots.
 */
export const ChainmailArmor: React.FC<PropProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  t = 0,
  flip = false,
}) => {
  const uid = useId().replace(/:/g, "");
  const shimmer = Math.sin(t * 1.8) * 0.15;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}
      style={{ filter: "drop-shadow(0 10px 20px rgba(12, 10, 9, 0.5))" }}
    >
      <defs>
        {/* Steel Ring Sheen Gradient */}
        <linearGradient id={`steel-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d6d3d1" />
          <stop offset="35%" stopColor="#78716c" />
          <stop offset="70%" stopColor="#44403c" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>

        {/* Bronze Clasp & Trim Gradient */}
        <linearGradient id={`bronze-grad-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="45%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        {/* Water Trough Surface */}
        <linearGradient id={`water-surf-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0369a1" />
        </linearGradient>
      </defs>

      {/* Ground Cast Shadows */}
      <ellipse cx="0" cy="115" rx="85" ry="18" fill="#0c0a09" opacity={0.6} />
      <ellipse cx="-110" cy="110" rx="42" ry="12" fill="#0c0a09" opacity={0.5} />
      <ellipse cx="105" cy="110" rx="36" ry="10" fill="#0c0a09" opacity={0.45} />

      {/* =========================================================================
          LEFT ASSET: Hewn Stone Quenching Basin with Water Reflections
         ========================================================================= */}
      <g transform="translate(-110, 75)">
        {/* Stone Basin Body */}
        <path
          d="M -38 0 L 38 0 L 30 36 L -30 36 Z"
          fill="#292524"
          stroke="#44403c"
          strokeWidth={2}
        />
        <rect
          x="-42"
          y="-6"
          width="84"
          height="10"
          rx="2"
          fill="#383431"
          stroke="#57534e"
          strokeWidth={1.8}
        />
        {/* Water Surface with Ripples */}
        <ellipse cx="0" cy="-1" rx="34" ry="6" fill={`url(#water-surf-${uid})`} opacity={0.88} />
        <ellipse
          cx={Math.sin(t * 3) * 6}
          cy="-1"
          rx="18"
          ry="3"
          fill="#e0f2fe"
          opacity={0.6 + shimmer}
        />
        {/* Quenching Steam Wisps */}
        <path
          d={`M -8 -8 Q -16 ${-25 + Math.sin(t * 2) * 4} -10 -40`}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={1.6}
          strokeLinecap="round"
          opacity={0.45}
        />
        <path
          d={`M 10 -6 Q 18 ${-22 + Math.cos(t * 2.2) * 5} 12 -38`}
          fill="none"
          stroke="#f1f5f9"
          strokeWidth={1.4}
          strokeLinecap="round"
          opacity={0.4}
        />
      </g>

      {/* =========================================================================
          RIGHT ASSET: Wicker/Cedar Ingot Crate with Raw Iron Bars
         ========================================================================= */}
      <g transform="translate(105, 82)">
        {/* Wooden Slat Crate */}
        <rect x="-28" y="0" width="56" height="30" rx="2" fill="#451a03" stroke="#291202" strokeWidth={1.8} />
        <line x1="-28" y1="10" x2="28" y2="10" stroke="#78350f" strokeWidth={1.5} />
        <line x1="-28" y1="20" x2="28" y2="20" stroke="#78350f" strokeWidth={1.5} />
        <line x1="-10" y1="0" x2="-10" y2="30" stroke="#291202" strokeWidth={1.5} />
        <line x1="10" y1="0" x2="10" y2="30" stroke="#291202" strokeWidth={1.5} />

        {/* Stacked Raw Iron Ingots */}
        <polygon points="-22,0 -4,-12 18,-12 0,0" fill="#292524" stroke="#57534e" strokeWidth={1.2} />
        <rect x="-22" y="0" width="22" height="6" fill="#1c1917" stroke="#44403c" strokeWidth={1} />
        <polygon points="-12,-6 6,-18 28,-18 10,-6" fill="#44403c" stroke="#78716c" strokeWidth={1.2} />
        <polygon points="-4,-2 14,-14 36,-14 18,-2" fill="#383431" stroke="#57534e" strokeWidth={1.2} />
      </g>

      {/* =========================================================================
          CENTER ASSET: Cedarwood Armorer's Stand (Trestle Base & Crossbar)
         ========================================================================= */}
      {/* Trestle Base Legs */}
      <path
        d="M -48 114 L 0 98 L 48 114 L 38 118 L 0 102 L -38 118 Z"
        fill="#291202"
        stroke="#1a0a01"
        strokeWidth={1.5}
      />
      <polygon
        points="-28,102 0,84 28,102 0,94"
        fill="#451a03"
        stroke="#291202"
        strokeWidth={1.2}
      />

      {/* Vertical Cedar Spine Post */}
      <rect
        x="-7"
        y="-88"
        width="14"
        height="186"
        fill="#451a03"
        stroke="#291202"
        strokeWidth={2}
      />
      <line x1="-2" y1="-80" x2="-2" y2="90" stroke="#78350f" strokeWidth={1.5} />

      {/* Crossbar Shoulder Spar */}
      <rect
        x="-62"
        y="-86"
        width="124"
        height="14"
        rx="3"
        fill="#542307"
        stroke="#291202"
        strokeWidth={2}
      />

      {/* Carved Neck Block Pin */}
      <polygon points="-14,-86 14,-86 8,-106 -8,-106" fill="#451a03" stroke="#291202" strokeWidth={1.8} />

      {/* =========================================================================
          THE CHAINMAIL COAT (سابغات) WITH MATHEMATICALLY PRECISE RINGS (وقدر في السرد)
         ========================================================================= */}
      <g transform="translate(0, -82)">
        {/* Dark Padded Leather Gambeson Underlayer Visible at Collar and Hems */}
        <path
          d="M -42 0 Q 0 12 42 0 L 52 88 Q 0 98 -52 88 Z"
          fill="#1c1917"
          stroke="#0c0a09"
          strokeWidth={2}
        />

        {/* Outer Hauberk Mail Silhouette */}
        <path
          d="M -56 6 C -48 -2, -22 -14, 0 -14 C 22 -14, 48 -2, 56 6 L 50 82 Q 0 92 -50 82 Z"
          fill={`url(#steel-grad-${uid})`}
          stroke="#292524"
          strokeWidth={2}
        />

        {/* Short Mail Sleeves */}
        <polygon points="-56,6 -74,28 -56,38 -44,14" fill="#44403c" stroke="#292524" strokeWidth={1.5} />
        <polygon points="56,6 74,28 56,38 44,14" fill="#44403c" stroke="#292524" strokeWidth={1.5} />

        {/* Precise Rows of Interlocking Circular Rivet Rings (قَدِّرْ فِي السَّرْدِ) */}
        {[-4, 8, 20, 32, 44, 56, 68, 80].map((ry, rowIdx) => {
          const rowCount = 9 - (rowIdx > 5 ? 1 : 0);
          const xOffset = (rowIdx % 2 === 0 ? 0 : 5);
          return (
            <g key={`mail-row-${rowIdx}`}>
              {Array.from({ length: rowCount }).map((_, rIdx) => {
                const rx = -38 + rIdx * 9.5 + xOffset;
                return (
                  <g key={`ring-${rowIdx}-${rIdx}`} transform={`translate(${rx}, ${ry})`}>
                    {/* Ring Circle Outer */}
                    <circle
                      cx="0"
                      cy="0"
                      r="4.2"
                      fill="none"
                      stroke={rowIdx % 2 === 0 ? "#a8a29e" : "#78716c"}
                      strokeWidth={1.4}
                    />
                    {/* Rivet Joint Specular Highlight */}
                    <circle cx="2" cy="-1.5" r="0.8" fill="#ffffff" opacity={0.75} />
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Reinforced Hammered Bronze Neckline Collar & Buckle Clasps */}
        <path
          d="M -22 -10 Q 0 -2 22 -10 L 18 -2 Q 0 4 -18 -2 Z"
          fill={`url(#bronze-grad-${uid})`}
          stroke="#78350f"
          strokeWidth={1.5}
        />
        {/* Leather Lacing Ties */}
        <line x1="-3" y1="-2" x2="-3" y2="16" stroke="#b45309" strokeWidth={1.5} />
        <line x1="3" y1="-2" x2="3" y2="16" stroke="#b45309" strokeWidth={1.5} />
        <line x1="-6" y1="4" x2="6" y2="4" stroke="#ca8a04" strokeWidth={1.2} />
        <line x1="-5" y1="10" x2="5" y2="10" stroke="#ca8a04" strokeWidth={1.2} />

        {/* Polished Bronze Shoulder Clasps */}
        <circle cx="-42" cy="4" r="5" fill={`url(#bronze-grad-${uid})`} stroke="#451a03" strokeWidth={1.2} />
        <circle cx="42" cy="4" r="5" fill={`url(#bronze-grad-${uid})`} stroke="#451a03" strokeWidth={1.2} />
        <circle cx="-42" cy="4" r="2" fill="#ca8a04" />
        <circle cx="42" cy="4" r="2" fill="#ca8a04" />

        {/* Split Riding Hem (Front Slit) */}
        <line x1="0" y1="62" x2="0" y2="86" stroke="#1c1917" strokeWidth={2.4} />
      </g>
    </g>
  );
};
