import React, { useId } from "react";
import { interpolateColors } from "remotion";
import type { MotionLevel, PuppetPropKind } from "../engine/story";
import { usePuppetStyle, useVisualStyle } from "../engine/styles";
import { clamp01 } from "../engine/theme";
import { computeShadowGeometry, useLight } from "./kit/LightRig";
import type { Palette } from "./palette";
import { POSES, type PuppetPose } from "./puppets/poses";
import { WARDROBE_DEFAULTS, type WardrobePreset } from "./puppets/wardrobes";
import { mulberry32 } from "./random";

const MOTION_SCALE: Record<MotionLevel, number> = {
  still: 0.08,
  calm: 0.55,
  normal: 1.0,
  lively: 1.45,
};

function criticallyDampedResponse(dtSec: number, omega: number): number {
  if (dtSec <= 0) return 0;
  return 1 - (1 + omega * dtSec) * Math.exp(-omega * dtSec);
}

export type { PuppetPose, WardrobePreset };

const mix = (a: number, b: number, f: number): number => a + (b - a) * f;

const Sleeve: React.FC<{
  side: number;
  a1: number;
  a2: number;
  a3: number;
  robe: string;
  sash: string;
  pal: Palette;
  prop?: PuppetPropKind;
  strokeScale?: number;
  suppressGloss?: boolean;
}> = ({
  side,
  a1,
  a2,
  a3,
  robe,
  sash,
  pal,
  prop,
  strokeScale = 1,
  suppressGloss = false,
}) => (
  <g transform={`translate(${side * 25} -156) rotate(${a1})`}>
    {/* Seamless shoulder cap (unstroked fill blends upper arm into torso) */}
    <circle cx="3" cy="2" r="8" fill={robe} />
    <path
      d="M-8 0 C-14 16 -14 34 -8 50 L14 46 C9 32 9 14 12 0 Z"
      fill={robe}
      stroke={pal.ink}
      strokeWidth={2.4 * strokeScale}
      strokeLinejoin="round"
    />
    {!suppressGloss && (
      <path
        d="M-5 8 C-9 22 -9 34 -5 44"
        fill="none"
        stroke="#ffffff"
        strokeWidth={2.4}
        opacity={0.14}
        strokeLinecap="round"
      />
    )}
    <g transform={`translate(3 46) rotate(${a2})`}>
      <circle cx="0" cy="0" r="7" fill={robe} />
      <path
        d="M-9 0 C-12 14 -10 28 -6 40 L11 38 C9 26 9 12 11 0 Z"
        fill={robe}
        stroke={pal.ink}
        strokeWidth={2.3 * strokeScale}
        strokeLinejoin="round"
      />
      <g transform={`translate(2 38) rotate(${a3})`}>
        <path
          d="M-10 0 L12 0 L9 13 Q1 18 -7 13 Z"
          fill={robe}
          stroke={pal.ink}
          strokeWidth={2.1 * strokeScale}
          strokeLinejoin="round"
        />
        <path d="M-9 8 L11 8" stroke={sash} strokeWidth={2.4} strokeLinecap="round" />

        {/* Handheld Props attached to the forward wrist/hand */}
        {side === 1 && prop === "staff" && (
          <g transform="translate(0, 8) rotate(-10)">
            <ellipse cx="0" cy="120" rx="6" ry="2" fill={pal.ink} opacity={0.35} />
            <line x1="0" y1="-140" x2="0" y2="120" stroke="#542b10" strokeWidth={5} strokeLinecap="round" />
            <line x1="0" y1="-140" x2="0" y2="120" stroke="#9a5b28" strokeWidth={2.4} strokeLinecap="round" />
            <path
              d="M 0 -140 C 0 -155 12 -164 20 -155 C 26 -147 22 -135 12 -138"
              stroke="#542b10"
              strokeWidth={5}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <path
              d="M 0 -140 C 0 -155 12 -164 20 -155 C 26 -147 22 -135 12 -138"
              stroke="#9a5b28"
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <line x1="-3.5" y1="-30" x2="3.5" y2="-30" stroke="#fbbf24" strokeWidth={2.8} />
            <line x1="-3.5" y1="-90" x2="3.5" y2="-90" stroke="#fbbf24" strokeWidth={2.8} />
          </g>
        )}

        {side === 1 && prop === "sceptre" && (
          <g transform="translate(0, 6) rotate(-15)">
            <line x1="0" y1="-75" x2="0" y2="55" stroke="#fbbf24" strokeWidth={4.5} strokeLinecap="round" />
            <line x1="0" y1="-75" x2="0" y2="55" stroke="#d97706" strokeWidth={2} strokeLinecap="round" />
            <path d="M 0 55 L -6 68 M 0 55 L 6 68" stroke="#fbbf24" strokeWidth={3} strokeLinecap="round" />
            <g transform="translate(0, -75)">
              <path
                d="M 0 0 C -6 -12 -2 -24 8 -28 C 14 -30 18 -24 12 -16 C 8 -10 2 -4 0 0"
                fill="#fbbf24"
                stroke="#b45309"
                strokeWidth={2}
              />
              <circle cx="8" cy="-22" r="1.8" fill="#78350f" />
              <line x1="-3" y1="8" x2="3" y2="8" stroke="#0284c7" strokeWidth={3} />
            </g>
          </g>
        )}

        {side === 1 && prop === "spear" && (
          <g transform="translate(0, 6) rotate(-12)">
            <line x1="0" y1="-115" x2="0" y2="95" stroke="#78350f" strokeWidth={4} strokeLinecap="round" />
            <g transform="translate(0, -115)">
              <polygon points="0,-42 -8,0 8,0" fill="#f59e0b" stroke="#78350f" strokeWidth={2} />
              <line x1="0" y1="-40" x2="0" y2="0" stroke="#fef08a" strokeWidth={1.5} />
              <rect x="-4" y="0" width="8" height="10" fill="#d97706" stroke="#78350f" strokeWidth={1.5} />
            </g>
          </g>
        )}

        {side === 1 && prop === "scroll" && (
          <g transform="translate(4, 4) rotate(25)">
            <rect x="-8" y="-22" width="16" height="44" rx="4" fill="#fef3c7" stroke="#78350f" strokeWidth={2} />
            <line x1="-5" y1="-12" x2="5" y2="-12" stroke="#92400e" strokeWidth={1.5} />
            <line x1="-5" y1="-4" x2="5" y2="-4" stroke="#92400e" strokeWidth={1.5} />
            <line x1="-5" y1="4" x2="5" y2="4" stroke="#92400e" strokeWidth={1.5} />
            <line x1="-5" y1="12" x2="5" y2="12" stroke="#92400e" strokeWidth={1.5} />
            <rect x="-9" y="-1" width="18" height="3" fill="#dc2626" />
          </g>
        )}

        {side === 1 && prop === "chisel" && (
          <g transform="translate(4, 8) rotate(30)">
            <rect x="-4" y="-20" width="8" height="34" rx="1.5" fill="#78716c" stroke="#292524" strokeWidth={1.5} />
            <polygon points="-4,14 4,14 0,24" fill="#e7e5e4" stroke="#292524" strokeWidth={1.2} />
            <line x1="0" y1="-18" x2="0" y2="12" stroke="#a8a29e" strokeWidth={1.2} />
          </g>
        )}

        {side === 1 && prop === "tongs" && (
          <g transform="translate(2, 6) rotate(22)">
            <path d="M -5 -32 L -2 24 M 5 -32 L 2 24" stroke="#1c1917" strokeWidth={3} strokeLinecap="round" />
            <circle cx="0" cy="4" r="2.8" fill="#ca8a04" />
            {/* Pliable glowing iron mail ring gripped in armorer's tongs (وقدر في السرد) */}
            <circle cx="0" cy="24" r="6" fill="none" stroke="#f59e0b" strokeWidth={2.2} />
            <circle cx="1.5" cy="22.5" r="1.2" fill="#ffffff" />
          </g>
        )}

        {side === 1 && prop === "hammer" && (
          <g transform="translate(4, 6) rotate(-22)">
            <line x1="0" y1="-30" x2="0" y2="34" stroke="#78350f" strokeWidth={4.2} strokeLinecap="round" />
            <rect x="-11" y="-36" width="22" height="12" rx="2" fill="#44403c" stroke="#1c1917" strokeWidth={1.8} />
            <rect x="-9" y="-34" width="18" height="3" fill="#78716c" />
          </g>
        )}

        {side === 1 && prop === "lantern" && (
          <g transform="translate(4, 14)">
            <circle cx="0" cy="24" r="26" fill={pal.saffronLight} opacity={0.38} />
            <line x1="0" y1="-4" x2="0" y2="10" stroke={pal.ink} strokeWidth={2.2} />
            <path d="M -8 10 L 8 10 L 11 32 L -11 32 Z" fill={pal.saffronLight} stroke={pal.ink} strokeWidth={1.8} />
            <rect x="-9" y="8" width="18" height="4" rx="1.5" fill={pal.saffron} stroke={pal.ink} strokeWidth={1.4} />
            <rect x="-11" y="31" width="22" height="4" rx="1.5" fill={pal.saffron} stroke={pal.ink} strokeWidth={1.4} />
            <circle cx="0" cy="22" r="3.5" fill={pal.cream} />
          </g>
        )}

        {side === 1 && prop === "mushaf" && (
          <g transform="translate(2, 2) rotate(14)">
            <rect x="-15" y="-12" width="30" height="22" rx="2.5" fill={pal.saffron} stroke={pal.ink} strokeWidth={1.8} />
            <rect x="-12" y="-10" width="11" height="18" fill={pal.cream} stroke={pal.inkSoft} strokeWidth={1} />
            <rect x="1" y="-10" width="11" height="18" fill={pal.cream} stroke={pal.inkSoft} strokeWidth={1} />
            <line x1="-10" y1="-5" x2="-3" y2="-5" stroke={pal.inkSoft} strokeWidth={1.2} />
            <line x1="3" y1="-5" x2="10" y2="-5" stroke={pal.inkSoft} strokeWidth={1.2} />
          </g>
        )}

        {side === 1 && prop === "waterskin" && (
          <g transform="translate(4, 10) rotate(12)">
            <path
              d="M -6 -10 L 6 -10 L 12 6 C 14 20, 6 28, -2 28 C -10 28, -14 18, -10 4 Z"
              fill={pal.wood}
              stroke={pal.ink}
              strokeWidth={1.8}
            />
            <line x1="-4" y1="-6" x2="4" y2="-6" stroke={pal.saffron} strokeWidth={2.2} />
          </g>
        )}

        {side === 1 && prop === "crook" && (
          <g transform="translate(0, 8) rotate(-8)">
            <line x1="0" y1="-88" x2="0" y2="115" stroke={pal.wood} strokeWidth={4.5} strokeLinecap="round" />
            <path
              d="M 0 -88 C 0 -106, 20 -106, 20 -88 C 20 -78, 12 -74, 8 -78"
              fill="none"
              stroke={pal.wood}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          </g>
        )}

        {side === 1 && prop === "oliveBranch" && (
          <g transform="translate(4, 4) rotate(-26)">
            <path d="M 0 12 Q 2 -14 8 -38" fill="none" stroke={pal.wood} strokeWidth={2.6} strokeLinecap="round" />
            <ellipse cx="-5" cy="-10" rx="6" ry="3" transform="rotate(-24 -5 -10)" fill={pal.oliveLight} stroke={pal.ink} strokeWidth={1} />
            <ellipse cx="10" cy="-18" rx="6" ry="3" transform="rotate(24 10 -18)" fill={pal.olive} stroke={pal.ink} strokeWidth={1} />
            <ellipse cx="-2" cy="-28" rx="6" ry="3" transform="rotate(-18 -2 -28)" fill={pal.oliveLight} stroke={pal.ink} strokeWidth={1} />
            <circle cx="8" cy="-36" r="3" fill={pal.olive} stroke={pal.ink} strokeWidth={1} />
          </g>
        )}
      </g>
    </g>
  </g>
);


export const AngelWings: React.FC<{
  pal: Palette;
  uid: string;
  t: number;
  offsetY?: number;
}> = ({ pal, uid, t, offsetY = 0 }) => {
  const visualStyle = useVisualStyle();
  const flap = Math.sin(t * 2.8) * 3.6;
  const breatheWing = Math.cos(t * 1.6) * 1.8;
  const wingY = 0 + offsetY; // Anchored directly on the back / shoulder blades

  // Single realistic feathered wing (left side)
  const renderWingHalf = (side: 1 | -1) => {
    const angle = side === -1 ? (-flap + breatheWing) : (flap - breatheWing);
    return (
      <g transform={`translate(${side * 18} ${wingY}) scale(${side} 1) rotate(${angle})`}>
        {/* Soft celestial feather aura */}
        <ellipse cx="-70" cy="-110" rx="80" ry="95" fill="#ffffff" opacity={0.18} />

        {/* PRIMARY FLIGHT FEATHERS (Bottom to Top, long curved overlapping quills) */}
        {/* Primary 7 */}
        <path
          d="M -25 -86 C -44 -90 -68 -92 -92 -82 C -98 -80 -97 -74 -92 -70 C -80 -62 -60 -56 -40 -54 Z"
          fill="#f8fafc"
          stroke={pal.ink}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path d="M -34 -85 C -55 -87 -74 -85 -92 -82" stroke="#fde047" strokeWidth={1.2} opacity={0.6} fill="none" />

        {/* Primary 6 */}
        <path
          d="M -28 -94 C -50 -100 -78 -108 -108 -104 C -115 -103 -114 -96 -108 -91 C -94 -80 -70 -72 -46 -68 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path d="M -38 -95 C -64 -100 -86 -103 -108 -104" stroke="#fde047" strokeWidth={1.2} opacity={0.6} fill="none" />

        {/* Primary 5 */}
        <path
          d="M -30 -102 C -55 -112 -88 -125 -120 -128 C -128 -129 -127 -121 -120 -115 C -105 -100 -76 -88 -50 -82 Z"
          fill="#f8fafc"
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path d="M -42 -106 C -72 -116 -98 -123 -120 -128" stroke="#fde047" strokeWidth={1.3} opacity={0.65} fill="none" />

        {/* Primary 4 */}
        <path
          d="M -30 -110 C -58 -125 -95 -145 -130 -155 C -138 -158 -138 -150 -130 -142 C -114 -124 -80 -108 -52 -98 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path d="M -42 -118 C -76 -134 -106 -146 -130 -155" stroke="#fde047" strokeWidth={1.3} opacity={0.7} fill="none" />

        {/* Primary 3 */}
        <path
          d="M -28 -118 C -58 -138 -98 -165 -136 -185 C -144 -190 -144 -182 -136 -172 C -120 -150 -82 -125 -52 -110 Z"
          fill="#f8fafc"
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path d="M -42 -128 C -78 -150 -110 -172 -136 -185" stroke="#fde047" strokeWidth={1.3} opacity={0.7} fill="none" />

        {/* Primary 2 */}
        <path
          d="M -25 -125 C -55 -150 -95 -185 -138 -215 C -146 -222 -147 -214 -140 -204 C -122 -178 -82 -142 -50 -122 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <path d="M -40 -138 C -78 -168 -112 -198 -139 -216" stroke="#fde047" strokeWidth={1.4} opacity={0.75} fill="none" />

        {/* Primary 1 (Longest Top Outer Feather) */}
        <path
          d="M -20 -130 C -50 -160 -90 -205 -135 -245 C -145 -254 -148 -246 -140 -234 C -120 -204 -80 -160 -45 -135 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <path d="M -35 -145 C -75 -185 -110 -220 -138 -246" stroke="#fde047" strokeWidth={1.5} opacity={0.8} fill="none" />

        {/* SECONDARY FLIGHT FEATHERS (Lower trailing edge) */}
        <path
          d="M -22 -78 C -38 -80 -56 -78 -76 -65 C -82 -61 -80 -56 -74 -54 C -64 -48 -48 -44 -34 -42 Z"
          fill="#f1f5f9"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -20 -70 C -34 -70 -48 -66 -62 -52 C -67 -48 -65 -43 -60 -42 C -50 -38 -38 -34 -28 -32 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -18 -62 C -30 -60 -40 -54 -50 -40 C -54 -36 -52 -32 -48 -31 C -40 -28 -30 -24 -22 -22 Z"
          fill="#f1f5f9"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -16 -54 C -26 -50 -34 -44 -40 -30 C -44 -26 -41 -22 -37 -21 C -30 -18 -22 -16 -16 -14 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />

        {/* GREATER COVERT FEATHERS (Mid-tier rounded overlapping scalloped feathers) */}
        <path
          d="M -10 -115 C -25 -130 -50 -150 -75 -165 C -80 -168 -84 -164 -80 -158 C -68 -140 -48 -118 -25 -105 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -12 -105 C -25 -118 -48 -135 -70 -146 C -75 -148 -78 -144 -74 -138 C -62 -122 -44 -104 -25 -92 Z"
          fill="#f8fafc"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -14 -95 C -25 -105 -44 -118 -64 -125 C -68 -126 -70 -122 -66 -117 C -56 -104 -38 -88 -22 -78 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -14 -85 C -22 -92 -38 -100 -54 -104 C -58 -105 -59 -101 -56 -96 C -48 -85 -32 -74 -18 -66 Z"
          fill="#f8fafc"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />

        {/* LESSER COVERT FEATHERS (Soft downy shoulder base) */}
        <path
          d="M -8 -130 C -18 -145 -35 -155 -50 -158 C -56 -159 -58 -154 -54 -148 C -44 -135 -30 -120 -15 -110 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -6 -120 C -15 -132 -28 -140 -40 -140 C -45 -140 -46 -135 -42 -130 C -34 -118 -22 -106 -12 -98 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -4 -105 C -12 -116 -24 -122 -34 -120 C -38 -120 -39 -116 -36 -112 C -28 -102 -18 -92 -8 -86 Z"
          fill="#f8fafc"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </g>
    );
  };

  return (
    <g filter={`url(#wing-glow-${uid})`}>
      <defs>
        <filter id={`wing-glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="10"
            floodColor={visualStyle.ink.noorHaloTint}
            floodOpacity="0.45"
          />
        </filter>
      </defs>
      {/* Divine Celestial Halo behind the feathered wings */}
      <ellipse
        cx="0"
        cy={-140 + offsetY}
        rx="135"
        ry="90"
        fill={`url(#prophet-bloom-${uid})`}
        opacity={0.5 + Math.sin(t * 2.2) * 0.12}
      />
      {renderWingHalf(-1)}
      {renderWingHalf(1)}
    </g>
  );
};

export const ProstratingAngelWings: React.FC<{
  pal: Palette;
  uid: string;
  t: number;
}> = ({ pal, uid, t }) => {
  const visualStyle = useVisualStyle();
  const breathe = Math.sin(t * 1.8) * 1.5;
  const flap = Math.sin(t * 2.2) * 2.5;

  const renderWingSide = (side: 1 | -1) => {
    return (
      <g transform={`translate(${side * 24} ${-76 - breathe * 0.4}) scale(${side} 1) rotate(${side * flap})`}>
        {/* Soft golden feather bloom */}
        <ellipse cx="-75" cy="25" rx="60" ry="35" fill="#fef08a" opacity={0.25} />

        {/* Primary Flight Feathers - Sweeping gracefully down along prostrator's flank to the rug */}
        <path
          d="M -12 0 C -45 12 -92 28 -140 45 C -148 48 -147 41 -140 35 C -102 14 -55 -4 -16 -12 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path d="M -26 0 C -70 14 -112 30 -140 42" stroke="#fde047" strokeWidth={1.3} opacity={0.7} fill="none" />

        <path
          d="M -16 6 C -50 22 -95 44 -136 62 C -144 65 -142 58 -135 52 C -98 28 -55 8 -20 -2 Z"
          fill="#f8fafc"
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path d="M -30 8 C -74 26 -112 45 -136 58" stroke="#fde047" strokeWidth={1.3} opacity={0.7} fill="none" />

        <path
          d="M -18 14 C -50 34 -90 60 -126 80 C -133 84 -131 77 -124 71 C -90 46 -52 20 -22 8 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path d="M -32 18 C -70 40 -104 62 -124 76" stroke="#fde047" strokeWidth={1.3} opacity={0.65} fill="none" />

        <path
          d="M -18 22 C -46 44 -80 74 -112 96 C -118 101 -116 94 -110 88 C -80 62 -48 34 -20 18 Z"
          fill="#f1f5f9"
          stroke={pal.ink}
          strokeWidth={2}
          strokeLinejoin="round"
        />
        <path d="M -30 30 C -62 54 -92 78 -110 92" stroke="#fde047" strokeWidth={1.2} opacity={0.6} fill="none" />

        {/* Covert Feathers (Layering over the wing shoulder) */}
        <path
          d="M -8 -8 C -34 -14 -68 -12 -96 -2 C -102 0 -101 6 -94 8 C -68 6 -38 2 -10 4 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -10 -2 C -34 2 -64 10 -88 22 C -93 24 -92 28 -86 28 C -62 18 -38 10 -12 8 Z"
          fill="#f8fafc"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M -12 4 C -32 10 -54 22 -72 36 C -77 39 -75 43 -69 43 C -50 30 -30 18 -12 14 Z"
          fill="#ffffff"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />

        {/* Wing base shoulder joint */}
        <ellipse cx="-12" cy="6" rx="16" ry="11" fill="#ffffff" stroke={pal.ink} strokeWidth={2} />
      </g>
    );
  };

  return (
    <g filter={`url(#pwing-glow-${uid})`}>
      <defs>
        <filter id={`pwing-glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="8"
            floodColor={visualStyle.ink.noorHaloTint}
            floodOpacity="0.45"
          />
        </filter>
      </defs>
      <ellipse cx="0" cy="-60" rx="95" ry="45" fill={visualStyle.ink.noorCoreTint} opacity={0.28} />
      {renderWingSide(-1)}
      {renderWingSide(1)}
    </g>
  );
};

type Props = {
  pal: Palette;
  x: number;
  y: number;
  scale: number;
  robe?: string;
  sash?: string;
  wrap?: string;
  wardrobe?: WardrobePreset;
  skin?: string;
  pose: PuppetPose;
  prevPose: PuppetPose;
  blend: number;
  flip?: boolean;
  turnScaleX?: number;
  visible?: number;
  t: number;
  walking?: number;
  talking?: number;
  headwear?: "hood" | "turban" | "hijab" | "kufi" | "nemes";
  faceLight?: boolean;
  kneelAmount?: number;
  wings?: boolean;
  dustFace?: boolean;
  holdingBaby?: boolean;
  isIblis?: boolean;
  floating?: boolean;
  prop?: PuppetPropKind;
  isPharaoh?: boolean;
  isNimrod?: boolean;
  isBilqis?: boolean;
  isHoopoe?: boolean;
  isJibreel?: boolean;
  isProphetMuhammad?: boolean;
  fullBodyLight?: boolean;
  noRug?: boolean;
  facing?: "camera" | "front" | "side" | "threeQuarter" | "back";
  orientation?: "camera" | "front" | "side" | "threeQuarter" | "back";
  direction?: "camera" | "front" | "side" | "threeQuarter" | "back";
  archetype?:
    | "default"
    | "shepherd"
    | "monarch"
    | "merchant"
    | "elder"
    | "child"
    | "ancientNoble"
    | "laborer"
    | "elderlyCitizen"
    | "youth"
    | "jinnArtisan";
  isJinn?: boolean;
  accent?: string;
  turban?: string;
  facialHair?: string;
  beardColor?: string;
  actorSeed?: number;
  frame?: number;
  fps?: number;
  framesSinceBeatStart?: number;
  motion?: MotionLevel;
  headTurnDir?: number;
  headTurnWeight?: number;
};



const CradlingBabyArms: React.FC<{
  robe: string;
  sash: string;
  pal: Palette;
  skin: string;
  shade: string;
  t: number;
}> = ({ robe, sash: _sash, pal, skin, shade: _shade, t }) => {
  const rock = Math.sin(t * 2.2) * 2.2;
  const breathe = Math.sin(t * 1.6) * 1.2;

  return (
    <g transform={`translate(0 ${breathe * 0.5})`}>
      {/* Soft warm nursery aura around mother's chest and baby */}
      <circle cx={4} cy={-130} r={34} fill="#fef08a" opacity={0.28} />

      {/* Mother's right arm (draped across supporting bottom of baby) */}
      <g transform="translate(25 -156)">
        <path
          d="M-6 2 C-4 20 -10 38 -18 52 L-34 46 C-26 34 -22 18 -18 0 Z"
          fill={robe}
          stroke={pal.ink}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <circle cx={-12} cy={6} r={8.5} fill={robe} stroke={pal.ink} strokeWidth={2.8} />
      </g>

      {/* Mother's left arm (curving down to cradle baby's head/back) */}
      <g transform="translate(-25 -156)">
        <path
          d="M6 2 C4 20 10 38 18 52 L34 46 C26 34 22 18 18 0 Z"
          fill={robe}
          stroke={pal.ink}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <circle cx={12} cy={6} r={8.5} fill={robe} stroke={pal.ink} strokeWidth={2.8} />
      </g>

      {/* Swaddled Infant Bundle */}
      <g transform={`translate(2 ${-130 + rock * 0.4}) rotate(${rock} 2 -130)`}>
        {/* Soft shadow under baby */}
        <ellipse cx={2} cy={16} rx={22} ry={7} fill={pal.ink} opacity={0.25} />

        {/* Swaddle Blanket Body */}
        <path
          d="M -16 -6 C -24 8 -18 28 0 30 C 18 28 24 8 16 -6 C 12 -14 -12 -14 -16 -6 Z"
          fill="#fffdf5"
          stroke={pal.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />

        {/* Diagonal swaddling wrap bands */}
        <path
          d="M -15 2 Q 0 10 15 2"
          fill="none"
          stroke="#ddb892"
          strokeWidth={3.2}
          strokeLinecap="round"
        />
        <path
          d="M -13 14 Q 0 22 13 14"
          fill="none"
          stroke="#ddb892"
          strokeWidth={3.2}
          strokeLinecap="round"
        />
        <path
          d="M -8 24 Q 0 28 8 24"
          fill="none"
          stroke="#ddb892"
          strokeWidth={2.8}
          strokeLinecap="round"
        />

        {/* Baby's Head */}
        <ellipse
          cx={0}
          cy={-14}
          rx={10.5}
          ry={11.5}
          fill="#faeedd"
          stroke={pal.ink}
          strokeWidth={2.8}
        />

        {/* Baby's Bonnet / Cap */}
        <path
          d="M -9 -14 C -10 -26 10 -26 9 -14 Z"
          fill="#fdf0d5"
          stroke={pal.ink}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <path
          d="M -8 -13 Q 0 -17 8 -13"
          fill="none"
          stroke="#e0a96d"
          strokeWidth={2}
          strokeLinecap="round"
        />

        {/* Sweet Sleeping Face */}
        {/* Closed Left Eye */}
        <path
          d="M -5 -12 Q -3 -10 -1 -12"
          fill="none"
          stroke={pal.ink}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
        {/* Closed Right Eye */}
        <path
          d="M 1 -12 Q 3 -10 5 -12"
          fill="none"
          stroke={pal.ink}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
        {/* Rosy cheeks */}
        <circle cx={-4} cy={-8} r={2.2} fill="#fca5a5" opacity={0.5} />
        <circle cx={4} cy={-8} r={2.2} fill="#fca5a5" opacity={0.5} />

        {/* Tiny baby fist resting on edge of swaddle */}
        <circle cx={-6} cy={-1} r={3} fill="#faeedd" stroke={pal.ink} strokeWidth={1.8} />

        {/* Mother's gentle hands holding the baby */}
        {/* Left hand under baby's back */}
        <ellipse cx={-12} cy={8} rx={6} ry={4.5} fill={skin} stroke={pal.ink} strokeWidth={2.2} />
        {/* Right hand cupping baby's feet */}
        <ellipse cx={12} cy={14} rx={6} ry={4.5} fill={skin} stroke={pal.ink} strokeWidth={2.2} />
      </g>
    </g>
  );
};

const FoldedPrayerArms: React.FC<{
  robe: string;
  sash: string;
  pal: Palette;
  skin: string;
  shade: string;
  idle?: number;
}> = ({ robe, sash, pal, skin, shade, idle = 0 }) => (
  <g transform={`translate(0 ${idle * 0.4})`}>
    <path
      d="M -25 -156 C -34 -144 -35 -128 -30 -114 C -26 -106 -18 -106 -12 -112 C -18 -124 -20 -138 -20 -156 Z"
      fill={robe}
      stroke={pal.ink}
      strokeWidth={3.4}
      strokeLinejoin="round"
    />
    <path
      d="M -30 -114 C -28 -106 -20 -105 -12 -106 L 16 -107 C 22 -107 24 -115 20 -119 L -14 -122 C -24 -122 -28 -118 -30 -114 Z"
      fill={robe}
      stroke={pal.ink}
      strokeWidth={3.2}
      strokeLinejoin="round"
    />
    <path d="M 12 -107 L 18 -119" stroke={sash} strokeWidth={3} strokeLinecap="round" />
    <path
      d="M 17 -117 C 22 -117 24 -113 20 -109 L 16 -108"
      fill={skin}
      stroke={pal.ink}
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path
      d="M 25 -156 C 34 -144 35 -128 30 -114 C 26 -106 18 -106 12 -112 C 18 -124 20 -138 20 -156 Z"
      fill={robe}
      stroke={pal.ink}
      strokeWidth={3.4}
      strokeLinejoin="round"
    />
    <path
      d="M 30 -114 C 28 -105 20 -105 12 -106 L -8 -107 C -16 -107 -18 -115 -14 -119 L 14 -122 C 24 -122 28 -118 30 -114 Z"
      fill={robe}
      stroke={pal.ink}
      strokeWidth={3.2}
      strokeLinejoin="round"
    />
    <path d="M -8 -106 L 14 -107" stroke={shade} strokeWidth={2.4} opacity={0.35} strokeLinecap="round" />
    <path d="M -8 -107 L -14 -119" stroke={sash} strokeWidth={3} strokeLinecap="round" />
    <path
      d="M -13 -117 C -8 -120 4 -120 7 -116 C 5 -110 -2 -110 -10 -108 Z"
      fill={skin}
      stroke={pal.ink}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
    <g stroke={pal.ink} strokeWidth={1.4} strokeLinecap="round">
      <path d="M -6 -117 L -5 -110" />
      <path d="M -2 -118 L -1 -110" />
      <path d="M 2 -117 L 3 -111" />
    </g>
    <path
      d="M -24 -148 C -28 -134 -25 -122 -14 -122 L 14 -120 C 25 -120 28 -134 24 -148"
      fill="none"
      stroke="#ffffff"
      strokeWidth={2.2}
      opacity={0.16}
      strokeLinecap="round"
    />
  </g>
);

const HandOnHeartArms: React.FC<{
  robe: string;
  sash: string;
  pal: Palette;
  skin: string;
  shade: string;
  idle?: number;
}> = ({ robe, sash, pal, skin, shade: _shade, idle = 0 }) => (
  <g transform={`translate(0 ${idle * 0.4})`}>
    <g transform="translate(25 -156)">
      <path
        d="M-8 0 C-14 16 -14 34 -8 50 L14 46 C9 32 9 14 12 0 Z"
        fill={robe}
        stroke={pal.ink}
        strokeWidth={3.4}
        strokeLinejoin="round"
      />
      <circle cx="3" cy="4" r="8.5" fill={robe} stroke={pal.ink} strokeWidth={2.8} />
      <g transform="translate(3 46)">
        <path
          d="M-9 0 C-12 14 -10 28 -6 40 L11 38 C9 26 9 12 11 0 Z"
          fill={robe}
          stroke={pal.ink}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <g transform="translate(2 38)">
          <path
            d="M-10 0 L12 0 L9 13 Q1 18 -7 13 Z"
            fill={robe}
            stroke={pal.ink}
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <path d="M-9 8 L11 8" stroke={sash} strokeWidth={2.6} strokeLinecap="round" />
          <path
            d="M-5 13 C-8 22 -2 27 3 26 C8 25 9 20 7 13 Z"
            fill={skin}
            stroke={pal.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </g>
      </g>
    </g>

    <path
      d="M -25 -156 C -36 -142 -38 -124 -32 -108 C -28 -98 -18 -98 -12 -106 C -18 -120 -20 -138 -20 -156 Z"
      fill={robe}
      stroke={pal.ink}
      strokeWidth={3.4}
      strokeLinejoin="round"
    />
    <path
      d="M -32 -108 C -28 -98 -20 -98 -12 -106 L 8 -120 C 14 -124 12 -134 4 -138 L -16 -128 C -26 -124 -30 -116 -32 -108 Z"
      fill={robe}
      stroke={pal.ink}
      strokeWidth={3.2}
      strokeLinejoin="round"
    />
    <path d="M 4 -122 L -2 -136" stroke={sash} strokeWidth={3.2} strokeLinecap="round" />
    <circle cx="-6" cy="-134" r="18" fill={sash} opacity={0.28} />

    <g transform="translate(-6 -134)">
      <path
        d="M 6 10 C 14 6 16 -4 11 -11 C 6 -17 -6 -18 -12 -12 C -17 -6 -14 5 -4 11 Z"
        fill={skin}
        stroke={pal.ink}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <g stroke={pal.ink} strokeWidth={1.5} strokeLinecap="round">
        <path d="M 5 2 C 7 -2 6 -8 3 -12" />
        <path d="M 1 4 C 3 -1 2 -9 -2 -14" />
        <path d="M -4 5 C -2 1 -4 -7 -8 -11" />
      </g>
    </g>
  </g>
);

const SupplicatingArms: React.FC<{
  robe: string;
  sash: string;
  pal: Palette;
  skin: string;
  shade: string;
  idle?: number;
  t: number;
}> = ({ robe, sash, pal, skin, shade: _shade, idle = 0, t }) => {
  const tremble = Math.sin(t * 7.5) * 0.6;
  const breatheArm = Math.sin(t * 2.2) * 1.2;

  return (
    <g transform={`translate(0 ${idle * 0.3 + breatheArm})`}>
      {/* Left arm: upper arm from shoulder (-25, -156) down to elbow (-28, -114) */}
      <path
        d="M -25 -156 C -35 -142 -37 -126 -30 -112 C -25 -104 -16 -104 -12 -112 C -18 -124 -20 -138 -20 -156 Z"
        fill={robe}
        stroke={pal.ink}
        strokeWidth={3.4}
        strokeLinejoin="round"
      />
      {/* Left forearm: rising inward from elbow to center cuff (-8, -126) */}
      <path
        d="M -30 -112 C -26 -104 -18 -104 -10 -110 L -4 -124 C -2 -130 -8 -134 -14 -130 L -24 -116 C -27 -114 -29 -112 -30 -112 Z"
        fill={robe}
        stroke={pal.ink}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      {/* Left wrist cuff sash band */}
      <path d="M -13 -128 L -4 -124" stroke={sash} strokeWidth={3} strokeLinecap="round" />

      {/* Right arm: upper arm from shoulder (25, -156) down to elbow (28, -114) */}
      <path
        d="M 25 -156 C 35 -142 37 -126 30 -112 C 25 -104 16 -104 12 -112 C 18 -124 20 -138 20 -156 Z"
        fill={robe}
        stroke={pal.ink}
        strokeWidth={3.4}
        strokeLinejoin="round"
      />
      {/* Right forearm: rising inward from elbow to center cuff (8, -126) */}
      <path
        d="M 30 -112 C 26 -104 18 -104 10 -110 L 4 -124 C 2 -130 8 -134 14 -130 L 24 -116 C 27 -114 29 -112 30 -112 Z"
        fill={robe}
        stroke={pal.ink}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      {/* Right wrist cuff sash band */}
      <path d="M 4 -124 L 13 -128" stroke={sash} strokeWidth={3} strokeLinecap="round" />

      {/* Hands raised cupped together in heartfelt Du'a */}
      <g transform={`translate(${tremble} ${tremble * 0.5})`}>
        {/* Soft spiritual golden aura behind cupped hands */}
        <circle cx="0" cy="-136" r="14" fill={sash} opacity={0.24} />

        {/* Left hand (cupped palm, fingers raised upward in prayer) */}
        <path
          d="M -4 -124 C -1 -128 -2 -138 -5 -144 C -9 -147 -14 -143 -13 -137 C -13 -131 -10 -126 -4 -124 Z"
          fill={skin}
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <g stroke={pal.ink} strokeWidth={1.3} strokeLinecap="round">
          <path d="M -6 -130 L -7 -141" />
          <path d="M -9 -130 L -10 -139" />
        </g>

        {/* Right hand (cupped palm, fingers raised upward in prayer) */}
        <path
          d="M 4 -124 C 1 -128 2 -138 5 -144 C 9 -147 14 -143 13 -137 C 13 -131 10 -126 4 -124 Z"
          fill={skin}
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <g stroke={pal.ink} strokeWidth={1.3} strokeLinecap="round">
          <path d="M 6 -130 L 7 -141" />
          <path d="M 9 -130 L 10 -139" />
        </g>
      </g>
    </g>
  );
};

const CelestialFaceLight: React.FC<{
  cx?: number;
  cy?: number;
  t: number;
  uid: string;
  isProphetMuhammad?: boolean;
}> = ({ cx = 0, cy = 0, t, uid, isProphetMuhammad = false }) => {
  const pulse = Math.sin(t * 2.8) * 0.08;
  const rayRotation = (t * 14) % 360;

  if (isProphetMuhammad) {
    // Supreme Prophetic Radiance for Khatam al-Anbiya Muhammad ﷺ
    return (
      <g transform={`translate(${cx} ${cy}) scale(${1 + pulse * 1.2})`}>
        {/* Deep celestial serenity aura (نور السكينة النبوية) */}
        <circle r={110} fill={`url(#prophet-bloom-${uid})`} opacity={0.65} />
        <circle r={75} fill={`url(#prophet-halo-${uid})`} opacity={0.9} />
        <circle r={48} fill={`url(#prophet-core-${uid})`} />
        {/* Blinding pure white nucleus */}
        <circle r={26} fill="#ffffff" />

        {/* 16 Serene Celestial Rays of Universal Guidance */}
        <g stroke="#ffffff" strokeWidth={2.8} opacity={0.95} strokeLinecap="round">
          {Array.from({ length: 16 }, (_, i) => {
            const angle = ((i * 22.5 + rayRotation) * Math.PI) / 180;
            const r1 = 24;
            const r2 = 62 + (i % 2 === 0 ? 28 : 12);
            return (
              <line
                key={`muhammad-ray-${i}`}
                x1={Math.cos(angle) * r1}
                y1={Math.sin(angle) * r1}
                x2={Math.cos(angle) * r2}
                y2={Math.sin(angle) * r2}
              />
            );
          })}
        </g>

        {/* Concentric Golden Star Geometry (Eight-Pointed Sacred Harmony) */}
        <g stroke="#fef08a" strokeWidth={1.8} opacity={0.8} strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => {
            const angle = ((i * 45 - rayRotation * 0.6) * Math.PI) / 180;
            const r1 = 28;
            const r2 = 82;
            return (
              <line
                key={`muhammad-gold-ray-${i}`}
                x1={Math.cos(angle) * r1}
                y1={Math.sin(angle) * r1}
                x2={Math.cos(angle) * r2}
                y2={Math.sin(angle) * r2}
              />
            );
          })}
        </g>
      </g>
    );
  }

  return (
    <g transform={`translate(${cx} ${cy}) scale(${1 + pulse})`}>
      {/* Forward-projecting divine radiance beam cone (+X) toward dialogue partner */}
      <path
        d="M 12 -22 L 98 -46 C 125 0 125 15 98 46 L 12 22 Z"
        fill={`url(#prophet-halo-${uid})`}
        opacity={0.45}
      />
      <circle r={78} fill={`url(#prophet-bloom-${uid})`} opacity={0.75} />
      <circle r={54} fill={`url(#prophet-halo-${uid})`} opacity={0.9} />
      <circle r={34} fill={`url(#prophet-core-${uid})`} />
      <circle r={20} fill="#ffffff" />
      <g stroke="#ffffff" strokeWidth={1.6} opacity={0.55} strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => {
          const angle = (i / 12) * Math.PI * 2 + t * 0.12;
          const r1 = 20;
          const r2 = 44 + (i % 2 === 0 ? 16 : 6);
          return (
            <line
              key={i}
              x1={Math.cos(angle) * r1}
              y1={Math.sin(angle) * r1}
              x2={Math.cos(angle) * r2}
              y2={Math.sin(angle) * r2}
            />
          );
        })}
      </g>
      <g stroke="#fef08a" strokeWidth={1.2} opacity={0.48} strokeLinecap="round">
        {Array.from({ length: 4 }, (_, i) => {
          const angle = (i / 4) * Math.PI * 2 + Math.PI / 4 - t * 0.08;
          const r1 = 22;
          const r2 = 64;
          return (
            <line
              key={i}
              x1={Math.cos(angle) * r1}
              y1={Math.sin(angle) * r1}
              x2={Math.cos(angle) * r2}
              y2={Math.sin(angle) * r2}
            />
          );
        })}
      </g>
    </g>
  );
};

