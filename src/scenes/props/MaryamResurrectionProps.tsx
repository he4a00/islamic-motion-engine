import React, { useId } from "react";
import { random } from "remotion";
import type { PropProps } from "./types";

/**
 * Bleached, porous desert bones (femur, ribs, and weathered skull fragment) with blowing bone dust.
 */
export const CrumblingBoneProp: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
  seed = 3601,
}) => {
  const uid = useId();
  const crackProgress = Math.min(1, Math.max(0, (t % 8) / 5));

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <linearGradient id={`${uid}-bone-grad`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="48%" stopColor="#e7e5e4" />
          <stop offset="100%" stopColor="#78716c" />
        </linearGradient>
        <linearGradient id={`${uid}-bone-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#57534e" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#292524" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      <ellipse cx="-10" cy="24" rx="95" ry="16" fill="#0c0a09" opacity="0.58" />

      {/* Half-buried weathered skull cranium fragment */}
      <g transform="translate(-76, 4) rotate(-14)">
        <path
          d="M -28 8 C -32 -18 -14 -32 8 -30 C 26 -28 34 -12 30 6 L 18 14 L -18 14 Z"
          fill={`url(#${uid}-bone-grad)`}
          stroke="#44403c"
          strokeWidth="1.6"
        />
        <ellipse cx="-8" cy="-4" rx="6" ry="7" fill="#1c1917" opacity="0.85" />
        <ellipse cx="11" cy="-3" rx="5.5" ry="6.5" fill="#1c1917" opacity="0.85" />
        <path
          d="M 1 -16 L -3 -5 L 4 2"
          fill="none"
          stroke="#44403c"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* Curved weathered rib fragments */}
      {[-18, 12, 38].map((rx, idx) => (
        <path
          key={`rib-${idx}`}
          d={`M ${rx} 18 Q ${rx + 18} ${-16 + idx * 3} ${rx + 42} ${4 + idx * 2}`}
          fill="none"
          stroke={`url(#${uid}-bone-grad)`}
          strokeWidth={5 - idx * 0.6}
          strokeLinecap="round"
        />
      ))}

      {/* Main fractured femur shaft */}
      <g transform="translate(12, 4) rotate(-10)">
        <path
          d="M -62 -10 C -74 -22 -84 -12 -78 2 C -82 14 -68 22 -58 10 L -8 6 L 4 -4 L 54 -8 C 66 -20 80 -10 74 4 C 78 16 62 22 54 10 L 6 12 L -10 14 Z"
          fill={`url(#${uid}-bone-grad)`}
          stroke="#44403c"
          strokeWidth="1.6"
        />
        <path
          d="M -58 10 L -10 14 L 6 12 L 54 10 C 60 17 70 16 74 4 L 54 3 L -6 7 L -58 5 Z"
          fill={`url(#${uid}-bone-shade)`}
        />
        <path
          d="M -64 -7 C -40 -6 -16 -5 -2 -3 M 8 -5 C 28 -7 46 -8 58 -7"
          fill="none"
          stroke="#fffbeb"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.78"
        />
        <path
          d="M -18 -5 L -12 4 L -16 11 M 12 -6 L 8 3 L 14 10 M -42 -2 L -36 5"
          fill="none"
          stroke="#44403c"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {Array.from({ length: 8 }).map((_, i) => {
          const px = -46 + i * 13 + (random(`${seed}-bx-${i}`) - 0.5) * 6;
          const py = (random(`${seed}-by-${i}`) - 0.5) * 9;
          const r = 1.2 + random(`${seed}-br-${i}`) * 1.6;
          return (
            <circle key={i} cx={px} cy={py} r={r} fill="#57534e" opacity={0.45} />
          );
        })}
      </g>

      {/* Wind-blown bone dust stream */}
      {Array.from({ length: 18 }).map((_, i) => {
        const phase = (t * 0.65 + i * 0.17) % 1;
        const dx =
          -20 +
          phase *
            (115 + random(`${seed}-dx-${i}`) * 55) *
            (0.6 + crackProgress * 0.5);
        const dy =
          -4 -
          phase * (36 + random(`${seed}-dy-${i}`) * 28) +
          Math.sin(t * 3 + i) * 5;
        const r = 1.4 + random(`${seed}-dr-${i}`) * 2.5;
        return (
          <circle
            key={i}
            cx={dx}
            cy={dy}
            r={r}
            fill="#f5f5f4"
            opacity={(1 - phase) * 0.72}
          />
        );
      })}
    </g>
  );
};

/**
 * Weathered Hijazi sandstone burial cairn with stratified stone courses.
 */
export const StoneCairnMarker: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  seed = 3602,
}) => {
  const uid = useId();
  const stones = [
    { cx: 0, cy: 0, rx: 56, ry: 20, rot: -2 },
    { cx: -6, cy: -22, rx: 42, ry: 16, rot: 4 },
    { cx: 4, cy: -42, rx: 30, ry: 14, rot: -5 },
    { cx: -2, cy: -58, rx: 18, ry: 12, rot: 7 },
  ];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <linearGradient id={`${uid}-cairn-lit`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d97706" stopOpacity="0.88" />
          <stop offset="45%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>
      </defs>
      <ellipse cx="8" cy="16" rx="74" ry="16" fill="#0c0a09" opacity="0.62" />
      {stones.map((st, idx) => (
        <g key={idx} transform={`translate(${st.cx}, ${st.cy}) rotate(${st.rot})`}>
          <ellipse
            cx="0"
            cy="0"
            rx={st.rx}
            ry={st.ry}
            fill={`url(#${uid}-cairn-lit)`}
            stroke="#1c1917"
            strokeWidth="1.6"
          />
          <path
            d={`M ${-st.rx * 0.72} ${-st.ry * 0.4} Q 0 ${-st.ry * 0.95} ${st.rx * 0.68} ${-st.ry * 0.32}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth="2"
            opacity="0.52"
          />
          <path
            d={`M ${-st.rx * 0.4} ${st.ry * 0.25} L ${st.rx * 0.3} ${st.ry * 0.15}`}
            fill="none"
            stroke="#1c1917"
            strokeWidth="1.2"
            opacity="0.58"
          />
        </g>
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse
          key={i}
          cx={(random(`${seed}-px-${i}`) - 0.5) * 98}
          cy={14 + random(`${seed}-py-${i}`) * 8}
          rx={5 + random(`${seed}-pr-${i}`) * 8}
          ry={3 + random(`${seed}-pry-${i}`) * 3.5}
          fill="#44403c"
          stroke="#1c1917"
          strokeWidth="1.1"
        />
      ))}
    </g>
  );
};

/**
 * Swirling primordial clay & cosmic dust vortex that smoothly coalesces into human form.
 */
export const PrimordialClaySwirl: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
  seed = 3603,
}) => {
  const uid = useId();
  const cycle = Math.min(1, Math.max(0, ((t - 8.08) % 10.5) / 8.5));
  const tighten = 1 - cycle * 0.35;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id={`${uid}-clay-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.6 + cycle * 0.35} />
          <stop offset="42%" stopColor="#d97706" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="0" cy="-70" r={220 * (0.75 + cycle * 0.35)} fill={`url(#${uid}-clay-core)`} />

      {/* Multi-layered 3D orbital clay & light ribbons */}
      {Array.from({ length: 5 }).map((_, i) => {
        const rot = t * (18 + i * 8) * (i % 2 === 0 ? 1 : -1);
        const rx = (148 - i * 22) * tighten;
        const ry = (48 - i * 7) * tighten;
        return (
          <g key={i} transform={`translate(0, ${-68 + i * 18}) rotate(${rot})`}>
            <ellipse
              cx="0"
              cy="0"
              rx={rx}
              ry={ry}
              fill="none"
              stroke={i % 2 === 0 ? "#fbbf24" : "#b45309"}
              strokeWidth={3 - i * 0.4}
              strokeDasharray={`${32 + i * 10} ${14 + i * 5}`}
              opacity={0.35 + cycle * 0.45}
            />
          </g>
        );
      })}

      {/* Rising primordial clay & stardust motes */}
      {Array.from({ length: 24 }).map((_, i) => {
        const phase = (t * 0.28 + random(`${seed}-mp-${i}`)) % 1;
        const angle = random(`${seed}-ma-${i}`) * Math.PI * 2 + t * 0.9;
        const radius =
          (1 - phase * 0.65) * (115 + random(`${seed}-mr-${i}`) * 65) * tighten;
        const mx = Math.cos(angle) * radius;
        const my = 55 - phase * 260 + Math.sin(angle) * 20;
        return (
          <circle
            key={i}
            cx={mx}
            cy={my}
            r={2 + random(`${seed}-ms-${i}`) * 2.8}
            fill={i % 3 === 0 ? "#fef08a" : "#d97706"}
            opacity={Math.sin(phase * Math.PI) * 0.88}
          />
        );
      })}
    </g>
  );
};

/**
 * Terrifying churning Jahannam inferno: continuous overlapping S-curved flame sheets,
 * dark underlit smoke billows, molten core glow, and swirling ember storms.
 */
export const AbyssalChasmFlames: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
  seed = 3604,
}) => {
  const uid = useId();

  // Continuous overlapping flame wave path builder (organic curved tongues, no isolated ovals or flat triangles)
  const buildFlameWall = (
    count: number,
    baseH: number,
    amp: number,
    speed: number,
    phaseOffset: number,
  ) => {
    const startX = -660;
    const step = 1320 / count;
    let d = `M ${startX} 160 L ${startX} ${-baseH * 0.45}`;
    for (let i = 0; i < count; i++) {
      const x0 = startX + i * step;
      const xMid = x0 + step * 0.5 + Math.sin(t * speed + i * 1.3 + phaseOffset) * 18;
      const x1 = x0 + step;
      const h =
        baseH +
        (random(`${seed}-fh-${phaseOffset}-${i}`) - 0.3) * amp +
        Math.sin(t * (speed * 1.2) + i * 1.9 + phaseOffset) * 26;
      const valley = baseH * (0.28 + random(`${seed}-fv-${phaseOffset}-${i}`) * 0.22);
      d += ` C ${x0 + step * 0.18} ${-h * 0.55}, ${xMid - step * 0.22} ${-h * 1.05}, ${xMid} ${-h}`;
      d += ` C ${xMid + step * 0.22} ${-h * 0.92}, ${x1 - step * 0.18} ${-valley * 1.15}, ${x1} ${-valley}`;
    }
    d += ` L 660 160 Z`;
    return d;
  };

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id={`${uid}-abyss-glow`} cx="50%" cy="70%" r="60%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.55" />
          <stop offset="38%" stopColor="#ea580c" stopOpacity="0.68" />
          <stop offset="75%" stopColor="#7f1d1d" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1c0606" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-wall-back`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#450a0a" />
          <stop offset="50%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#dc2626" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`${uid}-wall-mid`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="48%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${uid}-wall-core`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#fef9c3" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Deep chasm molten bloom */}
      <ellipse cx="0" cy="20" rx="680" ry="240" fill={`url(#${uid}-abyss-glow)`} />

      {/* Billowing dark ash & smoke clouds rising behind the fire */}
      {Array.from({ length: 9 }).map((_, i) => {
        const sx = -520 + i * 130 + Math.sin(t * 1.4 + i * 0.9) * 22;
        const sy = -110 - (i % 3) * 38 - Math.cos(t * 1.1 + i) * 16;
        const sr = 88 + random(`${seed}-sr-${i}`) * 46;
        return (
          <circle
            key={`sm-${i}`}
            cx={sx}
            cy={sy}
            r={sr}
            fill="#140404"
            opacity="0.65"
          />
        );
      })}

      {/* 3 continuous overlapping organic flame sheets */}
      <path d={buildFlameWall(9, 175, 85, 2.4, 1)} fill={`url(#${uid}-wall-back)`} opacity="0.92" />
      <path d={buildFlameWall(11, 130, 72, 3.1, 2)} fill={`url(#${uid}-wall-mid)`} opacity="0.88" />
      <path d={buildFlameWall(13, 82, 48, 3.8, 3)} fill={`url(#${uid}-wall-core)`} opacity="0.85" />

      {/* Swirling ember storm */}
      {Array.from({ length: 28 }).map((_, i) => {
        const phase = (t * 0.52 + random(`${seed}-sp-${i}`)) % 1;
        const sx = -520 + random(`${seed}-sx-${i}`) * 1040 + Math.sin(t * 4.5 + i) * 24;
        const sy = 40 - phase * 310;
        return (
          <circle
            key={`spk-${i}`}
            cx={sx}
            cy={sy}
            r={1.6 + random(`${seed}-spr-${i}`) * 2.8}
            fill={i % 3 === 0 ? "#fef9c3" : "#fb923c"}
            opacity={Math.sin(phase * Math.PI) * 0.92}
          />
        );
      })}
    </g>
  );
};

