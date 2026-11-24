import React from "react";
import { random } from "remotion";
import type { PropProps } from "./types";

/**
 * Ornate brass-bound Hijazi cedar chest overflowing with stamped gold dinars,
 * silver goblets, and pearl strands (Surah Maryam 19:77).
 */
export const OverflowingWealthChest: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  seed = 77,
}) => {
  const glint = 0.65 + 0.35 * Math.sin(t * 2.8 + seed);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Contact shadow & ambient occlusion */}
      <ellipse cx={4} cy={14} rx={78} ry={16} fill="#1c120e" opacity={0.52} />
      <ellipse cx={0} cy={10} rx={68} ry={11} fill="#090504" opacity={0.45} />

      {/* Chest base body with cedar wood gradient & side shadow */}
      <path
        d="M-64 -48 L64 -48 L58 8 L-58 8 Z"
        fill="#5c341d"
        stroke="#271309"
        strokeWidth={2}
      />
      <path d="M18 -48 L64 -48 L58 8 L14 8 Z" fill="#3b1f10" opacity={0.62} />

      {/* Wood plank grain lines */}
      {[-34, -20, -6].map((py, i) => (
        <line
          key={i}
          x1={-60 + i * 1.5}
          y1={py}
          x2={60 - i * 1.5}
          y2={py}
          stroke="#271309"
          strokeWidth={1.3}
          opacity={0.48}
        />
      ))}

      {/* Embossed bronze reinforcement straps & rivets */}
      {[-42, 0, 42].map((bx, i) => (
        <g key={i}>
          <rect
            x={bx - 5}
            y={-48}
            width={10}
            height={56}
            fill="#b45309"
            stroke="#451a03"
            strokeWidth={1.2}
          />
          <rect x={bx - 3} y={-48} width={3} height={56} fill="#fbbf24" opacity={0.35} />
          {[-38, -20, -2].map((ry, j) => (
            <circle key={j} cx={bx} cy={ry} r={2} fill="#fef3c7" opacity={0.7} />
          ))}
        </g>
      ))}

      {/* Ornate lock plate */}
      <path
        d="M-11 -46 L11 -46 L9 -24 Q0 -18 -9 -24 Z"
        fill="#d97706"
        stroke="#451a03"
        strokeWidth={1.4}
      />
      <circle cx={0} cy={-35} r={3} fill="#1c120e" />

      {/* Open hinged lid tilted back */}
      <path
        d="M-66 -48 L-74 -84 Q0 -98 74 -84 L66 -48 Z"
        fill="#452513"
        stroke="#271309"
        strokeWidth={2}
      />
      <path
        d="M-62 -52 L-68 -80 Q0 -92 68 -80 L62 -52 Z"
        fill="#2e180c"
        opacity={0.78}
      />
      {/* Lid rim highlight */}
      <path
        d="M-72 -83 Q0 -97 72 -83"
        fill="none"
        stroke="#fbbf24"
        strokeWidth={2.2}
        opacity={0.55}
      />

      {/* Mound of gold dinars & silver goblets inside chest */}
      <path
        d="M-58 -48 Q-32 -74 0 -70 Q34 -76 58 -48 Z"
        fill="#d97706"
        stroke="#78350f"
        strokeWidth={1.5}
      />
      {/* Chalice / silver goblet */}
      <path
        d="M22 -52 L34 -52 L31 -62 L38 -74 L18 -74 L25 -62 Z"
        fill="#e2e8f0"
        stroke="#475569"
        strokeWidth={1.2}
      />
      <ellipse cx={28} cy={-74} rx={10} ry={3} fill="#f8fafc" />

      {/* Individual stamped gold coins */}
      {Array.from({ length: 18 }).map((_, i) => {
        const cx = -46 + random(seed + i * 3) * 92;
        const cy = -48 - random(seed + i * 7) * 18;
        return (
          <g key={i}>
            <ellipse
              cx={cx}
              cy={cy}
              rx={5.5}
              ry={3.2}
              fill={i % 3 === 0 ? "#fef08a" : "#f59e0b"}
              stroke="#92400e"
              strokeWidth={0.9}
            />
            {i % 4 === 0 && (
              <circle cx={cx - 1} cy={cy - 1} r={1.8} fill="#ffffff" opacity={0.7 * glint} />
            )}
          </g>
        );
      })}

      {/* Spilling coins & pearl strand on the stone floor */}
      {[-48, -32, -16, 18, 36, 52].map((sx, i) => (
        <ellipse
          key={i}
          cx={sx}
          cy={11 + (i % 2) * 4}
          rx={5}
          ry={2.6}
          fill="#fbbf24"
          stroke="#78350f"
          strokeWidth={0.8}
        />
      ))}
      <path
        d="M-44 -42 Q-52 -16 -38 8"
        fill="none"
        stroke="#f8fafc"
        strokeWidth={2.4}
        strokeDasharray="3 3"
        opacity={0.85}
      />
    </g>
  );
};