const FaintedPuppet: React.FC<{
  pal: Palette;
  robeFill: string;
  cloakFill: string;
  skinFill: string;
  wrapFill: string;
  sashFill: string;
  shade: string;
  faceLight?: boolean;
  uid: string;
  t: number;
}> = ({
  pal,
  robeFill,
  cloakFill,
  skinFill,
  wrapFill,
  sashFill,
  shade,
  faceLight = false,
  uid,
  t,
}) => {
  const breathe = Math.sin(t * 1.2) * 1.2;

  return (
    <g>

      {/* Dropped Prophetic Wooden Staff lying fallen on the rock ground */}
      <g transform="translate(0 8)">
        <line
          x1="-85"
          y1="8"
          x2="75"
          y2="14"
          stroke="#422915"
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <line
          x1="-85"
          y1="8"
          x2="75"
          y2="14"
          stroke="#d4af37"
          strokeWidth={1.2}
          opacity={0.45}
          strokeLinecap="round"
        />
        {/* Curled crook end of staff */}
        <path
          d="M 75 14 C 82 12 85 4 80 -1"
          fill="none"
          stroke="#422915"
          strokeWidth={4}
          strokeLinecap="round"
        />
      </g>

      {/* Fallen lower body & draped tunic on ground */}
      <g transform={`translate(0 ${breathe * 0.3})`}>
        {/* Lower body draped along the floor */}
        <path
          d="M -40 -12 C -65 -16 -80 -10 -90 4 C -92 10 -75 14 -55 12 L 20 10 C 35 10 45 4 40 -4 C 30 -14 5 -12 -20 -12 Z"
          fill={robeFill}
          stroke={pal.ink}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        {/* Fold shadows */}
        <path
          d="M -65 -16 C -50 -10 -30 -10 0 -8 L 25 10 L -45 10 Z"
          fill={shade}
          opacity={0.28}
        />
        {/* Outer mantle draped over torso */}
        <path
          d="M -30 -22 C -60 -24 -75 -16 -82 0 C -70 8 -40 6 -20 2 L 15 4 C 28 4 35 -2 30 -10 C 20 -20 -5 -22 -30 -22 Z"
          fill={cloakFill}
          stroke={pal.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        {/* Sash draped loosely */}
        <path
          d="M -15 -18 Q -5 -8 5 -18"
          fill="none"
          stroke={sashFill}
          strokeWidth={7}
          strokeLinecap="round"
        />
        <path
          d="M -2 -14 Q 8 -2 18 -1"
          fill="none"
          stroke={sashFill}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      </g>

      {/* Limp arms resting slack on the ground */}
      <g>
        {/* Right arm stretched out limp */}
        <path
          d="M -20 -6 C -35 2 -45 6 -55 6"
          fill="none"
          stroke={robeFill}
          strokeWidth={14}
          strokeLinecap="round"
        />
        <path
          d="M -20 -6 C -35 2 -45 6 -55 6"
          fill="none"
          stroke={pal.ink}
          strokeWidth={3}
          strokeLinecap="round"
        />
        {/* Limp hand */}
        <ellipse cx="-58" cy="6" rx="8" ry="5" fill={skinFill} stroke={pal.ink} strokeWidth={2} />

        {/* Left arm resting across body */}
        <path
          d="M 5 -12 C 18 -4 28 2 38 6"
          fill="none"
          stroke={robeFill}
          strokeWidth={13}
          strokeLinecap="round"
        />
        <path
          d="M 5 -12 C 18 -4 28 2 38 6"
          fill="none"
          stroke={pal.ink}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
        <ellipse cx="41" cy="7" rx="7" ry="4.5" fill={skinFill} stroke={pal.ink} strokeWidth={2} />
      </g>

      {/* Head resting on the ground, enveloped in radiant prophetic light */}
      <g transform={`translate(-78, -12) translate(0 ${breathe * 0.4})`}>
        {faceLight ? (
          <g transform="scale(0.55)">
            <CelestialFaceLight cx={0} cy={0} t={t} uid={uid} isProphetMuhammad={false} />
          </g>
        ) : (
          <>
            <circle cx="0" cy="0" r="16" fill={skinFill} stroke={pal.ink} strokeWidth={2.8} />
            <path
              d="M -16 -8 C -14 -20 10 -22 18 -8 C 12 2 -4 4 -16 -8 Z"
              fill={wrapFill}
              stroke={pal.ink}
              strokeWidth={2.8}
            />
          </>
        )}
      </g>
    </g>
  );
};

export type SeatedPrayingDirection = "camera" | "front" | "side" | "threeQuarter" | "back";

const SeatedPrayingPuppet: React.FC<{
  pal: Palette;
  robeFill: string;
  cloakFill: string;
  skinFill: string;
  wrapFill: string;
  sashFill: string;
  shade: string;
  scarf: string;
  headwear: string;
  faceLight?: boolean;
  wings?: boolean;
  noRug?: boolean;
  isProphetMuhammad?: boolean;
  uid: string;
  t: number;
  facing?: SeatedPrayingDirection;
}> = ({
  pal,
  robeFill,
  cloakFill,
  skinFill,
  wrapFill,
  sashFill,
  shade,
  scarf: _scarf,
  headwear,
  faceLight = false,
  wings: _wings = false,
  noRug = false,
  isProphetMuhammad = false,
  uid,
  t,
  facing = "camera",
}) => {
  const light = useLight();
  const breathe = Math.sin(t * 1.8) * 1.5;
  const isFacingSide = facing === "side";
  const isFacing3Q = facing === "threeQuarter";
  const isFacingBack = facing === "back";
  const isFacingCamera = !isFacingSide && !isFacing3Q && !isFacingBack; // Default is camera / front-facing

  // Reusable Kufi Cap matching user reference (White skullcap with dark teal band)
  const renderKufi = (cx: number, cy: number, scaleX = 1) => (
    <g transform={`translate(${cx} ${cy}) scale(${scaleX} 1)`}>
      <path
        d="M -13 0 C -11 -18 11 -18 13 0 Z"
        fill="#ffffff"
        stroke={pal.ink}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <line x1="-5" y1="-14" x2="-5" y2="0" stroke="#cbd5e1" strokeWidth={1.2} />
      <line x1="0" y1="-15" x2="0" y2="0" stroke="#cbd5e1" strokeWidth={1.2} />
      <line x1="5" y1="-14" x2="5" y2="0" stroke="#cbd5e1" strokeWidth={1.2} />
      {/* Signature Teal / Navy Rim Band matching reference */}
      <line x1="-14" y1="0" x2="14" y2="0" stroke="#0f766e" strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );

  return (
    <g>
      {/* ============================================================== */}
      {/* DIRECTION A: FACING CAMERA (FRONT-VIEW JALSAH / TASHAHHUD DUA)  */}
      {/* ============================================================== */}
      {isFacingCamera && (
        <>
          {/* 1. Prayer Rug in Front Perspective */}
          {!noRug ? (
            <g transform="translate(0 6)">
              <polygon
                points={`${-86 + light.castX * 4},24 ${86 + light.castX * 4},24 ${72 + light.castX * 4},-30 ${-72 + light.castX * 4},-30`}
                fill={light.shadowColor}
                opacity={0.28}
              />
              <polygon
                points="-82,22 82,22 68,-28 -68,-28"
                fill="#0d3744"
                stroke="#d97706"
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
              <polygon
                points="-74,18 74,18 62,-22 -62,-22"
                fill="#134758"
                stroke="#fbbf24"
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
              {/* Pointed Mihrab Arch */}
              <path
                d="M -46 14 L -46 -8 C -46 -20 0 -24 0 -24 C 0 -24 46 -20 46 -8 L 46 14 Z"
                fill="#092832"
                stroke="#fbbf24"
                strokeWidth={1.2}
                strokeLinejoin="round"
              />
              <circle cx="0" cy="-8" r="6" fill="none" stroke="#fef08a" strokeWidth={1} opacity={0.7} />
              {[-72, -58, -44, -30, -16, 0, 16, 30, 44, 58, 72].map((fx) => (
                <line
                  key={fx}
                  x1={fx}
                  y1={22}
                  x2={fx * 1.04}
                  y2={27}
                  stroke="#fef08a"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                />
              ))}
            </g>
          ) : null}

          {/* 2. Folded Knees and Shins in Tashahhud Sitting (Front View) */}
          <g>
            <ellipse cx={light.castX * 3} cy="4" rx="52" ry="10" fill={light.shadowColor} opacity={0.2} />

            {/* Continuous Unified Lap & Thigh Drapery */}
            <path
              d="M -20 -42
                 C -36 -42 -52 -24 -48 4
                 C -44 14 -22 14 -8 9
                 C -3 7 3 7 8 9
                 C 22 14 44 14 48 4
                 C 52 -24 36 -42 20 -42
                 C 10 -40 -10 -40 -20 -42 Z"
              fill={robeFill}
              stroke={pal.ink}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />

            {/* Left Knee Seam & Highlight Fold */}
            <path
              d="M -44 -6 C -46 4 -32 10 -16 8"
              fill="none"
              stroke={shade}
              strokeWidth={2.4}
              opacity={0.45}
              strokeLinecap="round"
            />
            <path
              d="M -38 -20 C -42 -10 -34 -2 -22 -2"
              fill="none"
              stroke="#ffffff"
              strokeWidth={2.2}
              opacity={0.35}
              strokeLinecap="round"
            />

            {/* Right Knee Seam & Highlight Fold */}
            <path
              d="M 44 -6 C 46 4 32 10 16 8"
              fill="none"
              stroke={shade}
              strokeWidth={2.4}
              opacity={0.45}
              strokeLinecap="round"
            />
            <path
              d="M 38 -20 C 42 -10 34 -2 22 -2"
              fill="none"
              stroke="#ffffff"
              strokeWidth={2.2}
              opacity={0.35}
              strokeLinecap="round"
            />

            {/* Center Lap Crease between knees */}
            <path
              d="M 0 -38 C -2 -22 -4 -4 0 7"
              fill="none"
              stroke={shade}
              strokeWidth={2.2}
              opacity={0.4}
              strokeLinecap="round"
            />

            {/* Subtle foot detail tucked at back */}
            <path
              d="M -46 2 C -52 3 -54 8 -48 10 C -44 11 -42 7 -44 4 Z"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={1.8}
            />
          </g>

          {/* 3. Upright Torso & Ochre Vest (Front View) */}
          <g transform={`translate(0 ${-breathe * 0.4})`}>
            {/* White Shirt / Tunic Base */}
            <path
              d="M -22 -132 C -24 -100 -22 -68 -18 -42 L 18 -42 C 22 -68 24 -100 22 -132 C 14 -135 -14 -135 -22 -132 Z"
              fill={robeFill}
              stroke={pal.ink}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            {/* Center Shirt Placket & Buttons */}
            <line x1="0" y1="-132" x2="0" y2="-94" stroke={pal.ink} strokeWidth={2} strokeLinecap="round" />
            <circle cx="0" cy="-122" r="1.4" fill={pal.ink} />
            <circle cx="0" cy="-110" r="1.4" fill={pal.ink} />
            <circle cx="0" cy="-98" r="1.4" fill={pal.ink} />

            {/* Saffron / Ochre Vest Left Panel (Viewer's Left) */}
            <path
              d="M -23 -132 C -26 -100 -24 -70 -20 -42 L -6 -42 C -7 -66 -8 -96 -5 -118 C -12 -122 -18 -128 -23 -132 Z"
              fill={wrapFill}
              stroke={pal.ink}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            <path d="M -24 -48 L -20 -42" stroke={pal.ink} strokeWidth={2.4} />

            {/* Saffron / Ochre Vest Right Panel (Viewer's Right) */}
            <path
              d="M 23 -132 C 26 -100 24 -70 20 -42 L 6 -42 C 7 -66 8 -96 5 -118 C 12 -122 18 -128 23 -132 Z"
              fill={wrapFill}
              stroke={pal.ink}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            <path d="M 24 -48 L 20 -42" stroke={pal.ink} strokeWidth={2.4} />

            {/* Vest Collar Neckline Cutaway */}
            <path
              d="M -23 -132 C -15 -124 -6 -118 0 -118 C 6 -118 15 -124 23 -132"
              fill="none"
              stroke={pal.ink}
              strokeWidth={2.6}
            />

            {/* Waist Sash Trim */}
            <path
              d="M -20 -45 C -8 -42 8 -42 20 -45"
              fill="none"
              stroke={sashFill}
              strokeWidth={4.5}
              strokeLinecap="round"
            />
          </g>

          {/* 4. Left Arm & Cupped Hand in Dua (Viewer's Left, -X) */}
          <g transform={`translate(0 ${-breathe * 0.5})`}>
            <path
              d="M -22 -128 C -30 -112 -34 -98 -32 -84"
              fill="none"
              stroke={pal.ink}
              strokeWidth={14}
              strokeLinecap="round"
            />
            <path
              d="M -22 -128 C -30 -112 -34 -98 -32 -84"
              fill="none"
              stroke={robeFill}
              strokeWidth={10}
              strokeLinecap="round"
            />
            <path
              d="M -32 -84 C -28 -96 -20 -108 -10 -118"
              fill="none"
              stroke={pal.ink}
              strokeWidth={13}
              strokeLinecap="round"
            />
            <path
              d="M -32 -84 C -28 -96 -20 -108 -10 -118"
              fill="none"
              stroke={robeFill}
              strokeWidth={9}
              strokeLinecap="round"
            />
            <line x1="-14" y1="-115" x2="-7" y2="-121" stroke={sashFill} strokeWidth={3} strokeLinecap="round" />
            <path
              d="M -11 -118 C -14 -128 -9 -136 -3 -134 C 0 -133 0 -124 -4 -116 Z"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <line x1="-7" y1="-134" x2="-4" y2="-130" stroke={pal.ink} strokeWidth={1.6} strokeLinecap="round" />
            <line x1="-10" y1="-131" x2="-6" y2="-127" stroke={pal.ink} strokeWidth={1.6} strokeLinecap="round" />
          </g>

          {/* 5. Right Arm & Cupped Hand in Dua (Viewer's Right, +X) */}
          <g transform={`translate(0 ${-breathe * 0.5})`}>
            <path
              d="M 22 -128 C 30 -112 34 -98 32 -84"
              fill="none"
              stroke={pal.ink}
              strokeWidth={14}
              strokeLinecap="round"
            />
            <path
              d="M 22 -128 C 30 -112 34 -98 32 -84"
              fill="none"
              stroke={robeFill}
              strokeWidth={10}
              strokeLinecap="round"
            />
            <path
              d="M 32 -84 C 28 -96 20 -108 10 -118"
              fill="none"
              stroke={pal.ink}
              strokeWidth={13}
              strokeLinecap="round"
            />
            <path
              d="M 32 -84 C 28 -96 20 -108 10 -118"
              fill="none"
              stroke={robeFill}
              strokeWidth={9}
              strokeLinecap="round"
            />
            <line x1="14" y1="-115" x2="7" y2="-121" stroke={sashFill} strokeWidth={3} strokeLinecap="round" />
            <path
              d="M 11 -118 C 14 -128 9 -136 3 -134 C 0 -133 0 -124 4 -116 Z"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <line x1="7" y1="-134" x2="4" y2="-130" stroke={pal.ink} strokeWidth={1.6} strokeLinecap="round" />
            <line x1="10" y1="-131" x2="6" y2="-127" stroke={pal.ink} strokeWidth={1.6} strokeLinecap="round" />

            {/* Divine Light Glow between open palms */}
            <ellipse
              cx="0"
              cy="-126"
              rx="16"
              ry="11"
              fill="#fef08a"
              opacity={0.38 + 0.12 * Math.sin(t * 3)}
            />
            <circle
              cx="0"
              cy="-126"
              r="7"
              fill="#ffffff"
              opacity={0.45 + 0.15 * Math.sin(t * 3)}
            />
          </g>

          {/* 6. Neck & Head (Front View) */}
          <g transform={`translate(0 ${-breathe * 0.6})`}>
            <polygon
              points="-7,-130 7,-130 6,-144 -6,-144"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={2.4}
            />

            {faceLight ? (
              <g transform="translate(0 -156) scale(0.56)">
                <CelestialFaceLight cx={0} cy={0} t={t} uid={uid} isProphetMuhammad={isProphetMuhammad} />
              </g>
            ) : (
              <>
                {/* Dark Hair Silhouette */}
                <path
                  d="M -16 -154 C -18 -174 18 -174 16 -154 C 18 -144 14 -138 12 -136 L -12 -136 C -14 -138 -18 -144 -16 -154 Z"
                  fill="#24170d"
                  stroke={pal.ink}
                  strokeWidth={2}
                />

                {/* Face Oval */}
                <ellipse
                  cx="0"
                  cy="-156"
                  rx="14"
                  ry="17"
                  fill={skinFill}
                  stroke={pal.ink}
                  strokeWidth={2.8}
                />

                {/* Neat Trimmed Dark Beard along jawline and chin */}
                <path
                  d="M -14 -154 C -15 -142 -10 -134 0 -133 C 10 -134 15 -142 14 -154 C 11 -146 5 -139 0 -139 C -5 -139 -11 -146 -14 -154 Z"
                  fill="#24170d"
                  stroke={pal.ink}
                  strokeWidth={1.8}
                  strokeLinejoin="round"
                />
                <path d="M -3 -139 C 0 -134 0 -134 3 -139 Z" fill="#24170d" />
                <path d="M -13 -160 L -14 -152 L -11 -152 Z" fill="#24170d" />
                <path d="M 13 -160 L 14 -152 L 11 -152 Z" fill="#24170d" />

                {/* Serene Peaceful Closed Eyes in Khushu' */}
                <path
                  d="M -10 -155 Q -6 -152 -3 -155"
                  fill="none"
                  stroke={pal.ink}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
                <path
                  d="M 3 -155 Q 6 -152 10 -155"
                  fill="none"
                  stroke={pal.ink}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                />
                <path d="M -11 -160 Q -7 -162 -3 -159" fill="none" stroke="#24170d" strokeWidth={1.8} strokeLinecap="round" />
                <path d="M 3 -159 Q 7 -162 11 -160" fill="none" stroke="#24170d" strokeWidth={1.8} strokeLinecap="round" />
                <path d="M 0 -157 L 0 -149 L 2 -148" fill="none" stroke={pal.ink} strokeWidth={1.6} strokeLinecap="round" />
                <path d="M -4 -144 Q 0 -143 4 -144" fill="none" stroke={pal.ink} strokeWidth={1.8} strokeLinecap="round" />

                {/* Headwear */}
                {headwear === "turban" ? (
                  <g>
                    <ellipse cx="0" cy="-168" rx="18" ry="10" fill={wrapFill} stroke={pal.ink} strokeWidth={2.6} />
                    <path d="M -8 -166 C 0 -178 8 -178 16 -166 Z" fill={sashFill} stroke={pal.ink} strokeWidth={2} />
                  </g>
                ) : headwear === "hood" ? (
                  <path
                    d="M -16 -140 C -20 -168 0 -184 16 -184 C 24 -168 20 -140 16 -136 Z"
                    fill={cloakFill}
                    stroke={pal.ink}
                    strokeWidth={2.8}
                  />
                ) : (
                  renderKufi(0, -164)
                )}
              </>
            )}
          </g>
        </>
      )}

      {/* ============================================================== */}
      {/* DIRECTION B: THREE-QUARTER VIEW (3/4 ANGLE TOWARD CAMERA)       */}
      {/* ============================================================== */}
      {isFacing3Q && (
        <>
          {/* 1. Prayer Rug in 3/4 Perspective */}
          {!noRug ? (
            <g transform="translate(0 6)">
              <polygon
                points={`${-84 + light.castX * 4},20 ${80 + light.castX * 4},24 ${64 + light.castX * 4},-28 ${-68 + light.castX * 4},-24`}
                fill={light.shadowColor}
                opacity={0.28}
              />
              <polygon
                points="-80,18 76,22 62,-26 -64,-22"
                fill="#0d3744"
                stroke="#d97706"
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
              <polygon
                points="-72,14 70,18 56,-20 -58,-18"
                fill="#134758"
                stroke="#fbbf24"
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
            </g>
          ) : null}

          {/* 2. Folded Lower Body in 3/4 Perspective */}
          <g>
            <ellipse cx={6 + light.castX * 3} cy="4" rx="50" ry="10" fill={light.shadowColor} opacity={0.2} />
            {/* Unified 3/4 Drapery across far and near thighs */}
            <path
              d="M -26 -40
                 C -44 -36 -50 -20 -44 0
                 C -38 10 -18 10 -4 6
                 C 8 10 32 14 48 4
                 C 52 -22 34 -42 12 -42
                 C 0 -40 -14 -40 -26 -40 Z"
              fill={robeFill}
              stroke={pal.ink}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            {/* Near Right Knee Contour */}
            <path d="M 38 -8 C 42 2 28 8 12 6" fill="none" stroke={shade} strokeWidth={2.4} opacity={0.45} strokeLinecap="round" />
            <path d="M -36 -6 C -40 2 -28 6 -16 4" fill="none" stroke={shade} strokeWidth={2} opacity={0.4} strokeLinecap="round" />
            <path d="M 4 -36 C 2 -18 2 -2 6 6" fill="none" stroke={shade} strokeWidth={2} opacity={0.35} strokeLinecap="round" />
            {/* Bare Back Foot */}
            <path
              d="M -44 0 C -48 -12 -38 -18 -26 -12 L -24 2 Z"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={2}
            />
          </g>

          {/* 3. Upright Torso in 3/4 Angle */}
          <g transform={`translate(0 ${-breathe * 0.4})`}>
            <path
              d="M -24 -132 C -28 -98 -24 -68 -18 -40 L 22 -40 C 26 -68 26 -98 18 -132 Z"
              fill={robeFill}
              stroke={pal.ink}
              strokeWidth={3.2}
              strokeLinejoin="round"
            />
            {/* 3/4 Golden Ochre Vest */}
            <path
              d="M -24 -132 C -28 -98 -24 -68 -18 -40 L 0 -40 C -2 -66 -4 -96 0 -118 C -8 -122 -16 -128 -24 -132 Z"
              fill={wrapFill}
              stroke={pal.ink}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            <path
              d="M 18 -132 C 26 -100 24 -70 20 -40 L 8 -40 C 8 -66 8 -96 4 -118 C 10 -122 14 -128 18 -132 Z"
              fill={wrapFill}
              stroke={pal.ink}
              strokeWidth={2.8}
              strokeLinejoin="round"
            />
            <line x1="3" y1="-128" x2="3" y2="-92" stroke={pal.ink} strokeWidth={1.8} strokeLinecap="round" />
            <path d="M -18 -45 C 0 -42 12 -42 22 -45" fill="none" stroke={sashFill} strokeWidth={4.5} strokeLinecap="round" />
          </g>

          {/* 4. Dua Arms & Cupped Hands in 3/4 Angle */}
          <g transform={`translate(0 ${-breathe * 0.5})`}>
            {/* Far Arm */}
            <path d="M -16 -126 C -20 -110 -18 -94 -12 -82" fill="none" stroke={pal.ink} strokeWidth={13} strokeLinecap="round" />
            <path d="M -16 -126 C -20 -110 -18 -94 -12 -82" fill="none" stroke={robeFill} strokeWidth={9} strokeLinecap="round" />
            <path d="M -12 -82 C -6 -94 2 -106 12 -114" fill="none" stroke={pal.ink} strokeWidth={12} strokeLinecap="round" />
            <path d="M -12 -82 C -6 -94 2 -106 12 -114" fill="none" stroke={robeFill} strokeWidth={8} strokeLinecap="round" />

            {/* Near Arm */}
            <path d="M 18 -124 C 24 -108 26 -92 24 -78" fill="none" stroke={pal.ink} strokeWidth={15} strokeLinecap="round" />
            <path d="M 18 -124 C 24 -108 26 -92 24 -78" fill="none" stroke={robeFill} strokeWidth={11} strokeLinecap="round" />
            <path d="M 24 -78 C 24 -92 22 -104 22 -116" fill="none" stroke={pal.ink} strokeWidth={14} strokeLinecap="round" />
            <path d="M 24 -78 C 24 -92 22 -104 22 -116" fill="none" stroke={robeFill} strokeWidth={10} strokeLinecap="round" />

            {/* 3/4 Cupped Hands in Dua */}
            <path
              d="M 12 -114 C 10 -124 16 -132 22 -130 C 26 -128 24 -120 18 -112 Z"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <path
              d="M 22 -116 C 24 -126 30 -134 36 -130 C 40 -128 36 -120 28 -112 Z"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            <ellipse cx="24" cy="-122" rx="14" ry="10" fill="#fef08a" opacity={0.35 + 0.1 * Math.sin(t * 3)} />
          </g>

          {/* 5. Head & Neck in 3/4 Angle */}
          <g transform={`translate(0 ${-breathe * 0.6})`}>
            <polygon points="-4,-130 10,-130 8,-144 -6,-144" fill={skinFill} stroke={pal.ink} strokeWidth={2.4} />
            {faceLight ? (
              <g transform="translate(6 -156) scale(0.56)">
                <CelestialFaceLight cx={0} cy={0} t={t} uid={uid} isProphetMuhammad={isProphetMuhammad} />
              </g>
            ) : (
              <>
                <path d="M -12 -154 C -16 -174 16 -176 18 -154 C 20 -142 14 -136 8 -134 L -10 -134 Z" fill="#24170d" stroke={pal.ink} strokeWidth={2} />
                <ellipse cx="4" cy="-156" rx="14" ry="17" fill={skinFill} stroke={pal.ink} strokeWidth={2.8} />
                <path d="M -8 -154 C -8 -142 -2 -134 8 -133 C 16 -134 18 -142 16 -154 C 13 -146 8 -139 4 -139 C 0 -139 -6 -146 -8 -154 Z" fill="#24170d" stroke={pal.ink} strokeWidth={1.8} />
                <path d="M 0 -155 Q 4 -152 7 -155" fill="none" stroke={pal.ink} strokeWidth={2.2} strokeLinecap="round" />
                <path d="M 11 -154 Q 14 -152 17 -155" fill="none" stroke={pal.ink} strokeWidth={2} strokeLinecap="round" />
                <path d="M 7 -156 L 9 -149 L 7 -148" fill="none" stroke={pal.ink} strokeWidth={1.6} strokeLinecap="round" />
                {renderKufi(4, -164, 0.95)}
              </>
            )}
          </g>
        </>
      )}

      {/* ============================================================== */}
      {/* DIRECTION C: SIDE PROFILE (FACING SIDE LIKE REFERENCE IMAGE)     */}
      {/* ============================================================== */}
      {isFacingSide && (
        <>
          {/* 1. Prayer Rug or Ground Shadow in Profile */}
          {!noRug ? (
            <g transform="translate(0 4)">
              <polygon
                points={`${-78 + light.castX * 4},-2 ${78 + light.castX * 4},-2 ${84 + light.castX * 4},20 ${-84 + light.castX * 4},20`}
                fill={light.shadowColor}
                opacity={0.28}
              />
              <polygon
                points="-74,0 74,0 80,18 -80,18"
                fill="#0f2b38"
                stroke="#f59e0b"
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
              <polygon
                points="-68,3 68,3 74,15 -74,15"
                fill="#133e50"
                stroke="#fef08a"
                strokeWidth={1.2}
                strokeLinejoin="round"
              />
              {[-70, -56, -42, -28, -14, 0, 14, 28, 42, 56, 70].map((fx) => (
                <React.Fragment key={fx}>
                  <line x1={fx} y1={0} x2={fx} y2={-4} stroke="#fef08a" strokeWidth={1.6} strokeLinecap="round" />
                  <line x1={fx * 1.06} y1={18} x2={fx * 1.06} y2={22} stroke="#fef08a" strokeWidth={1.6} strokeLinecap="round" />
                </React.Fragment>
              ))}
            </g>
          ) : null}

          {/* 2. Folded Shin & Foot Resting Under Heel on Ground */}
          <g>
            <path
              d="M -48 -2 C -42 -20 -30 -24 -18 -16 L -16 2 C -26 4 -40 6 -48 -2 Z"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            <path
              d="M -32 -38 C -15 -42 25 -42 55 -12 C 60 -4 48 4 10 4 L -30 2 C -36 -8 -38 -25 -32 -38 Z"
              fill={robeFill}
              stroke={pal.ink}
              strokeWidth={3.4}
              strokeLinejoin="round"
            />
            <path
              d="M -15 -35 C 10 -35 38 -20 45 -4"
              fill="none"
              stroke={shade}
              strokeWidth={2.5}
              opacity={0.4}
            />
          </g>

          {/* 3. Upright Torso & Vest with Breathing Animation */}
          <g transform={`translate(0 ${-breathe * 0.4})`}>
            <path
              d="M -30 -36 C -34 -72 -28 -110 -14 -135 C 4 -138 20 -130 18 -105 C 16 -80 24 -55 28 -34 Z"
              fill={robeFill}
              stroke={pal.ink}
              strokeWidth={3.6}
              strokeLinejoin="round"
            />
            <path
              d="M -28 -40 C -32 -74 -26 -108 -12 -130 C 2 -133 16 -126 15 -104 C 14 -78 20 -55 22 -38 Z"
              fill={wrapFill}
              stroke={pal.ink}
              strokeWidth={3}
              strokeLinejoin="round"
            />
            {/* Lower Side Slit */}
            <path d="M 22 -38 L 18 -44" stroke={pal.ink} strokeWidth={2.6} />
            <path
              d="M -26 -44 C -6 -48 14 -46 22 -40"
              stroke={sashFill}
              strokeWidth={6}
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* 4. Left (Back) Arm & Cupped Hand in Dua */}
          <g transform={`translate(0 ${-breathe * 0.5})`}>
            <path d="M -6 -124 C -4 -102 2 -88 10 -80" fill="none" stroke={robeFill} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 10 -80 C 20 -86 32 -94 42 -106" fill="none" stroke={robeFill} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
            <line x1="38" y1="-102" x2="44" y2="-110" stroke={sashFill} strokeWidth={3} strokeLinecap="round" />
            <path d="M 42 -106 C 46 -116 52 -122 58 -120 C 62 -118 60 -110 52 -102 Z" fill={skinFill} stroke={pal.ink} strokeWidth={2.2} strokeLinejoin="round" />
          </g>

          {/* 5. Right (Forward) Arm & Cupped Hand in Dua */}
          <g transform={`translate(0 ${-breathe * 0.5})`}>
            <path d="M 4 -124 C 6 -102 12 -86 22 -78" fill="none" stroke={pal.ink} strokeWidth={16} strokeLinecap="round" />
            <path d="M 4 -124 C 6 -102 12 -86 22 -78" fill="none" stroke={robeFill} strokeWidth={12} strokeLinecap="round" />
            <path d="M 22 -78 C 32 -86 44 -96 52 -110" fill="none" stroke={pal.ink} strokeWidth={14} strokeLinecap="round" />
            <path d="M 22 -78 C 32 -86 44 -96 52 -110" fill="none" stroke={robeFill} strokeWidth={10} strokeLinecap="round" />
            <line x1="48" y1="-106" x2="54" y2="-114" stroke={sashFill} strokeWidth={3.2} strokeLinecap="round" />
            <path d="M 52 -110 C 56 -120 62 -126 69 -123 C 73 -120 70 -112 62 -104 Z" fill={skinFill} stroke={pal.ink} strokeWidth={2.4} strokeLinejoin="round" />
            <line x1="60" y1="-122" x2="66" y2="-127" stroke={pal.ink} strokeWidth={1.8} strokeLinecap="round" />
            <line x1="58" y1="-119" x2="63" y2="-124" stroke={pal.ink} strokeWidth={1.8} strokeLinecap="round" />
            <ellipse cx="56" cy="-116" rx="14" ry="10" fill="#fef08a" opacity={0.35 + 0.1 * Math.sin(t * 3)} />
          </g>

          {/* 6. Neck & Head Tilted in Humble Supplication */}
          <g transform={`translate(0 ${-breathe * 0.6})`}>
            <polygon points="-6,-130 8,-130 10,-144 -4,-144" fill={skinFill} stroke={pal.ink} strokeWidth={2.4} />
            {faceLight ? (
              <g transform="translate(6 -156) scale(0.56)">
                <CelestialFaceLight cx={0} cy={0} t={t} uid={uid} isProphetMuhammad={isProphetMuhammad} />
              </g>
            ) : (
              <>
                <ellipse cx="6" cy="-156" rx="15" ry="17" fill={skinFill} stroke={pal.ink} strokeWidth={3} />
                <path d="M -2 -156 C 0 -142 8 -136 18 -144 C 14 -136 6 -132 -2 -138 Z" fill="#2d1e12" stroke={pal.ink} strokeWidth={1.8} />
                <path d="M 6 -154 Q 11 -152 15 -156" fill="none" stroke={pal.ink} strokeWidth={2.2} strokeLinecap="round" />
                {headwear === "turban" ? (
                  <g>
                    <ellipse cx="6" cy="-168" rx="18" ry="10" fill={wrapFill} stroke={pal.ink} strokeWidth={2.6} />
                    <path d="M -6 -166 C 4 -180 18 -180 24 -166 Z" fill={sashFill} stroke={pal.ink} strokeWidth={2} />
                  </g>
                ) : headwear === "hood" ? (
                  <path d="M -12 -138 C -18 -166 4 -184 22 -172 C 28 -158 26 -138 20 -134 Z" fill={cloakFill} stroke={pal.ink} strokeWidth={2.8} />
                ) : (
                  renderKufi(6, -164, 0.9)
                )}
              </>
            )}
          </g>
        </>
      )}

      {/* ============================================================== */}
      {/* DIRECTION D: BACK VIEW (FACING AWAY TOWARD QIBLA / HORIZON)     */}
      {/* ============================================================== */}
      {isFacingBack && (
        <>
          {/* 1. Rug Receding Away */}
          {!noRug ? (
            <g transform="translate(0 6)">
              <polygon
                points={`${-86 + light.castX * 4},-30 ${86 + light.castX * 4},-30 ${72 + light.castX * 4},24 ${-72 + light.castX * 4},24`}
                fill={light.shadowColor}
                opacity={0.28}
              />
              <polygon points="-82,-28 82,-28 68,22 -68,22" fill="#0d3744" stroke="#d97706" strokeWidth={2.6} strokeLinejoin="round" />
              <polygon points="-74,-22 74,-22 62,18 -62,18" fill="#134758" stroke="#fbbf24" strokeWidth={1.8} strokeLinejoin="round" />
            </g>
          ) : null}

          {/* 2. Folded Shins & Soles from Behind */}
          <g>
            <ellipse cx={light.castX * 3} cy="4" rx="46" ry="10" fill={light.shadowColor} opacity={0.2} />
            <path d="M -24 -40 C -42 -40 -48 -22 -44 2 C -38 12 -12 12 -8 4 C -6 -6 -12 -24 -24 -40 Z" fill={robeFill} stroke={pal.ink} strokeWidth={3} strokeLinejoin="round" />
            <path d="M 24 -40 C 42 -40 48 -22 44 2 C 38 12 12 12 8 4 C 6 -6 12 -24 24 -40 Z" fill={robeFill} stroke={pal.ink} strokeWidth={3} strokeLinejoin="round" />
            {/* Soles of Feet Visible from Rear */}
            <ellipse cx="-20" cy="2" rx="8" ry="5" fill={skinFill} stroke={pal.ink} strokeWidth={2} />
            <ellipse cx="20" cy="2" rx="8" ry="5" fill={skinFill} stroke={pal.ink} strokeWidth={2} />
          </g>

          {/* 3. Back of Torso and Vest */}
          <g transform={`translate(0 ${-breathe * 0.4})`}>
            <path d="M -22 -132 C -26 -100 -24 -68 -18 -40 L 18 -40 C 24 -68 26 -100 22 -132 Z" fill={robeFill} stroke={pal.ink} strokeWidth={3.2} strokeLinejoin="round" />
            {/* Full Back Panel of Golden Ochre Vest */}
            <path d="M -23 -132 C -27 -100 -25 -70 -20 -42 L 20 -42 C 25 -70 27 -100 23 -132 C 14 -134 -14 -134 -23 -132 Z" fill={wrapFill} stroke={pal.ink} strokeWidth={2.8} strokeLinejoin="round" />
            <line x1="0" y1="-132" x2="0" y2="-42" stroke={pal.ink} strokeWidth={1.6} opacity={0.6} />
            <path d="M -20 -45 C -8 -43 8 -43 20 -45" fill="none" stroke={sashFill} strokeWidth={4.5} strokeLinecap="round" />
          </g>

          {/* 4. Raised Arms in Dua (Visible Extending Forward Above Shoulders) */}
          <g transform={`translate(0 ${-breathe * 0.5})`}>
            <path d="M -22 -128 C -32 -116 -34 -98 -30 -84 C -26 -98 -18 -112 -10 -124" fill={robeFill} stroke={pal.ink} strokeWidth={3} strokeLinejoin="round" />
            <path d="M -12 -124 C -16 -132 -12 -138 -6 -136 Z" fill={skinFill} stroke={pal.ink} strokeWidth={2} />
            <path d="M 22 -128 C 32 -116 34 -98 30 -84 C 26 -98 18 -112 10 -124" fill={robeFill} stroke={pal.ink} strokeWidth={3} strokeLinejoin="round" />
            <path d="M 12 -124 C 16 -132 12 -138 6 -136 Z" fill={skinFill} stroke={pal.ink} strokeWidth={2} />
            {/* Radiant Noor Shining Forward */}
            <ellipse cx="0" cy="-136" rx="22" ry="14" fill="#fef08a" opacity={0.35 + 0.1 * Math.sin(t * 3)} />
          </g>

          {/* 5. Back of Head & Kufi Cap */}
          <g transform={`translate(0 ${-breathe * 0.6})`}>
            <polygon points="-7,-130 7,-130 6,-144 -6,-144" fill={skinFill} stroke={pal.ink} strokeWidth={2.4} />
            <path d="M -16 -154 C -18 -174 18 -174 16 -154 C 18 -144 14 -138 12 -136 L -12 -136 C -14 -138 -18 -144 -16 -154 Z" fill="#24170d" stroke={pal.ink} strokeWidth={2} />
            <ellipse cx="0" cy="-156" rx="14" ry="17" fill="#24170d" stroke={pal.ink} strokeWidth={2.8} />
            {renderKufi(0, -164)}
          </g>
        </>
      )}
    </g>
  );
};

