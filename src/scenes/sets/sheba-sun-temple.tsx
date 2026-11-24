import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";

export const ShebaSunTempleSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const sunPulse = 0.94 + Math.sin(now * 3.5) * 0.06;
  const raySweep = (now * 5) % 360;

  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Scorching Dawn Sun Sky Gradient */}
          <linearGradient id={`sun-temple-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="25%" stopColor="#831843" />
            <stop offset="55%" stopColor="#c2410c" />
            <stop offset="80%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          {/* Monolithic Awam Pillar Stone */}
          <linearGradient id={`awam-pillar-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="30%" stopColor="#78350f" />
            <stop offset="70%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          {/* Golden Solar Core */}
          <radialGradient id={`temple-sun-core-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#fef08a" />
            <stop offset="70%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#dc2626" />
          </radialGradient>

          {/* Solar Corona */}
          <radialGradient id={`temple-sun-corona-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#f59e0b" stopOpacity="0.4" />
            <stop offset="80%" stopColor="#dc2626" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.15: Desert Dunes & The Giant Blinding Rising Sun       */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.15)}>
          <rect x="-80" y="-120" width="1240" height="960" fill={`url(#sun-temple-sky-${uid})`} />

          {/* The Blinding Sun of Worship (Center-Left of Sky) */}
          <g transform="translate(420, 260)">
            <circle cx="0" cy="0" r={160 * sunPulse} fill={`url(#temple-sun-corona-${uid})`} />
            <circle cx="0" cy="0" r={85} fill={`url(#temple-sun-corona-${uid})`} opacity={0.9} />
            <circle cx="0" cy="0" r={42} fill={`url(#temple-sun-core-${uid})`} />
            <circle cx="0" cy="0" r={20} fill="#ffffff" />

            {/* Crepuscular Solar Beams radiating downward to the temple */}
            {Array.from({ length: 16 }).map((_, rayIdx) => {
              const ang = (rayIdx * 22.5 + raySweep) * (Math.PI / 180);
              const rLen = 340 + Math.sin(now * 3 + rayIdx) * 40;
              return (
                <line
                  key={`temple-sunray-${rayIdx}`}
                  x1={Math.cos(ang) * 45}
                  y1={Math.sin(ang) * 45}
                  x2={Math.cos(ang) * rLen}
                  y2={Math.sin(ang) * rLen}
                  stroke="#fef08a"
                  strokeWidth={rayIdx % 2 === 0 ? 3.5 : 1.8}
                  opacity={0.35 + Math.sin(now * 2.5 + rayIdx) * 0.15}
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {/* Vast Rolling Red Desert Sand Dunes */}
          <path
            d="M -80 620 Q 140 550 360 590 Q 620 530 840 580 Q 1040 540 1160 590 L 1160 840 L -80 840 Z"
            fill="#7c2d12"
            opacity={0.8}
          />
          <path
            d="M -80 660 Q 220 630 480 650 Q 760 620 1160 660 L 1160 840 L -80 840 Z"
            fill="#451a03"
            opacity={0.95}
          />
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.40: The Famous Monolithic Octagonal Pillars of Awam    */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.40)}>
          {/* Row of 8 Towering Monolithic Pillars of Mahram Bilqis */}
          {[120, 230, 340, 520, 630, 740, 850, 960].map((px, pIdx) => (
            <g key={`awam-col-${pIdx}`} transform={`translate(${px}, 240)`}>
              {/* Pillar Body (Monolithic octagonal limestone/sandstone) */}
              <rect x="-24" y="0" width="48" height="580" fill={`url(#awam-pillar-${uid})`} stroke="#291104" strokeWidth={2} />
              <line x1="-10" y1="0" x2="-10" y2="580" stroke="#f59e0b" strokeWidth={2} opacity={0.6} />
              <line x1="10" y1="0" x2="10" y2="580" stroke="#451a03" strokeWidth={2.5} />
              {/* Pillar Capital */}
              <rect x="-28" y="-12" width="56" height="14" fill="#fbbf24" stroke="#78350f" strokeWidth={1.5} />
              {/* Base plinth */}
              <rect x="-30" y="565" width="60" height="15" fill="#451a03" stroke="#291104" strokeWidth={1.5} />
            </g>
          ))}

          {/* Central Solar Altar Dais (Raised Platform where incense burns) */}
          <g transform="translate(420, 680)">
            <rect x="-110" y="0" width="220" height="135" fill="#572007" stroke="#291104" strokeWidth={2.5} />
            {/* Sabaean Carved Sun-Disk Altar Relief */}
            <circle cx="0" cy="50" r="28" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
            <circle cx="0" cy="50" r="10" fill="#dc2626" />
            <path d="M -50 25 L 50 25 M -50 75 L 50 75" stroke="#fbbf24" strokeWidth={2} />
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 1.00: Temple Flagstone Court (Planting Line at 805)     */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(1.00)}>
          <rect x="-80" y="805" width="1240" height="350" fill="#381a08" />
          <line x1="-80" y1="805" x2="1160" y2="805" stroke="#f59e0b" strokeWidth={3.5} />
          {[-40, 100, 240, 380, 520, 660, 800, 940, 1080].map((gx, gIdx) => (
            <line
              key={`temple-grid-${gIdx}`}
              x1={gx}
              y1="805"
              x2={gx + (gx - 540) * 0.4}
              y2="1080"
              stroke="#1f0e04"
              strokeWidth={2}
            />
          ))}
        </g>
      </>
    );
  }

  return null;
};

ShebaSunTempleSet.displayName = "ShebaSunTempleSet";
(ShebaSunTempleSet as SceneSetComponent).hasForeground = false;
