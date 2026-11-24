import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 CampProvisions — Stacked leather travel packs, waterskin, cedar chest,
 * and folded cloak beside which young Yusuf was left.
 */
export const CampProvisions: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const clothFlutter = Math.sin(t * 2.4) * 2.2;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`cp-chest-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#854d0e" />
          <stop offset="60%" stopColor="#5c3309" />
          <stop offset="100%" stopColor="#3b1f04" />
        </linearGradient>
        <linearGradient id={`cp-leather-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a16207" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      {/* Ground shadow & woven mat */}
      <ellipse cx="0" cy="4" rx="95" ry="16" fill="#0f0702" opacity={0.42} />
      <path
        d="M-86 -2 L82 -2 L92 10 L-96 10 Z"
        fill="#7c2d12"
        stroke="#2c1006"
        strokeWidth={2}
      />
      <path
        d="M-76 2 L72 2 M-80 6 L78 6"
        stroke="#d97706"
        strokeWidth={1.6}
        strokeDasharray="8 6"
        opacity={0.75}
      />

      {/* Cedar travel chest */}
      <rect
        x="-58"
        y="-48"
        width="82"
        height="46"
        rx="4"
        fill={`url(#cp-chest-${uid})`}
        stroke="#271303"
        strokeWidth={2.4}
      />
      <path
        d="M-58 -32 L24 -32"
        stroke="#271303"
        strokeWidth={2.2}
      />
      <rect x="-42" y="-48" width="8" height="46" fill="#b45309" stroke="#271303" strokeWidth={1.5} />
      <rect x="2" y="-48" width="8" height="46" fill="#b45309" stroke="#271303" strokeWidth={1.5} />
      <circle cx="-17" cy="-32" r="5" fill="#fbbf24" stroke="#451a03" strokeWidth={1.5} />

      {/* Leather saddlebag leaning right */}
      <path
        d="M20 -42 C36 -54 64 -48 70 -24 C74 -8 68 2 52 2 L24 2 Z"
        fill={`url(#cp-leather-${uid})`}
        stroke="#271303"
        strokeWidth={2.2}
      />
      <path
        d="M28 -26 C40 -32 56 -28 62 -16"
        fill="none"
        stroke="#fde68a"
        strokeWidth={1.4}
        opacity={0.5}
      />

      {/* Goatskin waterskin resting atop chest */}
      <path
        d="M-46 -48 C-56 -66 -30 -78 -10 -66 C4 -58 0 -46 -12 -46 Z"
        fill="#78350f"
        stroke="#271303"
        strokeWidth={2}
      />
      <path d="M-10 -66 L-4 -72" stroke="#451a03" strokeWidth={4} strokeLinecap="round" />

      {/* Folded cloak corner with subtle wind flutter */}
      <path
        d={`M-74 -6 C-66 -28 -44 -28 -36 -6 C-42 ${4 + clothFlutter} -68 ${4 + clothFlutter} -74 -6 Z`}
        fill="#b91c1c"
        stroke="#450a0a"
        strokeWidth={2}
      />
    </g>
  );
};

/**
 * Gen-2 WolfSilhouette — Prowling desert wolf with bristled fur contours,
 * snarling silhouette, and glowing amber eyes for the fabricated excuse.
 */
