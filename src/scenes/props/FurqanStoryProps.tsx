import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 DustyMushafProp — Closed ornate Mushaf resting on a carved wooden Rahle,
 * with settled dust, cobweb corner, and drifting dust motes (25:30).
 */
export const DustyMushafProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const mote = (t * 14) % 40;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`dm-wood-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#271303" />
        </linearGradient>
        <linearGradient id={`dm-cover-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14532d" />
          <stop offset="100%" stopColor="#052e16" />
        </linearGradient>
      </defs>

      {/* Floor shadow */}
      <ellipse cx="0" cy="6" rx="68" ry="12" fill="#020617" opacity={0.45} />

      {/* Carved wooden Rahle X-stand */}
      <path
        d="M-44 4 L-12 -52 L-2 -52 L-34 4 Z M44 4 L12 -52 L2 -52 L34 4 Z"
        fill={`url(#dm-wood-${uid})`}
        stroke="#1c0d02"
        strokeWidth={2}
      />
      <path
        d="M-48 -54 L0 -32 L48 -54 L42 -62 L0 -42 L-42 -62 Z"
        fill={`url(#dm-wood-${uid})`}
        stroke="#1c0d02"
        strokeWidth={2}
      />

      {/* Closed Mushaf resting neglected on the stand */}
      <g transform="translate(0 -66) rotate(-8)">
        <rect
          x="-38"
          y="-16"
          width="76"
          height="22"
          rx="3"
          fill={`url(#dm-cover-${uid})`}
          stroke="#fbbf24"
          strokeWidth={1.8}
        />
        {/* Gold medallion & pages edge */}
        <rect x="-34" y="-3" width="68" height="7" fill="#cbd5e1" opacity={0.75} />
        <ellipse cx="0" cy="-10" rx="12" ry="4" fill="#d97706" opacity={0.75} />
        {/* Settled grey dust layer atop the closed cover */}
        <path
          d="M-36 -16 Q-12 -21 14 -16 T36 -15 L36 -11 L-36 -11 Z"
          fill="#94a3b8"
          opacity={0.55}
        />
        {/* Delicate cobweb strand */}
        <path
          d="M24 -16 Q32 -26 42 -22 M28 -16 Q36 -20 40 -12"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth={1}
          opacity={0.5}
        />
      </g>

      {/* Floating dust motes */}
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={-34 + i * 22}
          cy={-90 - ((mote + i * 11) % 36)}
          r={1.8}
          fill="#cbd5e1"
          opacity={0.45}
        />
      ))}
    </g>
  );
};

/**
 * Gen-2 DescendingScrollsHeartProp — Radiant pulsing heart strengthened by
 * golden Quranic scrolls descending step-by-step from heaven (25:32b).
 */
export const DescendingScrollsHeartProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const beat = 1 + 0.06 * Math.sin(t * 4.5);
  const fall = (t * 26) % 90;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`dsh-halo-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fde047" stopOpacity={0.7} />
          <stop offset="55%" stopColor="#10b981" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`dsh-heart-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      {/* Heavenly beam behind scrolls */}
      <polygon points="-85,-320 85,-320 55,30 -55,30" fill="#fef08a" opacity={0.14} />

      {/* Three step-by-step descending golden verse scrolls */}
      {[
        { dx: -36, dy: -220 + fall * 0.85, rot: -8 },
        { dx: 34, dy: -155 + fall * 0.85, rot: 7 },
        { dx: 0, dy: -92 + fall * 0.85, rot: -2 },
      ].map((sc, i) => (
        <g key={i} transform={`translate(${sc.dx} ${sc.dy}) rotate(${sc.rot})`}>
          <rect
            x="-22"
            y="-14"
            width="44"
            height="28"
            rx="4"
            fill="#fef3c7"
            stroke="#d97706"
            strokeWidth={2}
          />
          <line x1="-14" y1="-4" x2="14" y2="-4" stroke="#b45309" strokeWidth={2} />
          <line x1="-14" y1="4" x2="10" y2="4" stroke="#b45309" strokeWidth={2} />
        </g>
      ))}

      {/* Strengthened pulsing radiant heart (فؤادك) */}
      <circle cx="0" cy="10" r="82" fill={`url(#dsh-halo-${uid})`} />
      <g transform={`translate(0 10) scale(${beat})`}>
        <path
          d="M0 36 C-34 12 -52 -14 -38 -34 C-26 -50 -6 -44 0 -28 C6 -44 26 -50 38 -34 C52 -14 34 12 0 36 Z"
          fill={`url(#dsh-heart-${uid})`}
          stroke="#fef9c3"
          strokeWidth={2.5}
        />
        <path
          d="M-20 -24 C-14 -32 -4 -28 0 -20"
          fill="none"
          stroke="#ffffff"
          strokeWidth={2.4}
          strokeLinecap="round"
          opacity={0.75}
        />
      </g>
    </g>
  );
};

/**
 * Gen-2 ShatteringFalsehoodProp — Crooked dark balance scale fracturing under
 * a golden beam of Truth (25:33).
 */
export const ShatteringFalsehoodProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const crackShift = Math.sin(t * 5) * 3;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Golden beam of Truth striking the dark scale */}
      <polygon points="-24,-280 24,-280 70,20 -70,20" fill="#fef08a" opacity={0.22} />

      {/* Fracturing dark iron scale */}
      <g transform={`rotate(${12 + crackShift * 0.4})`}>
        <line x1="0" y1="0" x2="0" y2="-95" stroke="#334155" strokeWidth={7} />
        <line x1="-58" y1="-88" x2="58" y2="-66" stroke="#475569" strokeWidth={5} />
        <path d="M-58 -88 L-72 -44 L-44 -44 Z" fill="#1e293b" stroke="#0f172a" strokeWidth={2} />
        <path d="M58 -66 L44 -22 L72 -22 Z" fill="#1e293b" stroke="#0f172a" strokeWidth={2} />
      </g>

      {/* Flying dark shards breaking off */}
      <polygon points={`${-42 - crackShift},-55 ${-30 - crackShift},-62 ${-34 - crackShift},-46`} fill="#0f172a" />
      <polygon points={`${38 + crackShift},-38 ${50 + crackShift},-46 ${44 + crackShift},-28`} fill="#334155" />
    </g>
  );
};
