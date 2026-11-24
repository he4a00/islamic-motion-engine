import React, { useId } from "react";
import type { Palette } from "../palette";

export type PlanetData = {
  id: string;
  nameEn: string;
  r: number;
  baseX: number;
  baseY: number;
  bowX: number;
  bowY: number;
  col1: string;
  col2: string;
  col3: string;
  glow: string;
  hasRing?: boolean;
  ringTilt?: number;
  hasBands?: boolean;
  hasSatellites?: boolean;
  hasTail?: boolean;
};

// 11 distinct celestial planets with individualized jewel tones, radii, and features
export const ELEVEN_PLANETS_CONFIG: PlanetData[] = [
  {
    id: "p1-sapphire",
    nameEn: "Sapphire Giant",
    r: 26,
    baseX: -360,
    baseY: -170,
    bowX: -260,
    bowY: -60,
    col1: "#1e3a8a",
    col2: "#2563eb",
    col3: "#93c5fd",
    glow: "#3b82f6",
    hasRing: true,
    ringTilt: -24,
  },
  {
    id: "p2-topaz",
    nameEn: "Golden Topaz",
    r: 23,
    baseX: -280,
    baseY: -310,
    bowX: -190,
    bowY: -140,
    col1: "#92400e",
    col2: "#d97706",
    col3: "#fde68a",
    glow: "#f59e0b",
    hasBands: true,
  },
  {
    id: "p3-emerald",
    nameEn: "Jade Emerald",
    r: 22,
    baseX: -170,
    baseY: -400,
    bowX: -110,
    bowY: -200,
    col1: "#065f46",
    col2: "#059669",
    col3: "#a7f3d0",
    glow: "#10b981",
    hasBands: true,
  },
  {
    id: "p4-pearl",
    nameEn: "Luminous Pearl",
    r: 18,
    baseX: -60,
    baseY: -440,
    bowX: -40,
    bowY: -240,
    col1: "#475569",
    col2: "#cbd5e1",
    col3: "#ffffff",
    glow: "#f8fafc",
  },
  {
    id: "p5-ruby",
    nameEn: "Crimson Ruby",
    r: 21,
    baseX: 60,
    baseY: -440,
    bowX: 40,
    bowY: -240,
    col1: "#881337",
    col2: "#e11d48",
    col3: "#fecdd3",
    glow: "#f43f5e",
  },
  {
    id: "p6-amethyst",
    nameEn: "Amethyst Monarch",
    r: 25,
    baseX: 170,
    baseY: -400,
    bowX: 110,
    bowY: -200,
    col1: "#581c87",
    col2: "#7e22ce",
    col3: "#e9d5ff",
    glow: "#a855f7",
    hasRing: true,
    ringTilt: 22,
  },
  {
    id: "p7-turquoise",
    nameEn: "Turquoise Oasis",
    r: 21,
    baseX: 280,
    baseY: -310,
    bowX: 190,
    bowY: -140,
    col1: "#155e75",
    col2: "#0891b2",
    col3: "#a5f3fc",
    glow: "#06b6d4",
    hasBands: true,
  },
  {
    id: "p8-amber",
    nameEn: "Celestial Amber",
    r: 27,
    baseX: 360,
    baseY: -170,
    bowX: 260,
    bowY: -60,
    col1: "#78350f",
    col2: "#b45309",
    col3: "#fef08a",
    glow: "#f59e0b",
    hasBands: true,
  },
  {
    id: "p9-azure",
    nameEn: "Azure Crystal",
    r: 19,
    baseX: -320,
    baseY: -60,
    bowX: -220,
    bowY: 10,
    col1: "#0369a1",
    col2: "#0284c7",
    col3: "#bae6fd",
    glow: "#38bdf8",
    hasRing: true,
    ringTilt: -15,
  },
  {
    id: "p10-carnelian",
    nameEn: "Carnelian Comet",
    r: 17,
    baseX: 320,
    baseY: -60,
    bowX: 220,
    bowY: 10,
    col1: "#9a3412",
    col2: "#ea580c",
    col3: "#ffedd5",
    glow: "#fb923c",
    hasTail: true,
  },
  {
    id: "p11-opal",
    nameEn: "Opal Crown",
    r: 20,
    baseX: 0,
    baseY: -480,
    bowX: 0,
    bowY: -270,
    col1: "#854d0e",
    col2: "#ca8a04",
    col3: "#fef9c3",
    glow: "#eab308",
    hasSatellites: true,
  },
];