export const WolfSilhouette: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const lunge = Math.sin(t * 4.2) * 4;
  const tailWave = Math.sin(t * 5.6) * 7;
  const eyePulse = 0.72 + 0.28 * Math.sin(t * 6.5);

  return (
    <g
      transform={`translate(${x} ${y + lunge}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`ws-fur-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="45%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
        <radialGradient id={`ws-eye-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="0" cy="6" rx="96" ry="14" fill="#020617" opacity={0.55} />

      {/* Bushy tail */}
      <path
        d={`M-62 -52 C-98 ${-74 + tailWave} -118 ${-44 + tailWave} -126 ${-18 + tailWave} C-102 ${-22 + tailWave} -80 -34 -56 -40 Z`}
        fill={`url(#ws-fur-${uid})`}
        stroke="#020617"
        strokeWidth={2.2}
      />

      {/* Muscular torso & bristled shoulder ruff */}
      <path
        d="M-64 -48 C-46 -78 -8 -88 30 -84 C48 -82 64 -70 72 -56 L58 -36 C30 -32 -14 -28 -52 -34 Z"
        fill={`url(#ws-fur-${uid})`}
        stroke="#020617"
        strokeWidth={2.4}
      />

      {/* Back legs */}
      <path
        d="M-58 -38 L-72 -8 L-58 2 L-46 -12 L-42 -36 Z"
        fill="#0f172a"
        stroke="#020617"
        strokeWidth={2}
      />
      <path
        d="M-38 -36 L-44 -4 L-30 4 L-24 -16 L-26 -36 Z"
        fill="#1e293b"
        stroke="#020617"
        strokeWidth={2}
      />

      {/* Forelegs lunging forward */}
      <path
        d="M32 -42 L48 -6 L62 2 L54 -22 L46 -44 Z"
        fill="#1e293b"
        stroke="#020617"
        strokeWidth={2}
      />
      <path
        d="M48 -46 L76 -14 L88 -8 L70 -30 L60 -48 Z"
        fill="#0f172a"
        stroke="#020617"
        strokeWidth={2}
      />

      {/* Head, pointed ears, and open snout */}
      <path
        d="M54 -72 L66 -108 L78 -82 L90 -106 L94 -76 L118 -64 L112 -52 L88 -54 L106 -42 L94 -38 L66 -48 Z"
        fill={`url(#ws-fur-${uid})`}
        stroke="#020617"
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Glowing amber eye */}
      <circle cx="88" cy="-70" r="8" fill={`url(#ws-eye-${uid})`} opacity={eyePulse} />
      <circle cx="88" cy="-70" r="2.8" fill="#fef08a" opacity={eyePulse} />

      {/* Fur highlight lines */}
      <path
        d="M-32 -66 C-12 -74 12 -74 30 -68 M-14 -56 C6 -62 24 -60 40 -54"
        fill="none"
        stroke="#64748b"
        strokeWidth={1.8}
        strokeLinecap="round"
        opacity={0.45}
      />
    </g>
  );
};

/**
 * Gen-2 BloodyShirtProp — Intact, completely untorn linen tunic with
 * crimson stains (visual proof of the brothers' fabrication).
 */
export const BloodyShirtProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 2.6) * 2.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale}) rotate(${sway})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`bs-linen-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="60%" stopColor="#f5deb3" />
          <stop offset="100%" stopColor="#d6b88d" />
        </linearGradient>
        <radialGradient id={`bs-stain-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#7f1d1d" stopOpacity={0.95} />
          <stop offset="65%" stopColor="#991b1b" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#b91c1c" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Soft aura behind held garment */}
      <ellipse cx="0" cy="0" rx="54" ry="66" fill="#fef3c7" opacity={0.14} />

      {/* Intact tunic silhouette — crisp, unripped hems and sleeves */}
      <path
        d="M-18 -54 C-8 -44 8 -44 18 -54 L48 -40 L54 -14 L32 -12 L34 56 L-34 56 L-32 -12 L-54 -14 L-48 -40 Z"
        fill={`url(#bs-linen-${uid})`}
        stroke="#451a03"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Embroidered collar & hem trim proving intact stitching */}
      <path
        d="M-16 -52 C-6 -40 6 -40 16 -52 M0 -42 L0 -22 M-32 48 L32 48"
        fill="none"
        stroke="#b45309"
        strokeWidth={2}
        strokeLinecap="round"
      />

      {/* Fabric folds */}
      <path
        d="M-18 -20 C-16 8 -18 32 -20 46 M14 -24 C16 6 14 28 16 44"
        fill="none"
        stroke="#a88b62"
        strokeWidth={1.6}
        opacity={0.55}
      />

      {/* Irregular false blood stains (over intact cloth) */}
      <ellipse cx="-10" cy="4" rx="16" ry="20" fill={`url(#bs-stain-${uid})`} />
      <ellipse cx="14" cy="-6" rx="11" ry="14" fill={`url(#bs-stain-${uid})`} />
      <circle cx="-4" cy="24" r="9" fill={`url(#bs-stain-${uid})`} />
      <circle cx="18" cy="18" r="6" fill="#991b1b" opacity={0.78} />
    </g>
  );
};

/**
 * Gen-2 WellBucketRope — Braided hemp rope & wooden-slat leather bucket
 * with animated water ripples and droplets.
 */
