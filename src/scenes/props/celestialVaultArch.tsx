import React, { useId } from "react";
import type { PropProps } from "./types";

export interface CelestialVaultArchProps extends PropProps {
  glowPulse?: number;
}

export const CelestialVaultArch: React.FC<CelestialVaultArchProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  glowPulse = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const spin = (t * 6) % 360;
  const pulse = Math.sin(t * 2) * 0.15 + 0.85;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Cosmic Deep Space Vault Gradient */}
        <radialGradient id={`vaultSpace-${uid}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#2e1065" />
          <stop offset="45%" stopColor="#172554" />
          <stop offset="80%" stopColor="#090d16" />
          <stop offset="100%" stopColor="#020408" />
        </radialGradient>

        {/* Luminous Celestial Arch Gradient */}
        <linearGradient id={`archGold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>

        {/* Nebula Ribbon Cyan-Violet Gradient */}
        <linearGradient id={`nebulaGrad-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
          <stop offset="50%" stopColor="#a855f7" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
        </linearGradient>

        {/* Celestial Bloom Filter */}
        <filter id={`vaultBloom-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. DEEP SPACE BACKGROUND SPHERE */}
      <circle cx="0" cy="0" r="480" fill={`url(#vaultSpace-${uid})`} />

      {/* 2. SWIRLING NEBULA RIBBONS */}
      <g filter={`url(#vaultBloom-${uid})`} opacity={0.65}>
        <path
          d={`M-380 -120 Q0 ${-220 + Math.sin(t * 1.5) * 30} 380 -80 Q150 120 -380 -120 Z`}
          fill={`url(#nebulaGrad-${uid})`}
        />
        <path
          d={`M-320 80 Q0 ${-60 + Math.cos(t * 1.5) * 25} 360 140 Q100 240 -320 80 Z`}
          fill={`url(#nebulaGrad-${uid})`}
        />
      </g>

      {/* 3. CONCENTRIC SACRED GEOMETRIC CELESTIAL ARCHES (بناؤها المتقن بغير عمد) */}
      <g id="celestial-arches" opacity={0.88 * pulse * glowPulse}>
        {[
          { rx: 380, ry: 240, strokeW: 3.5, op: 0.7 },
          { rx: 290, ry: 180, strokeW: 2.8, op: 0.8 },
          { rx: 200, ry: 125, strokeW: 2.2, op: 0.9 },
          { rx: 120, ry: 75, strokeW: 1.8, op: 0.95 },
        ].map((arch, aIdx) => (
          <ellipse
            key={aIdx}
            cx="0"
            cy="0"
            rx={arch.rx}
            ry={arch.ry}
            fill="none"
            stroke={`url(#archGold-${uid})`}
            strokeWidth={arch.strokeW}
            opacity={arch.op}
          />
        ))}

        {/* Radiating Pillar Beams of the Heavenly Vault */}
        {Array.from({ length: 16 }, (_, bIdx) => {
          const angle = (bIdx * 22.5 * Math.PI) / 180;
          return (
            <line
              key={bIdx}
              x1={Math.cos(angle) * 120}
              y1={Math.sin(angle) * 75}
              x2={Math.cos(angle) * 380}
              y2={Math.sin(angle) * 240}
              stroke="#fbbf24"
              strokeWidth={1.5}
              opacity={0.5}
              strokeDasharray="6 4"
            />
          );
        })}
      </g>

      {/* 4. PLANETARY ORBITAL RINGS & CRYSTALLINE STARS */}
      <g transform={`rotate(${spin})`} opacity={0.9}>
        <ellipse
          cx="0"
          cy="0"
          rx="340"
          ry="190"
          fill="none"
          stroke="#67e8f9"
          strokeWidth={1.4}
          opacity={0.6}
        />
        {/* Orbiting Planet Gem */}
        <circle cx="340" cy="0" r="8" fill="#38bdf8" />
        <circle cx="340" cy="0" r="14" fill="#38bdf8" opacity={0.35} filter={`url(#vaultBloom-${uid})`} />
      </g>

      {/* 5. CONSTELLATION STAR MESH (PLEIADES & URSA PATTERN) */}
      <g id="constellations" opacity={0.85}>
        {[
          { x: -180, y: -140 },
          { x: -140, y: -190 },
          { x: -80, y: -160 },
          { x: -30, y: -180 },
          { x: 30, y: -150 },
          { x: 90, y: -170 },
          { x: 160, y: -130 },
        ].map((star, sIdx, arr) => (
          <g key={sIdx}>
            <circle cx={star.x} cy={star.y} r={3.2} fill="#ffffff" />
            <circle cx={star.x} cy={star.y} r={7} fill="#fef08a" opacity={0.5} />
            {sIdx < arr.length - 1 && (
              <line
                x1={star.x}
                y1={star.y}
                x2={arr[sIdx + 1].x}
                y2={arr[sIdx + 1].y}
                stroke="#ffffff"
                strokeWidth={1}
                opacity={0.4}
              />
            )}
          </g>
        ))}
      </g>

      {/* 6. CENTRAL CELESTIAL PORTAL (THE PINNACLE OF CREATION) */}
      <g filter={`url(#vaultBloom-${uid})`}>
        <circle cx="0" cy="0" r="60" fill="#ffffff" opacity={0.9} />
        <circle cx="0" cy="0" r="95" fill="#fef08a" opacity={0.65} />
        <circle cx="0" cy="0" r="140" fill="#f59e0b" opacity={0.3} />
      </g>
    </g>
  );
};
