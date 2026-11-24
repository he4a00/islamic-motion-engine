import React from "react";
import { random } from "remotion";
import type { PropProps } from "./types";

/**
 * Woven bedding mat with bolstered pillow & linen coverlet (Surah Al-An'am 6:60).
 */
export const WovenSleepingMat: React.FC<PropProps> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <ellipse cx={0} cy={14} rx={126} ry={16} fill="#020617" opacity={0.55} />
    {/* Woven reed mat base */}
    <path
      d="M-118 0 L118 0 L128 14 L-128 14 Z"
      fill="#78350f"
      stroke="#451a03"
      strokeWidth={2}
    />
    <path d="M-110 4 L110 4 M-114 9 L114 9" stroke="#92400e" strokeWidth={1.6} opacity={0.65} />
    {/* Indigo wool mattress */}
    <rect x={-106} y={-14} width={212} height={16} rx={6} fill="#1e3a5f" stroke="#0f172a" strokeWidth={2} />
    <rect x={-100} y={-12} width={200} height={5} rx={3} fill="#3b82f6" opacity={0.22} />
    {/* Bolstered pillow */}
    <ellipse cx={-74} cy={-18} rx={28} ry={11} fill="#e2e8f0" stroke="#475569" strokeWidth={1.8} />
    <ellipse cx={-76} cy={-20} rx={20} ry={6} fill="#ffffff" opacity={0.45} />
  </g>
);

/**
 * Rising luminous soul-light orb & ethereal Noor ribbons (6:60-62).
 */
export const SoulAscentNoor: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  seed = 60,
}) => {
  const pulse = 0.78 + 0.22 * Math.sin(t * 2.5);
  const floatY = Math.sin(t * 1.8) * 10;
  return (
    <g transform={`translate(${x}, ${y + floatY}) scale(${scale})`} pointerEvents="none">
      <circle cx={0} cy={-60} r={88} fill="#bae6fd" opacity={0.13 * pulse} />
      <circle cx={0} cy={-60} r={52} fill="#fef08a" opacity={0.22 * pulse} />
      <circle cx={0} cy={-60} r={22} fill="#fef9c3" opacity={0.68 * pulse} />
      <circle cx={0} cy={-60} r={10} fill="#ffffff" opacity={0.9} />

      {[-1, 0, 1].map((lane) => {
        const sway = Math.sin(t * 1.6 + lane * 1.9) * 14;
        return (
          <path
            key={lane}
            d={`M${lane * 34} 0 Q${lane * 52 + sway} -95 ${lane * 28 - sway * 0.6} -190 T${lane * 18} -340`}
            fill="none"
            stroke={lane === 0 ? "#fef9c3" : "#7dd3fc"}
            strokeWidth={lane === 0 ? 4 : 2.5}
            strokeLinecap="round"
            opacity={(lane === 0 ? 0.58 : 0.36) * pulse}
          />
        );
      })}

      {Array.from({ length: 10 }).map((_, i) => {
        const rx = (random(seed + i * 3) - 0.5) * 150;
        const ry = -20 - ((t * (28 + i * 6) + i * 32) % 280);
        return (
          <circle
            key={i}
            cx={rx + Math.sin(t * 1.4 + i) * 6}
            cy={ry}
            r={2 + (i % 3)}
            fill="#fef08a"
            opacity={0.55 * pulse}
          />
        );
      })}
    </g>
  );
};

/**
 * Monumental Celestial Sundial Arc: a grand visual metaphor for the appointed
 * lifespan (أَجَلٌ مُّسَمًّى) passing beneath the sun (Surah Al-An'am 6:60, 6:62).
 */
export const LifespanSundialArc: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const sweepAngle = -52 + ((t * 14) % 104);
  const pulse = 0.78 + 0.22 * Math.sin(t * 2.2);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
      {/* Ground contact shadow */}
      <ellipse cx={0} cy={8} rx={175} ry={16} fill="#090604" opacity={0.35} />

      {/* Carved sandstone semi-circular sundial arch */}
      <path
        d="M-165 0 A165 165 0 0 1 165 0 L132 0 A132 132 0 0 0 -132 0 Z"
        fill="#92400e"
        fillOpacity={0.78}
        stroke="#fef08a"
        strokeWidth={2.2}
      />
      {/* Brass hour-division ticks along the lifespan arc */}
      {[-65, -45, -25, 0, 25, 45, 65].map((deg, i) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        const x1 = Math.cos(rad) * 136;
        const y1 = Math.sin(rad) * 136;
        const x2 = Math.cos(rad) * 160;
        const y2 = Math.sin(rad) * 160;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#fef9c3"
            strokeWidth={i === 3 ? 3.5 : 2.2}
            opacity={0.85 * pulse}
          />
        );
      })}

      {/* Central carved stone gnomon pedestal & sweeping golden shadow-needle */}
      <path d="M-24 0 L-14 -36 L14 -36 L24 0 Z" fill="#78350f" stroke="#451a03" strokeWidth={2} />
      <g transform={`translate(0, -18) rotate(${sweepAngle})`}>
        <polygon points="-5,0 5,0 0,-132" fill="#fef08a" opacity={0.88} />
        <line x1={0} y1={0} x2={0} y2={-142} stroke="#ffffff" strokeWidth={2} opacity={0.75} />
      </g>
      <circle cx={0} cy={-18} r={9} fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
    </g>
  );
};

/**
 * Unfurled luminous scroll of recorded deeds (6:60).
 */
export const RecordedDeedsScroll: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const glow = 0.78 + 0.22 * Math.sin(t * 2.2);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={10} rx={48} ry={9} fill="#090604" opacity={0.35} />
      {/* Parchment body */}
      <rect x={-38} y={-72} width={76} height={72} rx={4} fill="#fef3c7" stroke="#b45309" strokeWidth={2} />
      {/* Scroll rollers */}
      <rect x={-44} y={-76} width={88} height={10} rx={4} fill="#92400e" stroke="#451a03" strokeWidth={1.6} />
      <rect x={-44} y={-6} width={88} height={10} rx={4} fill="#92400e" stroke="#451a03" strokeWidth={1.6} />
      {/* Luminous script lines */}
      {[-56, -44, -32, -20].map((ly, i) => (
        <line
          key={i}
          x1={-24}
          y1={ly}
          x2={24 - (i % 2) * 10}
          y2={ly}
          stroke="#d97706"
          strokeWidth={2.5}
          strokeLinecap="round"
          opacity={0.75 * glow}
        />
      ))}
    </g>
  );
};
