import React, { useId } from "react";
import { random } from "remotion";
import type { PropProps } from "./types";

/**
 * Joined Eclipse Orb (75:7-9)
 * High-detail multi-pass sun and moon converging into darkness with solar granulation,
 * magnetic prominence loops, cratered lunar highland relief, diamond-ring flare,
 * and cosmic shockwave rings.
 */
export const JoinedEclipseOrbProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId();
  const merge = Math.min(1, Math.max(0, t / 8.5));
  const glow = 0.9 - merge * 0.35;
  const moonOffset = (1 - merge) * 118;
  const pulse = 1 + Math.sin(t * 2.4) * 0.035;
  const sx = flip ? -scale : scale;
  const sunX = -moonOffset * 0.35;
  const moonX = moonOffset * 0.65;
  const moonY = -moonOffset * 0.12;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${sx * pulse}, ${scale * pulse})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`${uid}-qe-corona`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.9 * glow} />
          <stop offset="28%" stopColor="#f59e0b" stopOpacity={0.58 * glow} />
          <stop offset="58%" stopColor="#9a3412" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#090710" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-qe-sun`} cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="35%" stopColor="#fbbf24" />
          <stop offset="72%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#7c2d12" />
        </radialGradient>
        <radialGradient id={`${uid}-qe-moon`} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="45%" stopColor="#1e293b" />
          <stop offset="82%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#020617" />
        </radialGradient>
        <clipPath id={`${uid}-qe-sun-clip`}>
          <circle cx={sunX} cy="0" r="84" />
        </clipPath>
        <clipPath id={`${uid}-qe-moon-clip`}>
          <circle cx="0" cy="0" r="80" />
        </clipPath>
      </defs>

      {/* Outer volumetric corona */}
      <circle cx="0" cy="0" r="270" fill={`url(#${uid}-qe-corona)`} />

      {/* Volumetric corona rays */}
      {Array.from({ length: 24 }).map((_, i) => {
        const ang = (i / 24) * Math.PI * 2 + t * 0.04;
        const innerR = 86;
        const outerR = 145 + random(`${uid}-qer-${i}`) * 105;
        const x1 = Math.cos(ang) * innerR;
        const y1 = Math.sin(ang) * innerR;
        const x2 = Math.cos(ang) * outerR;
        const y2 = Math.sin(ang) * outerR;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={i % 2 === 0 ? "#fde68a" : "#ea580c"}
            strokeWidth={i % 3 === 0 ? 2.8 : 1.4}
            strokeLinecap="round"
            opacity={(0.22 + (i % 3) * 0.12) * glow}
          />
        );
      })}

      {/* Concentric cosmic shockwave rings with orbital tick marks */}
      {[124, 162, 204].map((r, i) => (
        <circle
          key={i}
          cx="0"
          cy="0"
          r={r + Math.sin(t * 1.6 + i * 1.2) * 4}
          fill="none"
          stroke={i === 0 ? "#fcd34d" : "#c2410c"}
          strokeWidth={2.2 - i * 0.45}
          strokeDasharray={i === 1 ? "12 8 3 8" : i === 2 ? "4 10" : undefined}
          opacity={0.44 - i * 0.1}
        />
      ))}

      {/* Solar magnetic prominence loops */}
      {Array.from({ length: 8 }).map((_, i) => {
        const ang = (i / 8) * Math.PI * 2 + 0.35 + t * 0.06;
        const px = sunX + Math.cos(ang) * 82;
        const py = Math.sin(ang) * 82;
        const nx = Math.cos(ang) * 28;
        const ny = Math.sin(ang) * 28;
        const tx = -Math.sin(ang) * 18;
        const ty = Math.cos(ang) * 18;
        return (
          <path
            key={i}
            d={`M ${px - tx * 0.6} ${py - ty * 0.6} Q ${px + nx} ${py + ny} ${px + tx * 0.6} ${py + ty * 0.6}`}
            fill="none"
            stroke="#fb923c"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity={0.62 * glow}
          />
        );
      })}

      {/* Solar disc with internal granulation & flares */}
      <circle
        cx={sunX}
        cy="0"
        r="84"
        fill={`url(#${uid}-qe-sun)`}
        stroke="#fef3c7"
        strokeWidth="2.2"
        strokeOpacity="0.78"
      />
      <g clipPath={`url(#${uid}-qe-sun-clip)`} opacity="0.38">
        {Array.from({ length: 18 }).map((_, i) => {
          const gx = sunX - 65 + random(`${uid}-qegx-${i}`) * 130;
          const gy = -65 + random(`${uid}-qegy-${i}`) * 130;
          const gr = 10 + random(`${uid}-qegr-${i}`) * 18;
          return (
            <circle
              key={i}
              cx={gx}
              cy={gy}
              r={gr}
              fill={i % 2 === 0 ? "#fef08a" : "#9a3412"}
              opacity="0.45"
            />
          );
        })}
      </g>

      {/* Eclipsed Lunar disc with multi-pass craters, maria, and rim light */}
      <g transform={`translate(${moonX}, ${moonY})`}>
        <circle
          cx="0"
          cy="0"
          r="80"
          fill={`url(#${uid}-qe-moon)`}
          stroke="#94a3b8"
          strokeWidth="1.8"
          strokeOpacity={0.65 - merge * 0.25}
        />
        <g clipPath={`url(#${uid}-qe-moon-clip)`}>
          {/* Dark lunar maria */}
          <ellipse cx="-26" cy="-18" rx="26" ry="20" fill="#0f172a" opacity="0.62" />
          <ellipse cx="22" cy="18" rx="30" ry="24" fill="#020617" opacity="0.65" />
          <ellipse cx="24" cy="-24" rx="16" ry="13" fill="#0f172a" opacity="0.52" />

          {/* Detailed impact craters with sunlit rims and shadow bowls */}
          {[
            { cx: -32, cy: 24, r: 13 },
            { cx: 12, cy: -10, r: 16 },
            { cx: 36, cy: 14, r: 10 },
            { cx: -8, cy: -38, r: 11 },
            { cx: -45, cy: -8, r: 8 },
            { cx: 4, cy: 42, r: 12 },
          ].map((c, idx) => (
            <g key={idx}>
              <circle cx={c.cx} cy={c.cy} r={c.r} fill="#020617" opacity="0.55" />
              <circle
                cx={c.cx + 1.5}
                cy={c.cy + 1.5}
                r={c.r * 0.85}
                fill="#1e293b"
                opacity="0.45"
              />
              <path
                d={`M ${c.cx - c.r * 0.75} ${c.cy + c.r * 0.4} A ${c.r} ${c.r} 0 0 1 ${c.cx + c.r * 0.55} ${c.cy - c.r * 0.75}`}
                fill="none"
                stroke="#94a3b8"
                strokeWidth="1.3"
                opacity="0.45"
              />
            </g>
          ))}
        </g>

        {/* Diamond-ring / solar rim bleed around the lunar edge */}
        <path
          d="M -64 -48 A 80 80 0 0 0 -54 58"
          fill="none"
          stroke="#fef3c7"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity={0.75 * glow}
        />
        <path
          d="M -52 -58 A 78 78 0 0 1 56 -52"
          fill="none"
          stroke="#fed7aa"
          strokeWidth="2"
          opacity={0.55 * glow}
        />
      </g>
    </g>
  );
};