/**
 * Heavy glowing-hot iron chains and shackles along the Jahannam brink (19:68-70).
 */
export const HellChainsProp: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
}) => {
  const uid = useId();
  const sway = Math.sin(t * 1.9) * 4;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <linearGradient id={`${uid}-chain-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="45%" stopColor="#44403c" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>
      </defs>
      {Array.from({ length: 7 }).map((_, i) => (
        <g
          key={i}
          transform={`translate(${i * 22 + sway * (i * 0.15)}, ${Math.sin(i * 0.55) * 14}) rotate(${i % 2 === 0 ? 18 : -14})`}
        >
          <ellipse
            cx="0"
            cy="0"
            rx="15"
            ry="8"
            fill="none"
            stroke={`url(#${uid}-chain-metal)`}
            strokeWidth="4.5"
          />
        </g>
      ))}
    </g>
  );
};

/**
 * Piercing judgment light beam isolating the most rebellious sect leaders (19:69-70).
 */
export const JudgmentLightBeam: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
}) => {
  const uid = useId();
  const pulse = 0.85 + Math.sin(t * 2.4) * 0.15;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity * pulse}>
      <defs>
        <linearGradient id={`${uid}-beam-grad`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.68" />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <polygon
        points="-42,-980 42,-980 135,40 -135,40"
        fill={`url(#${uid}-beam-grad)`}
      />
      <polygon
        points="-16,-980 16,-980 58,40 -58,40"
        fill="#fef3c7"
        opacity="0.26"
      />
      <ellipse cx="0" cy="36" rx="125" ry="24" fill="#fbbf24" opacity="0.24" />
    </g>
  );
};

