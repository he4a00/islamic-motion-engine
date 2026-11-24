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
 * Guardian Blaze of Warning (عَذَابِ السَّعِيرِ)
 * Monumental sanctuary beacon brazier with roaring celestial-blue and golden flame
 * representing divine vigilance against deviation from Allah's decree.
 */
export const GuardianBlaze: React.FC<PropProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  t = 0,
  flip = false,
}) => {
  const uid = useId().replace(/:/g, "");
  const flameBreathe = Math.sin(t * 4.5) * 6;
  const flameBreathe2 = Math.cos(t * 3.8) * 8;
  const auraPulse = (Math.sin(t * 2.8) + 1) * 0.5;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}
      style={{ filter: "drop-shadow(0 14px 32px rgba(220, 38, 38, 0.45))" }}
    >
      <defs>
        {/* Roaring Flame Gradient */}
        <linearGradient id={`flame-grad-${uid}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#4338ca" />
          <stop offset="22%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="82%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>

        {/* Warning Radial Aura */}
        <radialGradient id={`blaze-aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.25" />
          <stop offset="70%" stopColor="#dc2626" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
        </radialGradient>

        {/* Dark Bronze Tripod Shading */}
        <linearGradient id={`tripod-bronze-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>
      </defs>

      {/* Warning Vigilance Halo */}
      <circle
        cx="0"
        cy="-90"
        r={140 * (1 + auraPulse * 0.12)}
        fill={`url(#blaze-aura-${uid})`}
      />

      {/* Ground Cast Shadow */}
      <ellipse cx="0" cy="50" rx="55" ry="12" fill="#0c0a09" opacity={0.65} />

      {/* =========================================================================
          TRIPOD BRAZIER STAND & CAULDRON BOWL
         ========================================================================= */}
      {/* Three Claw Legs */}
      <path
        d="M -36 50 C -32 20, -18 -8, 0 -8 L 0 6 C -14 6, -26 24, -28 50 Z"
        fill={`url(#tripod-bronze-${uid})`}
        stroke="#1c1917"
        strokeWidth={1.8}
      />
      <path
        d="M 36 50 C 32 20, 18 -8, 0 -8 L 0 6 C 14 6, 26 24, 28 50 Z"
        fill={`url(#tripod-bronze-${uid})`}
        stroke="#1c1917"
        strokeWidth={1.8}
      />
      <path
        d="M 0 52 L 0 -8"
        stroke="#451a03"
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      {/* Claw Base Pads */}
      <ellipse cx="-32" cy="50" rx="7" ry="3.5" fill="#ca8a04" />
      <ellipse cx="32" cy="50" rx="7" ry="3.5" fill="#ca8a04" />
      <ellipse cx="0" cy="52" rx="7" ry="3.5" fill="#ca8a04" />

      {/* Cauldron Bowl Collar & Rim */}
      <g transform="translate(0, -12)">
        <ellipse cx="0" cy="0" rx="46" ry="14" fill="#1c1917" stroke="#451a03" strokeWidth={2} />
        <path
          d="M -46 0 C -42 22, -26 34, 0 34 C 26 34, 42 22, 46 0 Z"
          fill={`url(#tripod-bronze-${uid})`}
          stroke="#1c1917"
          strokeWidth={2}
        />
        {/* Bronze Embossed Ring & Studs */}
        <ellipse cx="0" cy="8" rx="42" ry="10" fill="none" stroke="#ca8a04" strokeWidth={1.8} />
        {[-32, -16, 0, 16, 32].map((sx, sIdx) => (
          <circle key={`stud-${sIdx}`} cx={sx} cy={12 - Math.abs(sx) * 0.15} r="2.2" fill="#fbbf24" stroke="#78350f" strokeWidth={0.8} />
        ))}
      </g>

      {/* =========================================================================
          ROARING MULTI-LAYERED CELESTIAL BLAZE (عَذَابِ السَّعِيرِ)
         ========================================================================= */}
      <g transform="translate(0, -18)">
        {/* Core Glowing Ember Bed */}
        <ellipse cx="0" cy="0" rx="38" ry="10" fill="#ffffff" />
        <ellipse cx="0" cy="0" rx="32" ry="8" fill="#38bdf8" />

        {/* Outer Crimson Flame Tongue */}
        <path
          d={`M -34 0 C ${-42 + flameBreathe} -45, ${-22 + flameBreathe2} -105, 0 -145 C ${22 - flameBreathe2} -105, ${42 - flameBreathe} -45, 34 0 Z`}
          fill={`url(#flame-grad-${uid})`}
          opacity={0.92}
        />

        {/* Left Secondary Licking Flame */}
        <path
          d={`M -28 0 C -48 -35, ${-36 + flameBreathe2} -75, -16 -115 C -8 -75, -12 -35, -4 0 Z`}
          fill="#ea580c"
          opacity={0.85}
        />

        {/* Right Secondary Licking Flame */}
        <path
          d={`M 4 0 C 12 -35, 8 -75, 16 -115 C ${36 - flameBreathe2} -75, 48 -35, 28 0 Z`}
          fill="#f59e0b"
          opacity={0.85}
        />

        {/* Inner Intense Celestial Blue Core (نار السعير العميقة) */}
        <path
          d={`M -18 0 C ${-22 + flameBreathe * 0.5} -35, -10 -75, 0 -98 C 10 -75, ${22 - flameBreathe * 0.5} -35, 18 0 Z`}
          fill="#38bdf8"
          opacity={0.9}
        />
        <path
          d="M -10 0 C -12 -25, -6 -50, 0 -68 C 6 -50, 12 -25, 10 0 Z"
          fill="#ffffff"
          opacity={0.95}
        />
      </g>

      {/* Rising Fiery Embers & Sparks */}
      {Array.from({ length: 12 }).map((_, eIdx) => {
        const seed = eIdx * 19.3;
        const ex = Math.sin(seed + t * 3.5) * (36 + (eIdx % 3) * 12);
        const ey = -40 - ((t * 60 + eIdx * 25) % 135);
        const er = 1.2 + (eIdx % 3) * 0.8;
        const eOp = Math.max(0, 1 - Math.abs(ey) / 165);
        return (
          <circle
            key={`spark-${eIdx}`}
            cx={ex}
            cy={ey}
            r={er}
            fill={eIdx % 3 === 0 ? "#ffffff" : eIdx % 3 === 1 ? "#38bdf8" : "#f97316"}
            opacity={eOp}
          />
        );
      })}
    </g>
  );
};
