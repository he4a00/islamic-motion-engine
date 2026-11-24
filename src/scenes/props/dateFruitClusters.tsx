import React, { useId } from "react";
import type { PropProps } from "./types";

export interface DateFruitClustersProps extends PropProps {
  glowPulse?: number;
}

export const DateFruitClusters: React.FC<DateFruitClustersProps> = ({
  pal: _pal,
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

  const barakahPulse = Math.sin(t * 2.5) * 0.2 + 0.8;

  // Discrete dates array with coordinates, size, ripeness, angle, and dewdrops
  const dates = [
    // Center-top cluster (firm golden/honey transition)
    { x: -35, y: -40, rx: 16, ry: 24, rot: -12, stage: "rutab", dew: true },
    { x: 15, y: -45, rx: 17, ry: 25, rot: 8, stage: "bisr", dew: false },
    { x: 65, y: -30, rx: 15, ry: 22, rot: 22, stage: "rutab", dew: true },

    // Middle heavy cluster (deep amber rutab & tamar)
    { x: -80, y: 15, rx: 17, ry: 26, rot: -28, stage: "tamr", dew: true },
    { x: -30, y: 10, rx: 19, ry: 28, rot: -8, stage: "rutab", dew: true },
    { x: 25, y: 15, rx: 18, ry: 27, rot: 14, stage: "rutab", dew: true },
    { x: 75, y: 25, rx: 16, ry: 25, rot: 30, stage: "tamr", dew: false },

    // Core central focal dates (highest detail, foreground)
    { x: -55, y: 70, rx: 20, ry: 30, rot: -18, stage: "rutab", dew: true, hero: true },
    { x: -5, y: 65, rx: 21, ry: 32, rot: 4, stage: "rutab", dew: true, hero: true },
    { x: 45, y: 75, rx: 19, ry: 29, rot: 20, stage: "tamr", dew: true, hero: true },

    // Lower pendulous cluster
    { x: -75, y: 125, rx: 16, ry: 25, rot: -22, stage: "tamr", dew: false },
    { x: -25, y: 130, rx: 18, ry: 27, rot: -5, stage: "rutab", dew: true },
    { x: 25, y: 135, rx: 17, ry: 26, rot: 15, stage: "tamr", dew: true },
    { x: 65, y: 120, rx: 15, ry: 23, rot: 25, stage: "tamr", dew: false },

    // Bottom hanging tips
    { x: -40, y: 185, rx: 14, ry: 21, rot: -10, stage: "tamr", dew: true },
    { x: 5, y: 195, rx: 15, ry: 22, rot: 6, stage: "tamr", dew: true },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Main curved woody fruiting stalk (العرجون) */}
        <linearGradient id={`stalkGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff2a8" />
          <stop offset="35%" stopColor="#e8ad2c" />
          <stop offset="70%" stopColor="#b37812" />
          <stop offset="100%" stopColor="#6e4505" />
        </linearGradient>

        {/* Golden firm date stage (بسر / خلال) */}
        <radialGradient id={`dateBisr-${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff6ad" />
          <stop offset="40%" stopColor="#f5c23d" />
          <stop offset="75%" stopColor="#c78c18" />
          <stop offset="100%" stopColor="#7a4f07" />
        </radialGradient>

        {/* Translucent honey amber date stage (رطب) */}
        <radialGradient id={`dateRutab-${uid}`} cx="32%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#ffe994" />
          <stop offset="25%" stopColor="#f2a829" />
          <stop offset="60%" stopColor="#b85a12" />
          <stop offset="88%" stopColor="#783105" />
          <stop offset="100%" stopColor="#3d1502" />
        </radialGradient>

        {/* Mature caramelized tamr stage (تمر) */}
        <radialGradient id={`dateTamr-${uid}`} cx="30%" cy="25%" r="70%">
          <stop offset="0%" stopColor="#d98c36" />
          <stop offset="30%" stopColor="#9e4b13" />
          <stop offset="70%" stopColor="#5e2406" />
          <stop offset="100%" stopColor="#2b0e02" />
        </radialGradient>

        {/* Fruit calyx / cap (القمع) */}
        <linearGradient id={`calyxGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a6762b" />
          <stop offset="50%" stopColor="#694510" />
          <stop offset="100%" stopColor="#3b2305" />
        </linearGradient>

        {/* Barakah divine illumination glow */}
        <filter id={`macroGlow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* BACKGROUND BARAKAH AURAS */}
      <g filter={`url(#macroGlow-${uid})`} opacity={0.55 * barakahPulse * glowPulse}>
        <ellipse cx="0" cy="70" rx="140" ry="170" fill="#ffd56b" opacity={0.35} />
        <ellipse cx="-10" cy="60" rx="90" ry="110" fill="#fff3b0" opacity={0.45} />
      </g>

      {/* MAIN WOODY FRUITING STALK (العرجون القديم والحديث) */}
      <g id="main-stalk">
        {/* Shadow under main stalk */}
        <path
          d="M-120 -150 C-70 -120 -20 -90 0 -60 C15 -40 20 -20 25 10"
          fill="none"
          stroke="#3d2206"
          strokeWidth={16}
          strokeLinecap="round"
          opacity={0.45}
        />
        {/* Core thick arched stalk */}
        <path
          d="M-125 -155 C-75 -125 -25 -95 -5 -65 C10 -45 15 -25 20 5"
          fill="none"
          stroke={`url(#stalkGrad-${uid})`}
          strokeWidth={14}
          strokeLinecap="round"
        />
        {/* Fibrous rib lines along stalk */}
        <path
          d="M-120 -157 C-73 -128 -23 -98 -7 -68 C8 -48 13 -28 18 2"
          fill="none"
          stroke="#fff4ba"
          strokeWidth={2}
          strokeLinecap="round"
          opacity={0.8}
        />
      </g>

      {/* BRANCHING STRANDS (الشماريخ) */}
      <g id="date-strands">
        {[-90, -55, -20, 15, 50, 85].map((sx, sIdx) => {
          const sway = Math.sin(t * 2 + sIdx * 0.8) * 3;
          return (
            <path
              key={sIdx}
              d={`M0 -55 Q${sx * 0.7} 30 ${sx + sway} 190`}
              fill="none"
              stroke="#c78c18"
              strokeWidth={3}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* INDIVIDUAL PLUMP SUCCULENT DATES */}
      <g id="dates-macro">
        {dates.map((d, index) => {
          const grad =
            d.stage === "bisr"
              ? `url(#dateBisr-${uid})`
              : d.stage === "tamr"
              ? `url(#dateTamr-${uid})`
              : `url(#dateRutab-${uid})`;

          const swayY = Math.sin(t * 2.2 + index * 0.5) * 2;

          return (
            <g
              key={index}
              transform={`translate(${d.x} ${d.y + swayY}) rotate(${d.rot})`}
            >
              {/* Soft cast shadow */}
              <ellipse
                cx="3"
                cy="5"
                rx={d.rx}
                ry={d.ry}
                fill="#260e03"
                opacity={0.4}
              />

              {/* Date body */}
              <ellipse
                cx="0"
                cy="0"
                rx={d.rx}
                ry={d.ry}
                fill={grad}
                stroke="#471b05"
                strokeWidth={1.5}
              />

              {/* Fibrous fruit cap / calyx (القمع) at stem attachment */}
              <path
                d={`M${-d.rx * 0.45} ${-d.ry * 0.9}
                   Q0 ${-d.ry * 1.05} ${d.rx * 0.45} ${-d.ry * 0.9}
                   L${d.rx * 0.3} ${-d.ry * 0.75}
                   L0 ${-d.ry * 0.7}
                   L${-d.rx * 0.3} ${-d.ry * 0.75}
                   Z`}
                fill={`url(#calyxGrad-${uid})`}
                stroke="#291502"
                strokeWidth={1}
              />

              {/* Skin wrinkles & translucency creases for rutab/tamr */}
              {d.stage !== "bisr" && (
                <g opacity={0.65}>
                  <path
                    d={`M${-d.rx * 0.5} ${-d.ry * 0.2} Q0 ${-d.ry * 0.3} ${d.rx * 0.4} ${-d.ry * 0.1}`}
                    fill="none"
                    stroke="#ffca66"
                    strokeWidth={1.2}
                  />
                  <path
                    d={`M${-d.rx * 0.6} ${d.ry * 0.3} Q${-d.rx * 0.1} ${d.ry * 0.45} ${d.rx * 0.5} ${d.ry * 0.25}`}
                    fill="none"
                    stroke="#5e2104"
                    strokeWidth={1.4}
                  />
                </g>
              )}

              {/* Translucent honey sheen & highlight */}
              <path
                d={`M${-d.rx * 0.4} ${-d.ry * 0.6}
                   Q${-d.rx * 0.7} 0 ${-d.rx * 0.3} ${d.ry * 0.5}`}
                fill="none"
                stroke="#fff8d1"
                strokeWidth={d.rx * 0.22}
                strokeLinecap="round"
                opacity={0.7}
              />

              {/* Dewdrops with specular points */}
              {d.dew && (
                <g>
                  {/* Dewdrop 1 */}
                  <ellipse
                    cx={d.rx * 0.35}
                    cy={-d.ry * 0.15}
                    rx={3.2}
                    ry={2.8}
                    fill="#ffffff"
                    opacity={0.88}
                  />
                  <circle
                    cx={d.rx * 0.35 - 0.8}
                    cy={-d.ry * 0.15 - 0.8}
                    r={1.1}
                    fill="#ffffff"
                  />
                  {/* Dewdrop 2 */}
                  <ellipse
                    cx={-d.rx * 0.2}
                    cy={d.ry * 0.45}
                    rx={2.4}
                    ry={2.1}
                    fill="#ffffff"
                    opacity={0.8}
                  />
                </g>
              )}
            </g>
          );
        })}
      </g>

      {/* FLOATING BARAKAH STARDUST PARTICLES (تؤتي أكلها كل حين بإذن ربها) */}
      <g filter={`url(#macroGlow-${uid})`}>
        {Array.from({ length: 16 }, (_, pIdx) => {
          const speed = 1.0 + (pIdx % 4) * 0.4;
          const cycle = ((t * speed + pIdx * 1.5) % 5) / 5;
          const py = 190 - cycle * 320;
          const px = Math.sin(t * 2 + pIdx * 1.2) * 110 + ((pIdx % 5) - 2) * 25;
          const pOpacity = Math.sin(cycle * Math.PI) * 0.95;
          const r = 2.5 + (pIdx % 3) * 1.5;

          return (
            <circle
              key={pIdx}
              cx={px}
              cy={py}
              r={r}
              fill="#fff9db"
              opacity={pOpacity}
            />
          );
        })}
      </g>
    </g>
  );
};
