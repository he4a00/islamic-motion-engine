import React, { useId } from "react";
import type { PropProps } from "./types";

export interface CosmicSunProps extends PropProps {
  prominenceIntensity?: number;
  coronaSize?: number;
}

/**
 * CosmicSun: High-fidelity Solar Star representing "وَالشَّمْسِ وَضُحَاهَا"
 * Features smooth thermonuclear fusion core, organic magnetic sunspot groups,
 * looping solar prominence plasma arches, and rich multi-layered corona rays.
 */
export const CosmicSun: React.FC<CosmicSunProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  prominenceIntensity = 1,
  coronaSize = 185,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const pulse = Math.sin(t * 2.0) * 0.04 + 0.96;
  const flareRotation = (t * 6) % 360;

  // Prominence plasma loop configurations
  const prominenceLoops = [
    { startAng: -40, endAng: -15, height: 75, speed: 2.0, phase: 0.3 },
    { startAng: 15, endAng: 45, height: 90, speed: 1.7, phase: 1.2 },
    { startAng: 75, endAng: 105, height: 65, speed: 2.3, phase: 2.5 },
    { startAng: 135, endAng: 170, height: 95, speed: 1.9, phase: 3.4 },
    { startAng: 195, endAng: 230, height: 80, speed: 2.2, phase: 4.6 },
    { startAng: 255, endAng: 290, height: 85, speed: 1.8, phase: 5.7 },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Thermonuclear core fusion gradient with seamless white-hot center */}
        <radialGradient id={`sunCoreGrad-${uid}`} cx="45%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="15%" stopColor="#fff8b8" />
          <stop offset="35%" stopColor="#f59e0b" />
          <stop offset="65%" stopColor="#d97706" />
          <stop offset="85%" stopColor="#b45309" />
          <stop offset="95%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#450a0a" />
        </radialGradient>

        {/* Outer Solar Wind & Corona Rayleigh Scatter */}
        <radialGradient id={`sunCoronaGrad-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="25%" stopColor="#fde047" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#ea580c" stopOpacity="0.4" />
          <stop offset="80%" stopColor="#991b1b" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#450a0a" stopOpacity="0" />
        </radialGradient>

        {/* Crepuscular Solar Radiance Ray Gradient */}
        <linearGradient id={`sunBeam-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="30%" stopColor="#fde047" stopOpacity="0.5" />
          <stop offset="70%" stopColor="#ea580c" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#991b1b" stopOpacity="0" />
        </linearGradient>

        {/* Organic Sunspot Umbra & Penumbra Gradient */}
        <radialGradient id={`sunspotGrad-${uid}`} cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#1a0400" />
          <stop offset="55%" stopColor="#450a0a" />
          <stop offset="85%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
        </radialGradient>

        {/* Solar Flare Bloom Filter */}
        <filter id={`sunBloom-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. EXTENDED CORONAL ATMOSPHERE HALO */}
      <circle
        cx="0"
        cy="0"
        r={coronaSize * 1.8 * pulse}
        fill={`url(#sunCoronaGrad-${uid})`}
        style={{ mixBlendMode: "screen" }}
      />
      <circle
        cx="0"
        cy="0"
        r={coronaSize * 1.35}
        fill={`url(#sunCoronaGrad-${uid})`}
        opacity={0.8}
      />

      {/* 2. SOLAR PROMINENCES (DYNAMIC MAGNETIC PLASMA LOOPS) */}
      <g filter={`url(#sunBloom-${uid})`} opacity={prominenceIntensity}>
        {prominenceLoops.map((loop, idx) => {
          const sway = Math.sin(t * loop.speed + loop.phase) * 8;
          const r1 = (loop.startAng * Math.PI) / 180;
          const r2 = (loop.endAng * Math.PI) / 180;
          const midR = ((loop.startAng + loop.endAng) * 0.5 * Math.PI) / 180;

          const baseR = coronaSize * 0.94;
          const x1 = Math.cos(r1) * baseR;
          const y1 = Math.sin(r1) * baseR;
          const x2 = Math.cos(r2) * baseR;
          const y2 = Math.sin(r2) * baseR;

          const apexR = baseR + loop.height + sway;
          const cx = Math.cos(midR) * apexR;
          const cy = Math.sin(midR) * apexR;

          return (
            <g key={idx}>
              {/* Outer hot plasma arch */}
              <path
                d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={12 + Math.sin(t * 3 + idx) * 3}
                strokeLinecap="round"
                opacity={0.8}
              />
              {/* Core white-hot filament */}
              <path
                d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`}
                fill="none"
                stroke="#ffffff"
                strokeWidth={4}
                strokeLinecap="round"
                opacity={0.9}
              />
            </g>
          );
        })}
      </g>

      {/* 3. DENSE ROTATING CREPUSCULAR CORONAL BEAMS (32 RAYS) */}
      <g transform={`rotate(${flareRotation})`} opacity={0.65} filter={`url(#sunBloom-${uid})`}>
        {Array.from({ length: 32 }, (_, rIdx) => {
          const angle = (rIdx * 11.25 * Math.PI) / 180;
          const rayLen = coronaSize * (1.7 + (rIdx % 4) * 0.25 + (rIdx % 2 ? 0.3 : 0));
          const strokeW = rIdx % 4 === 0 ? 5 : rIdx % 2 === 0 ? 3 : 1.8;
          return (
            <line
              key={rIdx}
              x1={0}
              y1={0}
              x2={Math.cos(angle) * rayLen}
              y2={Math.sin(angle) * rayLen}
              stroke={`url(#sunBeam-${uid})`}
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* 4. SOLID CENTRAL SUN DISC WITH CONTINUOUS THERMONUCLEAR GRADIENT */}
      <circle
        cx="0"
        cy="0"
        r={coronaSize * 0.95}
        fill={`url(#sunCoreGrad-${uid})`}
      />

      {/* 5. SURFACE CONVECTION GRANULATION CELLS (SUBTLE SOLAR TEXTURE) */}
      <g opacity={0.25}>
        {Array.from({ length: 30 }, (_, gIdx) => {
          const gx = -110 + (gIdx * 33) % 220;
          const gy = -110 + (gIdx * 41) % 220;
          const gr = 7 + (gIdx % 5) * 3;
          return (
            <circle
              key={gIdx}
              cx={gx}
              cy={gy}
              r={gr}
              fill="#fbbf24"
              opacity={0.35 + Math.sin(t * 1.5 + gIdx) * 0.2}
            />
          );
        })}
      </g>

      {/* 6. REALISTIC ORGANIC SUNSPOT ACTIVE REGIONS (NOAA AR-TYPE GROUPINGS) */}
      <g id="sunspot-group" opacity={0.88}>
        {/* Main Sunspot Group (Umbra + Feathery Penumbra) */}
        <g transform="translate(45 35)">
          {/* Penumbra halo */}
          <ellipse cx="0" cy="0" rx="22" ry="16" transform="rotate(-15)" fill={`url(#sunspotGrad-${uid})`} />
          {/* Organic Umbra core */}
          <path
            d="M-8 -6 C-3 -9 6 -7 9 -2 C12 3 8 8 2 9 C-5 10 -9 6 -10 0 C-11 -3 -10 -5 -8 -6 Z"
            fill="#120300"
          />
          {/* Satellite pore spots */}
          <circle cx="15" cy="-8" r="3.5" fill="#240500" />
          <circle cx="-14" cy="9" r="2.8" fill="#240500" />
          <circle cx="18" cy="6" r="2.2" fill="#240500" />
        </g>

        {/* Secondary Sunspot Group */}
        <g transform="translate(-40 -25)">
          <ellipse cx="0" cy="0" rx="16" ry="12" transform="rotate(25)" fill={`url(#sunspotGrad-${uid})`} />
          <path
            d="M-5 -4 C-1 -6 5 -5 7 -1 C9 3 5 6 1 7 C-4 8 -7 4 -8 0 Z"
            fill="#120300"
          />
          <circle cx="-10" cy="-6" r="2.5" fill="#240500" />
          <circle cx="9" cy="8" r="3" fill="#240500" />
        </g>
      </g>

      {/* 7. SOLAR LIMB DARKENING RING */}
      <circle
        cx="0"
        cy="0"
        r={coronaSize * 0.95}
        fill="none"
        stroke="#450a0a"
        strokeWidth={8}
        opacity={0.45}
      />
    </g>
  );
};