/**
 * Luminous Divine Ledger unfurling in the Unseen Realm (Surah Maryam 19:78-79).
 * Inscribes glowing golden lines while crimson-amber punishment bands extend below.
 */
export const CelestialScrollLedger: React.FC<PropProps & { danger?: number; seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  danger = 0.5,
  seed = 79,
}) => {
  const pulse = 0.8 + 0.2 * Math.sin(t * 2.4);
  const writeProgress = Math.min(1, (t * 0.18) % 1.2);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Outer celestial aura */}
      <ellipse
        cx={0}
        cy={-80}
        rx={195}
        ry={145}
        fill={danger > 0.45 ? "#991b1b" : "#1e3a8a"}
        opacity={0.22 * pulse}
      />

      {/* Extending crimson-ember bands of judgment (19:79) */}
      {danger > 0.2 && (
        <g opacity={Math.min(1, danger * 1.1)}>
          {[-110, -55, 0, 55, 110].map((bx, i) => {
            const wave = Math.sin(t * 2 + i * 1.1) * 10;
            return (
              <path
                key={i}
                d={`M${bx} 40 Q${bx + wave} 135 ${bx * 1.25} 245`}
                fill="none"
                stroke={i % 2 === 0 ? "#ef4444" : "#f59e0b"}
                strokeWidth={5 - Math.abs(i - 2)}
                strokeLinecap="round"
                opacity={0.48}
              />
            );
          })}
        </g>
      )}

      {/* Main glowing parchment scroll body */}
      <path
        d="M-118 -185 Q-128 -80 -116 25 L116 25 Q128 -80 118 -185 Z"
        fill="#fef3c7"
        stroke="#b45309"
        strokeWidth={2.8}
      />
      <path
        d="M-108 -175 Q-116 -80 -106 15 L106 15 Q116 -80 108 -175 Z"
        fill="#fde68a"
        opacity={0.42}
      />

      {/* Top & bottom rolled scroll cylinders with gilded caps */}
      {[-185, 25].map((ry, idx) => (
        <g key={idx}>
          <rect
            x={-136}
            y={ry - 14}
            width={272}
            height={28}
            rx={14}
            fill="#d97706"
            stroke="#451a03"
            strokeWidth={2}
          />
          <rect x={-124} y={ry - 10} width={248} height={8} rx={4} fill="#fef08a" opacity={0.55} />
          <circle cx={-136} cy={ry} r={14} fill="#b45309" stroke="#451a03" strokeWidth={2} />
          <circle cx={136} cy={ry} r={14} fill="#b45309" stroke="#451a03" strokeWidth={2} />
        </g>
      ))}

      {/* Inscribed glowing lines of record */}
      {[-142, -110, -78, -46, -14].map((ly, idx) => {
        const lineWidth = 140 - (idx % 2) * 26;
        const active = writeProgress * 5 > idx;
        return (
          <g key={idx} opacity={active ? 0.92 : 0.25}>
            <path
              d={`M${lineWidth / 2} ${ly} Q20 ${ly - 6} -10 ${ly + 3} T${-lineWidth / 2} ${ly}`}
              fill="none"
              stroke={danger > 0.45 && idx >= 2 ? "#991b1b" : "#78350f"}
              strokeWidth={3.6}
              strokeLinecap="round"
            />
            {idx === 0 && (
              <circle cx={0} cy={ly - 14} r={3} fill="#d97706" opacity={0.75} />
            )}
          </g>
        );
      })}

      {/* Floating luminous quill-light */}
      <g
        transform={`translate(${-30 + Math.sin(t * 3 + seed) * 35}, ${-55 + Math.cos(t * 2.5) * 18}) rotate(-28)`}
      >
        <path
          d="M0 0 Q18 -36 44 -58 Q30 -18 6 4 Z"
          fill="#fef08a"
          stroke="#d97706"
          strokeWidth={1.4}
        />
        <circle cx={0} cy={2} r={7} fill="#ffffff" opacity={0.85 * pulse} />
      </g>
    </g>
  );
};

/**
 * Weathered pre-Islamic Makkan carved stone idol on a stepped basalt plinth (19:81).
 */
