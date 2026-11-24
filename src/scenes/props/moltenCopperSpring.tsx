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
 * The Spring of Molten Copper (وَأَسَلْنَا لَهُ عَيْنَ الْقِطْرِ)
 * Miraculous fountain of liquefied copper/brass gushing like water from an ancient rock
 * and cascading down stone flumes into a glowing magma catch-pool with heat haze.
 */
export const MoltenCopperSpring: React.FC<PropProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  t = 0,
  flip = false,
}) => {
  const uid = useId().replace(/:/g, "");
  const wave1 = Math.sin(t * 3.2);
  const wave2 = Math.cos(t * 2.8);
  const pulse = (Math.sin(t * 2) + 1) * 0.5;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}
      style={{ filter: "drop-shadow(0 12px 28px rgba(234, 88, 12, 0.55))" }}
    >
      <defs>
        {/* Molten Liquid Copper Gradient */}
        <linearGradient id={`molten-fall-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="15%" stopColor="#fef08a" />
          <stop offset="40%" stopColor="#f59e0b" />
          <stop offset="75%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>

        {/* Pool Molten Surface Radial Gradient */}
        <radialGradient id={`molten-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="25%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="85%" stopColor="#c2410c" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>

        {/* Basalt Rock Shading */}
        <linearGradient id={`basalt-grad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#44403c" />
          <stop offset="45%" stopColor="#292524" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>

        {/* Ambient Thermal Aura */}
        <radialGradient id={`copper-aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#ea580c" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient Thermal Radiation Halo */}
      <ellipse
        cx="0"
        cy="20"
        rx={175 * (1 + pulse * 0.08)}
        ry={95 * (1 + pulse * 0.08)}
        fill={`url(#copper-aura-${uid})`}
      />

      {/* Ground Basalt Reservoir Basin (Tier 3 - Lower Pool) */}
      <g transform="translate(0, 52)">
        {/* Basalt Rock Outer Rim */}
        <path
          d="M -140 0 C -155 24, -130 58, 0 58 C 130 58, 155 24, 140 0 C 120 -15, 60 -18, 0 -18 C -60 -18, -120 -15, -140 0 Z"
          fill={`url(#basalt-grad-${uid})`}
          stroke="#0c0a09"
          strokeWidth={3}
        />
        {/* Mineral sulfur encrustation on rim */}
        <path
          d="M -132 2 Q -80 -12 0 -12 Q 80 -12 132 2"
          fill="none"
          stroke="#ca8a04"
          strokeWidth={2.4}
          opacity={0.8}
        />

        {/* Glowing Liquid Copper Pool Surface */}
        <ellipse cx="0" cy="14" rx="122" ry="32" fill={`url(#molten-pool-${uid})`} />

        {/* Molten Liquid Fluid Waves & Currents */}
        <path
          d={`M -92 12 Q ${-45 + wave1 * 8} ${4 + wave2 * 4} 0 14 Q ${45 - wave1 * 8} ${22 - wave2 * 4} 92 14`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={2.2}
          opacity={0.85}
        />
        <path
          d={`M -75 22 Q ${-30 + wave2 * 6} ${16 + wave1 * 3} 0 24 Q ${30 - wave2 * 6} ${30 - wave1 * 3} 75 22`}
          fill="none"
          stroke="#fef08a"
          strokeWidth={1.8}
          opacity={0.9}
        />

        {/* Floating Cooling Copper Oxide Crust Plates */}
        <polygon points="-110,6 -95,2 -88,14 -102,18" fill="#431407" opacity={0.7} />
        <polygon points="90,10 108,6 114,18 98,22" fill="#431407" opacity={0.7} />
        <polygon points="-28,34 -14,28 -6,38 -20,44" fill="#431407" opacity={0.65} />
      </g>

      {/* Midground Tier 2: Raised Stone Flume & Cascade Chutes */}
      <g transform="translate(0, 0)">
        {/* Tier 2 Stone Shelf */}
        <path
          d="M -85 0 C -95 18, -60 36, 0 36 C 60 36, 95 18, 85 0 L 68 -24 L -68 -24 Z"
          fill="#292524"
          stroke="#1c1917"
          strokeWidth={2.4}
        />
        {/* Tier 2 Liquid Pool */}
        <ellipse cx="0" cy="8" rx="66" ry="16" fill={`url(#molten-pool-${uid})`} />

        {/* Cascading Sheet 1: Falling from Tier 2 into Lower Basin */}
        <path
          d={`M -38 12 Q ${-42 + wave1 * 4} 34 -48 54 L ${48 + wave2 * 4} 54 Q ${42 - wave1 * 4} 34 38 12 Z`}
          fill={`url(#molten-fall-${uid})`}
          opacity={0.92}
        />
        <line x1="-12" y1="14" x2="-16" y2="52" stroke="#ffffff" strokeWidth={2.4} opacity={0.85} />
        <line x1="8" y1="14" x2="12" y2="52" stroke="#ffffff" strokeWidth={2.4} opacity={0.85} />
      </g>

      {/* Background Tier 1: The Miraculous Source Spring (المَنبَع الإلهي) */}
      <g transform="translate(0, -56)">
        {/* Ancient Carved Monolithic Basalt Pedestal / Spout Arch */}
        <path
          d="M -48 0 C -56 -24, -38 -56, 0 -56 C 38 -56, 56 -24, 48 0 L 36 28 L -36 28 Z"
          fill="#1c1917"
          stroke="#0c0a09"
          strokeWidth={2.4}
        />
        {/* Intricate Carved Inscription Frieze on the Spout */}
        <circle cx="0" cy="-32" r="14" fill="none" stroke="#ca8a04" strokeWidth={1.8} strokeDasharray="3 3" />
        <circle cx="0" cy="-32" r="7" fill="none" stroke="#f59e0b" strokeWidth={1.2} />

        {/* The Orifice / Gushing Liquid Fountain Head */}
        <ellipse cx="0" cy="-8" rx="26" ry="12" fill="#ffffff" />
        <ellipse cx="0" cy="-8" rx="20" ry="9" fill="#fef08a" />

        {/* Gushing Jet Stream Arching Over Into Tier 2 */}
        <path
          d={`M -22 -8 C -26 12, -32 26, -34 38 L 34 38 C 32 26, 26 12, 22 -8 Z`}
          fill={`url(#molten-fall-${uid})`}
        />
        <path
          d="M 0 -8 L 0 38"
          stroke="#ffffff"
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.9}
        />
      </g>

      {/* Splashing Liquid Copper Droplets & Rising Sparks */}
      {Array.from({ length: 14 }).map((_, dIdx) => {
        const seed = dIdx * 23.7;
        const dx = Math.sin(seed + t * 4) * (70 + (dIdx % 5) * 12);
        const dy = 35 - ((t * 45 + dIdx * 18) % 85);
        const dr = 1.4 + (dIdx % 3) * 0.8;
        const dOp = Math.max(0, 1 - Math.abs(dy - 10) / 75);
        return (
          <circle
            key={`drop-${dIdx}`}
            cx={dx}
            cy={dy}
            r={dr}
            fill={dIdx % 3 === 0 ? "#ffffff" : dIdx % 3 === 1 ? "#fef08a" : "#f97316"}
            opacity={dOp}
          />
        );
      })}

      {/* Wisps of Radiant Heat Vapor */}
      {[-45, 0, 45].map((vx, vIdx) => (
        <path
          key={`vapor-${vIdx}`}
          d={`M ${vx} 20 Q ${vx + Math.sin(t * 2 + vIdx) * 12} ${-10} ${vx + Math.cos(t * 1.8 + vIdx) * 16} -45`}
          fill="none"
          stroke="#fef08a"
          strokeWidth={1.6}
          strokeLinecap="round"
          opacity={0.35}
        />
      ))}
    </g>
  );
};