const ProstratingPuppet: React.FC<{
  pal: Palette;
  robeFill: string;
  cloakFill: string;
  skinFill: string;
  wrapFill: string;
  sashFill: string;
  shade: string;
  scarf: string;
  headwear: string;
  faceLight?: boolean;
  wings?: boolean;
  noRug?: boolean;
  isProphetMuhammad?: boolean;
  uid: string;
  t: number;
}> = ({
  pal,
  robeFill,
  cloakFill,
  skinFill,
  wrapFill,
  sashFill,
  shade,
  scarf: _scarf,
  headwear,
  faceLight = false,
  wings = false,
  noRug = false,
  isProphetMuhammad = false,
  uid,
  t,
}) => {
  const light = useLight();
  const breathe = Math.sin(t * 1.8) * 1.5;

  return (
    <g>
      {/* If angel has wings, majestically display feathered wings sweeping down beside Sujood */}
      {wings && <ProstratingAngelWings pal={pal} uid={uid} t={t} />}

      {/* For human prostration (e.g. Luqman), render traditional prayer rug; for pagans or outdoor, rely on LightRig contact shadow */}
      {!wings && !noRug ? (
        <g transform="translate(0 4)">
          {/* Shadow */}
          <polygon
            points={`${-78 + light.castX * 4},-66 ${78 + light.castX * 4},-66 ${84 + light.castX * 4},14 ${-84 + light.castX * 4},14`}
            fill={light.shadowColor}
            opacity={0.28}
          />
          {/* Main Rug Cloth */}
          <polygon points="-74,-62 74,-62 80,10 -80,10" fill="#8f2d1e" stroke={pal.ink} strokeWidth={2.6} strokeLinejoin="round" />
          {/* Mihrab Arch / Inner pattern */}
          <path d="M -56 -50 C -56 -72 56 -72 56 -50 L 62 2 L -62 2 Z" fill="#6f1f14" stroke="#d4a373" strokeWidth={1.8} />
          {/* Rug fringe top & bottom */}
          {[-70, -56, -42, -28, -14, 0, 14, 28, 42, 56, 70].map((fx) => (
            <React.Fragment key={fx}>
              <line x1={fx} y1={-62} x2={fx} y2={-67} stroke="#e9d8a6" strokeWidth={1.8} strokeLinecap="round" />
              <line x1={fx * 1.08} y1={10} x2={fx * 1.08} y2={15} stroke="#e9d8a6" strokeWidth={1.8} strokeLinecap="round" />
            </React.Fragment>
          ))}
        </g>
      ) : null}
      <ellipse cx={light.castX * 3} cy="1" rx="22" ry="6" fill={light.shadowColor} opacity={0.22} />
      <ellipse cx={-44 + light.castX * 2} cy="1" rx="15" ry="5.5" fill={light.shadowColor} opacity={0.22} />
      <ellipse cx={44 + light.castX * 2} cy="1" rx="15" ry="5.5" fill={light.shadowColor} opacity={0.22} />
      <ellipse cx={light.castX * 3} cy="-6" rx="60" ry="12" fill={light.shadowColor} opacity={0.12} />
      <ellipse cx={light.castX * 3} cy="-28" rx="66" ry="15" fill={light.shadowColor} opacity={0.14} />

      <g>
        <path
          d="M -22 -52 C -46 -52 -58 -36 -54 -18 C -52 -10 -42 -14 -32 -18 L -18 -42 Z"
          fill={robeFill}
          stroke={pal.ink}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <path
          d="M 22 -52 C 46 -52 58 -36 54 -18 C 52 -10 42 -14 32 -18 L 18 -42 Z"
          fill={robeFill}
          stroke={pal.ink}
          strokeWidth={3.2}
          strokeLinejoin="round"
        />
        <g stroke={pal.ink} strokeWidth={2.4} strokeLinejoin="round">
          <ellipse cx="-14" cy="-38" rx="8" ry="11" fill={pal.wood} />
          <ellipse cx="-14" cy="-28" rx="7" ry="4" fill={pal.wood} />
          <ellipse cx="14" cy="-38" rx="8" ry="11" fill={pal.wood} />
          <ellipse cx="14" cy="-28" rx="7" ry="4" fill={pal.wood} />
        </g>
      </g>

      <g transform={`translate(0 ${-breathe * 0.4})`}>
        <path
          d={`M -36 -44
             C -46 ${ -70 - breathe * 0.6 } -44 ${ -98 - breathe } 0 ${ -102 - breathe }
             C 44 ${ -98 - breathe } 46 ${ -70 - breathe * 0.6 } 36 -44
             C 24 -36 -24 -36 -36 -44 Z`}
          fill={robeFill}
          stroke={pal.ink}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />
        <path
          d={`M -36 -44
             C -46 ${ -70 - breathe * 0.6 } -44 ${ -98 - breathe } 0 ${ -102 - breathe }
             L -14 ${ -100 - breathe }
             C -32 ${ -76 - breathe * 0.5 } -30 -54 -24 -40 Z`}
          fill={shade}
          opacity={0.35}
        />
        <path
          d={`M 36 -44
             C 46 ${ -70 - breathe * 0.6 } 44 ${ -98 - breathe } 0 ${ -102 - breathe }
             L 14 ${ -100 - breathe }
             C 32 ${ -76 - breathe * 0.5 } 30 -54 24 -40 Z`}
          fill={shade}
          opacity={0.25}
        />
        <path
          d={`M -32 -48
             C -40 ${ -70 - breathe * 0.6 } -38 ${ -94 - breathe } 0 ${ -98 - breathe }
             C 38 ${ -94 - breathe } 40 ${ -70 - breathe * 0.6 } 32 -48
             C 18 -52 -18 -52 -32 -48 Z`}
          fill={cloakFill}
          stroke={pal.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path
          d={`M -32 ${ -82 - breathe * 0.8 } Q 0 ${ -88 - breathe * 0.9 } 32 ${ -82 - breathe * 0.8 }`}
          fill="none"
          stroke={sashFill}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <path
          d={`M 6 ${ -84 - breathe * 0.8 } C 14 -72 16 -60 12 -48`}
          fill="none"
          stroke={sashFill}
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <path
          d={`M 2 ${ -84 - breathe * 0.8 } C 6 -74 8 -62 4 -52`}
          fill="none"
          stroke={sashFill}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <g stroke={pal.ink} strokeWidth={1.8} opacity={0.25} fill="none" strokeLinecap="round">
          <path d={`M 0 ${ -96 - breathe } L 0 -48`} />
          <path d={`M -14 ${ -84 - breathe * 0.7 } C -22 -72 -26 -58 -22 -46`} />
          <path d={`M 14 ${ -84 - breathe * 0.7 } C 22 -72 26 -58 22 -46`} />
          <path d={`M -8 ${ -92 - breathe * 0.8 } C -16 -80 -18 -66 -16 -50`} />
          <path d={`M 8 ${ -92 - breathe * 0.8 } C 16 -80 18 -66 16 -50`} />
        </g>
        <path
          d={`M 0 ${ -96 - breathe } L 0 -52`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={4}
          opacity={0.14}
          strokeLinecap="round"
        />
      </g>

      <g>
        <path
          d="M -34 -44 C -50 -44 -66 -38 -64 -28 C -62 -18 -52 -10 -44 -4 L -36 -4 C -44 -12 -48 -22 -46 -30 C -44 -36 -32 -38 -28 -38 Z"
          fill={robeFill}
          stroke={pal.ink}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <path
          d="M -64 -28 C -62 -18 -52 -10 -44 -4 L -38 -4 C -46 -12 -52 -20 -52 -26 Z"
          fill={shade}
          opacity={0.3}
        />
        <path d="M -46 -6 L -36 -4" stroke={sashFill} strokeWidth={3} strokeLinecap="round" />
        <path
          d="M -48 -4 L -36 -4 C -34 -4 -34 0 -36 2 L -48 2 C -50 0 -50 -4 -48 -4 Z"
          fill={skinFill}
          stroke={pal.ink}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <g stroke={pal.ink} strokeWidth={1.8} strokeLinecap="round" fill="none">
          <path d="M -37 0 L -35 4" />
          <path d="M -40 1 L -39 6" />
          <path d="M -43 1 L -43 7" />
          <path d="M -46 0 L -46 6" />
          <path d="M -48 -1 L -49 4" />
        </g>
      </g>

      <g>
        <path
          d="M 34 -44 C 50 -44 66 -38 64 -28 C 62 -18 52 -10 44 -4 L 36 -4 C 44 -12 48 -22 46 -30 C 44 -36 32 -38 28 -38 Z"
          fill={robeFill}
          stroke={pal.ink}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <path
          d="M 64 -28 C 62 -18 52 -10 44 -4 L 38 -4 C 46 -12 52 -20 52 -26 Z"
          fill={shade}
          opacity={0.3}
        />
        <path d="M 46 -6 L 36 -4" stroke={sashFill} strokeWidth={3} strokeLinecap="round" />
        <path
          d="M 36 -4 L 48 -4 C 50 -4 50 0 48 2 L 36 2 C 34 0 34 -4 36 -4 Z"
          fill={skinFill}
          stroke={pal.ink}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <g stroke={pal.ink} strokeWidth={1.8} strokeLinecap="round" fill="none">
          <path d="M 37 0 L 35 4" />
          <path d="M 40 1 L 39 6" />
          <path d="M 43 1 L 43 7" />
          <path d="M 46 0 L 46 6" />
          <path d="M 48 -1 L 49 4" />
        </g>
      </g>

      <g>
        <path
          d="M -16 -44 C -12 -38 12 -38 16 -44"
          fill="none"
          stroke={pal.ink}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <path
          d="M -12 -42 C -8 -36 8 -36 12 -42"
          fill="none"
          stroke={sashFill}
          strokeWidth={2.4}
          strokeLinecap="round"
        />

        {faceLight ? (
          <g transform="translate(0 -16) scale(0.56)">
            <CelestialFaceLight cx={0} cy={0} t={t} uid={uid} isProphetMuhammad={isProphetMuhammad} />
          </g>
        ) : (
          <>
            <ellipse
              cx="0"
              cy="-16"
              rx="18"
              ry="17"
              fill={skinFill}
              stroke={pal.ink}
              strokeWidth={3.2}
            />
            <path
              d="M -12 -4 C -8 0 8 0 12 -4"
              fill="none"
              stroke={pal.ink}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            <path
              d="M -17 -16 C -21 -16 -21 -8 -16 -9"
              fill="none"
              stroke={pal.ink}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <path
              d="M 17 -16 C 21 -16 21 -8 16 -9"
              fill="none"
              stroke={pal.ink}
              strokeWidth={2}
              strokeLinecap="round"
            />

            {headwear === "turban" ? (
              <>
                <path
                  d="M -19 -18 C -22 -34 0 -40 20 -34 C 22 -18 18 -14 -19 -18 Z"
                  fill={wrapFill}
                  stroke={pal.ink}
                  strokeWidth={3}
                  strokeLinejoin="round"
                />
                <path
                  d="M -18 -24 C -8 -32 8 -32 18 -24"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                <path
                  d="M -16 -26 C -6 -32 6 -32 16 -26"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth={1.8}
                  opacity={0.3}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <ellipse
                  cx="0"
                  cy="-24"
                  rx="14"
                  ry="10"
                  fill={wrapFill}
                  stroke={pal.ink}
                  strokeWidth={2.8}
                />
                <ellipse
                  cx="0"
                  cy="-24"
                  rx="6"
                  ry="4.5"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={1.8}
                />
                <circle cx="0" cy="-24" r="2" fill={pal.ink} opacity={0.4} />
                <path
                  d="M -16 -18 C -17 -26 0 -34 17 -26 C 18 -18 16 -14 -16 -18"
                  fill={wrapFill}
                  stroke={pal.ink}
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                />
                <path
                  d="M -15 -18 C -5 -24 5 -24 15 -18"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
                <g stroke={pal.ink} strokeWidth={1} opacity={0.25} strokeLinecap="round">
                  <path d="M -10 -24 L -6 -24" />
                  <path d="M 6 -24 L 10 -24" />
                  <path d="M 0 -32 L 0 -29" />
                  <path d="M 0 -19 L 0 -16" />
                </g>
              </>
            )}
          </>
        )}
      </g>
    </g>
  );
};

export const IblisPuppet: React.FC<{
  pal: Palette;
  x: number;
  y: number;
  scale: number;
  pose: PuppetPose;
  prevPose: PuppetPose;
  blend: number;
  flip?: boolean;
  turnScaleX?: number;
  visible?: number;
  t: number;
  talking?: number;
}> = ({
  pal: _pal,
  x,
  y,
  scale,
  pose,
  prevPose,
  blend,
  flip = false,
  visible = 1,
  t,
  talking = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);
  const from = POSES[prevPose] ?? POSES.stand;
  const to = POSES[pose] ?? POSES.stand;
  const f = Math.max(0, Math.min(1, blend));

  const breathe = Math.sin(t * 2.5) * 0.02;
  const flamePulse = (Math.sin(t * 4.5) + 1) * 0.5;
  const headBob = Math.sin(t * 1.8) * 1.5;
  const talkArm = talking > 0.5 ? Math.sin(t * 8) * 10 : 0;
  const talkJaw = talking > 0.5 ? (Math.sin(t * 9.5) + 1) * 3.5 : 0;

  const l1 = mix(from.l1, to.l1, f);
  const l2 = mix(from.l2, to.l2, f);
  const r1 = mix(from.r1, to.r1, f) + talkArm;
  const r2 = mix(from.r2, to.r2, f);
  const head = mix(from.head, to.head, f) + headBob;
  const lean = mix(from.lean, to.lean, f);

  const isExpelled = pose === "expelled";
  const wasExpelled = prevPose === "expelled";
  const expelledProgress = isExpelled && wasExpelled ? 1 : isExpelled ? f : wasExpelled ? 1 - f : 0;

  const obsidianBlack = "#090a0f";
  const charcoalDark = "#12141a";
  const magmaRed = "#b91c1c";
  const magmaOrange = "#ea580c";
  const magmaYellow = "#facc15";

  // Rising embers and smokeless fire sparks
  const embers = [
    { x: -45, y: -30, speed: 32, phase: 0 },
    { x: -24, y: -80, speed: 38, phase: 1.4 },
    { x: 16, y: -120, speed: 45, phase: 2.8 },
    { x: 38, y: -50, speed: 34, phase: 0.9 },
    { x: -12, y: -150, speed: 40, phase: 3.3 },
    { x: 44, y: -90, speed: 36, phase: 2.1 },
    { x: 0, y: -70, speed: 48, phase: 1.7 },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      opacity={visible * (1 - expelledProgress * 0.25)}
    >
      <defs>
        <filter id={`iblis-cast-${uid}`} x="-35%" y="-25%" width="170%" height="150%">
          <feDropShadow
            dx={shadowGeo.castDx.toFixed(2)}
            dy={shadowGeo.castDy.toFixed(2)}
            stdDeviation={shadowGeo.castBlur.toFixed(2)}
            floodColor={light.shadowColor}
            floodOpacity={shadowGeo.castOpacity.toFixed(3)}
          />
        </filter>
        <filter id={`iblis-contact-${uid}`} x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation={shadowGeo.contactBlur.toFixed(2)} />
        </filter>
        {/* Molten Magma Radial Gradient */}
        <radialGradient id={`magma-${uid}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={magmaYellow} stopOpacity={0.95 - expelledProgress * 0.75} />
          <stop offset="45%" stopColor={magmaOrange} stopOpacity={0.85 - expelledProgress * 0.65} />
          <stop offset="75%" stopColor={magmaRed} stopOpacity={0.7 - expelledProgress * 0.5} />
          <stop offset="100%" stopColor={obsidianBlack} stopOpacity={0.98} />
        </radialGradient>

        {/* Sinister Sweeping Horn Gradient: Obsidian Base -> Blood Red -> Molten Tip */}
        <linearGradient id={`horn-grad-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={obsidianBlack} />
          <stop offset="35%" stopColor="#2a0808" />
          <stop offset="70%" stopColor={expelledProgress > 0.5 ? "#262626" : magmaRed} />
          <stop offset="100%" stopColor={expelledProgress > 0.5 ? "#404040" : magmaOrange} />
        </linearGradient>

        {/* Obsidian Robe Gradient */}
        <linearGradient id={`iblis-robe-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e222b" />
          <stop offset="45%" stopColor={charcoalDark} />
          <stop offset="100%" stopColor={obsidianBlack} />
        </linearGradient>

        {/* Eyeglow and Ember Bloom Filter */}
        <filter id={`eye-glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" />
        </filter>
        <filter id={`flame-blur-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
        </filter>
      </defs>

      {/* 1. Dark Smokeless Fire Aura & Rising Embers (مِن مَّارِجٍ مِّن نَّارٍ) */}
      <g opacity={0.75 - expelledProgress * 0.55}>
        <ellipse
          cx="0"
          cy="-110"
          rx="82"
          ry="125"
          fill="#450a0a"
          filter={`url(#flame-blur-${uid})`}
          opacity={0.4 + flamePulse * 0.2}
        />
        <ellipse
          cx="0"
          cy="-85"
          rx="62"
          ry="95"
          fill="#7f1d1d"
          filter={`url(#flame-blur-${uid})`}
          opacity={0.3 + flamePulse * 0.15}
        />

        {/* Animated Smokeless Fire Tongues */}
        {[-38, -12, 18, 36].map((fx, idx) => {
          const swayFire = Math.sin(t * 3.5 + idx * 1.5) * 8;
          return (
            <path
              key={idx}
              d={`M ${fx} -40 Q ${fx + swayFire} -120 ${fx * 0.6} -180 Q ${fx - swayFire} -130 ${fx + 10} -40 Z`}
              fill={idx % 2 === 0 ? magmaRed : magmaOrange}
              opacity={0.25 + flamePulse * 0.15}
            />
          );
        })}

        {/* Rising glowing embers */}
        {embers.map((em, idx) => {
          const dy = -((t * em.speed + em.phase * 40) % 200);
          const dx = em.x + Math.sin(t * 2.2 + em.phase) * 8;
          const emberOp = (1 - Math.abs(dy) / 200) * (0.75 + flamePulse * 0.25);
          return (
            <circle
              key={idx}
              cx={dx}
              cy={dy}
              r={1.8 + (idx % 3) * 0.9}
              fill={idx % 2 === 0 ? magmaYellow : magmaOrange}
              opacity={emberOp}
            />
          );
        })}
      </g>

      {/* Shadow under feet */}
      <ellipse
        cx={shadowGeo.contactOffsetX}
        cy={6 + shadowGeo.contactOffsetY}
        rx={shadowGeo.contactRx * 1.2}
        ry={shadowGeo.contactRy * 1.2}
        fill={light.shadowColor}
        opacity={shadowGeo.contactOpacity}
        filter={`url(#iblis-contact-${uid})`}
      />

      <g filter={`url(#iblis-cast-${uid})`}>
      <g transform={flip ? "scale(-1 1)" : undefined}>
      <g transform={`rotate(${lean + expelledProgress * 15}) scale(1 ${1 + breathe})`}>
        {/* Clawed Demonic Feet */}
        <g fill={obsidianBlack} stroke="#000000" strokeWidth={2.4}>
          <path d="M -32 6 L -42 16 L -28 16 L -18 10 L -22 6 Z" />
          <path d="M 32 6 L 42 16 L 28 16 L 18 10 L 22 6 Z" />
          {/* Sharp Talons on feet */}
          <path d="M -42 16 L -46 20 L -38 18 Z" fill="#000000" />
          <path d="M 42 16 L 46 20 L 38 18 Z" fill="#000000" />
        </g>

        {/* Imposing Tattered Robe of Smokeless Fire (Ragged, billowy flame edges) */}
        <path
          d={`M -44 -138
             C -55 -90 -68 -20 -76 12
             C -62 18 -48 8 -36 16
             C -20 6 -6 18 8 10
             C 22 18 36 6 52 16
             C 64 8 74 18 78 12
             C 68 -20 55 -90 44 -138
             C 28 -146 -28 -146 -44 -138 Z`}
          fill={`url(#iblis-robe-${uid})`}
          stroke="#000000"
          strokeWidth={3.8}
          strokeLinejoin="round"
        />

        {/* Layered Ragged Flame Shreds along bottom hem */}
        <path
          d={`M -72 8
             L -62 -12 L -54 14 L -44 -6 L -32 16 L -20 -10 L -6 14
             L 8 -8 L 22 16 L 36 -6 L 48 14 L 58 -10 L 72 8
             C 50 18 -50 18 -72 8 Z`}
          fill="#161820"
          stroke="#000000"
          strokeWidth={2.4}
        />

        {/* Glowing Magma Fissures across the Torso */}
        {expelledProgress < 0.9 && (
          <g stroke={magmaOrange} strokeWidth={2.2} fill="none" opacity={0.75 - expelledProgress * 0.6}>
            <path d="M 0 -130 L -8 -105 L -22 -82 L -14 -58 L -24 -28" />
            <path d="M -8 -105 L 10 -90 L 16 -68 L 8 -40 L 16 -12" />
            <path d="M 10 -90 L 26 -78 L 32 -52" />
            <path d="M -22 -82 L -34 -70 L -42 -44" />
          </g>
        )}

        {/* Spiked Obsidian Pauldrons (Shoulder Guards) */}
        <g fill="#161922" stroke="#000000" strokeWidth={2.8} strokeLinejoin="round">
          {/* Left Pauldron */}
          <path d="M -42 -142 L -68 -124 L -56 -118 L -74 -96 L -48 -102 L -60 -74 L -38 -84 L -32 -138 Z" />
          {/* Right Pauldron */}
          <path d="M 42 -142 L 68 -124 L 56 -118 L 74 -96 L 48 -102 L 60 -74 L 38 -84 L 32 -138 Z" />
        </g>

        {/* Molten Crimson Sash with ragged flame tails */}
        <path
          d="M -38 -72 C -14 -68 14 -68 38 -72 C 34 -60 12 -58 -34 -60 Z"
          fill="#991b1b"
          stroke="#000000"
          strokeWidth={2.8}
        />
        <path
          d="M -14 -68 L -24 -24 L -12 -30 L -18 -8 L -6 -16 L -8 -68"
          fill="#7f1d1d"
          stroke="#000000"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Left Arm with Wicked Talons */}
        <g transform={`translate(-38 -134) rotate(${l1})`}>
          <path
            d="M -8 0 L -16 40 L 4 38 L 8 0 Z"
            fill={`url(#iblis-robe-${uid})`}
            stroke="#000000"
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <g transform={`translate(-8 38) rotate(${l2})`}>
            <path
              d="M -8 0 L -18 40 L -8 38 L -14 50 L 4 40 L 8 0 Z"
              fill={`url(#iblis-robe-${uid})`}
              stroke="#000000"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            {/* Left Claw Hand with Sharp Talons */}
            <g transform="translate(-6 44)">
              <ellipse cx="0" cy="4" rx="8" ry="6" fill={charcoalDark} stroke="#000000" strokeWidth={2} />
              {/* 4 Razor Talons */}
              <path d="M -6 6 L -12 18 L -4 14" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
              <path d="M -2 8 L -4 22 L 2 16" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
              <path d="M 2 8 L 4 22 L 8 16" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
              <path d="M 6 6 L 12 18 L 10 12" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
            </g>
          </g>
        </g>

        {/* Right Arm with Pointing Claw (Active during Beat 4) */}
        <g transform={`translate(38 -134) rotate(${r1})`}>
          <path
            d="M 8 0 L 16 40 L -4 38 L -8 0 Z"
            fill={`url(#iblis-robe-${uid})`}
            stroke="#000000"
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <g transform={`translate(8 38) rotate(${r2})`}>
            <path
              d="M 8 0 L 18 40 L 8 38 L 14 50 L -4 40 L -8 0 Z"
              fill={`url(#iblis-robe-${uid})`}
              stroke="#000000"
              strokeWidth={3}
              strokeLinejoin="round"
            />
            {/* Right Claw Hand */}
            <g transform="translate(6 44)">
              <ellipse cx="0" cy="4" rx="8" ry="6" fill={charcoalDark} stroke="#000000" strokeWidth={2} />
              {/* In 'point' or aggressive stance, index talon points sharply forward! */}
              {pose === "point" ? (
                <>
                  {/* Pointing Index Talon */}
                  <path d="M 4 2 L 28 8 L 10 14 Z" stroke="#000000" strokeWidth={2.4} fill={obsidianBlack} />
                  {/* Curled other talons */}
                  <path d="M -2 6 L -6 14 L 0 12" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
                  <path d="M 2 6 L 2 15 L 6 12" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
                </>
              ) : (
                <>
                  <path d="M -6 6 L -10 18 L -4 14" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
                  <path d="M -2 8 L -2 22 L 4 16" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
                  <path d="M 2 8 L 6 22 L 10 16" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
                  <path d="M 6 6 L 14 18 L 10 12" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
                </>
              )}
            </g>
          </g>
        </g>

        {/* Neck & Demonic Visage with Sweeping Horns */}
        <g transform={`translate(0 -150) rotate(${head})`}>
          {/* Muscular Neck */}
          <polygon points="-12,-8 12,-8 16,14 -16,14" fill={obsidianBlack} stroke="#000000" strokeWidth={2.6} />

          {/* Sweeping Magnificent Curved Obsidian Demon Horns */}
          <g transform={`rotate(${expelledProgress * 32})`}>
            {/* Left Curved Demon Horn */}
            <g>
              <path
                d={`M -14 -22
                   C -32 -24 -56 -36 -68 -66
                   C -76 -88 -72 -118 -56 -142
                   C -48 -154 -36 -156 -30 -144
                   C -26 -134 -32 -118 -40 -102
                   C -48 -84 -44 -64 -26 -44
                   C -18 -34 -10 -28 -6 -24 Z`}
                fill={`url(#horn-grad-${uid})`}
                stroke="#000000"
                strokeWidth={3}
                strokeLinejoin="round"
              />
              {/* Horn texture ridges */}
              <path d="M -24 -30 Q -32 -36 -40 -34" stroke="#000000" strokeWidth={2} fill="none" />
              <path d="M -38 -56 Q -48 -64 -58 -60" stroke="#000000" strokeWidth={2} fill="none" />
              <path d="M -46 -88 Q -56 -96 -64 -90" stroke="#000000" strokeWidth={2} fill="none" />
              <path d="M -36 -122 Q -44 -128 -52 -122" stroke="#000000" strokeWidth={1.8} fill="none" />
              {/* Molten glowing tip */}
              {expelledProgress < 0.6 && (
                <circle cx="-38" cy="-146" r="5" fill={magmaYellow} filter={`url(#eye-glow-${uid})`} opacity={0.8} />
              )}
            </g>

            {/* Right Curved Demon Horn */}
            <g transform="scale(-1 1)">
              <path
                d={`M -14 -22
                   C -32 -24 -56 -36 -68 -66
                   C -76 -88 -72 -118 -56 -142
                   C -48 -154 -36 -156 -30 -144
                   C -26 -134 -32 -118 -40 -102
                   C -48 -84 -44 -64 -26 -44
                   C -18 -34 -10 -28 -6 -24 Z`}
                fill={`url(#horn-grad-${uid})`}
                stroke="#000000"
                strokeWidth={3}
                strokeLinejoin="round"
              />
              <path d="M -24 -30 Q -32 -36 -40 -34" stroke="#000000" strokeWidth={2} fill="none" />
              <path d="M -38 -56 Q -48 -64 -58 -60" stroke="#000000" strokeWidth={2} fill="none" />
              <path d="M -46 -88 Q -56 -96 -64 -90" stroke="#000000" strokeWidth={2} fill="none" />
              <path d="M -36 -122 Q -44 -128 -52 -122" stroke="#000000" strokeWidth={1.8} fill="none" />
              {expelledProgress < 0.6 && (
                <circle cx="-38" cy="-146" r="5" fill={magmaYellow} filter={`url(#eye-glow-${uid})`} opacity={0.8} />
              )}
            </g>

            {/* Sharp Brow Hornlets / Demon Crown Crest */}
            <path d="M -10 -34 L -22 -56 L -4 -44 Z" fill={obsidianBlack} stroke="#000000" strokeWidth={2.4} />
            <path d="M 10 -34 L 22 -56 L 4 -44 Z" fill={obsidianBlack} stroke="#000000" strokeWidth={2.4} />
          </g>

          {/* Demonic Skull Shape: Angular Jaw & Sharp Pointed Chin */}
          <path
            d={`M -24 -16
               C -32 -36 -30 -56 0 -60
               C 30 -56 32 -36 24 -16
               C 18 4 10 18 0 26
               C -10 18 -18 4 -24 -16 Z`}
            fill={obsidianBlack}
            stroke="#000000"
            strokeWidth={3.6}
            strokeLinejoin="round"
          />

          {/* Heavy Furrowed Brow Plate */}
          <path
            d="M -26 -38 Q 0 -30 26 -38 L 20 -26 Q 0 -20 -20 -26 Z"
            fill="#12141a"
            stroke="#000000"
            strokeWidth={2.6}
          />

          {/* Slanted Demonic Fiery Eyes */}
          {/* Left Eye */}
          <g transform="translate(-13 -26) rotate(-14)">
            <polygon
              points="-12,-4 8,-4 12,4 -6,4"
              fill={expelledProgress > 0.6 ? "#3f3f46" : "#450a0a"}
              stroke="#000000"
              strokeWidth={1.8}
            />
            {/* Blazing Slit Iris */}
            <polygon
              points="-6,0 0,-3 6,0 0,3"
              fill={expelledProgress > 0.6 ? "#71717a" : magmaYellow}
            />
            {expelledProgress < 0.6 && (
              <circle cx="0" cy="0" r="5.5" fill={magmaOrange} filter={`url(#eye-glow-${uid})`} opacity={0.85} />
            )}
          </g>

          {/* Right Eye */}
          <g transform="translate(13 -26) rotate(14)">
            <polygon
              points="-8,-4 12,-4 6,4 -12,4"
              fill={expelledProgress > 0.6 ? "#3f3f46" : "#450a0a"}
              stroke="#000000"
              strokeWidth={1.8}
            />
            {/* Blazing Slit Iris */}
            <polygon
              points="-6,0 0,-3 6,0 0,3"
              fill={expelledProgress > 0.6 ? "#71717a" : magmaYellow}
            />
            {expelledProgress < 0.6 && (
              <circle cx="0" cy="0" r="5.5" fill={magmaOrange} filter={`url(#eye-glow-${uid})`} opacity={0.85} />
            )}
          </g>

          {/* Sinister Mouth & Fangs */}
          {talking > 0.5 && expelledProgress < 0.8 ? (
            /* Open roaring mouth with fangs when arguing */
            <g transform={`translate(0 ${talkJaw})`}>
              <path
                d="M -14 -4 Q 0 14 14 -4 Q 0 4 -14 -4 Z"
                fill="#ea580c"
                stroke="#000000"
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
              {/* Sharp Fangs */}
              <polygon points="-8,-4 -6,4 -4,-3" fill="#ffffff" />
              <polygon points="8,-4 6,4 4,-3" fill="#ffffff" />
              <polygon points="-6,10 -4,2 -2,9" fill="#ffffff" />
              <polygon points="6,10 4,2 2,9" fill="#ffffff" />
            </g>
          ) : (
            /* Sneering cruel mouth */
            <g>
              <path
                d="M -14 -6 Q 0 2 14 -6"
                stroke="#000000"
                strokeWidth={3}
                strokeLinecap="round"
                fill="none"
              />
              {/* Two menacing fang tips protruding */}
              <path d="M -7 -5 L -6 2 L -5 -4" fill="#ffffff" stroke="#000000" strokeWidth={1.2} />
              <path d="M 7 -5 L 6 2 L 5 -4" fill="#ffffff" stroke="#000000" strokeWidth={1.2} />
            </g>
          )}
        </g>
      </g>
      </g>
      </g>
    </g>
  );
};

export const HoopoePuppet: React.FC<{
  pal: Palette;
  x: number;
  y: number;
  scale: number;
  flip?: boolean;
  visible?: number;
  t: number;
  talking?: number;
  floating?: boolean;
  prop?: PuppetPropKind;
}> = ({
  pal: _pal,
  x,
  y,
  scale,
  flip = false,
  visible = 1,
  t,
  talking = 0,
  floating = false,
  prop = "none",
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);
  // Gentle flight / breathing bob
  const bob = floating ? Math.sin(t * 7) * 14 : Math.sin(t * 2.5) * 2;
  // Flapping wings when flying
  const wingAngle = floating ? Math.sin(t * 14) * 32 : 0;
  // Crest feather fan raise when talking/alert
  const crestSpread = 1 + (talking > 0 ? 0.35 : 0) + Math.sin(t * 3) * 0.08;

  return (
    <g
      transform={`translate(${x}, ${y + bob}) scale(${scale})`}
      opacity={visible}
    >
      <defs>
        <filter id={`hoopoe-cast-${uid}`} x="-40%" y="-30%" width="180%" height="160%">
          <feDropShadow
            dx={(shadowGeo.castDx * 0.65).toFixed(2)}
            dy={(shadowGeo.castDy * 0.65).toFixed(2)}
            stdDeviation={(shadowGeo.castBlur * 0.65).toFixed(2)}
            floodColor={light.shadowColor}
            floodOpacity={shadowGeo.castOpacity.toFixed(3)}
          />
        </filter>
        <filter id={`hoopoe-contact-${uid}`} x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation={(shadowGeo.contactBlur * 0.65).toFixed(2)} />
        </filter>
      </defs>
      {/* Soft Ground Shadow if perched */}
      {!floating && (
        <ellipse
          cx={shadowGeo.contactOffsetX * 0.55}
          cy={4 + shadowGeo.contactOffsetY * 0.6}
          rx={shadowGeo.contactRx * 0.52}
          ry={shadowGeo.contactRy * 0.58}
          fill={light.shadowColor}
          opacity={shadowGeo.contactOpacity}
          filter={`url(#hoopoe-contact-${uid})`}
        />
      )}
      <g filter={`url(#hoopoe-cast-${uid})`}>
      <g transform={flip ? "scale(-1, 1)" : undefined}>

        {/* Slender Dark Bird Feet / Claws touching ground */}
        {!floating && (
          <g stroke="#1e293b" strokeWidth={2.6} strokeLinecap="round">
            <line x1="-8" y1="0" x2="-8" y2="10" />
            <line x1="-8" y1="10" x2="-15" y2="10" />
            <line x1="-8" y1="10" x2="-2" y2="10" />
            <line x1="8" y1="0" x2="8" y2="10" />
            <line x1="8" y1="10" x2="1" y2="10" />
            <line x1="8" y1="10" x2="15" y2="10" />
          </g>
        )}

        {/* Sleek Graduated Black Tail with Elegant White Chevron */}
        <g transform="translate(-18, 5) rotate(32)">
          {/* Main Black Feathers with Crisp Amber-Gold Outline */}
          <path
            d="M 0 -8 L -42 2 L -38 20 L 0 8 Z"
            fill="#020617"
            stroke="#b45309"
            strokeWidth={1.5}
          />
          {/* Broad Clean White Chevron Band across the tail */}
          <path
            d="M -16 -3 L -28 0 L -25 15 L -13 11 Z"
            fill="#ffffff"
            stroke="#94a3b8"
            strokeWidth={0.8}
          />
          {/* Fine Feather Barb Separations */}
          <line x1="-42" y1="8" x2="-4" y2="1" stroke="#334155" strokeWidth={1.2} />
          <line x1="-40" y1="14" x2="-4" y2="5" stroke="#334155" strokeWidth={1.2} />
        </g>

        {/* Distant / Underwing in flight (when floating) */}
        {floating && (
          <g transform={`translate(-6, -24) rotate(${-wingAngle})`}>
            {/* Arched primary flight feathers */}
            <path
              d="M 0 0 C -25 -42 -65 -50 -92 -24 C -68 -10 -35 5 0 0 Z"
              fill="#020617"
              stroke="#f59e0b"
              strokeWidth={2}
            />
            {/* Warm cinnamon covert base */}
            <path
              d="M 0 0 C -15 -18 -35 -20 -48 -8 C -30 -2 -15 2 0 0 Z"
              fill="#ea580c"
            />
            {/* Bold White Zebra Wing Stripes */}
            <path d="M -32 -26 L -58 -16 L -52 -6 L -26 -16 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
            <path d="M -60 -34 L -85 -20 L -80 -12 L -54 -24 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
          </g>
        )}

        {/* Warm Cinnamon-Buff Body & Breast */}
        <path
          d="M -22 2 C -28 -25 -12 -46 16 -42 C 38 -36 48 -14 36 12 C 24 28 -6 24 -22 2 Z"
          fill="#ea580c"
          stroke="#7c2d12"
          strokeWidth={2.6}
        />
        {/* Soft Golden Breast Highlights */}
        <path
          d="M 6 -36 C 24 -30 32 -14 24 6 C 16 16 0 12 6 -36 Z"
          fill="#fb923c"
          opacity={0.85}
        />

        {/* Folded Perched Wing along flank (when NOT floating) */}
        {!floating && (
          <g transform="translate(-10, -18)">
            {/* Main Black Folded Wing with Golden Rim Outline */}
            <path
              d="M 2 0 C -18 16 -40 28 -52 32 C -36 22 -16 6 2 0 Z"
              fill="#020617"
              stroke="#b45309"
              strokeWidth={2}
            />
            {/* Warm Cinnamon Shoulder / Coverts */}
            <path
              d="M 2 0 C -8 6 -16 12 -22 10 C -14 4 -6 1 2 0 Z"
              fill="#ea580c"
            />
            {/* Bold White Chevron Zebra Bands */}
            <path d="M -10 6 L -28 19 L -25 24 L -7 10 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
            <path d="M -22 12 L -42 25 L -38 29 L -18 16 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
          </g>
        )}

        {/* Foreground Flapping Wing when in flight */}
        {floating && (
          <g transform={`translate(6, -24) rotate(${wingAngle})`}>
            {/* Arched flight feathers with golden rim stroke */}
            <path
              d="M 0 0 C 25 -48 70 -54 98 -26 C 72 -12 38 6 0 0 Z"
              fill="#020617"
              stroke="#f59e0b"
              strokeWidth={2.2}
            />
            {/* Cinnamon covert base */}
            <path
              d="M 0 0 C 18 -20 40 -22 54 -8 C 34 -2 18 2 0 0 Z"
              fill="#ea580c"
            />
            {/* Bold White Zebra Wing Stripes */}
            <path d="M 32 -30 L 62 -18 L 56 -8 L 26 -19 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
            <path d="M 64 -38 L 92 -22 L 86 -14 L 58 -27 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.8} />
          </g>
        )}

        {/* Sleek Head & Neck (Cinnamon Buff) */}
        <circle cx="26" cy="-48" r="15" fill="#ea580c" stroke="#7c2d12" strokeWidth={2.2} />

        {/* Distinctive Fan Crest Feathers (عرف الهدهد الشريف) */}
        <g transform={`translate(20, -58) scale(${crestSpread})`}>
          {[-25, -15, -5, 5, 15, 25, 35].map((angle, cIdx) => {
            const rad = (angle * Math.PI) / 180;
            const len = 30 + (cIdx === 3 ? 7 : 0);
            const fx = Math.sin(rad) * len;
            const fy = -Math.cos(rad) * len;
            return (
              <g key={`crest-${cIdx}`}>
                {/* Slender Orange Quill */}
                <line x1="0" y1="0" x2={fx} y2={fy} stroke="#ea580c" strokeWidth={3.2} strokeLinecap="round" />
                {/* White Sub-terminal Spot */}
                <circle cx={fx * 0.82} cy={fy * 0.82} r="3" fill="#ffffff" stroke="#cbd5e1" strokeWidth={0.5} />
                {/* Jet-Black Feather Apex */}
                <circle cx={fx} cy={fy} r="2.6" fill="#020617" />
              </g>
            );
          })}
        </g>

        {/* Long Slender Down-Curved Beak (المنقار المعقوف) */}
        <path
          d="M 38 -48 Q 64 -44 82 -36 Q 62 -40 38 -43 Z"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth={1.6}
        />

        {/* Royal Letter in Beak (when carrying the letter from Sulaiman) */}
        {prop === "scroll" && (
          <g transform="translate(68, -38) rotate(24)">
            {/* Rolled Royal Parchment */}
            <rect x="-15" y="-6" width="30" height="12" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth={1.8} />
            <line x1="-13" y1="-2" x2="13" y2="-2" stroke="#b45309" strokeWidth={1.2} />
            <line x1="-11" y1="2" x2="11" y2="2" stroke="#b45309" strokeWidth={1.2} />
            {/* Golden Ribbon with Solomon's Royal Seal */}
            <circle cx="0" cy="0" r="5" fill="#dc2626" stroke="#fbbf24" strokeWidth={1.4} />
            <polygon points="0,-2.8 2.2,2.8 -2.2,2.8" fill="#fbbf24" />
          </g>
        )}
      </g>
      </g>
    </g>
  );
};

// Single Realistic Feathered Wing Unit for Archangel Jibreel's Seraphic Form
const JibreelSingleWingUnit: React.FC<{
  uid: string;
  grad1: string;
  grad2: string;
  grad3: string;
  goldStroke: string;
  scale?: number;
  rot?: number;
  offsetX?: number;
  offsetY?: number;
  opacity?: number;
}> = ({
  uid: _uid,
  grad1,
  grad2,
  grad3,
  goldStroke,
  scale = 2.6,
  rot = 0,
  offsetX = 0,
  offsetY = 0,
  opacity = 1,
}) => {
  return (
    <g transform={`translate(${offsetX} ${offsetY}) rotate(${rot}) scale(${scale})`} opacity={opacity}>
      {/* Soft celestial feather aura */}
      <ellipse cx="-70" cy="-110" rx="85" ry="100" fill="#ffffff" opacity={0.16} />

      {/* PRIMARY FLIGHT FEATHERS (Bottom to Top, long curved overlapping quills) */}
      {/* Primary 7 */}
      <path
        d="M -25 -86 C -44 -90 -68 -92 -92 -82 C -98 -80 -97 -74 -92 -70 C -80 -62 -60 -56 -40 -54 Z"
        fill={grad2}
        stroke={goldStroke}
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <path d="M -34 -85 C -55 -87 -74 -85 -92 -82" stroke="#fde047" strokeWidth={0.8} opacity={0.8} fill="none" />
      <circle cx="-92" cy="-76" r={1.6} fill="#ef4444" stroke="#fbbf24" strokeWidth={0.4} />

      {/* Primary 6 */}
      <path
        d="M -28 -94 C -50 -100 -78 -108 -108 -104 C -115 -103 -114 -96 -108 -91 C -94 -80 -70 -72 -46 -68 Z"
        fill={grad1}
        stroke={goldStroke}
        strokeWidth={1.2}
        strokeLinejoin="round"
      />
      <path d="M -38 -95 C -64 -100 -86 -103 -108 -104" stroke="#ffffff" strokeWidth={0.8} opacity={0.85} fill="none" />
      <circle cx="-108" cy="-98" r={1.8} fill="#ffffff" stroke="#fbbf24" strokeWidth={0.4} />

      {/* Primary 5 */}
      <path
        d="M -30 -102 C -55 -112 -88 -125 -120 -128 C -128 -129 -127 -121 -120 -115 C -105 -100 -76 -88 -50 -82 Z"
        fill={grad2}
        stroke={goldStroke}
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <path d="M -42 -106 C -72 -116 -98 -123 -120 -128" stroke="#fde047" strokeWidth={0.85} opacity={0.85} fill="none" />
      <circle cx="-120" cy="-122" r={1.8} fill="#ef4444" stroke="#fbbf24" strokeWidth={0.4} />

      {/* Primary 4 */}
      <path
        d="M -30 -110 C -58 -125 -95 -145 -130 -155 C -138 -158 -138 -150 -130 -142 C -114 -124 -80 -108 -52 -98 Z"
        fill={grad1}
        stroke={goldStroke}
        strokeWidth={1.3}
        strokeLinejoin="round"
      />
      <path d="M -42 -118 C -76 -134 -106 -146 -130 -155" stroke="#ffffff" strokeWidth={0.9} opacity={0.9} fill="none" />
      <circle cx="-130" cy="-149" r={2.0} fill="#ffffff" stroke="#fbbf24" strokeWidth={0.4} />

      {/* Primary 3 */}
      <path
        d="M -28 -118 C -58 -138 -98 -165 -136 -185 C -144 -190 -144 -182 -136 -172 C -120 -150 -82 -125 -52 -110 Z"
        fill={grad2}
        stroke={goldStroke}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <path d="M -42 -128 C -78 -150 -110 -172 -136 -185" stroke="#fde047" strokeWidth={0.9} opacity={0.9} fill="none" />
      <circle cx="-136" cy="-178" r={2.0} fill="#ef4444" stroke="#fbbf24" strokeWidth={0.4} />

      {/* Primary 2 */}
      <path
        d="M -25 -125 C -55 -150 -95 -185 -138 -215 C -146 -222 -147 -214 -140 -204 C -122 -178 -82 -142 -50 -122 Z"
        fill={grad1}
        stroke={goldStroke}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <path d="M -40 -138 C -78 -168 -112 -198 -139 -216" stroke="#ffffff" strokeWidth={1.0} opacity={0.92} fill="none" />
      <circle cx="-140" cy="-210" r={2.2} fill="#ffffff" stroke="#fbbf24" strokeWidth={0.5} />

      {/* Primary 1 (Longest Top Outer Feather) */}
      <path
        d="M -20 -130 C -50 -160 -90 -205 -135 -245 C -145 -254 -148 -246 -140 -234 C -120 -204 -80 -160 -45 -135 Z"
        fill={grad1}
        stroke={goldStroke}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path d="M -35 -145 C -75 -185 -110 -220 -138 -246" stroke="#fde047" strokeWidth={1.0} opacity={0.95} fill="none" />
      <circle cx="-140" cy="-240" r={2.4} fill="#ffffff" stroke="#fbbf24" strokeWidth={0.5} />

      {/* SECONDARY FLIGHT FEATHERS (Lower Trailing Edge) */}
      <path
        d="M -22 -78 C -38 -80 -56 -78 -76 -65 C -82 -61 -80 -56 -74 -54 C -64 -48 -48 -44 -34 -42 Z"
        fill={grad3}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -20 -70 C -34 -70 -48 -66 -62 -52 C -67 -48 -65 -43 -60 -42 C -50 -38 -38 -34 -28 -32 Z"
        fill={grad2}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -18 -62 C -30 -60 -40 -54 -50 -40 C -54 -36 -52 -32 -48 -31 C -40 -28 -30 -24 -22 -22 Z"
        fill={grad3}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -16 -54 C -26 -50 -34 -44 -40 -30 C -44 -26 -41 -22 -37 -21 C -30 -18 -22 -16 -16 -14 Z"
        fill={grad2}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />

      {/* GREATER COVERT FEATHERS (Mid-tier rounded overlapping scalloped feathers) */}
      <path
        d="M -10 -115 C -25 -130 -50 -150 -75 -165 C -80 -168 -84 -164 -80 -158 C -68 -140 -48 -118 -25 -105 Z"
        fill={grad3}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -12 -105 C -25 -118 -48 -135 -70 -146 C -75 -148 -78 -144 -74 -138 C -62 -122 -44 -104 -25 -92 Z"
        fill={grad1}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -14 -95 C -25 -105 -44 -118 -64 -125 C -68 -126 -70 -122 -66 -117 C -56 -104 -38 -88 -22 -78 Z"
        fill={grad3}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -14 -85 C -22 -92 -38 -100 -54 -104 C -58 -105 -59 -101 -56 -96 C -48 -85 -32 -74 -18 -66 Z"
        fill={grad1}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />

      {/* LESSER COVERT FEATHERS (Soft downy shoulder base) */}
      <path
        d="M -8 -130 C -18 -145 -35 -155 -50 -158 C -56 -159 -58 -154 -54 -148 C -44 -135 -30 -120 -15 -110 Z"
        fill="#ffffff"
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -6 -120 C -15 -132 -28 -140 -40 -140 C -45 -140 -46 -135 -42 -130 C -34 -118 -22 -106 -12 -98 Z"
        fill={grad3}
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
      <path
        d="M -4 -105 C -12 -116 -24 -122 -34 -120 C -38 -120 -39 -116 -36 -112 C -28 -102 -18 -92 -8 -86 Z"
        fill="#ffffff"
        stroke={goldStroke}
        strokeWidth={1.1}
        strokeLinejoin="round"
      />
    </g>
  );
};

// Colossal Articulated Feathered Wing Half for Archangel Jibreel (600 Wings Architecture)
const JibreelColossalWingHalf: React.FC<{
  side: 1 | -1;
  uid: string;
  t: number;
  isDescending: boolean;
}> = ({ side, uid, t, isDescending }) => {
  // Harmonic multi-tier wing flap waves
  const flapPrimary = Math.sin(t * 1.6) * (isDescending ? 1.5 : 4.5);
  const flapSecondary = Math.sin(t * 1.6 + 0.5) * (isDescending ? 2 : 5.5);
  const flapTertiary = Math.sin(t * 1.6 + 1.1) * (isDescending ? 1.5 : 4);

  // Spread across the canvas in Beat 2, gracefully folded along the sides in Beat 3 & 4
  const rotUpper = (isDescending ? -65 : -30) + flapPrimary;
  const rotHorizon = (isDescending ? -85 : -55) + flapSecondary;
  const rotLower = (isDescending ? -95 : -80) + flapTertiary;
  const rotBg = (isDescending ? -75 : -42) + flapPrimary * 0.7;

  const sMult = isDescending ? 0.88 : 1.0;

  return (
    <g transform={`translate(${side * 25} -85) scale(${side} 1)`}>
      {/* Tier 0: Rear Gilded Seraphic Depth Wing (Pure Celestial Gold Plumage) */}
      <JibreelSingleWingUnit
        uid={uid}
        grad1={`url(#jibreel-wing-3-${uid})`}
        grad2={`url(#jibreel-wing-3-${uid})`}
        grad3={`url(#jibreel-wing-3-${uid})`}
        goldStroke="#fbbf24"
        scale={1.75 * sMult}
        rot={rotBg}
        offsetX={-5}
        offsetY={-10}
        opacity={0.45}
      />

      {/* Tier 1: Upper Stratospheric Soaring Wing (Towering Primary Wing) */}
      <JibreelSingleWingUnit
        uid={uid}
        grad1={`url(#jibreel-wing-1-${uid})`}
        grad2={`url(#jibreel-wing-2-${uid})`}
        grad3={`url(#jibreel-wing-3-${uid})`}
        goldStroke="#fbbf24"
        scale={1.55 * sMult}
        rot={rotUpper}
        offsetX={0}
        offsetY={-15}
        opacity={1}
      />

      {/* Tier 2: Main Outspread Horizon Wing (Colossal Sky-Filling Wing) */}
      <JibreelSingleWingUnit
        uid={uid}
        grad1={`url(#jibreel-wing-2-${uid})`}
        grad2={`url(#jibreel-wing-1-${uid})`}
        grad3={`url(#jibreel-wing-3-${uid})`}
        goldStroke="#fbbf24"
        scale={1.68 * sMult}
        rot={rotHorizon}
        offsetX={-10}
        offsetY={0}
        opacity={0.96}
      />

      {/* Tier 3: Lower Descending Wing (Framing Side Mantle) */}
      <JibreelSingleWingUnit
        uid={uid}
        grad1={`url(#jibreel-wing-3-${uid})`}
        grad2={`url(#jibreel-wing-2-${uid})`}
        grad3={`url(#jibreel-wing-1-${uid})`}
        goldStroke="#fbbf24"
        scale={1.42 * sMult}
        rot={rotLower}
        offsetX={-12}
        offsetY={18}
        opacity={0.92}
      />
    </g>
  );
};

export const JibreelPuppet: React.FC<{
  pal: Palette;
  x: number;
  y: number;
  scale: number;
  flip?: boolean;
  visible?: number;
  t: number;
  talking?: number;
  floating?: boolean;
  pose?: PuppetPose;
  fullBodyLight?: boolean;
}> = ({
  pal: _pal,
  x,
  y,
  scale,
  flip = false,
  visible = 1,
  t,
  talking: _talking = 0,
  floating: _floating = true,
  pose = "stand",
  fullBodyLight = false,
}) => {
  const uid = useId().replace(/:/g, "");
  const visualStyle = useVisualStyle();

  // Majestic floating and cosmic breathing
  const floatBob = Math.sin(t * 1.4) * 12;
  const breathe = 1 + Math.sin(t * 1.8) * 0.035;

  // Proximity mode during descent (Beat 3 & 4)
  const isDescending =
    pose === "lookUp" || pose === "bow" || pose === "point" || pose === "give" || pose === "receive";

  const rayRotation = (t * 18) % 360;

  return (
    <g
      transform={`translate(${x} ${y + floatBob}) scale(${scale * (flip ? -1 : 1)} ${scale})`}
      opacity={visible * (fullBodyLight ? 0.78 : 1)}
      filter={fullBodyLight ? `url(#jibreel-glow-${uid})` : undefined}
    >
      <defs>
        {fullBodyLight && (
          <filter id={`jibreel-glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="7"
              floodColor={visualStyle.ink.noorCoreTint}
              floodOpacity="0.72"
            />
          </filter>
        )}
        {/* Core celestial radiance */}
        <radialGradient id={`jibreel-core-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="25%" stopColor="#fef08a" stopOpacity={0.9} />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity={0.6} />
          <stop offset="80%" stopColor="#10b981" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#047857" stopOpacity={0} />
        </radialGradient>

        {/* Primary Wing Gradient */}
        <linearGradient id={`jibreel-wing-1-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={fullBodyLight ? "#ffffff" : "#047857"} stopOpacity={fullBodyLight ? 0.88 : 1} />
          <stop offset="35%" stopColor={fullBodyLight ? "#fef9c3" : "#10b981"} stopOpacity={fullBodyLight ? 0.78 : 1} />
          <stop offset="70%" stopColor={fullBodyLight ? "#e0f2fe" : "#0284c7"} stopOpacity={fullBodyLight ? 0.68 : 1} />
          <stop offset="100%" stopColor={fullBodyLight ? "#bae6fd" : "#38bdf8"} stopOpacity={fullBodyLight ? 0.55 : 1} />
        </linearGradient>

        {/* Secondary Wing Gradient */}
        <linearGradient id={`jibreel-wing-2-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={fullBodyLight ? "#fef9c3" : "#064e3b"} stopOpacity={fullBodyLight ? 0.82 : 1} />
          <stop offset="38%" stopColor={fullBodyLight ? "#ffffff" : "#059669"} stopOpacity={fullBodyLight ? 0.75 : 1} />
          <stop offset="75%" stopColor={fullBodyLight ? "#bae6fd" : "#0369a1"} stopOpacity={fullBodyLight ? 0.62 : 1} />
          <stop offset="100%" stopColor={fullBodyLight ? "#e0f2fe" : "#38bdf8"} stopOpacity={fullBodyLight ? 0.48 : 1} />
        </linearGradient>

        {/* Tertiary Celestial Plumage */}
        <linearGradient id={`jibreel-wing-3-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={fullBodyLight ? "#ffffff" : "#059669"} stopOpacity={fullBodyLight ? 0.92 : 1} />
          <stop offset="45%" stopColor={fullBodyLight ? "#fef9c3" : "#10b981"} stopOpacity={fullBodyLight ? 0.82 : 1} />
          <stop offset="85%" stopColor="#fef08a" stopOpacity={fullBodyLight ? 0.72 : 1} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={fullBodyLight ? 0.62 : 1} />
        </linearGradient>

        {/* Golden feather rim */}
        <linearGradient id={`jibreel-gold-trim-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
      </defs>

      {/* Atmospheric archangelic background aura */}
      <circle cx={0} cy={-120} r={460 * breathe} fill={`url(#jibreel-core-${uid})`} opacity={0.38} />
      <circle cx={0} cy={-120} r={240 * breathe} fill={`url(#jibreel-core-${uid})`} opacity={0.65} />

      {/* Colossal 600 Feathered Wings: Authentic Left Wing and Right Wing Architecture */}
      <JibreelColossalWingHalf side={1} uid={uid} t={t} isDescending={isDescending} />
      <JibreelColossalWingHalf side={-1} uid={uid} t={t} isDescending={isDescending} />

      {/* Central Archangelic Body (Towering pillar of divine light & celestial robes) */}
      <g>
        {/* Luminous Robes of Archangelic Radiance */}
        <path
          d="M -38 -80 L 38 -80 L 52 140 C 35 160 -35 160 -52 140 Z"
          fill={fullBodyLight ? "#ffffff" : "#f8fafc"}
          fillOpacity={fullBodyLight ? 0.82 : 1}
          stroke={fullBodyLight ? "#fef9c3" : "#0284c7"}
          strokeWidth={fullBodyLight ? 1.5 : 2.8}
        />
        {/* Layered Celestial Sash & Mantle */}
        <path
          d="M -34 -75 L 34 -75 L 42 135 C 28 150 -28 150 -42 135 Z"
          fill={fullBodyLight ? "#fef9c3" : "#e0e7ff"}
          opacity={fullBodyLight ? 0.45 : 0.85}
        />
        {/* Emerald and Gold Royal Sash */}
        <path
          d="M -40 -15 C -20 -25 20 -25 40 -15 L 44 15 C 20 5 -20 5 -44 15 Z"
          fill={fullBodyLight ? "#fef08a" : "#047857"}
          fillOpacity={fullBodyLight ? 0.78 : 1}
          stroke={fullBodyLight ? "#ffffff" : "#fbbf24"}
          strokeWidth={fullBodyLight ? 1.4 : 2}
        />
        <rect x={-14} y={-10} width={28} height={20} rx={4} fill="#fbbf24" stroke="#d97706" strokeWidth={1.5} />
        <circle cx={0} cy={0} r={4.5} fill="#ffffff" />

        {/* Archangelic Pectoral Light Collar */}
        <path
          d="M -30 -60 C -15 -45 15 -45 30 -60 L 35 -72 C 18 -55 -18 -55 -35 -72 Z"
          fill="#38bdf8"
          stroke="#fef08a"
          strokeWidth={1.8}
        />
      </g>

      {/* Archangelic Head: Sublime Radiant Celestial Sunburst (Strictly Zero Face Features) */}
      <g transform="translate(0, -135)">
        {/* Inner white core */}
        <circle cx={0} cy={0} r={42 * breathe} fill="#ffffff" opacity={0.95} />
        {/* Middle gold halo */}
        <circle cx={0} cy={0} r={78 * breathe} fill="#fef08a" opacity={0.7} />
        {/* Outer cyan aura */}
        <circle cx={0} cy={0} r={120 * breathe} fill="#38bdf8" opacity={0.35} />

        {/* 32 Rotating Sacred Rays of Light */}
        {Array.from({ length: 32 }).map((_, rIdx) => {
          const ang = ((rIdx * 11.25 + rayRotation) * Math.PI) / 180;
          const isMajor = rIdx % 4 === 0;
          const isMid = rIdx % 2 === 0;
          const rLen = (85 + (isMajor ? 85 : isMid ? 45 : 20)) * breathe;
          return (
            <line
              key={`jibreel-ray-${rIdx}`}
              x1={Math.cos(ang) * 35}
              y1={Math.sin(ang) * 35}
              x2={Math.cos(ang) * rLen}
              y2={Math.sin(ang) * rLen}
              stroke={isMajor ? "#ffffff" : isMid ? "#fef08a" : "#38bdf8"}
              strokeWidth={isMajor ? 3.5 : isMid ? 2.2 : 1.2}
              strokeLinecap="round"
              opacity={isMajor ? 0.9 : isMid ? 0.65 : 0.4}
            />
          );
        })}
      </g>

      {/* Cascading Sacred Pearls and Sparkles (الدر والياقوت المتناثر من ريشه) */}
      {Array.from({ length: 28 }).map((_, sIdx) => {
        const seed = sIdx * 29.4;
        const sx = Math.sin(seed + t * 2.2) * (260 + (sIdx * 16));
        const sy = ((((t * 60 + sIdx * 32) % 400)) - 160);
        const sR = 2.4 + (sIdx % 3);
        const op = Math.sin((sy / 240) * Math.PI) * 0.85;
        const isRuby = sIdx % 3 === 0;
        return (
          <circle
            key={`jibreel-spark-${sIdx}`}
            cx={sx}
            cy={sy}
            r={sR}
            fill={isRuby ? "#ef4444" : "#ffffff"}
            stroke="#fbbf24"
            strokeWidth={0.8}
            opacity={Math.max(0, op)}
          />
        );
      })}
    </g>
  );
};

export const JinnArtisanPuppet: React.FC<{
  pal: Palette;
  x: number;
  y: number;
  scale: number;
  pose: PuppetPose;
  prevPose: PuppetPose;
  blend: number;
  flip?: boolean;
  turnScaleX?: number;
  visible?: number;
  t: number;
  talking?: number;
  prop?: PuppetPropKind;
}> = ({
  pal: _pal,
  x,
  y,
  scale,
  pose,
  prevPose,
  blend,
  flip = false,
  visible = 1,
  t,
  talking: _talking = 0,
  prop = "chisel",
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);
  const from = POSES[prevPose] ?? POSES.stand;
  const to = POSES[pose] ?? POSES.stand;
  const f = Math.max(0, Math.min(1, blend));

  const breathe = Math.sin(t * 2.5) * 0.02;
  const flamePulse = (Math.sin(t * 4.5) + 1) * 0.5;
  const workMotion = Math.sin(t * 5.2);
  const headBob = Math.sin(t * 2.2) * 2;

  // Active craftsmanship animation
  const workArm = (pose === "craft" || pose === "hammer") ? workMotion * 18 : 0;
  const workTorso = (pose === "craft" || pose === "hammer") ? Math.abs(workMotion) * 6 : 0;

  const l1 = mix(from.l1, to.l1, f) - workTorso;
  const l2 = mix(from.l2, to.l2, f);
  const r1 = mix(from.r1, to.r1, f) + workArm;
  const r2 = mix(from.r2, to.r2, f);
  const head = mix(from.head, to.head, f) + headBob;
  const lean = mix(from.lean, to.lean, f) + workTorso * 0.5;

  const obsidianBlack = "#090a0f";
  const charcoalDark = "#181a20";
  const moltenOrange = "#ea580c";
  const moltenAmber = "#f59e0b";
  const moltenGold = "#fef08a";

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      opacity={visible}
    >
      <defs>
        <filter id={`jinn-cast-${uid}`} x="-35%" y="-25%" width="170%" height="150%">
          <feDropShadow
            dx={shadowGeo.castDx.toFixed(2)}
            dy={shadowGeo.castDy.toFixed(2)}
            stdDeviation={shadowGeo.castBlur.toFixed(2)}
            floodColor={light.shadowColor}
            floodOpacity={shadowGeo.castOpacity.toFixed(3)}
          />
        </filter>
        <filter id={`jinn-contact-${uid}`} x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation={shadowGeo.contactBlur.toFixed(2)} />
        </filter>
        {/* Jinn Smokeless Fire Core Aura Gradient */}
        <radialGradient id={`jinn-aura-${uid}`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor={moltenAmber} stopOpacity={0.45 + flamePulse * 0.25} />
          <stop offset="50%" stopColor={moltenOrange} stopOpacity={0.25} />
          <stop offset="100%" stopColor="#431407" stopOpacity={0} />
        </radialGradient>

        <linearGradient id={`jinn-skin-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#27272a" />
          <stop offset="50%" stopColor={charcoalDark} />
          <stop offset="100%" stopColor={obsidianBlack} />
        </linearGradient>

        <linearGradient id={`jinn-tunic-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b0764" />
          <stop offset="50%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        <filter id={`jinn-fire-blur-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
        </filter>
      </defs>

      {/* Smokeless Fire Aura & Rising Glowing Embers (مِن مَّارِجٍ مِّن نَّارٍ) */}
      <g opacity={0.85}>
        <ellipse
          cx="0"
          cy="-110"
          rx="85"
          ry="130"
          fill={`url(#jinn-aura-${uid})`}
          filter={`url(#jinn-fire-blur-${uid})`}
        />

        {[-32, -14, 8, 26, 42].map((ex, idx) => {
          const dy = -((t * (35 + idx * 8) + idx * 35) % 210);
          const dx = ex + Math.sin(t * 3 + idx) * 10;
          const op = (1 - Math.abs(dy) / 210) * (0.6 + flamePulse * 0.4);
          return (
            <circle
              key={`jinn-emb-${idx}`}
              cx={dx}
              cy={dy}
              r={1.8 + (idx % 2) * 1.2}
              fill={idx % 2 === 0 ? moltenGold : moltenOrange}
              opacity={op}
            />
          );
        })}
      </g>

      {/* Shadow Under Feet */}
      <ellipse
        cx={shadowGeo.contactOffsetX}
        cy={8 + shadowGeo.contactOffsetY}
        rx={shadowGeo.contactRx * 1.25}
        ry={shadowGeo.contactRy * 1.2}
        fill={light.shadowColor}
        opacity={shadowGeo.contactOpacity}
        filter={`url(#jinn-contact-${uid})`}
      />

      {/* Main Body */}
      <g filter={`url(#jinn-cast-${uid})`}>
      <g transform={flip ? "scale(-1 1)" : undefined}>
      <g transform={`rotate(${lean}) scale(1 ${1 + breathe})`}>
        {/* Powerful Jinn Feet with Bronze Anklets */}
        <path d="M -34 6 L -44 16 L -24 16 L -16 8 Z" fill={obsidianBlack} stroke="#000000" strokeWidth={2} />
        <path d="M 34 6 L 44 16 L 24 16 L 16 8 Z" fill={obsidianBlack} stroke="#000000" strokeWidth={2} />
        <rect x="-36" y="4" width="20" height="4" rx="1.5" fill="#ca8a04" />
        <rect x="16" y="4" width="20" height="4" rx="1.5" fill="#ca8a04" />

        {/* Heavy Stonemason Robe / Work Kilt */}
        <path
          d={`M -48 -140
             C -58 -90 -72 -20 -78 12
             C -50 16 0 16 78 12
             C 72 -20 58 -90 48 -140 Z`}
          fill={`url(#jinn-tunic-${uid})`}
          stroke="#000000"
          strokeWidth={3}
          strokeLinejoin="round"
        />

        {/* Heavy Leather Craftsman Apron with Tool Marks */}
        <polygon
          points="-36,-110 36,-110 30,6 -30,6"
          fill="#451a03"
          stroke="#1c1917"
          strokeWidth={2.4}
        />
        <line x1="-30" y1="-80" x2="30" y2="-80" stroke="#78350f" strokeWidth={1.8} />
        <line x1="-28" y1="-40" x2="28" y2="-40" stroke="#78350f" strokeWidth={1.8} />

        {/* Glowing Magma Fissures Across Chest and Torso */}
        <g stroke={moltenOrange} strokeWidth={2.5} fill="none" opacity={0.85}>
          <path d="M 0 -130 L -12 -100 L -6 -75 L -18 -45" />
          <path d="M 0 -130 L 14 -95 L 8 -70 L 16 -40" />
          <path d="M -12 -100 L 14 -95" stroke={moltenGold} strokeWidth={1.5} />
        </g>

        {/* Heavy Embossed Bronze Tool Belt & Hanging Hammer/Chisel Holster */}
        <g transform="translate(0, -68)">
          <rect x="-42" y="0" width="84" height="16" rx="3" fill="#b45309" stroke="#451a03" strokeWidth={2.2} />
          <rect x="-38" y="2" width="76" height="12" fill="#d97706" />
          {[-30, -15, 0, 15, 30].map((bx, idx) => (
            <circle key={`belt-riv-${idx}`} cx={bx} cy="8" r="2.5" fill="#fef08a" stroke="#78350f" strokeWidth={0.8} />
          ))}
          <path d="M 12 16 L 20 52 L 8 52 L 4 16 Z" fill="#292524" stroke="#000000" strokeWidth={1.8} />
        </g>

        {/* Left Arm with Heavy Bronze Mason Vambrace */}
        <g transform={`translate(-42 -136) rotate(${l1})`}>
          <path
            d="M -10 0 L -18 42 L 6 40 L 10 0 Z"
            fill={`url(#jinn-skin-${uid})`}
            stroke="#000000"
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <path d="M -2 6 L -8 32" stroke={moltenOrange} strokeWidth={1.8} fill="none" />

          {/* Forearm & Hand */}
          <g transform={`translate(-8 40) rotate(${l2})`}>
            <rect x="-12" y="2" width="22" height="26" rx="3" fill="#b45309" stroke="#451a03" strokeWidth={1.8} />
            <line x1="-12" y1="14" x2="10" y2="14" stroke="#fef08a" strokeWidth={1.5} />

            <ellipse cx="-2" cy="34" rx="8" ry="7" fill={charcoalDark} stroke="#000000" strokeWidth={2} />

            {/* Left Hand Prop: Chisel when holding chisel/hammer pair */}
            {prop === "chisel" || prop === "hammer" ? (
              <g transform="translate(-2, 38) rotate(25)">
                <rect x="-4" y="-22" width="8" height="42" rx="1.5" fill="#78716c" stroke="#1c1917" strokeWidth={2} />
                <polygon points="-4,20 4,20 0,30" fill="#e7e5e4" stroke="#1c1917" strokeWidth={1.5} />
                <line x1="0" y1="-18" x2="0" y2="16" stroke="#fef08a" strokeWidth={1.2} />
              </g>
            ) : null}
          </g>
        </g>

        {/* Right Arm with Heavy Hammer / Tool */}
        <g transform={`translate(42 -136) rotate(${r1})`}>
          <path
            d="M 10 0 L 18 42 L -6 40 L -10 0 Z"
            fill={`url(#jinn-skin-${uid})`}
            stroke="#000000"
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <path d="M 2 6 L 8 32" stroke={moltenOrange} strokeWidth={1.8} fill="none" />

          {/* Forearm & Hand */}
          <g transform={`translate(8 40) rotate(${r2})`}>
            <rect x="-10" y="2" width="22" height="26" rx="3" fill="#b45309" stroke="#451a03" strokeWidth={1.8} />
            <line x1="-10" y1="14" x2="12" y2="14" stroke="#fef08a" strokeWidth={1.5} />

            <ellipse cx="2" cy="34" rx="8" ry="7" fill={charcoalDark} stroke="#000000" strokeWidth={2} />

            {/* Right Hand Prop: Heavy Iron Mason Mallet / Hammer */}
            {prop === "hammer" || prop === "chisel" ? (
              <g transform="translate(4, 34) rotate(-35)">
                <line x1="0" y1="-38" x2="0" y2="45" stroke="#78350f" strokeWidth={5} strokeLinecap="round" />
                <rect x="-14" y="-44" width="28" height="16" rx="2.5" fill="#292524" stroke="#000000" strokeWidth={2.4} />
                <rect x="-12" y="-42" width="24" height="4" fill="#78716c" />
              </g>
            ) : null}
          </g>
        </g>

        {/* Neck & Supernatural Jinn Visage */}
        <g transform={`translate(0 -150) rotate(${head})`}>
          <polygon points="-14,-8 14,-8 18,16 -18,16" fill={obsidianBlack} stroke="#000000" strokeWidth={2.8} />

          <path
            d="M -22 -44 C -28 -28, -26 0, 0 4 C 26 0, 28 -28, 22 -44 C 18 -58, -18 -58, -22 -44 Z"
            fill={`url(#jinn-skin-${uid})`}
            stroke="#000000"
            strokeWidth={3}
          />

          {/* Ethereal Smoky Fire Tendrils Rising From Brow */}
          {[-14, -6, 6, 14].map((tx, idx) => (
            <path
              key={`tendril-${idx}`}
              d={`M ${tx} -50 Q ${tx + Math.sin(t * 4 + idx) * 8} -72 ${tx * 0.5} -90`}
              fill="none"
              stroke={idx % 2 === 0 ? moltenOrange : moltenAmber}
              strokeWidth={2.2}
              strokeLinecap="round"
              opacity={0.7 + flamePulse * 0.3}
            />
          ))}

          {/* Glowing Fiery Amber Eyes (العينان كالجمر) */}
          <ellipse cx="-9" cy="-28" rx="4.5" ry="2.8" fill={moltenGold} stroke="#ea580c" strokeWidth={1} />
          <circle cx="-9" cy="-28" r="1.5" fill="#ffffff" />
          <ellipse cx="9" cy="-28" rx="4.5" ry="2.8" fill={moltenGold} stroke="#ea580c" strokeWidth={1} />
          <circle cx="9" cy="-28" r="1.5" fill="#ffffff" />

          {/* Molten Chin & Jaw Fissure */}
          <path d="M 0 -18 L 0 -2" stroke={moltenOrange} strokeWidth={2} fill="none" opacity={0.8} />
        </g>
      </g>
      </g>
      </g>
    </g>
  );
};

export const Puppet: React.FC<Props> = ({
  pal,
  x,
  y,
  scale,
  robe: robeProp,
  sash: sashProp,
  wrap: wrapProp,
  wardrobe,
  skin,
  pose,
  prevPose,
  blend,
  flip = false,
  turnScaleX,
  visible = 1,
  t,
  walking = 0,
  talking = 0,
  headwear: headwearProp,
  faceLight = false,
  kneelAmount = 0,
  wings = false,
  holdingBaby = false,
  isIblis = false,
  isJinn = false,
  floating = false,
  prop = "none",
  isPharaoh = false,
  isNimrod = false,
  isBilqis = false,
  isHoopoe = false,
  isJibreel = false,
  isProphetMuhammad = false,
  fullBodyLight = false,
  noRug = false,
  facing,
  orientation,
  direction,
  archetype: archetypeProp,
  actorSeed = 17,
  frame,
  fps = 30,
  framesSinceBeatStart = 0,
  motion = "calm",
  headTurnDir = 0,
  headTurnWeight = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  const visualStyle = useVisualStyle();
  const puppetStyle = usePuppetStyle();
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);

  const wardrobeDef = wardrobe ? WARDROBE_DEFAULTS[wardrobe] : undefined;
  const robe = robeProp || wardrobeDef?.robe || pal.teal;
  const sash = sashProp || wardrobeDef?.sash || pal.terracotta || "#ca8a04";
  const wrap = wrapProp || wardrobeDef?.wrap || robe || pal.paper;
  const headwear = headwearProp ?? wardrobeDef?.headwear ?? "hood";
  const archetype = archetypeProp ?? wardrobeDef?.archetype ?? "default";

  if (isJibreel) {
    return (
      <JibreelPuppet
        pal={pal}
        x={x}
        y={y}
        scale={scale}
        flip={flip}
        visible={visible}
        t={t}
        talking={talking}
        floating={floating}
        pose={pose}
        fullBodyLight={fullBodyLight}
      />
    );
  }

  if (isHoopoe) {
    return (
      <HoopoePuppet
        pal={pal}
        x={x}
        y={y}
        scale={scale}
        flip={flip}
        visible={visible}
        t={t}
        talking={talking}
        floating={floating}
        prop={prop}
      />
    );
  }

  if (isIblis) {
    return (
      <IblisPuppet
        pal={pal}
        x={x}
        y={y}
        scale={scale}
        pose={pose}
        prevPose={prevPose}
        blend={blend}
        flip={flip}
        visible={visible}
        t={t}
        talking={talking}
      />
    );
  }

  if (isJinn || archetype === "jinnArtisan") {
    return (
      <JinnArtisanPuppet
        pal={pal}
        x={x}
        y={y}
        scale={scale}
        pose={pose}
        prevPose={prevPose}
        blend={blend}
        flip={flip}
        visible={visible}
        t={t}
        talking={talking}
        prop={prop}
      />
    );
  }

  // Effective horizontal scale supports smooth multi-frame turn interpolation
  const flipTransform =
    turnScaleX !== undefined
      ? `scale(${turnScaleX.toFixed(3)} 1)`
      : flip
        ? "scale(-1 1)"
        : undefined;
  const from = POSES[prevPose];
  const to = POSES[pose];
  const f = Math.max(0, Math.min(1, blend));

  const motionScale = MOTION_SCALE[motion] ?? 0.55;
  const safeFps = Math.max(1, fps);
  const motionTimeSec = frame !== undefined ? frame / safeFps : t;

  const phaseRng = mulberry32((actorSeed ?? 17) + 101);
  const phaseBreath = phaseRng() * Math.PI * 2;
  const phaseHem = phaseRng() * Math.PI * 2;
  const phaseSash = phaseRng() * Math.PI * 2;
  const phaseWrap = phaseRng() * Math.PI * 2;
  const phaseHead = phaseRng() * Math.PI * 2;

  // Deterministic secondary motion layer (~0.2 Hz breathing, hem sway, sash/wrap drift, gentle head sway)
  const breathe = Math.sin(motionTimeSec * Math.PI * 2 * 0.2 + phaseBreath) * 0.0065 * motionScale;
  const shift = Math.sin(motionTimeSec * Math.PI * 2 * 0.175 + phaseHem) * 1.4 * motionScale;
  const headBob = Math.sin(motionTimeSec * Math.PI * 2 * 0.16 + phaseHead) * 1.6 * motionScale;
  const hemSwayX = Math.sin(motionTimeSec * Math.PI * 2 * 0.185 + phaseHem) * 4.2 * motionScale;
  const sashDriftX = Math.sin(motionTimeSec * Math.PI * 2 * 0.23 + phaseSash) * 2.4 * motionScale;
  const wrapDriftX = Math.sin(motionTimeSec * Math.PI * 2 * 0.21 + phaseWrap) * 1.9 * motionScale;

  // Critically damped cloth settle on pose change (robe hem & sash lag body by a few frames)
  const dtBeatSec = Math.max(0, framesSinceBeatStart) / safeFps;
  const poseChanged = pose !== prevPose;
  const rawPoseDelta =
    to.lean - from.lean + (to.r1 - from.r1) * 0.14 + (to.l1 - from.l1) * 0.08;
  const poseDelta = Math.abs(rawPoseDelta) < 2 ? (rawPoseDelta >= 0 ? 4 : -4) : rawPoseDelta;
  const hemSettleLag = poseChanged
    ? Math.max(0, f - criticallyDampedResponse(Math.max(0, dtBeatSec - 3 / safeFps), 9.5))
    : 0;
  const sashSettleLag = poseChanged
    ? Math.max(0, f - criticallyDampedResponse(Math.max(0, dtBeatSec - 4 / safeFps), 8.5))
    : 0;
  const settleAmp = Math.max(0.25, motionScale);
  const settleHemX = Math.max(-14, Math.min(14, -poseDelta * 0.45 * hemSettleLag * settleAmp));
  const settleSashX = Math.max(-12, Math.min(12, -poseDelta * 0.55 * sashSettleLag * settleAmp));
  const hemDriftX = hemSwayX + settleHemX;
  const sashTailOffsetX = sashDriftX + settleSashX;

  // Non-speaking actor turns gently toward speaker over ~12 frames without disturbing CelestialFaceLight
  const localTurnDir = flip ? -headTurnDir : headTurnDir;
  const headTurnFactor = Math.max(0, Math.min(1, headTurnWeight)) * Math.max(0.35, Math.min(1.15, motionScale));
  const headTurnDeg = localTurnDir * (faceLight ? 2.4 : 4.5) * headTurnFactor;
  const headTurnX = localTurnDir * (faceLight ? 0.9 : 2.6) * headTurnFactor;

  const step = walking > 0.5 ? Math.abs(Math.sin(t * 8.2)) : 0;
  const lift = step * 5;
  const swing = walking > 0.5 ? Math.sin(t * 8.2) : 0;
  const talkArm = talking > 0.5 ? Math.sin(t * 7.4) * 7 : 0;
  const talkHead = talking > 0.5 ? Math.sin(t * 8.8) * 2 : 0;
  const idleArm = Math.sin(motionTimeSec * 1.4 + phaseSash * 0.5) * 1.3 * motionScale;

  // Dynamic Craftsmanship Physics Clocks (For Prophet Dawud weaving interlocking chainmail rings)
  const isCraft = pose === "craft" || prevPose === "craft";
  const craftFactor = isCraft ? (pose === "craft" && prevPose === "craft" ? 1 : pose === "craft" ? f : 1 - f) : 0;
  const craftCycle = Math.sin(t * 4.2);
  const craftCycle2 = Math.cos(t * 4.2);
  const craftArmR = (craftCycle * 22 + Math.sin(t * 8.4) * 5) * craftFactor;
  const craftArmL = (-craftCycle * 14) * craftFactor;
  const craftForearmR = (Math.sin(t * 4.2 + 0.6) * 18) * craftFactor;
  const craftForearmL = (craftCycle2 * 10) * craftFactor;
  const craftLean = (Math.sin(t * 2.1) * 5 + Math.abs(craftCycle) * 3) * craftFactor;
  const craftHeadBob = (Math.sin(t * 2.1) * 5 - 4) * craftFactor;

  // Dynamic Softened Iron Kneading Clocks (For Prophet Dawud shaping pliable iron like warm dough)
  const isHoldIron = pose === "holdIron" || prevPose === "holdIron";
  const holdFactor = isHoldIron ? (pose === "holdIron" && prevPose === "holdIron" ? 1 : pose === "holdIron" ? f : 1 - f) : 0;
  const kneadCycle = Math.sin(t * 3.2);
  const kneadArmR = (kneadCycle * 14) * holdFactor;
  const kneadArmL = (-kneadCycle * 14) * holdFactor;
  const kneadForearmR = (Math.sin(t * 3.2 + 0.8) * 12) * holdFactor;
  const kneadForearmL = (-Math.sin(t * 3.2 + 0.8) * 12) * holdFactor;
  const kneadLean = (Math.sin(t * 1.6) * 3) * holdFactor;

  // Dynamic Royal Wind Command Clocks (For Prophet Sulaiman commanding subjugated gales)
  const isSupervise = pose === "supervise" || prevPose === "supervise";
  const superviseFactor = isSupervise ? (pose === "supervise" && prevPose === "supervise" ? 1 : pose === "supervise" ? f : 1 - f) : 0;
  const superviseStaffArm = (Math.sin(t * 1.8) * 8) * superviseFactor;
  const superviseLean = (Math.sin(t * 1.8) * 3 - 2) * superviseFactor;

  const l1 = mix(from.l1, to.l1, f) + idleArm + craftArmL + kneadArmL - superviseStaffArm;
  const l2 = mix(from.l2, to.l2, f) + craftForearmL + kneadForearmL;
  const l3 = mix(from.l3, to.l3, f);
  const r1 = mix(from.r1, to.r1, f) + talkArm + craftArmR + kneadArmR + superviseStaffArm;
  const r2 = mix(from.r2, to.r2, f) + craftForearmR + kneadForearmR;
  const r3 = mix(from.r3, to.r3, f);
  const head = mix(from.head, to.head, f) + headBob + talkHead + craftHeadBob + headTurnDeg;
  const elderStaffLean =
    archetype === "elder" &&
    (prop === "staff" || prop === "crook") &&
    (pose === "stand" || pose === "walk" || pose === "listening")
      ? 3
      : 0;
  const lean = mix(from.lean, to.lean, f) + craftLean + kneadLean + superviseLean + elderStaffLean;

  const isKneel = kneelAmount > 0.01 || pose === "kneel" || prevPose === "kneel";
  const kneelSquash = 1;
  const kneelSpread = 1;
  const kneelDrop = 0;

  const safeWrap = wrap || robe || pal.paper;
  const safeSash = sash || pal.terracotta || "#ca8a04";

  const isMiniatureFolio = puppetStyle === "miniature-folio";
  const isShadowSilhouette = puppetStyle === "shadow-silhouette";
  const isWoodcutCarved = puppetStyle === "woodcut-carved";
  const isPaperCutout = puppetStyle === "paper-cutout";

  const isChildBody = archetype === "child";
  const styleScaleX = (isMiniatureFolio ? 0.9 : 1) * (isChildBody ? 0.88 : 1);
  const styleScaleY = (isMiniatureFolio ? 1.12 : 1) * (isChildBody ? 0.82 : 1);
  const poseStyleScaleX = isMiniatureFolio ? 0.94 : 1;
  const poseStyleScaleY = isMiniatureFolio ? 1.06 : 1;

  const strokeScale = isWoodcutCarved
    ? 1.4
    : isMiniatureFolio
      ? 0.72
      : isShadowSilhouette
        ? 0.74
        : isPaperCutout
          ? 0.76
          : 1;
  const sw = (base: number): number => Number((base * strokeScale).toFixed(2));
  const suppressGloss = isWoodcutCarved || isPaperCutout || isShadowSilhouette;

  const silhouetteAnchor = interpolateColors(0.55, [0, 1], [pal.ink, "#0a1020"]);
  const bodyStroke = isShadowSilhouette
    ? visualStyle.ink.highlightTint
    : pal.ink;
  const styledPal: Palette = isShadowSilhouette
    ? { ...pal, ink: bodyStroke }
    : pal;

  const baseRobe = isShadowSilhouette
    ? interpolateColors(0.78, [0, 1], [robe, silhouetteAnchor])
    : robe;
  const baseWrap = isShadowSilhouette
    ? interpolateColors(0.8, [0, 1], [safeWrap, silhouetteAnchor])
    : safeWrap;
  const baseSash = isShadowSilhouette
    ? interpolateColors(0.62, [0, 1], [safeSash, silhouetteAnchor])
    : safeSash;
  const resolvedSkin = skin ?? pal.skin;
  const baseSkin = isShadowSilhouette
    ? interpolateColors(0.84, [0, 1], [resolvedSkin, silhouetteAnchor])
    : resolvedSkin;

  const cloak = interpolateColors(0.25, [0, 1], [baseRobe, pal.ink]);
  const shade = isShadowSilhouette
    ? "#050914"
    : interpolateColors(0.16, [0, 1], [baseRobe, pal.ink]);
  const scarf = interpolateColors(0.35, [0, 1], [baseWrap, pal.ink]);

  const isFlatInk =
    visualStyle.ink.shadingMode === "flat-ink" && puppetStyle === "storybook";
  const hiTint = visualStyle.ink.highlightTint;
  const shTint = visualStyle.ink.shadowTint;

  const robeLight = isWoodcutCarved
    ? baseRobe
    : isPaperCutout
      ? interpolateColors(0.06, [0, 1], [baseRobe, hiTint])
      : isShadowSilhouette
        ? interpolateColors(0.14, [0, 1], [baseRobe, hiTint])
        : isFlatInk
          ? baseRobe
          : interpolateColors(0.22, [0, 1], [baseRobe, hiTint]);
  const robeDark = isWoodcutCarved
    ? interpolateColors(0.38, [0, 1], [baseRobe, pal.ink])
    : isPaperCutout
      ? interpolateColors(0.1, [0, 1], [baseRobe, shTint])
      : isShadowSilhouette
        ? "#060a14"
        : isFlatInk
          ? baseRobe
          : interpolateColors(0.3, [0, 1], [baseRobe, shTint]);
  const cloakLight = isWoodcutCarved
    ? cloak
    : isPaperCutout
      ? interpolateColors(0.05, [0, 1], [cloak, hiTint])
      : isShadowSilhouette
        ? interpolateColors(0.1, [0, 1], [cloak, hiTint])
        : isFlatInk
          ? cloak
          : interpolateColors(0.16, [0, 1], [cloak, hiTint]);
  const cloakDark = isWoodcutCarved
    ? interpolateColors(0.36, [0, 1], [cloak, pal.ink])
    : isPaperCutout
      ? interpolateColors(0.1, [0, 1], [cloak, shTint])
      : isShadowSilhouette
        ? "#050811"
        : isFlatInk
          ? cloak
          : interpolateColors(0.24, [0, 1], [cloak, shTint]);
  const skinLight = isWoodcutCarved || isPaperCutout
    ? baseSkin
    : isShadowSilhouette
      ? interpolateColors(0.12, [0, 1], [baseSkin, hiTint])
      : isFlatInk
        ? baseSkin
        : interpolateColors(0.25, [0, 1], [baseSkin, hiTint]);
  const wrapLight = isWoodcutCarved
    ? baseWrap
    : isPaperCutout
      ? interpolateColors(0.06, [0, 1], [baseWrap, hiTint])
      : isShadowSilhouette
        ? interpolateColors(0.14, [0, 1], [baseWrap, hiTint])
        : isFlatInk
          ? baseWrap
          : interpolateColors(0.2, [0, 1], [baseWrap, hiTint]);
  const wrapDark = isWoodcutCarved
    ? interpolateColors(0.36, [0, 1], [baseWrap, pal.ink])
    : isPaperCutout
      ? interpolateColors(0.1, [0, 1], [baseWrap, shTint])
      : isShadowSilhouette
        ? "#060a14"
        : isFlatInk
          ? baseWrap
          : interpolateColors(0.3, [0, 1], [baseWrap, shTint]);
  const sashLight = isWoodcutCarved
    ? baseSash
    : isPaperCutout
      ? interpolateColors(0.06, [0, 1], [baseSash, hiTint])
      : isShadowSilhouette
        ? interpolateColors(0.18, [0, 1], [baseSash, hiTint])
        : isFlatInk
          ? baseSash
          : interpolateColors(0.3, [0, 1], [baseSash, hiTint]);
  const sashDark = isWoodcutCarved
    ? interpolateColors(0.32, [0, 1], [baseSash, pal.ink])
    : isPaperCutout
      ? interpolateColors(0.1, [0, 1], [baseSash, shTint])
      : isShadowSilhouette
        ? "#0a1020"
        : isFlatInk
          ? baseSash
          : interpolateColors(0.25, [0, 1], [baseSash, shTint]);

  const localRimSide = light.rimSide * (flip ? -1 : 1);
  const gradX1 = localRimSide > 0 ? "1" : "0";
  const gradX2 = localRimSide > 0 ? "0" : "1";
  const rimAccent = interpolateColors(
    0.35,
    [0, 1],
    [visualStyle.chrome.cardAccentColor(pal), light.color],
  );
  const rimOpacity = clamp01(
    (isShadowSilhouette ? 0.65 : light.dir === "back" ? 0.36 : 0.25) *
      light.intensity *
      (faceLight ? 0.72 : 1),
  );
  const castStdDev = isPaperCutout || isWoodcutCarved ? 0.4 : shadowGeo.castBlur;
  const castDx = isPaperCutout || isWoodcutCarved ? light.castX * 5 : shadowGeo.castDx;
  const castDy = isPaperCutout || isWoodcutCarved ? 5 : shadowGeo.castDy;
  const paperLayerFilter = isPaperCutout
    ? { filter: `url(#paper-layer-${uid})` }
    : undefined;
  const shoeFill = isShadowSilhouette
    ? interpolateColors(0.82, [0, 1], [pal.wood, silhouetteAnchor])
    : pal.wood;

  const robeFill = `url(#robe-${uid})`;
  const cloakFill = `url(#cloak-${uid})`;
  const skinFill = `url(#skin-${uid})`;
  const wrapFill = `url(#wrap-${uid})`;
  const sashFill = `url(#sash-${uid})`;

  const isProstrate = pose === "prostrate";
  const wasProstrate = prevPose === "prostrate";
  const prostrateProgress = isProstrate && wasProstrate ? 1 : isProstrate ? f : wasProstrate ? 1 - f : 0;
  const isSitPray =
    pose === "sitPray" ||
    pose === "seatedPray" ||
    pose === "sitPrayFront" ||
    pose === "sitPraySide" ||
    pose === "sitPrayThreeQuarter" ||
    pose === "sitPrayBack";
  const wasSitPray =
    prevPose === "sitPray" ||
    prevPose === "seatedPray" ||
    prevPose === "sitPrayFront" ||
    prevPose === "sitPraySide" ||
    prevPose === "sitPrayThreeQuarter" ||
    prevPose === "sitPrayBack";
  const sitPrayProgress = isSitPray && wasSitPray ? 1 : isSitPray ? f : wasSitPray ? 1 - f : 0;

  const effectiveFacing: "camera" | "side" | "threeQuarter" | "back" =
    facing === "front" ||
    facing === "camera" ||
    orientation === "front" ||
    orientation === "camera" ||
    direction === "front" ||
    direction === "camera" ||
    pose === "sitPrayFront"
      ? "camera"
      : facing === "side" || orientation === "side" || direction === "side" || pose === "sitPraySide"
      ? "side"
      : facing === "threeQuarter" || orientation === "threeQuarter" || direction === "threeQuarter" || pose === "sitPrayThreeQuarter"
      ? "threeQuarter"
      : facing === "back" || orientation === "back" || direction === "back" || pose === "sitPrayBack"
      ? "back"
      : "camera";

  const effectiveHeadwear = isSitPray && headwear === "hood" ? "kufi" : headwear;
  const isFaint = pose === "faint" || pose === "collapse";
  const wasFaint = prevPose === "faint" || prevPose === "collapse";
  const faintProgress = isFaint && wasFaint ? 1 : isFaint ? f : wasFaint ? 1 - f : 0;
  const isPray = pose === "pray";
  const wasPray = prevPose === "pray";
  const prayProgress = isPray && wasPray ? 1 : isPray ? f : wasPray ? 1 - f : 0;
  const isHeart = pose === "chest";
  const wasHeart = prevPose === "chest";
  const heartProgress = isHeart && wasHeart ? 1 : isHeart ? f : wasHeart ? 1 - f : 0;
  const isPlead = pose === "plead";
  const wasPlead = prevPose === "plead";
  const pleadProgress = isPlead && wasPlead ? 1 : isPlead ? f : wasPlead ? 1 - f : 0;
  const floatY = floating ? Math.sin(t * 1.8) * 14 : 0;
  const isChild = archetype === "child";
  const effectiveScale = isChild ? scale * 0.78 : scale;
  const effectiveY = isChild ? y + (scale - effectiveScale) * 22 : y;
  const effectiveProp =
    prop !== undefined
      ? prop
      : archetype === "shepherd"
      ? "staff"
      : archetype === "monarch"
      ? "sceptre"
      : archetype === "merchant"
      ? "scroll"
      : archetype === "elder"
      ? "staff"
      : "none";

  const contactWidthMul =
    faintProgress > 0.5
      ? 1.55
      : prostrateProgress > 0.5
        ? 1.35
        : sitPrayProgress > 0.5
          ? 1.25
          : 1;

  return (
    <g
      transform={`translate(${x} ${effectiveY + floatY}) scale(${effectiveScale})`}
      opacity={visible}
    >
      <defs>
        <filter id={`puppet-contact-blur-${uid}`} x="-40%" y="-80%" width="180%" height="260%">
          <feGaussianBlur stdDeviation={shadowGeo.contactBlur.toFixed(2)} />
        </filter>
        <filter id={`puppet-cast-${uid}`} x="-35%" y="-25%" width="170%" height="150%">
          <feDropShadow
            dx={castDx.toFixed(2)}
            dy={castDy.toFixed(2)}
            stdDeviation={castStdDev.toFixed(2)}
            floodColor={light.shadowColor}
            floodOpacity={shadowGeo.castOpacity.toFixed(3)}
          />
        </filter>
        {isPaperCutout && (
          <filter id={`paper-layer-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow
              dx={(light.castX * 2.5).toFixed(2)}
              dy="3"
              stdDeviation="0.4"
              floodColor={light.shadowColor}
              floodOpacity="0.18"
            />
          </filter>
        )}
        <linearGradient id={`robe-${uid}`} x1={gradX1} y1="0" x2={gradX2} y2="0.35">
          {isWoodcutCarved ? (
            <>
              <stop offset="0%" stopColor={robeLight} />
              <stop offset="56%" stopColor={robeLight} />
              <stop offset="56.1%" stopColor={robeDark} />
              <stop offset="100%" stopColor={robeDark} />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor={robeLight} />
              <stop offset="45%" stopColor={baseRobe} />
              <stop offset="100%" stopColor={robeDark} />
            </>
          )}
        </linearGradient>
        <linearGradient id={`cloak-${uid}`} x1={gradX1} y1="0" x2={gradX2} y2="0.6">
          {isWoodcutCarved ? (
            <>
              <stop offset="0%" stopColor={cloakLight} />
              <stop offset="58%" stopColor={cloakLight} />
              <stop offset="58.1%" stopColor={cloakDark} />
              <stop offset="100%" stopColor={cloakDark} />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor={cloakLight} />
              <stop offset="55%" stopColor={cloak} />
              <stop offset="100%" stopColor={cloakDark} />
            </>
          )}
        </linearGradient>
        <radialGradient id={`skin-${uid}`} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor={skinLight} />
          <stop offset="100%" stopColor={baseSkin} />
        </radialGradient>
        <linearGradient id={`wrap-${uid}`} x1={gradX1} y1="0" x2={gradX2} y2="0.8">
          {isWoodcutCarved ? (
            <>
              <stop offset="0%" stopColor={wrapLight} />
              <stop offset="56%" stopColor={wrapLight} />
              <stop offset="56.1%" stopColor={wrapDark} />
              <stop offset="100%" stopColor={wrapDark} />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor={wrapLight} />
              <stop offset="50%" stopColor={baseWrap} />
              <stop offset="100%" stopColor={wrapDark} />
            </>
          )}
        </linearGradient>
        <linearGradient id={`sash-${uid}`} x1={gradX1} y1="0" x2={gradX2} y2="0.5">
          {isWoodcutCarved ? (
            <>
              <stop offset="0%" stopColor={sashLight} />
              <stop offset="60%" stopColor={sashLight} />
              <stop offset="60.1%" stopColor={sashDark} />
              <stop offset="100%" stopColor={sashDark} />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor={sashLight} />
              <stop offset="100%" stopColor={sashDark} />
            </>
          )}
        </linearGradient>
        <radialGradient id={`facelight-${uid}`} cx="50%" cy="44%" r="62%">
          <stop offset="0%" stopColor="#fffdf2" />
          <stop offset="55%" stopColor="#ffe9b0" />
          <stop offset="100%" stopColor="#ecc879" />
        </radialGradient>
        <radialGradient id={`halo-${uid}`}>
          <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ffe9b0" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffe9b0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`prophet-bloom-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8db" stopOpacity={0.95} />
          <stop offset="35%" stopColor={visualStyle.ink.noorHaloTint} stopOpacity={0.5} />
          <stop offset="70%" stopColor="#f59e0b" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`prophet-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="45%" stopColor="#fffbeb" stopOpacity={0.92} />
          <stop offset="80%" stopColor={visualStyle.ink.noorHaloTint} stopOpacity={0.45} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`prophet-core-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="60%" stopColor="#fffde7" stopOpacity={0.98} />
          <stop offset="100%" stopColor={visualStyle.ink.noorCoreTint} stopOpacity={0.85} />
        </radialGradient>
      </defs>

      {!floating && (
        <ellipse
          cx={shadowGeo.contactOffsetX}
          cy={shadowGeo.contactOffsetY}
          rx={shadowGeo.contactRx * contactWidthMul}
          ry={shadowGeo.contactRy}
          fill={light.shadowColor}
          opacity={shadowGeo.contactOpacity}
          filter={`url(#puppet-contact-blur-${uid})`}
        />
      )}

      {prostrateProgress < 0.99 && faintProgress < 0.99 && sitPrayProgress < 0.99 && wings && (
        <g
          transform={flipTransform}
          opacity={(1 - prostrateProgress) * (1 - faintProgress) * (1 - sitPrayProgress)}
        >
          <AngelWings pal={pal} uid={uid} t={t} />
        </g>
      )}

      <g filter={`url(#puppet-cast-${uid})`}>
      <g transform={flipTransform}>

      {faintProgress > 0.01 && (
        <g opacity={faintProgress}>
          <FaintedPuppet
            pal={styledPal}
            robeFill={robeFill}
            cloakFill={cloakFill}
            skinFill={skinFill}
            wrapFill={wrapFill}
            sashFill={sashFill}
            shade={shade}
            faceLight={faceLight}
            uid={uid}
            t={t}
          />
        </g>
      )}

      {prostrateProgress > 0.01 && (
        <g
          opacity={prostrateProgress * (1 - faintProgress)}
          transform={`scale(${poseStyleScaleX} ${poseStyleScaleY})`}
        >
          <ProstratingPuppet
            pal={styledPal}
            robeFill={robeFill}
            cloakFill={cloakFill}
            skinFill={skinFill}
            wrapFill={wrapFill}
            sashFill={sashFill}
            shade={shade}
            scarf={scarf}
            headwear={headwear}
            faceLight={faceLight}
            wings={wings}
            noRug={noRug || isBilqis || isNimrod || isPharaoh || headwear === "kufi"}
            isProphetMuhammad={isProphetMuhammad}
            uid={uid}
            t={t}
          />
        </g>
      )}

      {sitPrayProgress > 0.01 && (
        <g
          opacity={sitPrayProgress * (1 - faintProgress) * (1 - prostrateProgress)}
          transform={`scale(${poseStyleScaleX} ${poseStyleScaleY})`}
        >
          <SeatedPrayingPuppet
            pal={styledPal}
            robeFill={robeFill}
            cloakFill={cloakFill}
            skinFill={skinFill}
            wrapFill={wrapFill}
            sashFill={sashFill}
            shade={shade}
            scarf={scarf}
            headwear={effectiveHeadwear}
            faceLight={faceLight}
            wings={wings}
            noRug={noRug || isBilqis || isNimrod || isPharaoh}
            isProphetMuhammad={isProphetMuhammad}
            uid={uid}
            t={t}
            facing={effectiveFacing}
          />
        </g>
      )}

      {prostrateProgress < 0.99 && faintProgress < 0.99 && sitPrayProgress < 0.99 && (
        <g opacity={(1 - prostrateProgress) * (1 - faintProgress) * (1 - sitPrayProgress)}>
      <g>
        <g
          transform={`translate(${shift} ${-lift}) rotate(${lean}) scale(${kneelSpread * styleScaleX} ${kneelSquash * styleScaleY}) scale(${1 + breathe * 0.65} ${1 + breathe})`}
        >
          {/* Back foot (pointing forward in dialogue direction +X) */}
          <path
            d={`M${-16 - swing * 3} 4 L${8 - swing * 3} 4 C${16 - swing * 3} 4 ${16 - swing * 3} 12 ${8 - swing * 3} 14 L${-14 - swing * 3} 14 C${-18 - swing * 3} 12 ${-18 - swing * 3} 6 ${-16 - swing * 3} 4 Z`}
            fill={shoeFill}
            stroke={bodyStroke}
            strokeWidth={sw(2.8)}
            strokeLinejoin="round"
          />
          {/* Front foot (prominently stepping forward +X) */}
          <path
            d={`M${6 + swing * 4} 6 L${34 + swing * 4} 6 C${42 + swing * 4} 6 ${42 + swing * 4} 15 ${34 + swing * 4} 16 L${4 + swing * 4} 16 C${-1 + swing * 4} 15 ${-1 + swing * 4} 8 ${6 + swing * 4} 6 Z`}
            fill={shoeFill}
            stroke={bodyStroke}
            strokeWidth={sw(3)}
            strokeLinejoin="round"
          />

          <g transform={`translate(0 ${isKneel ? kneelDrop : 0})`}>
          {/* 3/4 Profile Robe Silhouette (Back drape at -X, Forward Chest at +X) */}
          <path
            d={`M-28 -160
               C-30 -142 -30 -118 -26 -100
               C${-32 + hemDriftX * 0.35} -60 ${-36 + hemDriftX * 0.75} -20 ${-38 + hemDriftX} 14
               Q${-8 + hemDriftX * 0.9} 20 ${18 + hemDriftX * 0.9} 20
               Q${36 + hemDriftX} 20 ${44 + hemDriftX} 14
               C${42 + hemDriftX * 0.75} -20 ${36 + hemDriftX * 0.35} -60 30 -100
               C34 -118 32 -142 26 -160 Z`}
            fill={robeFill}
            stroke={bodyStroke}
            strokeWidth={sw(4)}
            strokeLinejoin="round"
          />
          {!isWoodcutCarved && (
            <path
              d={
                localRimSide > 0.15
                  ? `M0 -160 C-6 -140 -10 -120 -24 -100 C${-34 + hemDriftX * 0.35} -60 ${-36 + hemDriftX * 0.75} -20 ${-38 + hemDriftX} 14 Q${-18 + hemDriftX * 0.65} 20 ${hemDriftX * 0.5} 20 Z`
                  : `M0 -160 C6 -140 10 -120 24 -100 C${34 + hemDriftX * 0.35} -60 ${44 + hemDriftX * 0.75} -20 ${50 + hemDriftX} 12 Q${25 + hemDriftX * 0.65} 24 ${hemDriftX * 0.5} 24 Z`
              }
              fill={shade}
              opacity={isPaperCutout ? "0.14" : "0.35"}
            />
          )}
          {/* Directional rim highlight on the actor's leading edge facing the light */}
          {rimOpacity > 0.01 && (
            <g
              fill="none"
              stroke={rimAccent}
              strokeWidth={sw(isShadowSilhouette ? 2.4 : 1.9)}
              strokeLinecap="round"
              opacity={rimOpacity}
            >
              {localRimSide > 0.15 && (
                <>
                  <path d={`M26 -158 C31 -140 33 -118 29 -100 C${35 + hemDriftX * 0.35} -60 ${41 + hemDriftX * 0.75} -20 ${43 + hemDriftX} 13`} />
                  <path d="M28 -158 C39 -138 44 -112 42 -86" />
                </>
              )}
              {localRimSide < -0.15 && (
                <>
                  <path d={`M-27 -158 C-29 -140 -29 -118 -25 -100 C${-31 + hemDriftX * 0.35} -60 ${-35 + hemDriftX * 0.75} -20 ${-37 + hemDriftX} 13`} />
                  <path d="M-28 -158 C-39 -138 -44 -112 -42 -86" />
                </>
              )}
              {Math.abs(localRimSide) <= 0.15 && (
                <>
                  <path d="M-26 -158 Q0 -164 26 -158" />
                  {light.dir === "back" && (
                    <>
                      <path
                        d={`M-27 -158 C-29 -140 -29 -118 -25 -100 C${-31 + hemDriftX * 0.35} -60 ${-35 + hemDriftX * 0.75} -20 ${-37 + hemDriftX} 13`}
                        opacity={0.7}
                      />
                      <path
                        d={`M26 -158 C31 -140 33 -118 29 -100 C${35 + hemDriftX * 0.35} -60 ${41 + hemDriftX * 0.75} -20 ${43 + hemDriftX} 13`}
                        opacity={0.7}
                      />
                    </>
                  )}
                </>
              )}
            </g>
          )}
          {!suppressGloss && (
            <path
              d={
                localRimSide > 0.15
                  ? "M25 -150 C30 -120 32 -80 30 -46"
                  : "M-27 -150 C-32 -120 -34 -80 -32 -46"
              }
              fill="none"
              stroke={light.rimColor}
              strokeWidth={6}
              opacity="0.11"
              strokeLinecap="round"
            />
          )}
          {isWoodcutCarved && (
            <g stroke={pal.ink} strokeWidth={2} opacity={0.36} strokeLinecap="butt">
              <path d="M12 -148 L24 -138 M14 -128 L27 -117 M16 -104 L30 -92 M18 -78 L34 -64 M20 -52 L37 -38 M22 -26 L39 -12 M24 -4 L41 9" />
            </g>
          )}
          {isMiniatureFolio && (
            <g>
              <path
                d="M-37 11 Q-8 17 18 17 Q35 17 43 11"
                fill="none"
                stroke="#d4a02c"
                strokeWidth={2.6}
                strokeLinecap="round"
              />
              <path
                d="M-36 7 Q-8 13 18 13 Q34 13 42 7"
                fill="none"
                stroke="#fbe5a2"
                strokeWidth={1.1}
                strokeLinecap="round"
              />
              {[-28, -16, -4, 8, 20, 32].map((gx) => (
                <circle
                  key={`folio-hem-${gx}`}
                  cx={gx}
                  cy={14 - Math.abs(gx) * 0.05}
                  r={1.1}
                  fill="#fbe5a2"
                />
              ))}
            </g>
          )}

          <g style={paperLayerFilter}>
            <path
              d="M-28 -160 C-40 -138 -45 -110 -43 -84 L-16 -94 C-18 -120 -23 -144 -28 -160 Z"
              fill={cloakFill}
              stroke={bodyStroke}
              strokeWidth={sw(3.2)}
              strokeLinejoin="round"
            />
            <path
              d="M28 -160 C40 -138 45 -110 43 -84 L16 -94 C18 -120 23 -144 28 -160 Z"
              fill={cloakFill}
              stroke={bodyStroke}
              strokeWidth={sw(3.2)}
              strokeLinejoin="round"
            />
          </g>
          <path
            d="M-43 -86 Q-30 -78 -16 -86 Q-2 -78 12 -86 Q26 -78 40 -86"
            fill="none"
            stroke={isMiniatureFolio ? "#d4a02c" : bodyStroke}
            strokeWidth={sw(2)}
            opacity={isMiniatureFolio ? "0.65" : "0.22"}
          />
          {!suppressGloss && (
            <path
              d="M-41 -100 C-34 -128 -30 -144 -28 -156"
              fill="none"
              stroke="#ffffff"
              strokeWidth={3}
              opacity="0.1"
              strokeLinecap="round"
            />
          )}

          <path
            d="M-18 -160 C-9 -146 9 -146 18 -160"
            fill="none"
            stroke={isMiniatureFolio ? "#d4a02c" : bodyStroke}
            strokeWidth={sw(2.6)}
            opacity={isMiniatureFolio ? "0.8" : "0.35"}
          />
          <path
            d="M-22 -154 C-10 -140 10 -140 22 -154"
            fill="none"
            stroke={isMiniatureFolio ? "#fbe5a2" : sashFill}
            strokeWidth={sw(2)}
            opacity={isMiniatureFolio ? "0.75" : "0.5"}
          />

          {/* Egyptian Royal Usekh Broad Collar */}
          {(isPharaoh || headwear === "nemes") && (
            <g transform="translate(0, -154)">
              {/* Gold outer collar base */}
              <path
                d="M -32 0 C -38 34 38 34 32 0 C 20 16 -20 16 -32 0 Z"
                fill="#fbbf24"
                stroke="#b45309"
                strokeWidth={2}
              />
              {/* Turquoise jewel row */}
              <path
                d="M -28 6 C -32 28 32 28 28 6"
                fill="none"
                stroke="#0284c7"
                strokeWidth={3.8}
              />
              {/* Carnelian jewel row */}
              <path
                d="M -24 13 C -26 23 26 23 24 13"
                fill="none"
                stroke="#dc2626"
                strokeWidth={2.8}
              />
              {/* Gold pendant drops */}
              {[-28, -20, -12, -4, 4, 12, 20, 28].map((bx, bIdx) => (
                <circle key={`usekh-drop-${bIdx}`} cx={bx} cy={23 - Math.abs(bx) * 0.18} r={1.8} fill="#fbbf24" stroke="#78350f" strokeWidth={0.8} />
              ))}
            </g>
          )}

          {/* Sacred Burdah Robe & Golden Embroidery for Prophet Muhammad ﷺ */}
          {isProphetMuhammad && (
            <g transform="translate(0, -156)">
              {/* Deep green sacred Burdah cloak draped across left and right shoulders */}
              <path
                d="M -34 10 C -48 40 -50 90 -45 142 L -32 140 C -38 92 -36 45 -22 16 Z"
                fill="#064e3b"
                stroke="#fbbf24"
                strokeWidth={1.4}
              />
              <path
                d="M 34 10 C 48 40 50 90 45 142 L 32 140 C 38 92 36 45 22 16 Z"
                fill="#064e3b"
                stroke="#fbbf24"
                strokeWidth={1.4}
              />
              {/* Delicate gold-embroidered neckline band */}
              <path
                d="M -24 0 C -12 24 12 24 24 0"
                fill="none"
                stroke="#fbbf24"
                strokeWidth={3.5}
                strokeLinecap="round"
              />
              <path
                d="M -22 6 C -10 26 10 26 22 6"
                fill="none"
                stroke="#d97706"
                strokeWidth={1.4}
                strokeLinecap="round"
              />
              {/* Prophetic Cloak Gold Hem */}
              <path
                d="M -48 140 C -20 152 20 152 48 140"
                fill="none"
                stroke="#fbbf24"
                strokeWidth={3}
                strokeLinecap="round"
              />
            </g>
          )}

          <path
            d="M-26 -100 C-10 -94 10 -94 26 -100"
            fill="none"
            stroke={sashFill}
            strokeWidth={9}
            strokeLinecap="round"
          />
          <circle cx="8" cy="-96" r="6.5" fill={sashFill} stroke={pal.ink} strokeWidth={2.4} />
          <circle cx="6" cy="-98" r="2" fill="#ffffff" opacity="0.5" />

          {/* Shepherd Leather Satchel Strap & Waist Pouch */}
          {archetype === "shepherd" && (
            <g transform="translate(0, -145)">
              <path
                d="M -24 0 L 22 75 L 15 78 L -28 3 Z"
                fill="#78350f"
                stroke="#451a03"
                strokeWidth={1.8}
              />
              <rect x="14" y="65" width="18" height="22" rx="3" fill="#92400e" stroke="#451a03" strokeWidth={1.8} />
              <polygon points="13,65 23,76 33,65" fill="#78350f" stroke="#451a03" strokeWidth={1.4} />
              <circle cx="23" cy="74" r="2" fill="#fbbf24" />
            </g>
          )}

          {/* Royal Monarch Gold-Embroidered Robe & Pectoral Collar */}
          {archetype === "monarch" && (
            <g transform="translate(0, -156)">
              <path
                d="M -32 6 C -18 32 18 32 32 6 L 36 22 C 18 48 -18 48 -36 22 Z"
                fill="#b45309"
                stroke="#fbbf24"
                strokeWidth={2.5}
              />
              <path
                d="M -24 8 C -12 28 12 28 24 8"
                fill="none"
                stroke="#fbbf24"
                strokeWidth={3}
              />
              {[-16, -8, 0, 8, 16].map((gx, gIdx) => (
                <circle
                  key={`monarch-pectoral-${gIdx}`}
                  cx={gx}
                  cy={22 - Math.abs(gx) * 0.25}
                  r={2.2}
                  fill={gIdx % 2 === 0 ? "#dc2626" : "#0284c7"}
                  stroke="#fbbf24"
                  strokeWidth={0.8}
                />
              ))}
            </g>
          )}

          {/* Traveling Merchant Satchel & Ledger Pouch */}
          {archetype === "merchant" && (
            <g transform="translate(0, -145)">
              <path
                d="M -26 4 C -10 24 10 24 26 4 L 24 18 C 10 34 -10 34 -24 18 Z"
                fill="#b45309"
                opacity={0.8}
              />
              <path
                d="M -16 68 C -22 72 -20 86 -14 88 C -8 86 -6 72 -12 68 Z"
                fill="#78350f"
                stroke="#451a03"
                strokeWidth={1.6}
              />
              <circle cx="-14" cy="74" r="2.2" fill="#fbbf24" />
            </g>
          )}

          {/* Dignified Elder Outer Abaya Trim */}
          {archetype === "elder" && (
            <g transform="translate(0, -156)">
              <line x1="-3" y1="12" x2="-3" y2="150" stroke="#fbbf24" strokeWidth={2.4} opacity={0.85} />
              <line x1="3" y1="12" x2="3" y2="150" stroke="#fbbf24" strokeWidth={2.4} opacity={0.85} />
              {[24, 48, 72, 96, 120].map((by, bIdx) => (
                <circle key={`elder-btn-${bIdx}`} cx="0" cy={by} r="2.4" fill="#fbbf24" stroke="#78350f" strokeWidth={0.8} />
              ))}
            </g>
          )}

          {/* Youth / Child Short Tunic Accent */}
          {archetype === "child" && (
            <g transform="translate(0, -100)">
              <path
                d="M -24 110 C -10 114 10 114 24 110"
                fill="none"
                stroke={sashFill}
                strokeWidth={3}
              />
            </g>
          )}

          {/* Ancient Noble / Aristocrat Gold Collar & Patterned Robe */}
          {archetype === "ancientNoble" && (
            <g transform="translate(0, -156)">
              {/* Broad Gilded Torc Collar */}
              <path
                d="M -30 10 C -16 30 16 30 30 10 L 34 22 C 16 44 -16 44 -34 22 Z"
                fill="#d97706"
                stroke="#fbbf24"
                strokeWidth={2}
              />
              {/* Gold Signet Collar Pendant */}
              <circle cx="0" cy="34" r="5" fill="#fbbf24" stroke="#78350f" strokeWidth={1.2} />
              <polygon points="0,31 4,35 0,39 -4,35" fill="#dc2626" />
              {/* Embroidered Robe Trim */}
              <line x1="0" y1="40" x2="0" y2="155" stroke="#fbbf24" strokeWidth={3} strokeDasharray="6 3" />
            </g>
          )}

          {/* Laborer / Artisan Cross-Chest Utility Straps & Apron */}
          {archetype === "laborer" && (
            <g transform="translate(0, -145)">
              {/* Crossed Leather Utility Straps */}
              <line x1="-22" y1="10" x2="20" y2="80" stroke="#451a03" strokeWidth={3.5} />
              <line x1="22" y1="10" x2="-20" y2="80" stroke="#451a03" strokeWidth={3.5} />
              <circle cx="0" cy="45" r="3.5" fill="#92400e" stroke="#292524" strokeWidth={1} />
              {/* Sturdy Earthen Work Apron */}
              <polygon points="-22,80 22,80 25,145 -25,145" fill="#78350f" opacity={0.45} />
            </g>
          )}

          {/* Elderly Citizen Heavy Wool Shawl */}
          {archetype === "elderlyCitizen" && (
            <g transform="translate(0, -158)">
              {/* Draped Shoulder Shawl */}
              <path
                d="M -34 10 C -18 24 18 24 34 10 C 38 45 32 80 24 95 C 10 75 -10 75 -24 95 C -32 80 -38 45 -34 10 Z"
                fill="#44403c"
                stroke="#292524"
                strokeWidth={1.8}
                opacity={0.88}
              />
              {/* Fringe Hem */}
              <path
                d="M -24 95 Q 0 85 24 95"
                fill="none"
                stroke="#78716c"
                strokeWidth={2.5}
                strokeDasharray="3 3"
              />
            </g>
          )}

          {/* Youth Agile Sash */}
          {archetype === "youth" && (
            <g transform="translate(0, -110)">
              <rect x="-24" y="60" width="48" height="12" rx="3" fill="#0284c7" stroke="#0369a1" strokeWidth={1.5} />
              <path d="M 12 72 L 18 115 L 8 112 L 6 72 Z" fill="#0284c7" stroke="#0369a1" strokeWidth={1.2} />
            </g>
          )}



          {/* Pharaonic Royal Shendyt Apron and Sun-Disc Buckle */}
          {(isPharaoh || headwear === "nemes") && (
            <g transform="translate(0, -96)">
              {/* Golden Sun-Disc Buckle */}
              <circle cx="0" cy="0" r="10" fill="#fbbf24" stroke="#b45309" strokeWidth={2.4} />
              <circle cx="0" cy="0" r="5.5" fill="#f59e0b" />
              {/* Ceremonial Pleated Apron */}
              <polygon
                points="-11,8 11,8 18,98 -18,98"
                fill="#fbbf24"
                stroke="#b45309"
                strokeWidth={2.2}
              />
              {/* Lapis Lazuli Chevron bands */}
              {[18, 38, 58, 78].map((ay, aIdx) => (
                <path
                  key={`apron-chev-${aIdx}`}
                  d={`M -${12 + aIdx * 1.5} ${ay} L 0 ${ay + 8} L ${12 + aIdx * 1.5} ${ay}`}
                  stroke="#1e3a8a"
                  strokeWidth={3.5}
                  fill="none"
                />
              ))}
              {/* Golden Bullion Fringe */}
              <line x1="-18" y1="98" x2="18" y2="98" stroke="#d97706" strokeWidth={3.5} strokeLinecap="round" />
            </g>
          )}

          {/* Mesopotamian Royal Fringed Shawl & Rosette Pectoral (King Nimrod) */}
          {isNimrod && (
            <g transform="translate(0, -145)">
              {/* Royal Purple & Gold Fringed Sash across chest */}
              <path
                d="M -26 0 L 26 40 L 24 55 L -26 15 Z"
                fill="#701a75"
                stroke="#d97706"
                strokeWidth={2}
              />
              {/* Golden fringe along the diagonal hem */}
              {[-20, -12, -4, 4, 12, 20].map((fx, fIdx) => (
                <line key={`nim-fringe-${fIdx}`} x1={fx} y1={25 + fx * 0.7} x2={fx - 2} y2={35 + fx * 0.7} stroke="#fbbf24" strokeWidth={2.2} />
              ))}
              {/* Royal Gold Rosette Pectoral Medallion */}
              <circle cx="0" cy="18" r="9" fill="#fbbf24" stroke="#78350f" strokeWidth={1.8} />
              <circle cx="0" cy="18" r="3.5" fill="#881337" />
            </g>
          )}

          {/* Sabaean Royal Gilded Collar & Pectoral (Queen Bilqis) */}
          {isBilqis && (
            <g transform="translate(0, -145)">
              <ellipse cx="0" cy="8" rx="28" ry="14" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
              <ellipse cx="0" cy="7" rx="22" ry="9" fill="#991b1b" />
              {[-16, -8, 0, 8, 16].map((gx, gIdx) => (
                <circle key={`bilqis-pectoral-${gIdx}`} cx={gx} cy="8" r="2.2" fill={gIdx % 2 === 0 ? "#06b6d4" : "#fbbf24"} />
              ))}
            </g>
          )}
          <path
            d={`M 8 -92 C 14 -70 ${16 + swing * 3 + sashTailOffsetX * 0.6} -56 ${14 + swing * 5 + sashTailOffsetX} -42`}
            fill="none"
            stroke={sashFill}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d={`M 4 -92 C 0 -74 ${-4 - swing * 2 + sashTailOffsetX * 0.5} -62 ${-6 - swing * 4 + sashTailOffsetX * 0.9} -50`}
            fill="none"
            stroke={sashFill}
            strokeWidth={4}
            strokeLinecap="round"
          />

          <path
            d={`M${-49 + hemDriftX} 12 Q${-25 + hemDriftX * 0.9} 24 ${hemDriftX * 0.85} 24 Q${25 + hemDriftX * 0.9} 24 ${49 + hemDriftX} 12`}
            fill="none"
            stroke={sashFill}
            strokeWidth={4}
            strokeLinecap="round"
            opacity="0.9"
          />

          <path
            d={`M-20 -92 C${-26 + hemDriftX * 0.3} -50 ${-30 + hemDriftX * 0.65} -10 ${-32 + hemDriftX * 0.9} 12`}
            fill="none"
            stroke={pal.ink}
            strokeWidth={1.8}
            opacity="0.16"
          />
          <path
            d={`M22 -92 C${27 + hemDriftX * 0.3} -50 ${30 + hemDriftX * 0.65} -10 ${32 + hemDriftX * 0.9} 12`}
            fill="none"
            stroke={pal.ink}
            strokeWidth={1.8}
            opacity="0.16"
          />
          <path
            d={`M-12 -80 C${-16 + hemDriftX * 0.25} -40 ${-18 + hemDriftX * 0.6} -8 ${-19 + hemDriftX * 0.85} 10`}
            fill="none"
            stroke={pal.ink}
            strokeWidth={1.4}
            opacity="0.1"
          />
          <path
            d={`M14 -80 C${17 + hemDriftX * 0.25} -40 ${19 + hemDriftX * 0.6} -8 ${20 + hemDriftX * 0.85} 10`}
            fill="none"
            stroke={pal.ink}
            strokeWidth={1.4}
            opacity="0.1"
          />
          <g stroke={pal.ink} strokeWidth={1.1} opacity="0.12" strokeLinecap="round">
            <path d="M30 -62 L40 -48 M33 -36 L44 -20 M35 -8 L45 8" />
            <path d="M-34 -62 L-25 -49 M-36 -30 L-27 -17" />
          </g>

          
          <g style={paperLayerFilter}>
          {holdingBaby ? (
            <CradlingBabyArms
              robe={robeFill}
              sash={sashFill}
              pal={styledPal}
              skin={skinFill}
              shade={shade}
              t={t}
            />
          ) : (
            <>
              {prayProgress > 0.01 && (
            <g opacity={prayProgress}>
              <FoldedPrayerArms
                robe={robeFill}
                sash={sashFill}
                pal={styledPal}
                skin={skinFill}
                shade={shade}
                idle={idleArm}
              />
            </g>
          )}
          {heartProgress > 0.01 && (
            <g opacity={heartProgress}>
              <HandOnHeartArms
                robe={robeFill}
                sash={sashFill}
                pal={styledPal}
                skin={skinFill}
                shade={shade}
                idle={idleArm}
              />
            </g>
          )}
          {pleadProgress > 0.01 && (
            <g opacity={pleadProgress}>
              <SupplicatingArms
                robe={robeFill}
                sash={sashFill}
                pal={styledPal}
                skin={skinFill}
                shade={shade}
                idle={idleArm}
                t={t}
              />
            </g>
          )}
          {prayProgress + heartProgress + pleadProgress < 0.99 && (
            <g opacity={Math.max(0, 1 - prayProgress - heartProgress - pleadProgress)}>
              <Sleeve
                side={-1}
                a1={l1}
                a2={l2}
                a3={l3}
                robe={robeFill}
                sash={sashFill}
                pal={styledPal}
                strokeScale={strokeScale}
                suppressGloss={suppressGloss}
              />
              <Sleeve
                side={1}
                a1={r1}
                a2={r2}
                a3={r3}
                robe={robeFill}
                sash={sashFill}
                pal={styledPal}
                prop={effectiveProp}
                strokeScale={strokeScale}
                suppressGloss={suppressGloss}
              />
            </g>
          )}
            </>
          )}
          </g>

          <path
            d="M-7 -178 L-7 -162 C-2 -158 2 -158 7 -162 L7 -178 Z"
            fill={skinFill}
            stroke={bodyStroke}
            strokeWidth={sw(3)}
            strokeLinejoin="round"
          />

          <g transform={`translate(${headTurnX} -196) rotate(${head})${isChildBody ? " scale(1.16)" : ""}`}>
              {faceLight ? (
                <g>
                  {isShadowSilhouette && (
                    <circle
                      r={isProphetMuhammad ? 128 : 96}
                      fill={`url(#prophet-bloom-${uid})`}
                      opacity={0.7}
                    />
                  )}
                  <CelestialFaceLight cx={0} cy={0} t={t} uid={uid} isProphetMuhammad={isProphetMuhammad} />
                </g>
              ) : (
                <g style={paperLayerFilter}>
            {/* Back Canopy of Nemes Headdress (rendered behind the head) */}
            {(headwear === "nemes" || isPharaoh) && (
              <g>
                <path
                  d="M -16 -28 C -44 -22 -54 6 -48 38 C -44 56 -32 66 -16 68 L 16 68 C 32 66 44 56 48 38 C 54 6 44 -22 16 -28 Z"
                  fill="#1e3a8a"
                  stroke={bodyStroke}
                  strokeWidth={sw(3.2)}
                  strokeLinejoin="round"
                />
                {[-16, -4, 8, 20, 32, 44, 56].map((sy, sIdx) => (
                  <line
                    key={`nemes-bstrip-${sIdx}`}
                    x1={-44 + sIdx * 1.6}
                    y1={sy}
                    x2={44 - sIdx * 1.6}
                    y2={sy}
                    stroke="#fbbf24"
                    strokeWidth={4.5}
                    opacity={0.92}
                  />
                ))}
              </g>
            )}

            {headwear === "hijab" && (
              <path
                d="M-30 -6 C-33 18 -27 40 -12 50 L12 50 C27 40 33 18 30 -6 C27 -30 12 -44 0 -44 C-12 -44 -27 -30 -30 -6 Z"
                fill={wrapFill}
                stroke={bodyStroke}
                strokeWidth={sw(3.4)}
                strokeLinejoin="round"
              />
            )}
            {headwear === "turban" && (
              /* Turban hanging scarf draping down the BACK of the neck (-X) */
              <path
                d={`M -15 -4 C -28 4 ${-24 - swing * 4 + wrapDriftX * 0.6} 20 ${-18 - swing * 6 + wrapDriftX} 32`}
                fill="none"
                stroke={scarf}
                strokeWidth={9}
                strokeLinecap="round"
              />
            )}

            {/* Head Silhouette Base - strictly featureless and faceless */}
            <ellipse
              cx="0"
              cy={headwear === "hijab" ? 2 : 0}
              rx={headwear === "hijab" ? 16 : 18}
              ry={headwear === "hijab" ? 18 : 21}
              fill={faceLight ? `url(#facelight-${uid})` : skinFill}
              stroke={bodyStroke}
              strokeWidth={sw(3.4)}
            />

            {headwear === "hijab" ? (
              <>
                <path
                  d="M-25 -6 C-26 -30 -12 -42 0 -42 C12 -42 26 -30 25 -6 L17 -8 C17 -26 8 -34 0 -34 C-8 -34 -17 -26 -17 -8 Z"
                  fill={wrapFill}
                  stroke={bodyStroke}
                  strokeWidth={sw(3.2)}
                  strokeLinejoin="round"
                />
                <path
                  d="M-27 20 C-34 40 -18 58 0 60 C18 58 34 40 27 20 C14 28 -14 28 -27 20 Z"
                  fill={wrapFill}
                  stroke={bodyStroke}
                  strokeWidth={sw(3.2)}
                  strokeLinejoin="round"
                />
                <path
                  d="M-14 32 C-10 44 -5 54 0 58"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={2.2}
                  opacity={0.5}
                  strokeLinecap="round"
                />
                <path
                  d="M14 32 C10 44 5 54 0 58"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={2.2}
                  opacity={0.5}
                  strokeLinecap="round"
                />
                <path
                  d="M-20 24 C-12 30 12 30 20 24"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={3}
                  opacity={0.45}
                  strokeLinecap="round"
                />
              </>
            ) : (headwear === "nemes" || isPharaoh) ? (
              <>
                {/* Nemes Headdress Crown Dome */}
                <path
                  d="M -18 -8 C -22 -28 -10 -42 0 -42 C 10 -42 22 -28 18 -8 Z"
                  fill="#1e3a8a"
                  stroke={pal.ink}
                  strokeWidth={3.2}
                />
                {/* Alternating Royal Gold Stripes */}
                <path d="M -16 -24 Q 0 -34 16 -24" fill="none" stroke="#fbbf24" strokeWidth={4.5} />
                <path d="M -17 -16 Q 0 -26 17 -16" fill="none" stroke="#fbbf24" strokeWidth={4.5} />

                {/* Golden Royal Browband */}
                <path
                  d="M -19 -8 Q 0 -14 19 -8 L 19 -14 Q 0 -20 -19 -14 Z"
                  fill="#fbbf24"
                  stroke="#b45309"
                  strokeWidth={2}
                />

                {/* The Royal Golden Uraeus (Sacred Cobra) rearing above the brow */}
                <g transform="translate(4, -14)">
                  <path
                    d="M 0 0 C 3 -8 -4 -16 2 -24 C 6 -26 9 -22 5 -16 C 1 -10 3 -4 0 0"
                    fill="#fbbf24"
                    stroke="#b45309"
                    strokeWidth={2.2}
                  />
                  <ellipse cx="2" cy="-20" rx="4.5" ry="6" fill="#f59e0b" stroke="#78350f" strokeWidth={1.5} />
                  <circle cx="2" cy="-24" r="2.8" fill="#fbbf24" stroke="#78350f" strokeWidth={1.2} />
                  <circle cx="3" cy="-24.5" r="0.8" fill="#ef4444" />
                </g>

                {/* Front Striped Lappets hanging down over chest */}
                {/* Left Lappet */}
                <g transform="translate(-24, 10)">
                  <rect x="-8" y="0" width="16" height="54" fill="#1e3a8a" stroke={pal.ink} strokeWidth={2.4} />
                  {[8, 20, 32, 44].map((ly, lIdx) => (
                    <rect key={`llap-${lIdx}`} x="-7" y={ly} width="14" height="6" fill="#fbbf24" />
                  ))}
                  <line x1="-8" y1="54" x2="8" y2="54" stroke="#fbbf24" strokeWidth={3} />
                </g>
                {/* Right Lappet */}
                <g transform="translate(18, 10)">
                  <rect x="-8" y="0" width="16" height="54" fill="#1e3a8a" stroke={pal.ink} strokeWidth={2.4} />
                  {[8, 20, 32, 44].map((ry, rIdx) => (
                    <rect key={`rlap-${rIdx}`} x="-7" y={ry} width="14" height="6" fill="#fbbf24" />
                  ))}
                  <line x1="-8" y1="54" x2="8" y2="54" stroke="#fbbf24" strokeWidth={3} />
                </g>

                {/* Pharaonic Ceremonial Braided False Beard */}
                <g transform="translate(10, 18)">
                  <path
                    d="M 0 0 L 4 24 L -3 24 L -4 0 Z"
                    fill="#fbbf24"
                    stroke="#78350f"
                    strokeWidth={2}
                  />
                  {[5, 10, 15, 20].map((by, bIdx) => (
                    <line key={`beard-ring-${bIdx}`} x1="-3.5" y1={by} x2={3.5} y2={by} stroke="#78350f" strokeWidth={1.5} />
                  ))}
                </g>
              </>
            ) : isNimrod ? (
              <>
                {/* Mesopotamian Horned Royal Tiara (Crown of Nimrod) */}
                <path
                  d="M -18 -8 L -14 -40 L 14 -40 L 18 -8 Z"
                  fill="#d97706"
                  stroke={pal.ink}
                  strokeWidth={3}
                />
                <rect x="-17" y="-18" width="34" height="8" fill="#fbbf24" stroke="#78350f" strokeWidth={1.5} />
                <rect x="-15" y="-30" width="30" height="7" fill="#f59e0b" stroke="#78350f" strokeWidth={1.5} />
                <polygon points="-14,-40 0,-50 14,-40" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
                <circle cx="0" cy="-51" r="3.5" fill="#fef08a" stroke="#78350f" strokeWidth={1.2} />

                {/* Bull Horns Flanking Crown (Babylonian Royal Divinity Symbol) */}
                <path
                  d="M -16 -24 C -28 -28 -30 -42 -22 -48 C -20 -44 -16 -32 -14 -28"
                  fill="#fbbf24"
                  stroke="#78350f"
                  strokeWidth={2}
                />
                <path
                  d="M 16 -24 C 28 -28 30 -42 22 -48 C 20 -44 16 -32 14 -28"
                  fill="#fbbf24"
                  stroke="#78350f"
                  strokeWidth={2}
                />

                {/* Mesopotamian Curled Royal Square Beard */}
                <g transform="translate(4, 16)">
                  <rect x="-8" y="0" width="22" height="34" rx="2" fill="#1c1917" stroke="#000000" strokeWidth={2} />
                  {[6, 13, 20, 27].map((by, bIdx) => (
                    <g key={`nim-beard-${bIdx}`}>
                      <path d={`M -7 ${by} Q 3 ${by - 2} 13 ${by}`} stroke="#44403c" strokeWidth={2} fill="none" />
                      <circle cx="11" cy={by} r="1.8" fill="#fbbf24" />
                    </g>
                  ))}
                </g>
              </>
            ) : isBilqis ? (
              <>
                {/* Ancient South Arabian (Sabaean) Royal Diadem of Bilqis */}
                <path
                  d="M -18 -6 L -16 -32 L 16 -32 L 18 -6 Z"
                  fill="#f59e0b"
                  stroke={pal.ink}
                  strokeWidth={2.8}
                />
                {/* Crenellated Golden Crown Peaks */}
                {[-14, -7, 0, 7, 14].map((px, pIdx) => (
                  <polygon
                    key={`bilqis-peak-${pIdx}`}
                    points={`${px - 3},-32 ${px},-42 ${px + 3},-32`}
                    fill="#fbbf24"
                    stroke="#78350f"
                    strokeWidth={1.5}
                  />
                ))}
                {/* Turquoise Cabochons on Crown Band */}
                {[-10, 0, 10].map((tx, _tIdx) => (
                  <circle key={`bilqis-gem-${tx}`} cx={tx} cy="-19" r="2.8" fill="#06b6d4" stroke="#78350f" strokeWidth={1} />
                ))}
                {/* Royal Sheer Golden Veil cascading down behind */}
                <path
                  d="M -16 -12 C -24 15 -26 45 -22 65 C -15 68 15 68 22 65 C 26 45 24 15 16 -12 Z"
                  fill="#fef08a"
                  opacity={0.35}
                  stroke="#fbbf24"
                  strokeWidth={1.2}
                />
                {/* Golden Side Pendant Ornaments */}
                <circle cx="-19" cy="2" r="3" fill="#fbbf24" stroke="#78350f" strokeWidth={1} />
                <path d="M -19 5 L -19 14" stroke="#fbbf24" strokeWidth={1.5} />
                <circle cx="19" cy="2" r="3" fill="#fbbf24" stroke="#78350f" strokeWidth={1} />
                <path d="M 19 5 L 19 14" stroke="#fbbf24" strokeWidth={1.5} />
              </>
            ) : archetype === "monarch" ? (
              <>
                {/* Majestic Royal Crown / Circlet with 5 Golden Peaks and Rubies */}
                <path
                  d="M -17 -6 L -15 -30 L 15 -30 L 17 -6 Z"
                  fill="#d97706"
                  stroke={pal.ink}
                  strokeWidth={2.8}
                />
                {[-13, -6.5, 0, 6.5, 13].map((pk, pIdx) => (
                  <polygon
                    key={`monarch-peak-${pIdx}`}
                    points={`${pk - 3},-30 ${pk},-44 ${pk + 3},-30`}
                    fill="#fbbf24"
                    stroke="#78350f"
                    strokeWidth={1.5}
                  />
                ))}
                {[-10, 0, 10].map((gx, gIdx) => (
                  <circle
                    key={`monarch-gem-${gIdx}`}
                    cx={gx}
                    cy="-17"
                    r={2.6}
                    fill={gIdx % 2 === 0 ? "#dc2626" : "#0284c7"}
                    stroke="#fbbf24"
                    strokeWidth={1}
                  />
                ))}
              </>
            ) : archetype === "elder" ? (
              <>
                {/* Dignified Scholar / Elder Turban */}
                <path
                  d="M-21 -4 C-23 -26 -11 -39 0 -39 C11 -39 23 -26 21 -4 C15 -14 6 -18 0 -18 C-6 -18 -15 -14 -21 -4 Z"
                  fill={wrapFill}
                  stroke={pal.ink}
                  strokeWidth={3.4}
                  strokeLinejoin="round"
                />
                <path
                  d="M-22 -10 C-11 -23 11 -23 22 -10"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
                {/* Flowing Dignified Elder Beard extending from chin (noble stylized silhouette) */}
                <path
                  d="M -7 14 C -10 32 -6 52 0 60 C 6 52 10 32 7 14 Z"
                  fill="#e2e8f0"
                  stroke={pal.ink}
                  strokeWidth={2.4}
                  strokeLinejoin="round"
                />
                <path d="M 0 16 L 0 54" stroke="#94a3b8" strokeWidth={1.8} strokeLinecap="round" />
                <path d="M -3 20 L -3 46" stroke="#cbd5e1" strokeWidth={1.4} strokeLinecap="round" />
                <path d="M 3 20 L 3 46" stroke="#cbd5e1" strokeWidth={1.4} strokeLinecap="round" />
              </>
            ) : archetype === "shepherd" ? (
              <>
                {/* Desert Shepherd Headscarf with Agal cord */}
                <path
                  d="M-18 -8 C-18 -26 -9 -34 0 -34 C9 -34 18 -26 18 -8 C10 -15 -10 -15 -18 -8 Z"
                  fill={wrapFill}
                  stroke={pal.ink}
                  strokeWidth={3}
                  strokeLinejoin="round"
                />
                <path
                  d="M-17 -13 C-9 -20 9 -20 17 -13"
                  fill="none"
                  stroke="#1c1917"
                  strokeWidth={4.5}
                  strokeLinecap="round"
                />
                <path
                  d={`M -16 -4 C ${-24 + wrapDriftX * 0.45} 10 ${-22 + wrapDriftX * 0.8} 26 ${-16 + wrapDriftX} 38`}
                  fill="none"
                  stroke={wrapFill}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </>
            ) : archetype === "merchant" ? (
              <>
                {/* Merchant Traveling Turban with folded travel wrap */}
                <path
                  d="M-22 -6 C-24 -28 -12 -42 0 -42 C12 -42 24 -28 22 -6 C15 -16 7 -20 0 -20 C-7 -20 -15 -16 -22 -6 Z"
                  fill={wrapFill}
                  stroke={pal.ink}
                  strokeWidth={3.4}
                  strokeLinejoin="round"
                />
                <path
                  d="M-20 -12 C-9 -24 9 -24 20 -12"
                  fill="none"
                  stroke="#d97706"
                  strokeWidth={7}
                  strokeLinecap="round"
                />
                <path
                  d="M -18 -14 L -24 16 L -16 20"
                  fill="none"
                  stroke={wrapFill}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
              </>
            ) : headwear === "turban" ? (
              <>
                <path
                  d="M-20 -4 C-22 -26 -10 -39 0 -39 C10 -39 22 -26 20 -4 C14 -14 6 -18 0 -18 C-6 -18 -14 -14 -20 -4 Z"
                  fill={wrapFill}
                  stroke={bodyStroke}
                  strokeWidth={sw(3.4)}
                  strokeLinejoin="round"
                />
                <path
                  d="M-21 -10 C-10 -23 10 -23 21 -10"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={8}
                  strokeLinecap="round"
                />
                {!suppressGloss && (
                  <path
                    d="M-18 -12 C-8 -21 8 -21 18 -12"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={2}
                    opacity="0.18"
                    strokeLinecap="round"
                  />
                )}
                {/* Turban rear drape hanging down the back (-X) */}
                <path
                  d={`M -17 -16 C ${-30 + wrapDriftX * 0.45} -12 ${-33 + wrapDriftX * 0.8} 2 ${-26 + wrapDriftX} 13`}
                  fill="none"
                  stroke={wrapFill}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
              </>
            ) : headwear === "kufi" ? (
              <>
                <path
                  d="M-16 -12 C-16 -30 -8 -38 0 -38 C8 -38 16 -30 16 -12 C8 -18 -8 -18 -16 -12 Z"
                  fill={wrapFill}
                  stroke={bodyStroke}
                  strokeWidth={sw(3.2)}
                  strokeLinejoin="round"
                />
                <path
                  d="M-15 -14 C-8 -20 8 -20 15 -14"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                <path
                  d="M-17 -10 C-17 -27 -9 -34 0 -34 C9 -34 17 -27 17 -10 C9 -17 -9 -17 -17 -10 Z"
                  fill={wrapFill}
                  stroke={bodyStroke}
                  strokeWidth={sw(3.2)}
                  strokeLinejoin="round"
                />
                <path
                  d="M-17 -12 C-9 -19 9 -19 17 -12"
                  fill="none"
                  stroke={sashFill}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              </>
            )}
            {rimOpacity > 0.01 && (
              <path
                d={
                  localRimSide > 0.15
                    ? "M7 -19 C15 -13 18 -4 16 7"
                    : localRimSide < -0.15
                      ? "M-7 -19 C-15 -13 -18 -4 -16 7"
                      : "M-12 -18 Q0 -24 12 -18"
                }
                fill="none"
                stroke={rimAccent}
                strokeWidth={sw(1.6)}
                strokeLinecap="round"
                opacity={rimOpacity * 0.85}
              />
            )}
          </g>
        )}
      </g>
          </g>
        </g>
      </g>
        </g>
      )}
      </g>
      </g>
    </g>
  );
};