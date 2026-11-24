import React from "react";
import { random } from "remotion";
import type { PropProps } from "./types";

/**
 * Antediluvian mud-brick sundial & night-day marker pillar (Surah Nuh 71:5).
 */
export const AntediluvianSundialPillar: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  seed = 71,
}) => {
  const pulse = 0.75 + 0.25 * Math.sin(t * 2.1);
  const shadowAngle = -35 + Math.sin(t * 0.45) * 42;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ground contact shadow */}
      <ellipse cx={6} cy={14} rx={58} ry={13} fill="#020617" opacity={0.5} />
      {/* Base stepped mud-brick plinth */}
      <path d="M-46 0 L46 0 L52 14 L-52 14 Z" fill="#5c4033" stroke="#291d18" strokeWidth={2} />
      <path d="M-38 -12 L38 -12 L42 0 L-42 0 Z" fill="#78523f" stroke="#291d18" strokeWidth={1.8} />
      {/* Tapered Mesopotamian mud-brick obelisk */}
      <path d="M-24 -12 L-16 -148 L16 -148 L24 -12 Z" fill="#8b624b" stroke="#291d18" strokeWidth={2} />
      <path d="M0 -148 L16 -148 L24 -12 L0 -12 Z" fill="#5c4033" opacity={0.55} />
      {/* Rim highlight */}
      <path d="M-21 -16 L-14 -144" stroke="#d6b49c" strokeWidth={2} opacity={0.45} />
      {/* Mortar courses */}
      {[-38, -68, -98, -126].map((cy, idx) => (
        <path
          key={idx}
          d={`M${-21 + idx * 1.5} ${cy} L${21 - idx * 1.5} ${cy}`}
          stroke="#3e2723"
          strokeWidth={1.4}
          opacity={0.45}
        />
      ))}
      {/* Carved sun/crescent dial */}
      <circle cx={0} cy={-110} r={14} fill="#3e2723" stroke="#d6b49c" strokeWidth={1.5} />
      <circle cx={0} cy={-110} r={8} fill="#fbbf24" opacity={0.7 * pulse} />
      <line
        x1={0}
        y1={-110}
        x2={Math.sin((shadowAngle * Math.PI) / 180) * 18}
        y2={-110 - Math.cos((shadowAngle * Math.PI) / 180) * 18}
        stroke="#fef3c7"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      {/* Subtle weathering specks */}
      {Array.from({ length: 5 }).map((_, i) => (
        <circle
          key={i}
          cx={(random(seed + i * 2) - 0.5) * 28}
          cy={-24 - random(seed + i * 5) * 90}
          r={1.5}
          fill="#291d18"
          opacity={0.35}
        />
      ))}
    </g>
  );
};

/**
 * Radiating Noor call waves that visibly deflect off stubborn defiance (71:7).
 */
export const DeflectedNoorWaves: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
      {[0, 1, 2, 3].map((i) => {
        const phase = (t * 0.85 + i * 0.25) % 1;
        const radius = 36 + phase * 180;
        const alpha = (1 - phase) * 0.55;
        return (
          <path
            key={i}
            d={`M ${radius * 0.45} ${-radius * 0.65} Q ${radius} 0 ${radius * 0.45} ${radius * 0.65}`}
            fill="none"
            stroke="#fde68a"
            strokeWidth={3.2 - phase * 1.5}
            strokeLinecap="round"
            opacity={alpha}
          />
        );
      })}
      {/* Deflection sparks at the stubborn barrier */}
      {[0, 1, 2].map((j) => {
        const sparkY = -45 + j * 45 + Math.sin(t * 3 + j) * 8;
        const sparkAlpha = 0.4 + 0.4 * Math.sin(t * 4 + j * 1.7);
        return (
          <circle
            key={j}
            cx={175 + Math.cos(t * 2.5 + j) * 6}
            cy={sparkY}
            r={3.5}
            fill="#fef08a"
            opacity={sparkAlpha}
          />
        );
      })}
    </g>
  );
};

/**
 * Heavy antediluvian mud-brick doorway & timber door (Surah Nuh 71:9).
 */
