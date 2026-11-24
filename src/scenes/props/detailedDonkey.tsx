import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 DetailedDonkey (الحمار) — Anatomically detailed donkey with shaded
 * slate-grey coat gradients, dark dorsal shoulder stripe, long erect ears,
 * expressive braying muzzle, tufted tail, hooves, and jagged acoustic arcs.
 */
export const DetailedDonkey: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const bray = Math.sin(t * 9) * 3;
  const tailSway = Math.sin(t * 3.4) * 5;
  const wavePulse = (t * 2.2) % 1;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`dd-coat-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="55%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`dd-belly-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      <ellipse cx="4" cy="8" rx="64" ry="11" fill="#0f172a" opacity={0.35} />

      {/* Far-side legs */}
      <g fill="#334155" stroke="#0f172a" strokeWidth={1.6}>
        <path d="M -36 -30 L -42 6 L -34 6 L -28 -28 Z" />
        <path d="M 32 -28 L 30 6 L 37 6 L 39 -26 Z" />
      </g>

      {/* Tufted tail */}
      <path
        d={`M -48 -36 Q ${-64 + tailSway} -18 ${-58 + tailSway} 4`}
        fill="none"
        stroke="#334155"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <ellipse cx={-58 + tailSway} cy="6" rx="4.5" ry="7" fill="#1e293b" />

      {/* Body torso & near legs */}
      <path
        d="M -48 -36 C -50 -58 -34 -66 -12 -64 C 12 -62 32 -60 44 -48 C 52 -36 52 -24 44 -16 L 44 7 L 36 7 L 36 -18 C 12 -16 -14 -16 -24 -20 L -26 7 L -34 7 L -34 -24 C -42 -26 -48 -30 -48 -36 Z"
        fill={`url(#dd-coat-${uid})`}
        stroke="#0f172a"
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {/* Pale belly & dorsal cross stripe */}
      <path d="M -22 -22 Q 8 -18 32 -22" fill="none" stroke={`url(#dd-belly-${uid})`} strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      <path d="M 14 -61 L 12 -32" stroke="#1e293b" strokeWidth={4} strokeLinecap="round" opacity={0.65} />

      {/* Hooves */}
      <ellipse cx="-30" cy="7" rx="5" ry="2.6" fill="#09090b" />
      <ellipse cx="40" cy="7" rx="5" ry="2.6" fill="#09090b" />

      {/* Neck, Mane & Braying Head */}
      <g transform={`translate(40 -44) rotate(${-14 + bray * 0.4})`}>
        <path
          d="M -8 8 C 0 -16 8 -40 16 -62 L 30 -56 C 24 -34 18 -10 10 12 Z"
          fill={`url(#dd-coat-${uid})`}
          stroke="#0f172a"
          strokeWidth={1.8}
        />
        {/* Short dark bristly mane */}
        <path d="M -2 -14 L 12 -58" stroke="#1e293b" strokeWidth={5} strokeDasharray="5 3" />

        {/* Long erect donkey ears */}
        <path d="M 14 -62 L 4 -98 L 16 -68 Z" fill="#475569" stroke="#0f172a" strokeWidth={1.5} />
        <path d="M 22 -60 L 24 -98 L 28 -64 Z" fill="#64748b" stroke="#0f172a" strokeWidth={1.5} />

        {/* Head & open braying muzzle */}
        <path
          d={`M 14 -62 C 26 -64 42 -58 50 -48 L 36 -44 C 44 -40 46 ${-34 + bray * 0.5} 38 -32 C 28 -32 16 -42 12 -52 Z`}
          fill={`url(#dd-coat-${uid})`}
          stroke="#0f172a"
          strokeWidth={1.8}
        />
        {/* Pale muzzle patch & eye */}
        <ellipse cx="43" cy="-46" rx="6" ry="5" fill="#e2e8f0" opacity={0.85} />
        <circle cx="26" cy="-54" r="2.2" fill="#09090b" />

        {/* Harsh Jagged Acoustic Braying Waves */}
        <g stroke="#fb7185" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.9 - wavePulse * 0.5}>
          <path d={`M ${56 + wavePulse * 24} -58 L ${70 + wavePulse * 28} -46 L ${58 + wavePulse * 24} -34`} />
          <path d={`M ${72 + wavePulse * 34} -68 L ${88 + wavePulse * 38} -48 L ${74 + wavePulse * 34} -28`} />
          <path d={`M ${88 + wavePulse * 44} -76 L ${106 + wavePulse * 48} -48 L ${90 + wavePulse * 44} -22`} />
        </g>
      </g>
    </g>
  );
};