/**
 * Shattered Refuge Fortress / Mountain Cleft (75:10-12)
 * Sculpted cyclopean stone sanctuary with beveled ashlar blocks, carved lintel reliefs,
 * bronze gate-hinge brackets, jagged fractures, and falling rubble.
 */
export const ShatteredRefugeProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId();
  const crack = Math.min(1, Math.max(0, (t - 13.5) / 4.0));
  const shakeX = crack > 0.1 && crack < 0.9 ? Math.sin(t * 28) * 3.5 * crack : 0;
  const tiltLeft = -crack * 14;
  const tiltRight = crack * 16;
  const dropLintel = crack * 28;
  const sx = flip ? -scale : scale;

  return (
    <g
      transform={`translate(${x + shakeX}, ${y}) scale(${sx}, ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`${uid}-sr-stone`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#78716c" />
          <stop offset="45%" stopColor="#44403c" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>
        <linearGradient id={`${uid}-sr-dark`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1917" />
          <stop offset="100%" stopColor="#050507" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="145" rx="225" ry="28" fill="#09090b" opacity="0.78" />

      {/* Flanking stepped buttress rocks with strata */}
      <path
        d="M -220 142 L -195 55 L -168 5 L -132 -24 L -118 142 Z"
        fill="#292524"
        stroke="#0c0a09"
        strokeWidth="2.2"
      />
      <path d="M -188 55 L -126 48 M -165 8 L -124 4" stroke="#1c1917" strokeWidth="2" />
      <path
        d="M 220 142 L 195 55 L 168 5 L 132 -24 L 118 142 Z"
        fill="#292524"
        stroke="#0c0a09"
        strokeWidth="2.2"
      />
      <path d="M 126 48 L 188 55 M 124 4 L 165 8" stroke="#1c1917" strokeWidth="2" />

      {/* Inner sealed dark cleft with subtle recessed arch */}
      <path
        d="M -78 140 L -64 -95 L 64 -95 L 78 140 Z"
        fill={`url(#${uid}-sr-dark)`}
      />
      <path
        d="M -56 140 L -48 -75 Q 0 -92 48 -75 L 56 140"
        fill="none"
        stroke="#292524"
        strokeWidth="3"
        opacity="0.75"
      />

      {/* Left monumental beveled stone pillar */}
      <g transform={`translate(-92, 138) rotate(${tiltLeft}) translate(92, -138)`}>
        <path
          d="M -154 140 L -144 35 L -136 -55 L -128 -128 L -58 -122 L -66 140 Z"
          fill={`url(#${uid}-sr-stone)`}
          stroke="#0c0a09"
          strokeWidth="2.5"
        />
        {/* Ashlar mortar seams & beveled edges */}
        <path
          d="M -144 50 L -63 45 M -138 -12 L -62 -16 M -134 -74 L -60 -78 M -104 45 L -102 140 M -98 -76 L -100 -14"
          stroke="#1c1917"
          strokeWidth="2.4"
        />
        {/* Bronze gate bracket */}
        <rect x="-72" y="-36" width="12" height="22" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
        <rect x="-72" y="62" width="12" height="22" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
        <path
          d="M -128 -128 L -148 135"
          stroke="#d6d3d1"
          strokeWidth="2.2"
          opacity="0.48"
        />
      </g>

      {/* Right monumental beveled stone pillar */}
      <g transform={`translate(92, 138) rotate(${tiltRight}) translate(-92, -138)`}>
        <path
          d="M 66 140 L 58 -122 L 128 -128 L 136 -55 L 144 35 L 154 140 Z"
          fill={`url(#${uid}-sr-stone)`}
          stroke="#0c0a09"
          strokeWidth="2.5"
        />
        <path
          d="M 63 45 L 144 50 M 62 -16 L 138 -12 M 60 -78 L 134 -74 M 102 45 L 104 140 M 100 -76 L 98 -14"
          stroke="#1c1917"
          strokeWidth="2.4"
        />
        <rect x="60" y="-36" width="12" height="22" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
        <rect x="60" y="62" width="12" height="22" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
        <path
          d="M 58 -122 L 66 135"
          stroke="#f59e0b"
          strokeWidth="1.8"
          opacity="0.35"
        />
      </g>

      {/* Carved cornice lintel stone */}
      <g transform={`translate(0, ${dropLintel}) rotate(${crack * 5})`}>
        <path
          d="M -168 -120 L -150 -178 L -88 -190 L 88 -190 L 150 -178 L 168 -120 Z"
          fill={`url(#${uid}-sr-stone)`}
          stroke="#0c0a09"
          strokeWidth="2.8"
        />
        {/* Recessed frieze molding */}
        <rect
          x="-126"
          y="-164"
          width="252"
          height="24"
          rx="3"
          fill="#292524"
          stroke="#1c1917"
          strokeWidth="2"
        />
        {[-90, -45, 0, 45, 90].map((cx, i) => (
          <path
            key={i}
            d={`M ${cx - 10} -152 L ${cx} -160 L ${cx + 10} -152 L ${cx} -144 Z`}
            fill="#57534e"
            opacity="0.65"
          />
        ))}
        <path
          d="M -88 -190 L 88 -190"
          stroke="#e7e5e4"
          strokeWidth="2.2"
          opacity="0.48"
        />
        <path
          d="M -12 -190 L 8 -155 L -10 -136 L 12 -120"
          fill="none"
          stroke="#f59e0b"
          strokeWidth={1.8 + crack * 2.8}
          opacity={0.25 + crack * 0.72}
        />
      </g>

      {/* Fallen rubble base */}
      <polygon points="-145,142 -118,124 -88,136 -98,148" fill="#44403c" stroke="#1c1917" strokeWidth="1.5" />
      <polygon points="95,144 128,122 152,138 134,148" fill="#44403c" stroke="#1c1917" strokeWidth="1.5" />

      {crack > 0.15 &&
        Array.from({ length: 10 }).map((_, i) => {
          const rx = -120 + random(`${uid}-srrx-${i}`) * 240;
          const ry = -85 + ((crack * 220 + i * 24) % 220);
          const sz = 7 + random(`${uid}-srrs-${i}`) * 12;
          return (
            <polygon
              key={i}
              points={`${rx},${ry} ${rx + sz},${ry + 4} ${rx + sz * 0.6},${ry + sz} ${rx - 3},${ry + sz * 0.7}`}
              fill="#57534e"
              stroke="#1c1917"
              strokeWidth="1.2"
              opacity={0.88}
            />
          );
        })}
    </g>
  );
};

/**
 * Luminous Deeds Scroll & Balance (75:13-15)
 * Illuminated parchment ledger suspended before a bronze-gold balance beam,
 * corner medallions, ruled margins, and glowing deeds strokes.
 */
export const DeedsLedgerProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId();
  const hover = Math.sin(t * 2.1) * 6;
  const sx = flip ? -scale : scale;

  return (
    <g
      transform={`translate(${x}, ${y + hover}) scale(${sx}, ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`${uid}-dl-parchment`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3" />
          <stop offset="50%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <radialGradient id={`${uid}-dl-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.52" />
          <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="0" cy="0" rx="195" ry="225" fill={`url(#${uid}-dl-aura)`} />

      {/* Ornate balance beam behind top of scroll */}
      <g opacity="0.82">
        <line x1="0" y1="-182" x2="0" y2="-135" stroke="#fbbf24" strokeWidth="4" />
        <path d="M -92 -162 Q 0 -176 92 -162" fill="none" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="0" cy="-170" r="7" fill="#fef3c7" stroke="#92400e" strokeWidth="2" />
        <line x1="-88" y1="-162" x2="-104" y2="-132" stroke="#fde68a" strokeWidth="1.6" />
        <line x1="-88" y1="-162" x2="-72" y2="-132" stroke="#fde68a" strokeWidth="1.6" />
        <line x1="88" y1="-162" x2="72" y2="-132" stroke="#fde68a" strokeWidth="1.6" />
        <line x1="88" y1="-162" x2="104" y2="-132" stroke="#fde68a" strokeWidth="1.6" />
      </g>

      {/* Scroll body */}
      <path
        d="M -102 -125 Q 0 -136 102 -125 L 95 125 Q 0 136 -95 125 Z"
        fill={`url(#${uid}-dl-parchment)`}
        stroke="#78350f"
        strokeWidth="3.2"
      />
      {/* Double ruled inner border */}
      <rect
        x="-84"
        y="-108"
        width="168"
        height="216"
        rx="4"
        fill="none"
        stroke="#92400e"
        strokeWidth="1.6"
        opacity="0.55"
      />

      {/* Corner illuminated medallions */}
      {[
        [-76, -100],
        [76, -100],
        [-76, 100],
        [76, 100],
      ].map(([mx, my], i) => (
        <circle key={i} cx={mx} cy={my} r="6.5" fill="#b45309" stroke="#fef3c7" strokeWidth="1.5" opacity="0.8" />
      ))}

      {/* Rolled top and bottom cylinders */}
      <rect x="-116" y="-140" width="232" height="24" rx="12" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
      <rect x="-112" y="116" width="224" height="24" rx="12" fill="#92400e" stroke="#451a03" strokeWidth="2.5" />
      <circle cx="-116" cy="-128" r="10" fill="#fbbf24" stroke="#451a03" strokeWidth="2" />
      <circle cx="116" cy="-128" r="10" fill="#fbbf24" stroke="#451a03" strokeWidth="2" />
      <circle cx="-112" cy="128" r="10" fill="#fbbf24" stroke="#451a03" strokeWidth="2" />
      <circle cx="112" cy="128" r="10" fill="#fbbf24" stroke="#451a03" strokeWidth="2" />

      <line
        x1="0"
        y1="-96"
        x2="0"
        y2="96"
        stroke="#92400e"
        strokeWidth="2"
        strokeDasharray="5 4"
        opacity="0.65"
      />

      {Array.from({ length: 6 }).map((_, i) => {
        const ly = -72 + i * 27;
        const wL = 44 + random(`${uid}-dlL-${i}`) * 24;
        const wR = 40 + random(`${uid}-dlR-${i}`) * 28;
        return (
          <g key={i}>
            <line
              x1={-14 - wL}
              y1={ly}
              x2={-14}
              y2={ly}
              stroke="#78350f"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.82"
            />
            <line
              x1={14}
              y1={ly}
              x2={14 + wR}
              y2={ly}
              stroke="#b45309"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
        );
      })}

      {/* Crimson wax seal at bottom center */}
      <circle cx="0" cy="102" r="11" fill="#991b1b" stroke="#450a0a" strokeWidth="1.8" />
      <circle cx="0" cy="102" r="6" fill="#dc2626" opacity="0.75" />
    </g>
  );
};

/**
 * Hijazi Terracotta Oil Lamp (75:16-19)
 * Warm chiaroscuro clay lamp with decorative incised bands and brass collar.
 */
export const CaveHiraLampProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId();
  const flicker = 1 + Math.sin(t * 9.5) * 0.08 + Math.cos(t * 14) * 0.04;
  const sx = flip ? -scale : scale;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`${uid}-chl-glow`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#f59e0b" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#78350f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-chl-clay`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="22" rx="38" ry="9" fill="#09090b" opacity="0.62" />
      <circle cx="8" cy="-16" r="96" fill={`url(#${uid}-chl-glow)`} />

      <path
        d="M -26 6 Q -28 22 0 22 Q 22 22 30 8 L 43 0 L 22 -4 Q 10 -14 -8 -12 Q -24 -10 -26 6 Z"
        fill={`url(#${uid}-chl-clay)`}
        stroke="#291205"
        strokeWidth="2"
      />
      {/* Incised clay band & brass wick collar */}
      <path d="M -20 6 Q 0 12 24 6" fill="none" stroke="#fef3c7" strokeWidth="1.2" opacity="0.35" />
      <ellipse cx="36" cy="-1" rx="6" ry="3" fill="#fbbf24" stroke="#78350f" strokeWidth="1.2" />
      <path
        d="M -22 2 Q -38 -10 -24 -16 Q -14 -18 -10 -10"
        fill="none"
        stroke="#78350f"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <g transform={`translate(36, -4) scale(${flicker})`}>
        <path d="M 0 2 Q -9 -11 0 -24 Q 9 -11 0 2 Z" fill="#f59e0b" />
        <path d="M 0 0 Q -4.5 -7.5 0 -16 Q 4.5 -7.5 0 0 Z" fill="#fef9c3" />
      </g>
    </g>
  );
};