/**
 * Luminous razor-fine Sirat bridge spanning across the Jahannam abyss (19:71).
 */
export const SiratBridgeProp: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
  seed = 3605,
}) => {
  const uid = useId();

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <linearGradient id={`${uid}-sirat-arc`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`${uid}-sirat-halo`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.52" />
          <stop offset="50%" stopColor="#fde047" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <path
        d="M -620 140 Q 0 -75 620 -180 L 620 -152 Q 0 -30 -620 215 Z"
        fill={`url(#${uid}-sirat-halo)`}
        opacity="0.92"
      />

      <path
        d="M -620 162 Q 0 -62 620 -170 L 620 -164 Q 0 -46 -620 192 Z"
        fill={`url(#${uid}-sirat-arc)`}
      />

      <path
        d="M -620 176 Q 0 -54 620 -167"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4"
        opacity="0.92"
      />

      {Array.from({ length: 14 }).map((_, i) => {
        const phase = (t * 0.24 + random(`${seed}-st-${i}`)) % 1;
        const px = -560 + phase * 1120;
        const py =
          165 * (1 - phase) * (1 - phase) +
          2 * (1 - phase) * phase * -54 +
          phase * phase * -167;
        return (
          <circle
            key={i}
            cx={px}
            cy={py}
            r={3.2 + Math.sin(t * 4 + i) * 1.4}
            fill="#fef9c3"
            opacity="0.85"
          />
        );
      })}
    </g>
  );
};
