import React from "react";
import type { Palette } from "../palette";

type Props = {
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  now: number;
  opacity?: number;
};

// 65 incandescent embers with turbulent updraft trajectories
const EMBERS = Array.from({ length: 65 }, (_, i) => ({
  seedX: ((i * 43 + 17) % 520) - 260,
  seedY: ((i * 59 + 29) % 320) - 160,
  speed: 40 + ((i * 31) % 65),
  r: 1.1 + ((i * 13) % 4) * 0.7,
  flickerSpeed: 4 + ((i * 7) % 8),
  phase: (i * 0.52) % (Math.PI * 2),
  swayAmp: 14 + ((i * 17) % 22),
  swayFreq: 2.8 + ((i * 5) % 5),
  temp: i % 4,
}));

// Molten bubbling vents
const MAGMA_VENTS = [
  { x: -170, speed: 3.2, maxR: 15, phase: 0.5 },
  { x: -85, speed: 4.0, maxR: 18, phase: 2.2 },
  { x: 10, speed: 2.7, maxR: 22, phase: 1.3 },
  { x: 105, speed: 4.4, maxR: 17, phase: 3.6 },
  { x: 195, speed: 3.3, maxR: 14, phase: 1.7 },
];

export const HellfireThoughtBubble: React.FC<Props> = ({
  pal,
  x = 540,
  y = 350,
  scale = 1,
  now,
  opacity = 1,
}) => {
  if (opacity <= 0.01) return null;

  const pulse = Math.sin(now * 3.4) * 0.02;

  // Multi-frequency harmonic wind and thermal updraft waves
  const u1 = Math.sin(now * 4.8) * 16;
  const u2 = Math.cos(now * 6.5) * 14;
  const u3 = Math.sin(now * 8.6 + 1.1) * 11;

  // Lateral flame lick swaying
  const lickL = Math.sin(now * 5.5) * 18;
  const lickC = Math.cos(now * 6.8 + 0.8) * 22;
  const lickR = Math.sin(now * 6.1 + 1.9) * 18;

  // Undulating molten lake surface waves
  const wave1 = Math.sin(now * 3.8) * 8;
  const wave2 = Math.cos(now * 5.2) * 9;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale * (1 + pulse)})`}
      opacity={opacity}
      style={{ filter: "drop-shadow(0 20px 45px rgba(120, 15, 0, 0.7))" }}
    >
      <defs>
        {/* Organic Thought Cloud Vignette Mask */}
        <clipPath id="hellfire-cinematic-clip">
          <path
            d="
              M -260 -40
              C -310 -110 -260 -190 -170 -180
              C -110 -240 20 -250 110 -200
              C 210 -240 310 -170 310 -70
              C 350 30 310 150 220 180
              C 140 220 30 210 -50 205
              C -150 225 -260 170 -280 70
              C -305 20 -290 -10 -260 -40 Z
            "
          />
        </clipPath>

        {/* Chasm Depth: Obsidian Abyss into Glowing Magma Void */}
        <radialGradient id="chasm-abyss" cx="50%" cy="85%" r="85%">
          <stop offset="0%" stopColor="#ff3a00" stopOpacity={1} />
          <stop offset="25%" stopColor="#9e0000" stopOpacity={0.98} />
          <stop offset="55%" stopColor="#3d0303" />
          <stop offset="85%" stopColor="#150101" />
          <stop offset="100%" stopColor="#050000" />
        </radialGradient>

        {/* Boiling Molten Lake Gradient */}
        <linearGradient id="boiling-sea" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="18%" stopColor="#ffe600" />
          <stop offset="48%" stopColor="#ff5500" />
          <stop offset="82%" stopColor="#8a0000" />
          <stop offset="100%" stopColor="#250000" stopOpacity={0.15} />
        </linearGradient>

        {/* Volumetric Layered Firestorm Gradients */}
        <linearGradient id="fire-wall-crimson" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#5e0000" />
          <stop offset="35%" stopColor="#b30000" />
          <stop offset="70%" stopColor="#ff4d00" />
          <stop offset="95%" stopColor="#ffaa00" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#ffd000" stopOpacity={0} />
        </linearGradient>

        <linearGradient id="fire-wall-amber" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff2a00" />
          <stop offset="40%" stopColor="#ff7b00" />
          <stop offset="80%" stopColor="#ffea00" />
          <stop offset="98%" stopColor="#ffffff" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>

        <linearGradient id="fire-core-white" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ff9900" />
          <stop offset="35%" stopColor="#ffea00" />
          <stop offset="75%" stopColor="#fff8e7" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>

      {/* 1. Thought Trail Bubbles (Curving to the right towards the worshipper's head) */}
      <g>
        <g transform="translate(68 315)">
          <circle cx="0" cy="0" r="10" fill="#240303" stroke="#ff4800" strokeWidth="2.4" />
          <circle cx="0" cy="0" r="6" fill="#ff6600" opacity={0.75} />
          <circle cx="-2" cy="-2" r="2.2" fill="#fff" opacity={0.85} />
        </g>
        <g transform="translate(112 262)">
          <circle cx="0" cy="0" r="18" fill="#1c0202" stroke="#ff3700" strokeWidth="2.8" />
          <circle cx="0" cy="0" r="12" fill="url(#fire-wall-crimson)" opacity={0.85} />
          <circle cx="-3" cy="-3" r="4.5" fill="#ffd000" opacity={0.8} />
          <circle cx="4" cy="4" r="2.5" fill="#ff4d00" />
        </g>
        <g transform="translate(162 205)">
          <circle cx="0" cy="0" r="28" fill="#150101" stroke="#ff2600" strokeWidth="3.2" />
          <circle cx="0" cy="0" r="21" fill="url(#fire-wall-crimson)" opacity={0.9} />
          <circle cx="-5" cy="-5" r="7.5" fill="#ffe066" opacity={0.85} />
          <circle cx="-3" cy="-3" r="3.5" fill="#ffffff" opacity={0.9} />
        </g>
      </g>

      {/* 2. Outer Fiery Atmospheric Radiant Glow */}
      <path
        d="
          M -260 -40
          C -310 -110 -260 -190 -170 -180
          C -110 -240 20 -250 110 -200
          C 210 -240 310 -170 310 -70
          C 350 30 310 150 220 180
          C 140 220 30 210 -50 205
          C -150 225 -260 170 -280 70
          C -305 20 -290 -10 -260 -40 Z
        "
        fill="#ff2200"
        opacity={0.32 + Math.sin(now * 5.2) * 0.12}
        transform="scale(1.06)"
      />

      {/* 3. The Vision Cloud Interior (Clipped to Cloud Contour) */}
      <g clipPath="url(#hellfire-cinematic-clip)">
        {/* Abyssal Chasm Void Background */}
        <rect x="-350" y="-280" width="700" height="520" fill="url(#chasm-abyss)" />

        {/* Billowing Black Brimstone Smoke Clouds in Upper Sky */}
        <g opacity={0.72}>
          <ellipse cx="-130" cy="-145" rx="150" ry="80" fill="#0c0101" />
          <ellipse cx="140" cy="-130" rx="160" ry="90" fill="#130202" />
          <ellipse cx="0" cy="-170" rx="180" ry="70" fill="#070000" />
          <ellipse cx="-60" cy="-120" rx="130" ry="60" fill="#180202" opacity={0.75} />
          <ellipse cx="70" cy="-110" rx="135" ry="65" fill="#150202" opacity={0.75} />
        </g>

        {/* ============================================================== */}
        {/* JAGGED BASALT CLIFFS & ROCKY CHASM WALLS                       */}
        {/* ============================================================== */}
        {/* Left Obsidian Cliff */}
        <polygon
          points="-330,220 -325,-60 -280,-120 -240,40 -190,-50 -145,220"
          fill="#160303"
          stroke="#000000"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Molten fissures through left cliff */}
        <path
          d="M -325 -60 Q -295 10 -275 55 T -240 40 M -280 -120 L -255 -10 L -190 -50 M -255 -10 L -205 125"
          stroke="#ff4d00"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
          opacity={0.88}
        />
        <path
          d="M -325 -60 Q -295 10 -275 55 T -240 40 M -280 -120 L -255 -10 L -190 -50"
          stroke="#ffdd00"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
          opacity={0.92}
        />

        {/* Right Obsidian Cliff */}
        <polygon
          points="330,220 325,-75 270,-130 230,30 175,-40 125,220"
          fill="#160303"
          stroke="#000000"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Molten fissures through right cliff */}
        <path
          d="M 325 -75 Q 290 20 265 55 T 230 30 M 270 -130 L 245 -5 L 175 -40 M 245 -5 L 195 130"
          stroke="#ff4d00"
          strokeWidth="2.4"
          fill="none"
          strokeLinecap="round"
          opacity={0.88}
        />
        <path
          d="M 325 -75 Q 290 20 265 55 T 230 30 M 270 -130 L 245 -5 L 175 -40"
          stroke="#ffdd00"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
          opacity={0.92}
        />

        {/* ============================================================== */}
        {/* INFERNAL HEAVY IRON CHAINS (سلاسل وأغلال)                      */}
        {/* ============================================================== */}
        <g opacity={0.92}>
          {/* Left Hanging Chain */}
          <g transform={`translate(${-90 + Math.sin(now * 2.2) * 4} 0)`}>
            {[-180, -140, -100, -60, -20, 20].map((cy, i) => (
              <g key={i}>
                <ellipse cx={0} cy={cy} rx={8} ry={14} fill="none" stroke="#0a0101" strokeWidth="4.5" />
                <path d={`M 8 ${cy - 8} A 8 14 0 0 1 8 ${cy + 8}`} stroke="#ff5500" strokeWidth="1.6" fill="none" opacity={0.6 + i * 0.08} />
              </g>
            ))}
          </g>

          {/* Right Hanging Chain */}
          <g transform={`translate(${100 - Math.sin(now * 1.9 + 1.2) * 4} 0)`}>
            {[-190, -150, -110, -70, -30, 10, 50].map((cy, i) => (
              <g key={i}>
                <ellipse cx={0} cy={cy} rx={8} ry={14} fill="none" stroke="#0a0101" strokeWidth="4.5" />
                <path d={`M -8 ${cy - 8} A 8 14 0 0 0 -8 ${cy + 8}`} stroke="#ff6600" strokeWidth="1.6" fill="none" opacity={0.65 + i * 0.07} />
              </g>
            ))}
          </g>
        </g>

        {/* ============================================================== */}
        {/* BOILING MAGMA LAKE AT BASE (Undulating Liquid Lava Surface)    */}
        {/* ============================================================== */}
        <path
          d={`
            M -330 220
            L -330 ${140 + wave1}
            Q -220 ${125 - wave2} -110 ${142 + wave1 * 0.7}
            T 110 ${136 - wave1 * 0.8}
            T 330 ${140 + wave2}
            L 330 220 Z
          `}
          fill="url(#boiling-sea)"
        />

        {/* Bursting Lava Bubbles */}
        {MAGMA_VENTS.map((b, idx) => {
          const bubbleCycle = (now * b.speed + b.phase) % (Math.PI * 2);
          const bubbleR = Math.sin(bubbleCycle) * b.maxR;
          const bubbleY = 145 - Math.sin(bubbleCycle) * 16;
          if (bubbleR <= 1) return null;
          return (
            <g key={idx} transform={`translate(${b.x} ${bubbleY})`}>
              <ellipse cx="0" cy="0" rx={bubbleR} ry={bubbleR * 0.75} fill="#ffdd00" />
              <ellipse cx="-2" cy="-2" rx={bubbleR * 0.5} ry={bubbleR * 0.35} fill="#ffffff" />
            </g>
          );
        })}

        {/* ============================================================== */}
        {/* VOLUMETRIC, ORGANIC, REALISTIC ROARING FIRESTORM (FLUID WAVES) */}
        {/* ============================================================== */}

        {/* Layer 1: Massive Deep Crimson & Maroon Billowing Fire Wall */}
        <path
          d={`
            M -310 180
            C -280 ${35 + u1} -260 ${-40 - u2} -220 ${-90 + u3}
            C -180 ${-20 + u1} -150 ${20 - u3} -110 ${-75 + u2}
            C -70 ${-135 - u1} -40 ${-30 + u2} 0 ${-120 + u3}
            C 40 ${-45 - u2} 80 ${-145 + u1} 130 ${-80 - u3}
            C 175 ${-25 + u2} 210 ${-115 - u1} 250 ${-65 + u2}
            C 285 ${-15 - u3} 300 45 310 180 Z
          `}
          fill="url(#fire-wall-crimson)"
          opacity={0.92}
        />

        {/* Layer 2: Swirling Mid-Tier Vermilion & Fierce Orange Fire Sheet */}
        <path
          d={`
            M -270 190
            C -240 ${50 - u2} -210 ${-25 + u3} -170 ${-65 - u1}
            C -130 ${-5 - u2} -100 ${-85 + u1} -60 ${-45 - u3}
            C -20 ${-110 + u2} 20 ${-155 - u1} 60 ${-95 + u3}
            C 100 ${-45 - u1} 140 ${-120 + u2} 180 ${-50 - u2}
            C 215 ${0 + u1} 245 ${-75 - u3} 275 ${-10 + u2}
            L 280 190 Z
          `}
          fill="url(#fire-wall-crimson)"
          opacity={0.95}
        />

        {/* Interweaving Smoke Plume 1: Adds 3D Volumetric Depth Behind Foreground Fire */}
        <path
          d={`
            M -240 20
            C ${-150 + u2} -60 ${-70 - u1} 40 ${0 + u3} -40
            C ${70 + u1} -110 ${160 - u2} -20 250 -60
          `}
          stroke="#100101"
          strokeWidth="38"
          fill="none"
          strokeLinecap="round"
          opacity={0.48}
        />

        {/* Layer 3: Radiant Golden-Amber Undulating & Forking Flame Sheets */}
        <path
          d={`
            M -230 200
            C -190 ${75 + u3} -160 ${-10 - u1} -120 ${-50 + lickL}
            C -80 ${15 - u3} -50 ${-40 + u1} -10 ${-15 - u2}
            C 25 ${-85 + lickC} 60 ${-120 - u2} 95 ${-55 + u1}
            C 130 ${10 - u1} 165 ${-65 + lickR} 205 ${-20 - u2}
            C 235 ${25 + u1} 245 90 250 200 Z
          `}
          fill="url(#fire-wall-amber)"
          opacity={0.96}
        />

        {/* Layer 4: Fluid Organic Licking Flame Tendrils (Curling & twisting with wind) */}
        {/* Left Curling Flamelick */}
        <path
          d={`
            M ${-140 + u2 * 0.3} 150
            C ${-130 + u1 * 0.4} 80 ${-150 + lickL} 20 ${-120 + u3 * 0.5} ${-55 + lickL * 0.7}
            C ${-100 + u1 * 0.3} -15 ${-90 + u3 * 0.4} 50 ${-80 + u2 * 0.2} 150 Z
          `}
          fill="url(#fire-wall-amber)"
          opacity={0.97}
        />

        {/* Center-Left Swirling Tendril */}
        <path
          d={`
            M ${-70 + u3 * 0.3} 140
            C ${-60 - u2 * 0.4} 60 ${-85 + lickL * 0.6} -10 ${-45 + u2 * 0.5} ${-105 + lickC * 0.6}
            C ${-25 + u3 * 0.3} -40 ${-20 + u1 * 0.3} 40 ${-10 + u2 * 0.2} 140 Z
          `}
          fill="url(#fire-wall-amber)"
          opacity={0.98}
        />

        {/* Master Soaring Inferno Wave (Apex flame lick) */}
        <path
          d={`
            M ${-25 + u1 * 0.2} 130
            C ${-10 - u2 * 0.3} 30 ${-30 + lickC * 0.5} -40 ${10 + u1 * 0.5} ${-135 + lickC * 0.8}
            C ${40 + u2 * 0.4} -50 ${35 + u1 * 0.3} 20 ${55 - u3 * 0.2} 130 Z
          `}
          fill="url(#fire-wall-amber)"
          opacity={0.98}
        />

        {/* Center-Right Swirling Tendril */}
        <path
          d={`
            M ${45 + u2 * 0.3} 140
            C ${55 + u3 * 0.4} 60 ${35 + lickR * 0.6} -5 ${75 + u3 * 0.5} ${-90 + lickR * 0.7}
            C ${90 + u1 * 0.3} -25 ${100 + u2 * 0.3} 45 ${110 - u1 * 0.2} 140 Z
          `}
          fill="url(#fire-wall-amber)"
          opacity={0.97}
        />

        {/* Right Curling Flamelick */}
        <path
          d={`
            M ${120 - u1 * 0.3} 150
            C ${135 + u2 * 0.4} 80 ${120 + lickR} 30 ${150 + u1 * 0.5} ${-45 + lickR * 0.6}
            C ${165 + u2 * 0.3} 10 ${175 - u1 * 0.3} 65 ${185 + u3 * 0.2} 150 Z
          `}
          fill="url(#fire-wall-amber)"
          opacity={0.97}
        />

        {/* Layer 5: White-Hot Fluid Thermal Core Crests (Flowing naturally along flame centers) */}
        <g fill="url(#fire-core-white)" opacity={0.95}>
          {/* Center-Left White-Hot Core Stream */}
          <path
            d={`
              M ${-60 + u3 * 0.2} 120
              C ${-52 - u2 * 0.3} 45 ${-65 + lickL * 0.4} 0 ${-42 + u2 * 0.4} ${-75 + lickC * 0.5}
              C ${-30 + u1 * 0.2} -20 ${-25 + u3 * 0.2} 45 ${-18 + u2 * 0.2} 120 Z
            `}
          />
          {/* Main Towering White-Hot Searing Flame Peak */}
          <path
            d={`
              M ${-10 + u1 * 0.2} 110
              C ${3 - u2 * 0.3} 15 ${-12 + lickC * 0.3} -25 ${12 + u1 * 0.4} ${-105 + lickC * 0.6}
              C ${28 + u3 * 0.3} -30 ${32 + u2 * 0.2} 15 ${38 - u1 * 0.2} 110 Z
            `}
          />
          {/* Center-Right White-Hot Core Stream */}
          <path
            d={`
              M ${58 + u2 * 0.2} 120
              C ${66 + u3 * 0.3} 40 ${52 + lickR * 0.4} 5 ${78 + u3 * 0.4} ${-65 + lickR * 0.5}
              C ${88 + u1 * 0.2} -15 ${94 + u2 * 0.2} 45 ${100 - u1 * 0.2} 120 Z
            `}
          />
        </g>

        {/* Interweaving Smoke Plume 2: Volumetric Curling Wisps Drifting into Sky */}
        <g opacity={0.52}>
          <path
            d={`
              M -260 -70
              Q ${-130 + u1} -155 ${0 + u2} -95
              Q ${130 - u3} -165 260 -80
            `}
            stroke="#120101"
            strokeWidth="32"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d={`
              M -200 -110
              Q ${-110 + u2} -180 ${0 + u1} -135
              Q ${90 - u3} -190 200 -115
            `}
            stroke="#070000"
            strokeWidth="26"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* ============================================================== */}
        {/* 65 RISING INCANDESCENT EMBERS, ASH, & FIERY SPARKS              */}
        {/* ============================================================== */}
        <g>
          {EMBERS.map((e, idx) => {
            const cycle = (now * e.speed + e.seedY) % 360;
            const emberY = 175 - cycle;
            const sway = Math.sin(now * e.swayFreq + e.phase) * e.swayAmp;
            const emberX = e.seedX + sway;
            const flicker = 0.5 + Math.sin(now * e.flickerSpeed + e.phase) * 0.5;

            // Height-based thermal cooling: white-hot at base -> golden -> amber -> crimson ash
            const h = Math.max(0, Math.min(1, (175 - emberY) / 350));
            const color =
              e.temp === 0 || h < 0.2
                ? "#ffffff"
                : e.temp === 1 || h < 0.5
                  ? "#ffea00"
                  : e.temp === 2 || h < 0.8
                    ? "#ff5500"
                    : "#a80000";

            return (
              <circle
                key={idx}
                cx={emberX}
                cy={emberY}
                r={e.r * (1 - h * 0.3)}
                fill={color}
                opacity={flicker * (1 - h * 0.45)}
              />
            );
          })}
        </g>
      </g>

      {/* 4. Ornate Burning Cloud Perimeter Outline (Soft, Dark Charred Rim with Searing Inner Fire) */}
      <path
        d="
          M -260 -40
          C -310 -110 -260 -190 -170 -180
          C -110 -240 20 -250 110 -200
          C 210 -240 310 -170 310 -70
          C 350 30 310 150 220 180
          C 140 220 30 210 -50 205
          C -150 225 -260 170 -280 70
          C -305 20 -290 -10 -260 -40 Z
        "
        fill="none"
        stroke={pal.ink}
        strokeWidth={4.5}
        strokeLinejoin="round"
      />
      <path
        d="
          M -260 -40
          C -310 -110 -260 -190 -170 -180
          C -110 -240 20 -250 110 -200
          C 210 -240 310 -170 310 -70
          C 350 30 310 150 220 180
          C 140 220 30 210 -50 205
          C -150 225 -260 170 -280 70
          C -305 20 -290 -10 -260 -40 Z
        "
        fill="none"
        stroke="#ff5500"
        strokeWidth={2.5}
        opacity={0.8 + Math.sin(now * 5.5) * 0.2}
      />
    </g>
  );
};
