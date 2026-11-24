import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";
import { clamp01 } from "../../engine/theme";

export const NatureLifeDeathSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  // Animation cycles for life blooming and leaves falling
  const bloomProgress = clamp01((now - 15.3) / 2.5);
  const rainWave = (now * 18) % 300;
  const leafWave = (now * 25) % 450;
  const pulse = 0.92 + Math.sin(now * 3.5) * 0.08;

  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Unified Organic Sky: Luminous Morning Sky on Left -> Peaceful Twilight on Right */}
          <linearGradient id={`nature-sky-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="35%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#fef08a" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>

          {/* Unified Flowing Landscape: Green Living Meadow -> Golden Earth */}
          <linearGradient id={`nature-ground-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="40%" stopColor="#16a34a" />
            <stop offset="55%" stopColor="#ca8a04" />
            <stop offset="75%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>

          {/* Subsoil Deep Gradient */}
          <linearGradient id={`subsoil-grad-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#14532d" />
            <stop offset="50%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>

          {/* Celestial Divine Light Beam (Pillar of Life & Death) */}
          <linearGradient id={`beam-life-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#fef08a" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.15: Unified Sky, Sun, Celestial Rain & Falling Leaves */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.15)}>
          {/* Continuous Sky Dome */}
          <rect x="-80" y="-120" width="1240" height="980" fill={`url(#nature-sky-${uid})`} />

          {/* Golden Life-Giving Sun (Left Side) */}
          <circle cx="170" cy="170" r="50" fill="#fef08a" opacity={pulse} />
          <circle cx="170" cy="170" r="75" fill="#fef08a" opacity={0.25} />
          {[15, 35, 55, 75, 95].map((angle, bIdx) => (
            <line
              key={`sunbeam-${bIdx}`}
              x1="170"
              y1="170"
              x2={170 + Math.cos((angle * Math.PI) / 180) * 480}
              y2={170 + Math.sin((angle * Math.PI) / 180) * 480}
              stroke="#fef08a"
              strokeWidth={3}
              opacity={0.32}
            />
          ))}

          {/* Gentle Celestial Rain Showers over the Sprouting Earth (Left Side) */}
          {Array.from({ length: 22 }).map((_, rIdx) => {
            const rx = 40 + (rIdx * 22) % 450;
            const ry = ((rIdx * 35 + rainWave) % 650) + 120;
            return (
              <line
                key={`rain-drop-${rIdx}`}
                x1={rx}
                y1={ry}
                x2={rx - 6}
                y2={ry + 22}
                stroke="#bae6fd"
                strokeWidth={1.8}
                opacity={0.6}
              />
            );
          })}

          {/* Falling Golden Leaves Drifting on the Twilight Side (Right Side) */}
          {Array.from({ length: 18 }).map((_, lIdx) => {
            const lx = 600 + (lIdx * 28) % 440;
            const ly = ((lIdx * 45 + leafWave) % 650) + 130;
            const rot = (now * 55 + lIdx * 40) % 360;
            return (
              <g key={`fall-leaf-${lIdx}`} transform={`translate(${lx}, ${ly}) rotate(${rot}) scale(0.65)`}>
                <ellipse cx="0" cy="0" rx="14" ry="7" fill={lIdx % 2 === 0 ? "#b45309" : "#78350f"} />
                <line x1="-12" y1="0" x2="12" y2="0" stroke="#f59e0b" strokeWidth={1} />
              </g>
            );
          })}

          {/* Divine Central Light Shaft from Heaven */}
          <polygon
            points="540,-120 460,860 620,860"
            fill={`url(#beam-life-${uid})`}
          />
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.45: Gentle Rolling Midground Hills                     */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.45)}>
          {/* Continuous rolling ridge from left to right */}
          <path
            d="M -80 710 Q 180 620 380 670 Q 540 710 720 640 Q 940 680 1160 660 L 1160 880 L -80 880 Z"
            fill={`url(#nature-ground-${uid})`}
            opacity={0.88}
          />
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.85: Foreground Organic Earth, Sprouting Flora & Leaves */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.85)}>
          {/* Unified Organic Ground Contour */}
          <path
            d="M -80 770 Q 240 755 540 765 Q 840 775 1160 760 L 1160 1080 L -80 1080 Z"
            fill={`url(#subsoil-grad-${uid})`}
          />

          {/* Sprouting Golden Wheat & Desert Flora (Left Half - Life) */}
          {[40, 110, 190, 290, 380, 470].map((fx, fIdx) => (
            <g key={`sprout-${fIdx}`} transform={`translate(${fx}, 765) scale(${0.75 + (fIdx % 3) * 0.15})`}>
              {/* Slender Curving Stem */}
              <path
                d={`M 0 0 Q ${-8 + (fIdx % 2) * 16} ${-35 * bloomProgress} 0 ${-75 * bloomProgress}`}
                stroke="#16a34a"
                strokeWidth={3.5}
                fill="none"
                strokeLinecap="round"
              />
              {/* Fresh Spring Leaves */}
              <path
                d={`M 0 ${-25 * bloomProgress} Q -20 ${-35 * bloomProgress} -24 ${-48 * bloomProgress}`}
                stroke="#22c55e"
                strokeWidth={3}
                fill="none"
                strokeLinecap="round"
              />
              <path
                d={`M 0 ${-40 * bloomProgress} Q 20 ${-50 * bloomProgress} 24 ${-62 * bloomProgress}`}
                stroke="#22c55e"
                strokeWidth={3}
                fill="none"
                strokeLinecap="round"
              />
              {/* Golden Wheat / Grain Ear with delicate awns at the summit */}
              <g transform={`translate(0, ${-75 * bloomProgress}) scale(${bloomProgress})`}>
                <ellipse cx="0" cy="-12" rx="5" ry="14" fill="#fbbf24" stroke="#b45309" strokeWidth={1.2} />
                {[-18, -12, -6, 0].map((gy, gIdx) => (
                  <circle key={`grain-${gIdx}`} cx={gIdx % 2 === 0 ? -4 : 4} cy={gy} r="3.2" fill="#fef08a" stroke="#d97706" strokeWidth={0.8} />
                ))}
                {/* Slender golden awns */}
                <line x1="0" y1="-26" x2="-6" y2="-40" stroke="#fbbf24" strokeWidth={1.2} />
                <line x1="0" y1="-26" x2="0" y2="-44" stroke="#fbbf24" strokeWidth={1.2} />
                <line x1="0" y1="-26" x2="6" y2="-40" stroke="#fbbf24" strokeWidth={1.2} />
              </g>
            </g>
          ))}

          {/* Weathered Desert Sandstone Boulders & Settled Leaves (Right Half - Mortality) */}
          {[600, 710, 830, 940, 1030].map((bx, bIdx) => (
            <g key={`bare-branch-${bIdx}`} transform={`translate(${bx}, 770) scale(0.75)`}>
              {/* Natural Sandstone Boulder */}
              <path
                d="M -25 0 Q -30 -22 -10 -28 Q 15 -30 28 -18 Q 32 0 30 0 Z"
                fill="#3d2c22"
                stroke="#261b14"
                strokeWidth={2}
              />
              <path d="M -15 -20 Q 5 -24 18 -14" stroke="#573e30" strokeWidth={2} fill="none" opacity={0.6} />
              {/* Weathered Gnarled Dry Branch */}
              <path d="M 0 -25 Q -6 -50 8 -75 M 8 -75 Q -5 -90 -16 -105 M 8 -75 Q 20 -90 28 -108" stroke="#44403c" strokeWidth={3.5} fill="none" strokeLinecap="round" />
              {/* Settled Fallen Autumn Leaves */}
              <ellipse cx="-15" cy="5" rx="14" ry="6" fill="#78350f" transform="rotate(-15)" />
              <ellipse cx="20" cy="8" rx="12" ry="5" fill="#92400e" transform="rotate(25)" />
              <ellipse cx="4" cy="12" rx="15" ry="6" fill="#451a03" />
            </g>
          ))}
        </g>
      </>
    );
  }

  return null;
};

NatureLifeDeathSet.displayName = "NatureLifeDeathSet";
(NatureLifeDeathSet as SceneSetComponent).hasForeground = false;