export const WellBucketRope: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const swing = Math.sin(t * 2.8) * 3;
  const dropCycle = (t * 1.8) % 1;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale}) rotate(${swing})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`wb-wood-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="50%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      {/* Long braided rope stretching all the way past the top of the frame */}
      <line
        x1="0"
        y1="-1400"
        x2="0"
        y2="-24"
        stroke="#d6b88d"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <line
        x1="0"
        y1="-1400"
        x2="0"
        y2="-24"
        stroke="#78350f"
        strokeWidth={3}
        strokeDasharray="6 6"
      />

      {/* Iron bail handle */}
      <path
        d="M-24 0 C-24 -28 24 -28 24 0"
        fill="none"
        stroke="#334155"
        strokeWidth={3.8}
      />

      {/* Wooden bucket body */}
      <path
        d="M-26 0 L26 0 L20 44 C10 49 -10 49 -20 44 Z"
        fill={`url(#wb-wood-${uid})`}
        stroke="#271303"
        strokeWidth={2.4}
      />
      {/* Iron bands */}
      <path d="M-24 12 L24 12 M-22 32 L22 32" stroke="#334155" strokeWidth={3.2} />
      {/* Water surface at rim */}
      <ellipse cx="0" cy="1" rx="22" ry="5" fill="#38bdf8" opacity={0.85} />

      {/* Falling water droplets */}
      <circle
        cx="-14"
        cy={48 + dropCycle * 34}
        r={3}
        fill="#7dd3fc"
        opacity={1 - dropCycle}
      />
      <circle
        cx="12"
        cy={52 + ((dropCycle + 0.45) % 1) * 32}
        r={2.5}
        fill="#bae6fd"
        opacity={1 - ((dropCycle + 0.45) % 1)}
      />
    </g>
  );
};

/**
 * Gen-2 SilverDirhamsProp — Small linen pouch & counted silver coins
 * with animated metallic glints.
 */
export const SilverDirhamsProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const glint = 0.4 + 0.6 * Math.abs(Math.sin(t * 4.5));

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`sd-coin-${uid}`} cx="0.35" cy="0.35" r="0.65">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </radialGradient>
      </defs>

      {/* Small tied leather/linen pouch */}
      <path
        d="M-24 -6 C-30 -24 -16 -36 -4 -36 L4 -36 C16 -36 30 -24 24 -6 C18 6 -18 6 -24 -6 Z"
        fill="#92400e"
        stroke="#271303"
        strokeWidth={2}
      />
      <path d="M-10 -36 L10 -36" stroke="#fbbf24" strokeWidth={3} strokeLinecap="round" />

      {/* Counted silver dirhams */}
      {[
        { cx: -14, cy: 10 },
        { cx: 4, cy: 14 },
        { cx: 20, cy: 8 },
        { cx: -2, cy: 2 },
      ].map((c, idx) => (
        <g key={idx} transform={`translate(${c.cx} ${c.cy})`}>
          <ellipse
            cx="0"
            cy="0"
            rx="11"
            ry="7"
            fill={`url(#sd-coin-${uid})`}
            stroke="#334155"
            strokeWidth={1.6}
          />
          <ellipse cx="0" cy="0" rx="6" ry="3.5" fill="none" stroke="#475569" strokeWidth={0.9} />
        </g>
      ))}

      {/* Sparkle glints */}
      <path
        d="M20 -4 L22 2 L28 4 L22 6 L20 12 L18 6 L12 4 L18 2 Z"
        fill="#ffffff"
        opacity={glint}
      />
    </g>
  );
};

/**
 * Gen-2 TearDrops — Animated falling teardrops for weeping scenes.
 */
export const TearDrops: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
}) => {
  const drop1 = (t * 1.9) % 1;
  const drop2 = (t * 1.9 + 0.5) % 1;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d={`M-8 ${drop1 * 26} C-11 ${6 + drop1 * 26} -5 ${6 + drop1 * 26} -8 ${drop1 * 26} Z`}
        fill="#7dd3fc"
        opacity={1 - drop1}
      />
      <path
        d={`M8 ${drop2 * 28} C5 ${6 + drop2 * 28} 11 ${6 + drop2 * 28} 8 ${drop2 * 28} Z`}
        fill="#bae6fd"
        opacity={1 - drop2}
      />
    </g>
  );
};
