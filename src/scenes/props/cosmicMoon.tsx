import React, { useId } from "react";
import type { PropProps } from "./types";

export interface CosmicMoonProps extends PropProps {
  glowIntensity?: number;
  radius?: number;
  phase?: number; // 0 (full) to 1 (crescent)
}

/**
 * CosmicMoon: Photorealistic Lunar Sphere representing "وَالْقَمَرِ إِذَا تَلَاهَا"
 * Uses soft, natural basaltic maria gradients, subtle crescent-shaded impact basins
 * (no artificial rings or eyeball dots), and feathered telescopic ray ejecta.
 */
export const CosmicMoon: React.FC<CosmicMoonProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  glowIntensity = 1,
  radius = 160,
  phase: _phase = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const pulse = Math.sin(t * 1.5) * 0.04 + 0.96;

  // Helper to render a realistic crescent-shaded lunar crater without outline rings
  const renderCrater = (cx: number, cy: number, rx: number, ry: number, rot = 0, bright = false) => (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      {bright && (
        <ellipse cx="0" cy="0" rx={rx * 1.8} ry={ry * 1.8} fill="#ffffff" opacity={0.22} filter={`url(#softFeature-${uid})`} />
      )}
      {/* Subtle depression floor */}
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill={bright ? "#b8c2cc" : "#737e8c"} opacity={0.55} />
      {/* Interior cast shadow crescent (upper-left) */}
      <path
        d={`M${-rx * 0.9} ${ry * 0.2}
           A${rx * 0.95} ${ry * 0.95} 0 0 1 ${rx * 0.7} ${-ry * 0.6}
           A${rx * 0.85} ${ry * 0.8} 0 0 0 ${-rx * 0.65} ${ry * 0.4} Z`}
        fill="#3b434f"
        opacity={0.55}
      />
      {/* Sunlit rim crescent (lower-right) */}
      <path
        d={`M${-rx * 0.7} ${ry * 0.6}
           A${rx * 0.98} ${ry * 0.98} 0 0 0 ${rx * 0.95} ${-ry * 0.2}
           A${rx * 0.88} ${ry * 0.85} 0 0 1 ${-rx * 0.45} ${ry * 0.75} Z`}
        fill="#ffffff"
        opacity={bright ? 0.85 : 0.55}
      />
    </g>
  );

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Spherical Moon Base Anorthosite Highlands Gradient */}
        <radialGradient id={`moonSphere-${uid}`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="28%" stopColor="#f1f5f9" />
          <stop offset="58%" stopColor="#cbd5e1" />
          <stop offset="82%" stopColor="#94a3b8" />
          <stop offset="95%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </radialGradient>

        {/* Deep Basaltic Lava Plain (Mare) Gradient */}
        <radialGradient id={`mareBasalt-${uid}`} cx="48%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#525e6e" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#434d5b" stopOpacity="0.62" />
          <stop offset="85%" stopColor="#363f4b" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#28303a" stopOpacity="0" />
        </radialGradient>

        {/* Secondary Lighter Mare Shelf Gradient */}
        <radialGradient id={`mareShelf-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#647284" stopOpacity="0.55" />
          <stop offset="70%" stopColor="#525e6e" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#3e4754" stopOpacity="0" />
        </radialGradient>

        {/* Pearlescent Celestial Halo */}
        <radialGradient id={`moonHalo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0f7ff" stopOpacity="0.85" />
          <stop offset="35%" stopColor="#b9daf5" stopOpacity="0.45" />
          <stop offset="70%" stopColor="#6ba3d6" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1e3a5f" stopOpacity="0" />
        </radialGradient>

        {/* Soft Feature Blur for Natural Maria & Ejecta Blending */}
        <filter id={`softFeature-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>

        {/* Soft Celestial Glow Filter */}
        <filter id={`moonBlur-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. EXTENDED CELESTIAL RADIANCE HALO */}
      <circle
        cx="0"
        cy="0"
        r={radius * 1.55 * pulse}
        fill={`url(#moonHalo-${uid})`}
        opacity={glowIntensity * 0.75}
        style={{ mixBlendMode: "screen" }}
      />
      <circle
        cx="0"
        cy="0"
        r={radius * 1.18}
        fill={`url(#moonHalo-${uid})`}
        opacity={glowIntensity * 0.55}
      />

      {/* 2. CORE SPHERICAL LUNAR DISC */}
      <circle
        cx="0"
        cy="0"
        r={radius}
        fill={`url(#moonSphere-${uid})`}
      />

      {/* 3. AUTHENTIC BASALTIC LUNAR MARIA GEOGRAPHY (Softly blended) */}
      <g id="lunar-maria-complex" filter={`url(#softFeature-${uid})`}>
        {/* Oceanus Procellarum & Mare Imbrium (Western Basaltic Expanse) */}
        <path
          d={`M${-radius * 0.15} ${-radius * 0.62}
             C${-radius * 0.42} ${-radius * 0.70} ${-radius * 0.68} ${-radius * 0.45} ${-radius * 0.65} ${-radius * 0.18}
             C${-radius * 0.62} ${radius * 0.05} ${-radius * 0.48} ${radius * 0.22} ${-radius * 0.28} ${radius * 0.28}
             C${-radius * 0.12} ${radius * 0.32} ${-radius * 0.02} ${radius * 0.15} ${-radius * 0.04} ${-radius * 0.02}
             C${-radius * 0.05} ${-radius * 0.22} ${radius * 0.05} ${-radius * 0.35} ${radius * 0.08} ${-radius * 0.52}
             Z`}
          fill={`url(#mareBasalt-${uid})`}
        />

        {/* Mare Imbrium Inner Basin */}
        <path
          d={`M${-radius * 0.38} ${-radius * 0.55}
             C${-radius * 0.25} ${-radius * 0.65} ${radius * 0.05} ${-radius * 0.58} ${radius * 0.12} ${-radius * 0.38}
             C${radius * 0.18} ${-radius * 0.22} ${radius * 0.05} ${-radius * 0.08} ${-radius * 0.12} ${-radius * 0.15}
             C${-radius * 0.28} ${-radius * 0.22} ${-radius * 0.45} ${-radius * 0.38} ${-radius * 0.38} ${-radius * 0.55}
             Z`}
          fill={`url(#mareShelf-${uid})`}
        />

        {/* Mare Serenitatis (Sea of Serenity) */}
        <path
          d={`M${radius * 0.14} ${-radius * 0.45}
             C${radius * 0.32} ${-radius * 0.52} ${radius * 0.48} ${-radius * 0.38} ${radius * 0.45} ${-radius * 0.18}
             C${radius * 0.42} ${-radius * 0.02} ${radius * 0.26} ${radius * 0.04} ${radius * 0.15} ${-radius * 0.08}
             C${radius * 0.08} ${-radius * 0.18} ${radius * 0.06} ${-radius * 0.35} ${radius * 0.14} ${-radius * 0.45}
             Z`}
          fill={`url(#mareBasalt-${uid})`}
        />

        {/* Mare Tranquillitatis & Mare Fecunditatis */}
        <path
          d={`M${radius * 0.18} ${-radius * 0.12}
             C${radius * 0.38} ${-radius * 0.16} ${radius * 0.58} ${-radius * 0.05} ${radius * 0.56} ${radius * 0.22}
             C${radius * 0.52} ${radius * 0.42} ${radius * 0.32} ${radius * 0.38} ${radius * 0.18} ${radius * 0.22}
             C${radius * 0.08} ${radius * 0.12} ${radius * 0.06} ${0} ${radius * 0.18} ${-radius * 0.12}
             Z`}
          fill={`url(#mareBasalt-${uid})`}
        />

        {/* Mare Crisium (Eastern Limb Sea) */}
        <ellipse
          cx={radius * 0.68}
          cy={-radius * 0.20}
          rx={radius * 0.13}
          ry={radius * 0.17}
          transform={`rotate(-18 ${radius * 0.68} ${-radius * 0.20})`}
          fill={`url(#mareBasalt-${uid})`}
        />

        {/* Mare Nubium & Humorum (Southern Seas) */}
        <path
          d={`M${-radius * 0.42} ${radius * 0.16}
             C${-radius * 0.22} ${radius * 0.14} ${-radius * 0.12} ${radius * 0.32} ${-radius * 0.24} ${radius * 0.52}
             C${-radius * 0.38} ${radius * 0.62} ${-radius * 0.58} ${radius * 0.46} ${-radius * 0.52} ${radius * 0.26}
             Z`}
          fill={`url(#mareBasalt-${uid})`}
        />
      </g>

      {/* 4. FEATHERED TELESCOPIC EJECTA RAYS & NATURAL CRATERS */}
      <g id="lunar-craters">
        {/* Soft Feathered Ejecta Plumes from Tycho and Copernicus */}
        <g filter={`url(#softFeature-${uid})`} opacity={0.28}>
          <polygon points={`${radius * 0.08},${radius * 0.62} ${-radius * 0.32},${-radius * 0.15} ${-radius * 0.22},${-radius * 0.18}`} fill="#ffffff" />
          <polygon points={`${radius * 0.08},${radius * 0.62} ${radius * 0.35},${-radius * 0.25} ${radius * 0.42},${-radius * 0.18}`} fill="#ffffff" />
          <polygon points={`${radius * 0.08},${radius * 0.62} ${-radius * 0.55},${radius * 0.25} ${-radius * 0.48},${radius * 0.35}`} fill="#ffffff" />
          <polygon points={`${radius * 0.08},${radius * 0.62} ${radius * 0.58},${radius * 0.15} ${radius * 0.52},${radius * 0.26}`} fill="#ffffff" />
        </g>

        {/* Hero Craters with Natural Crescent Rim Shading */}
        {/* Tycho (Southern Highlands) */}
        {renderCrater(radius * 0.08, radius * 0.62, 13, 10, -5, true)}
        {/* Copernicus (Central Basin) */}
        {renderCrater(-radius * 0.26, -radius * 0.10, 17, 14, -12, true)}
        {/* Kepler (Western Mare) */}
        {renderCrater(-radius * 0.50, -radius * 0.06, 10, 8, -18, true)}
        {/* Aristarchus (Northwest Bright Albedo) */}
        {renderCrater(-radius * 0.46, -radius * 0.34, 9, 7, -22, true)}
        {/* Plato (Northern Dark Rim) */}
        {renderCrater(-radius * 0.12, -radius * 0.62, 14, 9, 8, false)}
        {/* Secondary Highland Craters */}
        {renderCrater(-radius * 0.32, radius * 0.42, 11, 9, 10, false)}
        {renderCrater(radius * 0.26, radius * 0.46, 12, 9.5, -14, false)}
        {renderCrater(radius * 0.45, -radius * 0.45, 9, 7, 20, false)}
        {renderCrater(radius * 0.38, radius * 0.16, 8, 6.5, -8, false)}
        {renderCrater(radius * 0.50, radius * 0.36, 10, 8, 15, false)}
      </g>

      {/* 5. SOFT SPHERICAL LIMB RIM */}
      <circle
        cx="0"
        cy="0"
        r={radius - 1}
        fill="none"
        stroke="#ffffff"
        strokeWidth={1.5}
        opacity={0.35}
      />

      {/* 6. SURROUNDING CELESTIAL STARDUST MOTES */}
      <g filter={`url(#moonBlur-${uid})`}>
        {Array.from({ length: 16 }, (_, pIdx) => {
          const pAngle = (pIdx * 22.5 * Math.PI) / 180;
          const pDist = radius * (1.28 + (pIdx % 4) * 0.15);
          const px = Math.cos(pAngle) * pDist;
          const py = Math.sin(pAngle) * pDist;
          const pPulse = Math.sin(t * 2.5 + pIdx * 1.3) * 0.35 + 0.65;
          return (
            <circle
              key={pIdx}
              cx={px}
              cy={py}
              r={1.8 + (pIdx % 3) * 0.6}
              fill="#e0f2fe"
              opacity={0.6 * pPulse}
            />
          );
        })}
      </g>
    </g>
  );
};