export const HeavyTimberDoorway: React.FC<PropProps & { closed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  closed = 0.72,
}) => {
  const doorAngle = Math.max(0.15, Math.min(1, closed + Math.sin(t * 0.6) * 0.03));
  const doorWidth = 88 * doorAngle;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Threshold shadow */}
      <ellipse cx={0} cy={10} rx={94} ry={16} fill="#020617" opacity={0.6} />
      {/* Mud-brick doorframe surround */}
      <path
        d="M-84 8 L-84 -215 Q0 -248 84 -215 L84 8 L58 8 L58 -195 Q0 -218 -58 -195 L-58 8 Z"
        fill="#6d4c3d"
        stroke="#291d18"
        strokeWidth={2.4}
      />
      {/* Highlight edge on left jamb */}
      <path d="M-80 4 L-80 -210 Q0 -242 80 -210" fill="none" stroke="#c29b82" strokeWidth={2} opacity={0.4} />
      {/* Interior dark threshold */}
      <path d="M-58 8 L-58 -195 Q0 -218 58 -195 L58 8 Z" fill="#0f172a" />
      {/* Warm interior hearth sliver when partially ajar */}
      <path
        d={`M${-58 + doorWidth} 8 L${-58 + doorWidth} -186 L58 -186 L58 8 Z`}
        fill="#f59e0b"
        opacity={0.14 * (1 - doorAngle)}
      />
      {/* Heavy cedar plank door */}
      <path
        d={`M-58 8 L-58 -192 L${-58 + doorWidth} -186 L${-58 + doorWidth} 8 Z`}
        fill="#451a03"
        stroke="#1c0a00"
        strokeWidth={2}
      />
      {/* Timber planks & bronze strap hinges */}
      <line x1={-58 + doorWidth * 0.5} y1={-188} x2={-58 + doorWidth * 0.5} y2={6} stroke="#290f02" strokeWidth={1.6} />
      <rect x={-56} y={-148} width={doorWidth * 0.65} height={8} rx={2} fill="#78350f" stroke="#290f02" strokeWidth={1} />
      <rect x={-56} y={-58} width={doorWidth * 0.65} height={8} rx={2} fill="#78350f" stroke="#290f02" strokeWidth={1} />
      {/* Bronze ring handle */}
      <circle cx={-58 + doorWidth - 14} cy={-95} r={6} fill="none" stroke="#d97706" strokeWidth={2.5} />
    </g>
  );
};

/**
 * Mercy rain droplets & fresh green sprouts reviving cracked earth (71:10).
 */
export const MercyRainSprouts: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  seed = 10,
}) => {
  const grow = 0.78 + 0.22 * Math.sin(t * 1.4);
  const ripple = (t * 0.9) % 1;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Moistened earth bed & contact shadow */}
      <ellipse cx={0} cy={12} rx={165} ry={24} fill="#020617" opacity={0.48} />
      <path
        d="M-155 10 Q-75 -14 0 -10 Q75 -14 155 10 Z"
        fill="#5c4033"
        stroke="#291d18"
        strokeWidth={2}
      />
      <path
        d="M-130 8 Q-65 -6 0 -4 Q65 -6 130 8 Z"
        fill="#3e2723"
        opacity={0.55}
      />
      {/* Rippling rain puddle */}
      <ellipse cx={-12} cy={4} rx={48} ry={8} fill="#38bdf8" opacity={0.28} />
      <ellipse
        cx={-12}
        cy={4}
        rx={12 + ripple * 34}
        ry={2 + ripple * 5}
        fill="none"
        stroke="#bae6fd"
        strokeWidth={1.4}
        opacity={(1 - ripple) * 0.65}
      />
      {/* Earth cracks */}
      <path d="M-95 3 L-65 -3 L-48 4 M32 -4 L58 3 L82 -2" stroke="#1c120e" strokeWidth={1.6} fill="none" opacity={0.65} />
      {/* Emerging lush emerald sprouts */}
      {[-92, -52, -16, 22, 58, 96].map((sx, idx) => {
        const sway = Math.sin(t * 2.1 + idx * 0.9) * 4.5;
        const h = (24 + (idx % 3) * 14) * grow;
        return (
          <g key={idx} transform={`translate(${sx}, -4)`}>
            <path
              d={`M0 0 Q${sway * 0.5} ${-h * 0.5} ${sway} ${-h}`}
              fill="none"
              stroke="#10b981"
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <ellipse
              cx={sway - 7}
              cy={-h + 5}
              rx={8}
              ry={3.8}
              transform={`rotate(-28 ${sway - 7} ${-h + 5})`}
              fill="#34d399"
            />
            <ellipse
              cx={sway + 7}
              cy={-h + 3}
              rx={8}
              ry={3.8}
              transform={`rotate(26 ${sway + 7} ${-h + 3})`}
              fill="#059669"
            />
            {idx % 2 === 0 && (
              <ellipse
                cx={sway}
                cy={-h - 2}
                rx={4.5}
                ry={7}
                fill="#6ee7b7"
                opacity={0.85}
              />
            )}
          </g>
        );
      })}
      {/* Descending mercy rain streaks */}
      {Array.from({ length: 22 }).map((_, i) => {
        const rx = (random(seed + i * 3) - 0.5) * 310;
        const ry = -290 + ((t * 290 + i * 31) % 295);
        return (
          <line
            key={i}
            x1={rx}
            y1={ry}
            x2={rx - 5}
            y2={ry + 22}
            stroke="#bae6fd"
            strokeWidth={2}
            strokeLinecap="round"
            opacity={0.58}
          />
        );
      })}
    </g>
  );
};