export const ElevenPlanets: React.FC<{
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  opacity?: number;
  t: number;
  prostrationProgress?: number; // 0..1 smooth bowing trajectory
  showRays?: boolean;
}> = ({
  pal,
  x = 540,
  y = 800,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  prostrationProgress = 0,
  showRays = true,
}) => {
  const uid = useId().replace(/:/g, "");
  const p = Math.max(0, Math.min(1, prostrationProgress));

  // Natural cosmic breathing cycles
  const breathe = Math.sin(t * 1.8) * 3;
  const pulseRays = 0.5 + 0.3 * Math.sin(t * 2.5);

  // Position of the Majestic Sun (Center-Top, bowing slightly downward in reverence)
  const sunBaseX = 0;
  const sunBaseY = -270;
  const sunBowX = 0;
  const sunBowY = -170;
  const sunX = sunBaseX + (sunBowX - sunBaseX) * p;
  const sunY = sunBaseY + (sunBowY - sunBaseY) * p + breathe * 0.5;

  // Position of the Pearl Moon (Balanced to the Upper-Right, bowing downward)
  const moonBaseX = 140;
  const moonBaseY = -280;
  const moonBowX = 90;
  const moonBowY = -180;
  const moonX = moonBaseX + (moonBowX - moonBaseX) * p;
  const moonY = moonBaseY + (moonBowY - moonBaseY) * p - breathe * 0.4;

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} opacity={opacity}>
      <defs>
        {/* Sun Radial Glow */}
        <radialGradient id={`sun-core-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="35%" stopColor="#fef08a" stopOpacity={1} />
          <stop offset="70%" stopColor="#f59e0b" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
        </radialGradient>

        {/* Sun Corona Outer Halo */}
        <radialGradient id={`sun-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.7} />
          <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#b45309" stopOpacity={0} />
        </radialGradient>

        {/* Moon Radial Glow */}
        <radialGradient id={`moon-core-${uid}`} cx="40%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="45%" stopColor="#e2e8f0" stopOpacity={1} />
          <stop offset="85%" stopColor="#94a3b8" stopOpacity={1} />
          <stop offset="100%" stopColor="#475569" stopOpacity={0.9} />
        </radialGradient>

        <radialGradient id={`moon-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity={0.6} />
          <stop offset="60%" stopColor="#38bdf8" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#0284c7" stopOpacity={0} />
        </radialGradient>

        {/* Dynamic Planet Gradients */}
        {ELEVEN_PLANETS_CONFIG.map((planet) => (
          <React.Fragment key={planet.id}>
            <radialGradient id={`grad-${planet.id}-${uid}`} cx="35%" cy="35%" r="60%">
              <stop offset="0%" stopColor={planet.col3} />
              <stop offset="55%" stopColor={planet.col2} />
              <stop offset="100%" stopColor={planet.col1} />
            </radialGradient>
            <radialGradient id={`halo-${planet.id}-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={planet.glow} stopOpacity={0.5} />
              <stop offset="100%" stopColor={planet.glow} stopOpacity={0} />
            </radialGradient>
          </React.Fragment>
        ))}

        {/* Prostration Noor Beam Gradient */}
        <linearGradient id={`sujud-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.45} />
          <stop offset="40%" stopColor="#fde047" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* 1. Golden Concentric Elliptical Orbit Paths */}
      <g opacity={0.35 + 0.1 * Math.sin(t * 1.5)}>
        <ellipse cx="0" cy="-200" rx="440" ry="240" fill="none" stroke="#f59e0b" strokeWidth={1.4} strokeDasharray="6 8" />
        <ellipse cx="0" cy="-220" rx="360" ry="190" fill="none" stroke="#fbbf24" strokeWidth={1.2} strokeDasharray="4 6" />
        <ellipse cx="0" cy="-240" rx="260" ry="130" fill="none" stroke="#fde047" strokeWidth={1} strokeDasharray="3 5" />
      </g>

      {/* 2. Prostration Noor Light Beams (when p > 0.05) */}
      {showRays && p > 0.02 && (
        <g opacity={p}>
          {/* Main central beam from the Sun downward to Yusuf */}
          <polygon
            points={`${sunX - 25},${sunY + 30} ${sunX + 25},${sunY + 30} 80,380 -80,380`}
            fill={`url(#sujud-beam-${uid})`}
            opacity={0.6 * pulseRays}
          />
          {/* Beams from Moon */}
          <polygon
            points={`${moonX - 16},${moonY + 20} ${moonX + 16},${moonY + 20} 60,380 0,380`}
            fill={`url(#sujud-beam-${uid})`}
            opacity={0.45 * pulseRays}
          />
          {/* Beams from the 11 Planets dipping toward center */}
          {ELEVEN_PLANETS_CONFIG.map((planet) => {
            const curX = planet.baseX + (planet.bowX - planet.baseX) * p;
            const curY = planet.baseY + (planet.bowY - planet.baseY) * p;
            return (
              <line
                key={`ray-${planet.id}`}
                x1={curX}
                y1={curY + planet.r * 0.8}
                x2={curX * 0.15}
                y2={320}
                stroke={planet.glow}
                strokeWidth={1.8}
                strokeDasharray="4 4"
                opacity={0.35 * p * pulseRays}
              />
            );
          })}
        </g>
      )}

      {/* 3. The 11 Distinct Celestial Planets */}
      {ELEVEN_PLANETS_CONFIG.map((planet, idx) => {
        // Orbital motion offset per planet
        const orbitFloat = Math.sin(t * 1.5 + idx * 0.7) * 4;
        const curX = planet.baseX + (planet.bowX - planet.baseX) * p;
        const curY = planet.baseY + (planet.bowY - planet.baseY) * p + orbitFloat;
        const bowTilt = p * 25 * (planet.baseX > 0 ? -1 : 1);

        return (
          <g key={planet.id} transform={`translate(${curX} ${curY}) rotate(${bowTilt})`}>
            {/* Soft Ambient Halo */}
            <circle cx={0} cy={0} r={planet.r * 2.2} fill={`url(#halo-${planet.id}-${uid})`} />

            {/* Back of Planetary Ring (if any) */}
            {planet.hasRing && (
              <g transform={`rotate(${planet.ringTilt || 0})`}>
                <ellipse
                  cx={0}
                  cy={0}
                  rx={planet.r * 1.8}
                  ry={planet.r * 0.45}
                  fill="none"
                  stroke={planet.col3}
                  strokeWidth={2.4}
                  opacity={0.7}
                />
              </g>
            )}

            {/* Comet Vapor Tail (Planet 10) */}
            {planet.hasTail && (
              <path
                d={`M -6 -${planet.r * 0.5} C -40 -${planet.r * 2.5} -80 -${planet.r * 3.5} -110 -${planet.r * 4} C -70 -${planet.r * 2} -30 -${planet.r} 6 -${planet.r * 0.5} Z`}
                fill={planet.glow}
                opacity={0.35}
              />
            )}

            {/* Planet Body */}
            <circle
              cx={0}
              cy={0}
              r={planet.r}
              fill={`url(#grad-${planet.id}-${uid})`}
              stroke={pal.ink}
              strokeWidth={1.8}
            />

            {/* Atmospheric Bands (if configured) */}
            {planet.hasBands && (
              <g clipPath={`url(#clip-${planet.id}-${uid})`}>
                <path
                  d={`M -${planet.r} -${planet.r * 0.3} Q 0 -${planet.r * 0.1} ${planet.r} -${planet.r * 0.3} L ${planet.r} 0 Q 0 ${planet.r * 0.2} -${planet.r} 0 Z`}
                  fill={planet.col1}
                  opacity={0.4}
                />
                <path
                  d={`M -${planet.r} ${planet.r * 0.2} Q 0 ${planet.r * 0.4} ${planet.r} ${planet.r * 0.2} L ${planet.r} ${planet.r * 0.45} Q 0 ${planet.r * 0.65} -${planet.r} ${planet.r * 0.45} Z`}
                  fill={planet.col3}
                  opacity={0.45}
                />
              </g>
            )}

            {/* Crescent Shadow Line */}
            <path
              d={`M 0 -${planet.r} A ${planet.r} ${planet.r} 0 0 1 0 ${planet.r} A ${planet.r * 0.75} ${planet.r} 0 0 0 0 -${planet.r}`}
              fill="#020617"
              opacity={0.35}
            />

            {/* Front of Planetary Ring (if any) */}
            {planet.hasRing && (
              <g transform={`rotate(${planet.ringTilt || 0})`}>
                <path
                  d={`M -${planet.r * 1.8} 0 C -${planet.r * 1.8} ${planet.r * 0.55} ${planet.r * 1.8} ${planet.r * 0.55} ${planet.r * 1.8} 0`}
                  fill="none"
                  stroke={planet.col3}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Orbiting Tiny Satellites (Planet 11) */}
            {planet.hasSatellites && (
              <g transform={`rotate(${t * 40})`}>
                <circle cx={planet.r * 1.6} cy={0} r={3} fill="#fef08a" stroke="#854d0e" strokeWidth={1} />
                <circle cx={-planet.r * 1.7} cy={4} r={2.2} fill="#ffffff" stroke="#854d0e" strokeWidth={0.8} />
              </g>
            )}
          </g>
        );
      })}

      {/* 4. The Luminous Pearl Moon (القمر - Maternal Symbol) */}
      <g transform={`translate(${moonX} ${moonY}) rotate(${p * -18})`}>
        {/* Soft Ethereal Lunar Aura */}
        <circle cx={0} cy={0} r={70} fill={`url(#moon-halo-${uid})`} />

        {/* Pearl Moon Sphere */}
        <circle cx={0} cy={0} r={34} fill={`url(#moon-core-${uid})`} stroke="#475569" strokeWidth={1.6} />

        {/* Subtle Lunar Maria & Craters */}
        <circle cx={-8} cy={-10} r={7} fill="#64748b" opacity={0.35} />
        <circle cx={10} cy={6} r={9} fill="#64748b" opacity={0.3} />
        <circle cx={-12} cy={12} r={5} fill="#64748b" opacity={0.25} />
        <circle cx={8} cy={-14} r={4} fill="#64748b" opacity={0.25} />

        {/* Crescent Shimmer Rim */}
        <path
          d="M -24 -24 C -6 -34 24 -20 28 8 C 24 22 8 30 -6 30 C 14 26 22 14 18 -4 C 14 -18 -4 -24 -24 -24 Z"
          fill="#ffffff"
          opacity={0.65}
        />
      </g>

      {/* 5. The Incandescent Majestic Sun (الشمس - Paternal Symbol) */}
      <g transform={`translate(${sunX} ${sunY}) rotate(${p * 15})`}>
        {/* Massive Outer Solar Corona Halo */}
        <circle cx={0} cy={0} r={140} fill={`url(#sun-halo-${uid})`} opacity={0.75 + 0.15 * Math.sin(t * 3)} />

        {/* Dynamic Solar Prominences & Corona Flares */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
          const flareLen = 65 + 18 * Math.sin(t * 3.5 + i * 1.2);
          return (
            <g key={angle} transform={`rotate(${angle})`}>
              <path
                d={`M -10 -45 Q 0 -${flareLen} 10 -45 Z`}
                fill="#f59e0b"
                opacity={0.65 + 0.2 * Math.sin(t * 4 + i)}
              />
              <path
                d={`M -5 -48 Q 0 -${flareLen - 8} 5 -48 Z`}
                fill="#fef08a"
                opacity={0.8}
              />
            </g>
          );
        })}

        {/* Central Solar Sphere */}
        <circle cx={0} cy={0} r={52} fill={`url(#sun-core-${uid})`} stroke="#ea580c" strokeWidth={2} />

        {/* Inner Brilliant Core Light */}
        <circle cx={0} cy={0} r={32} fill="#ffffff" opacity={0.85 + 0.15 * Math.sin(t * 4)} />

        {/* Rotating Solar Noor Rays */}
        <g transform={`rotate(${t * 8})`}>
          {[-45, 0, 45, 90, 135, 180, 225, 270].map((rAngle) => (
            <line
              key={rAngle}
              x1={0}
              y1={-55}
              x2={0}
              y2={-95}
              transform={`rotate(${rAngle})`}
              stroke="#fef08a"
              strokeWidth={2.4}
              strokeLinecap="round"
              opacity={0.7}
            />
          ))}
        </g>
      </g>
    </g>
  );
};
