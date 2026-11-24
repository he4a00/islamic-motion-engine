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

const inOutCubic = (x: number): number =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

const mix = (a: number, b: number, factor: number) => a + (b - a) * factor;

/**
 * Miraculous Softened Iron (وَأَلَنَّا لَهُ الْحَدِيدَ)
 * Smoothly transitions from a 100% solid, cold, rigid iron ingot/bar
 * into glowing, malleable, pliable ductile metal that bends like warm dough
 * without fire or hammer.
 */
export const SoftenedIron: React.FC<PropProps> = ({
  x = 0,
  y = 0,
  scale = 1,
  t = 0,
  flip = false,
}) => {
  const uid = useId().replace(/:/g, "");

  // Interpolation factor:
  // Starts solid (p = 0) until 11.8s, then smoothly softens over 2.0s to 13.8s (p = 1)
  const rawProgress = Math.max(0, Math.min(1, (t - 11.8) / 2.0));
  const p = inOutCubic(rawProgress);

  const breathe = Math.sin(t * 2.2) * 0.04 * p;
  const flowCycle = (t * 1.5) % (Math.PI * 2);

  // Dynamic morphed path coordinates interpolating from straight solid bar to wavy dough ribbon
  const c1x = mix(-65, -55, p);
  const c1y = mix(-10, -15, p);
  const c2x = mix(-30, -30, p);
  const c2y = mix(-10, -42, p);
  const p1x = mix(0, 0, p);
  const p1y = mix(-10, -22, p);
  const c3x = mix(30, 30, p);
  const c3y = mix(-10, -2, p);
  const c4x = mix(55, 55, p);
  const c4y = mix(-10, -38, p);
  const p2x = mix(65, 72, p);
  const p2y = mix(-10, -8, p);
  const c5x = mix(65, 65, p);
  const c5y = mix(22, 14, p);
  const c6x = mix(42, 42, p);
  const c6y = mix(22, 22, p);
  const p3x = mix(14, 14, p);
  const p3y = mix(22, 10, p);
  const c7x = mix(-12, -12, p);
  const c7y = mix(22, 0, p);
  const c8x = mix(-38, -38, p);
  const c8y = mix(22, 34, p);
  const p4x = mix(-65, -64, p);
  const p4y = mix(22, 28, p);

  const ironContourD = `M ${p4x} ${p4y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p1x} ${p1y} C ${c3x} ${c3y}, ${c4x} ${c4y}, ${p2x} ${p2y} C ${c5x} ${c5y}, ${c6x} ${c6y}, ${p3x} ${p3y} C ${c7x} ${c7y}, ${c8x} ${c8y}, ${p4x} ${p4y} Z`;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}
      style={{
        filter:
          p > 0.05
            ? `drop-shadow(0 6px 16px rgba(234, 88, 12, ${0.45 * p}))`
            : "drop-shadow(0 4px 8px rgba(15, 23, 42, 0.5))",
      }}
    >
      <defs>
        {/* Cold Solid Raw Iron Gradient */}
        <linearGradient id={`solid-iron-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="30%" stopColor="#475569" />
          <stop offset="65%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        {/* Cold Metal Bevel Gradient */}
        <linearGradient id={`solid-bevel-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>

        {/* Core Molten & Ductile Softened Gradient */}
        <linearGradient id={`iron-glow-${uid}`} x1="0%" y1="0%" x2="100%" y2="80%">
          <stop offset="0%" stopColor="#1c1917" />
          <stop offset="25%" stopColor="#44403c" />
          <stop offset="48%" stopColor="#ea580c" />
          <stop offset="62%" stopColor="#fbbf24" />
          <stop offset="78%" stopColor="#fef08a" />
          <stop offset="90%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>

        <linearGradient id={`metal-sheen-${uid}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="40%" stopColor="#78716c" />
          <stop offset="70%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>

        <radialGradient id={`heat-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.5 * p} />
          <stop offset="60%" stopColor="#ea580c" stopOpacity={0.25 * p} />
          <stop offset="100%" stopColor="#ea580c" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Heat Radiance Halo (Expands as it softens) */}
      {p > 0.05 && (
        <ellipse
          cx="0"
          cy="-15"
          rx={95 * (1 + breathe) * p}
          ry={65 * (1 + breathe) * p}
          fill={`url(#heat-halo-${uid})`}
        />
      )}

      {/* Carved Anvil Stone / Plinth Base */}
      <g transform="translate(0, 42)">
        <polygon
          points="-68,12 68,12 54,34 -54,34"
          fill="#1c1917"
          stroke="#44403c"
          strokeWidth={1.8}
        />
        <rect
          x="-58"
          y="-6"
          width="116"
          height="18"
          rx="3"
          fill="#292524"
          stroke="#57534e"
          strokeWidth={2}
        />
        {/* Ancient mason chisel marks */}
        <line x1="-36" y1="-2" x2="-24" y2="8" stroke="#1c1917" strokeWidth={1.2} />
        <line x1="-8" y1="-3" x2="6" y2="7" stroke="#1c1917" strokeWidth={1.2} />
        <line x1="28" y1="-1" x2="40" y2="9" stroke="#1c1917" strokeWidth={1.2} />
      </g>

      {/* Iron Bar / Malleable Ductile Flow */}
      <g transform={`scale(${1 + breathe * 0.5})`}>
        {/* Shadow Under Iron on Plinth */}
        <ellipse cx="2" cy="36" rx="55" ry="10" fill="#0c0a09" opacity={0.65} />

        {/* Cold Solid Ingot Details (Visible when p < 0.95) */}
        {p < 0.95 && (
          <g opacity={1 - p}>
            {/* Top Chamfer Bevel */}
            <polygon
              points="-65,-10 65,-10 58,-16 -58,-16"
              fill={`url(#solid-bevel-${uid})`}
              stroke="#0f172a"
              strokeWidth={1.2}
            />
            {/* Right End Facet */}
            <polygon
              points="65,-10 65,22 58,16 58,-16"
              fill="#1e293b"
              stroke="#0f172a"
              strokeWidth={1.2}
            />
            {/* Cold Specular Highlight Line */}
            <line
              x1="-55"
              y1="-2"
              x2="55"
              y2="-2"
              stroke="#94a3b8"
              strokeWidth={2}
              opacity={0.65}
            />
            {/* Forged Steel Stamp Mark */}
            <rect
              x="-12"
              y="2"
              width="24"
              height="8"
              rx="1.5"
              fill="#0f172a"
              stroke="#334155"
              strokeWidth={1}
            />
          </g>
        )}

        {/* Dynamic Morphed Body: Cross-fades from Cold Raw Steel to Molten Radiance */}
        <path
          d={ironContourD}
          fill={p < 0.5 ? `url(#solid-iron-${uid})` : `url(#iron-glow-${uid})`}
          stroke={p < 0.5 ? "#0f172a" : "#1c1917"}
          strokeWidth={mix(2, 3, p)}
          strokeLinejoin="round"
        />

        {/* Softened Fluid Flow Details (Visible when p > 0.05) */}
        {p > 0.05 && (
          <g opacity={p}>
            {/* Secondary Twisted Inner Loop Showing Fluid Ductility */}
            <path
              d="M -48 18 C -35 -12, -10 -28, 12 -12 C 32 4, 48 -18, 58 4 C 44 14, 25 2, -6 -6 C -32 -14, -40 24, -48 18 Z"
              fill={`url(#metal-sheen-${uid})`}
              opacity={0.85 * p}
            />

            {/* Thermal Grain Contour Lines (Emphasizing Softened Flow) */}
            <path
              d="M -58 20 Q -24 -26 0 -12 T 62 -2"
              fill="none"
              stroke="#fef08a"
              strokeWidth={2.4}
              strokeLinecap="round"
              opacity={(0.75 + Math.sin(flowCycle) * 0.25) * p}
            />
            <path
              d="M -50 25 Q -22 -16 6 -4 T 54 8"
              fill="none"
              stroke="#fbbf24"
              strokeWidth={1.6}
              strokeLinecap="round"
              opacity={0.85 * p}
            />

            {/* Specular Incandescent Highlights */}
            <circle cx="0" cy="-18" r="4.5" fill="#ffffff" opacity={0.9 * p} />
            <circle cx="28" cy="-14" r="3" fill="#ffffff" opacity={0.8 * p} />
            <circle cx="-32" cy="-20" r="3.2" fill="#fef08a" opacity={0.85 * p} />
          </g>
        )}
      </g>

      {/* Floating Thermal Shimmer Motes & Golden Embers (Awaken during softening) */}
      {p > 0.1 &&
        Array.from({ length: 9 }).map((_, mIdx) => {
          const mx = Math.sin(t * 2.5 + mIdx * 1.4) * 45;
          const my = -35 - ((t * 28 + mIdx * 16) % 65);
          const mr = 1.2 + (mIdx % 2) * 0.8;
          const mOp = Math.max(0, 1 - Math.abs(my) / 95) * p;
          return (
            <circle
              key={`mote-${mIdx}`}
              cx={mx}
              cy={my}
              r={mr}
              fill={mIdx % 2 === 0 ? "#fef08a" : "#f97316"}
              opacity={mOp}
            />
          );
        })}
    </g>
  );
};