export const CarvedStoneIdol: React.FC<PropProps & { variant?: number; seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  variant = 0,
  seed = 81,
}) => {
  const flicker = 0.75 + 0.25 * Math.sin(t * 4.5 + variant * 1.7);
  const idolColor = variant === 1 ? "#475569" : variant === 2 ? "#57534e" : "#3f3f46";
  const shadeColor = variant === 1 ? "#1e293b" : "#27272a";
  const rimColor = variant === 1 ? "#94a3b8" : "#a8a29e";

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Ground contact shadow */}
      <ellipse cx={8} cy={14} rx={72} ry={16} fill="#020617" opacity={0.62} />

      {/* Stepped basalt plinth */}
      <path d="M-64 0 L64 0 L72 16 L-72 16 Z" fill="#292524" stroke="#0c0a09" strokeWidth={2} />
      <path d="M-50 -20 L50 -20 L56 0 L-56 0 Z" fill="#44403c" stroke="#0c0a09" strokeWidth={1.8} />

      {/* Monolithic carved stone idol torso & shoulders */}
      <path
        d="M-36 -20 L-44 -140 Q-40 -175 -16 -185 L-18 -220 Q0 -238 18 -220 L16 -185 Q40 -175 44 -140 L36 -20 Z"
        fill={idolColor}
        stroke="#09090b"
        strokeWidth={2.2}
      />
      {/* Directional shadow side */}
      <path
        d="M4 -230 L18 -220 L16 -185 Q40 -175 44 -140 L36 -20 L0 -20 Z"
        fill={shadeColor}
        opacity={0.65}
      />
      {/* Torchlit rim highlight */}
      <path
        d="M-34 -28 L-41 -138 Q-37 -170 -14 -182 L-16 -216"
        fill="none"
        stroke={rimColor}
        strokeWidth={2.4}
        opacity={0.45 * flicker}
      />

      {/* Rigid stone face & archaic crown/horns */}
      <path d="M-24 -222 L-30 -248 L-10 -234 L0 -254 L10 -234 L30 -248 L24 -222 Z" fill={idolColor} stroke="#09090b" strokeWidth={1.8} />
      <rect x={-12} y={-208} width={8} height={4} rx={1} fill="#09090b" opacity={0.75} />
      <rect x={4} y={-208} width={8} height={4} rx={1} fill="#09090b" opacity={0.75} />
      <line x1={-8} y1={-194} x2={8} y2={-194} stroke="#09090b" strokeWidth={2} opacity={0.65} />

      {/* Surface cracks & chisel weathering */}
      <path
        d={`M${-18 + variant * 6} -125 L${-6 + variant * 4} -95 L${-14 + variant * 5} -68`}
        fill="none"
        stroke="#09090b"
        strokeWidth={1.6}
        opacity={0.55}
      />
      {Array.from({ length: 5 }).map((_, i) => (
        <circle
          key={i}
          cx={(random(seed + variant * 11 + i * 3) - 0.5) * 44}
          cy={-45 - random(seed + variant * 7 + i * 5) * 110}
          r={1.6}
          fill="#18181b"
          opacity={0.4}
        />
      ))}

      {/* Bronze offering bowl at base of plinth */}
      <path
        d="M-24 -4 L24 -4 L18 8 L-18 8 Z"
        fill="#78350f"
        stroke="#271309"
        strokeWidth={1.4}
      />
      <ellipse cx={0} cy={-4} rx={24} ry={4} fill="#b45309" opacity={0.7 * flicker} />
    </g>
  );
};

/**
 * Tethered desert camel pack-animal representing worldly caravan wealth (19:77).
 */
export const CaravanCamelProp: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  seed = 35,
}) => {
  const breathe = Math.sin(t * 1.4 + seed) * 2.2;
  const tailSway = Math.sin(t * 2.2 + seed) * 5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={8} rx={68} ry={14} fill="#1c120e" opacity={0.42} />
      {/* Back legs */}
      <path d="M-36 -50 L-42 6 M34 -48 L38 6" stroke="#78523f" strokeWidth={8} strokeLinecap="round" />
      {/* Camel torso & hump */}
      <path
        d={`M-52 ${-68 + breathe} Q-20 ${-116 + breathe} 10 ${-108 + breathe} Q38 ${-100 + breathe} 48 ${-64 + breathe} Q10 ${-36 + breathe} -52 ${-68 + breathe} Z`}
        fill="#a16207"
        stroke="#451a03"
        strokeWidth={2}
      />
      {/* Woven crimson/gold saddle blanket */}
      <path
        d={`M-28 ${-94 + breathe} Q0 ${-104 + breathe} 22 ${-88 + breathe} L18 ${-52 + breathe} L-24 ${-54 + breathe} Z`}
        fill="#991b1b"
        stroke="#fbbf24"
        strokeWidth={1.6}
      />
      {/* Neck & head */}
      <path
        d={`M42 ${-72 + breathe} Q64 ${-96 + breathe} 72 ${-126 + breathe} L88 ${-122 + breathe} Q74 ${-82 + breathe} 52 ${-54 + breathe} Z`}
        fill="#b45309"
        stroke="#451a03"
        strokeWidth={1.8}
      />
      <ellipse cx={86} cy={-124 + breathe} rx={14} ry={8} fill="#b45309" stroke="#451a03" strokeWidth={1.6} />
      {/* Front legs */}
      <path d="M-28 -48 L-26 8 M24 -48 L22 8" stroke="#92400e" strokeWidth={8.5} strokeLinecap="round" />
      {/* Tail */}
      <path
        d={`M-50 ${-64 + breathe} Q${-66 + tailSway} -42 ${-60 + tailSway} -24`}
        fill="none"
        stroke="#451a03"
        strokeWidth={3}
        strokeLinecap="round"
      />
    </g>
  );
};
