import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";

export const CosmicMonotheismSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const pulse = 0.92 + Math.sin(now * 3.2) * 0.08;
  const raySweep = (now * 7) % 360;
  const rainWave = (now * 22) % 400;

  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Deep Celestial Indigo-to-Gold Gradient */}
          <radialGradient id={`cosmic-throne-sky-${uid}`} cx="50%" cy="25%" r="75%">
            <stop offset="0%" stopColor="#312e81" />
            <stop offset="35%" stopColor="#1e1b4b" />
            <stop offset="70%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>

          {/* Divine Supreme Throne Light */}
          <radialGradient id={`divine-supreme-throne-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fef08a" />
            <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.85" />
            <stop offset="85%" stopColor="#d97706" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
          </radialGradient>

          {/* Hidden Earth Subterranean Layers (الْخَبْءَ فِي الْأَرْضِ) */}
          <linearGradient id={`earth-khab-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#15803d" />
            <stop offset="20%" stopColor="#166534" />
            <stop offset="50%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c0a03" />
          </linearGradient>
        </defs>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.15: Celestial Realm & Hidden Secrets of the Heavens   */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.15)}>
          <rect x="-80" y="-120" width="1240" height="960" fill={`url(#cosmic-throne-sky-${uid})`} />

          {/* Twinkling Heavenly Stars */}
          {Array.from({ length: 60 }).map((_, sIdx) => {
            const sx = (sIdx * 73 + 41) % 1160 - 40;
            const sy = (sIdx * 59 + 23) % 450 - 40;
            const b = 0.35 + Math.sin(now * 3 + sIdx) * 0.45;
            return (
              <circle key={`star-c-${sIdx}`} cx={sx} cy={sy} r={sIdx % 5 === 0 ? 2.5 : 1.3} fill="#ffffff" opacity={b} />
            );
          })}

          {/* Hidden Drops of Heaven Falling from the Clouds (خَبْءَ السَّمَاوَاتِ) */}
          {Array.from({ length: 26 }).map((_, rIdx) => {
            const rx = 80 + (rIdx * 38) % 960;
            const ry = ((rIdx * 32 + rainWave) % 520) + 120;
            return (
              <line
                key={`rain-drop-c-${rIdx}`}
                x1={rx}
                y1={ry}
                x2={rx}
                y2={ry + 18}
                stroke="#93c5fd"
                strokeWidth={1.8}
                opacity={0.65}
              />
            );
          })}
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.40: The Divine Supreme Throne (رَبُّ الْعَرْشِ الْعَظِيمِ) */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.40)}>
          {/* Central Luminous Radiant Pillar of the Supreme Throne */}
          <g transform="translate(540, 240)">
            <circle cx="0" cy="0" r={240 * pulse} fill={`url(#divine-supreme-throne-${uid})`} />
            <circle cx="0" cy="0" r={130} fill={`url(#divine-supreme-throne-${uid})`} opacity={0.9} />
            <circle cx="0" cy="0" r={55} fill="#ffffff" />

            {/* Omnipresent Divine Rays radiating across the entire universe */}
            {Array.from({ length: 24 }).map((_, rayIdx) => {
              const ang = (rayIdx * 15 + raySweep) * (Math.PI / 180);
              const rLen = 420 + Math.sin(now * 3.5 + rayIdx) * 45;
              return (
                <line
                  key={`supreme-ray-${rayIdx}`}
                  x1={Math.cos(ang) * 60}
                  y1={Math.sin(ang) * 60}
                  x2={Math.cos(ang) * rLen}
                  y2={Math.sin(ang) * rLen}
                  stroke="#fef08a"
                  strokeWidth={rayIdx % 2 === 0 ? 3.5 : 1.8}
                  opacity={0.35 + Math.sin(now * 2.8 + rayIdx) * 0.15}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.85: The Hidden Treasures of the Earth (خَبْءَ الْأَرْضِ) */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.85)}>
          {/* Subterranean Soil with Layered Germinating Seeds */}
          <path
            d="M -80 720 Q 240 680 540 700 Q 840 680 1160 720 L 1160 1080 L -80 1080 Z"
            fill={`url(#earth-khab-${uid})`}
          />
          <path
            d="M -80 720 Q 240 680 540 700 Q 840 680 1160 720"
            fill="none"
            stroke="#4ade80"
            strokeWidth={3}
            opacity={0.7}
          />

          {/* Sprouting Seeds & Growing Flora emerging from darkness into light */}
          {[120, 240, 380, 520, 660, 800, 940].map((gx, gIdx) => (
            <g key={`sprout-khab-${gIdx}`} transform={`translate(${gx}, 705)`}>
              {/* Emerging Stem */}
              <path d="M 0 0 Q -5 -25 0 -45" stroke="#22c55e" strokeWidth={3.2} fill="none" strokeLinecap="round" />
              <path d="M 0 -20 Q 15 -30 20 -40" stroke="#4ade80" strokeWidth={2.4} fill="none" strokeLinecap="round" />
              <circle cx="0" cy="-45" r="4.5" fill="#fef08a" />
              {/* Buried Gem / Water Drop inside the subterranean soil */}
              <circle cx="0" cy="40" r="6" fill="#38bdf8" opacity={0.7} />
              <circle cx="0" cy="40" r="12" fill="#38bdf8" opacity={0.25} />
            </g>
          ))}
        </g>
      </>
    );
  }

  return null;
};

CosmicMonotheismSet.displayName = "CosmicMonotheismSet";
(CosmicMonotheismSet as SceneSetComponent).hasForeground = false;
