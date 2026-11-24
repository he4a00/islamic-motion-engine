import { interpolateColors, random } from "remotion";
import { GoodPalmTree } from "../props/goodPalmTree";
import { HangingLantern } from "../props/hangingLantern";
import { ClayJars } from "../props/clayJars";
import { FlameBrazier } from "../props/flameBrazier";
import { DesertVegetation } from "../props/desertVegetation";
import type { SceneSetComponent } from "./types";

const CloudPuff = ({
  x,
  y,
  scale = 1,
  fill,
  opacity = 0.3,
}: {
  x: number;
  y: number;
  scale?: number;
  fill: string;
  opacity?: number;
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <ellipse cx={0} cy={10} rx={104} ry={22} fill={fill} opacity={0.45} />
    <ellipse cx={-42} cy={0} rx={58} ry={24} fill={fill} opacity={0.85} />
    <ellipse cx={16} cy={-8} rx={72} ry={28} fill={fill} />
    <ellipse cx={64} cy={3} rx={46} ry={20} fill={fill} opacity={0.9} />
  </g>
);

const MakkanStoneHouse = ({
  x,
  y,
  w,
  h,
  fill,
  shade,
  hasAwning = false,
  hasUpperWindow = true,
  hasStairs = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  shade: string;
  hasAwning?: boolean;
  hasUpperWindow?: boolean;
  hasStairs?: boolean;
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={0} y={-h} width={w} height={h} fill={fill} stroke="#291d18" strokeWidth={1.6} />
    <rect x={w * 0.65} y={-h} width={w * 0.35} height={h} fill={shade} opacity={0.58} />
    {/* Stone masonry courses & vertical corner quoins */}
    {[0.2, 0.4, 0.6, 0.8].map((ry, i) => (
      <line
        key={i}
        x1={6}
        y1={-h * ry}
        x2={w - 6}
        y2={-h * ry}
        stroke="#291d18"
        strokeWidth={1.1}
        opacity={0.28}
      />
    ))}
    {/* Weathered plaster cracks */}
    <path
      d={`M${w * 0.22} ${-h * 0.72} L${w * 0.28} ${-h * 0.56} L${w * 0.24} ${-h * 0.44}`}
      fill="none"
      stroke="#291d18"
      strokeWidth={1.1}
      opacity={0.35}
    />
    {/* Parapet, crenelations & cedar roof beams (vigas) */}
    <rect x={-4} y={-h - 12} width={w + 8} height={13} fill={fill} stroke="#291d18" strokeWidth={1.3} />
    <rect x={4} y={-h - 20} width={w * 0.22} height={8} fill={shade} stroke="#291d18" strokeWidth={1.1} />
    <rect x={w * 0.74} y={-h - 20} width={w * 0.22} height={8} fill={shade} stroke="#291d18" strokeWidth={1.1} />
    {[0.14, 0.32, 0.5, 0.68, 0.86].map((rx, idx) => (
      <circle key={idx} cx={w * rx} cy={-h + 6} r={3.2} fill="#3e2723" stroke="#1c120e" strokeWidth={0.8} />
    ))}
    {/* Recessed upper shuttered window */}
    {hasUpperWindow && (
      <g>
        <rect x={w * 0.2} y={-h * 0.74} width={w * 0.18} height={w * 0.2} rx={2} fill="#1c120e" />
        <rect x={w * 0.22} y={-h * 0.72} width={w * 0.14} height={w * 0.16} rx={1.5} fill="#f59e0b" opacity={0.38} />
        <line x1={w * 0.29} y1={-h * 0.74} x2={w * 0.29} y2={-h * 0.54} stroke="#451a03" strokeWidth={1.4} />
      </g>
    )}
    {/* Arched doorway */}
    <path
      d={`M${w * 0.35} 0 L${w * 0.35} ${-h * 0.38} Q${w * 0.5} ${-h * 0.5} ${w * 0.65} ${-h * 0.38} L${w * 0.65} 0 Z`}
      fill="#1c120e"
    />
    {hasAwning && (
      <path
        d={`M${w * 0.14} ${-h * 0.52} L${w * 0.86} ${-h * 0.52} L${w * 0.92} ${-h * 0.41} L${w * 0.08} ${-h * 0.41} Z`}
        fill="#991b1b"
        stroke="#451a03"
        strokeWidth={1.2}
        opacity={0.9}
      />
    )}
    {hasStairs && (
      <path
        d={`M${w} -12 L${w + 26} 0 L${w} 0 Z`}
        fill={shade}
        stroke="#291d18"
        strokeWidth={1.2}
      />
    )}
  </g>
);

/**
 * 1. Hijazi Wealth Courtyard (19:77) — Warm golden-amber Makkan dusk,
 * sculpted basalt ridges, tiered mud-brick estate, palm grove, and detailed courtyard floor.
 */
export const HijaziWealthCourtyardSet: SceneSetComponent = ({
  pal,
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const wind = world.wind ?? 0.35;

  if (pass === "fg") {
    const sway = Math.sin(now * 1.4) * (4 + wind * 8);
    return (
      <g transform={layer(1.28)} pointerEvents="none">
        {/* Left foreground silhouetted palm fronds */}
        <g transform={`translate(-30, 210) rotate(${sway * 0.6})`} opacity={0.92}>
          <path d="M0 0 Q120 -35 230 20 Q135 5 0 26 Z" fill="#1c120e" />
          <path d="M-10 35 Q130 5 250 72 Q130 45 -10 56 Z" fill="#140c09" />
          <path d="M-20 75 Q110 52 210 112 Q105 82 -20 92 Z" fill="#1c120e" opacity={0.75} />
        </g>
        {/* Right foreground hanging brass oil lantern */}
        <g transform={`translate(885, -18)`}>
          <HangingLantern x={0} y={132} scale={1.12} t={now} pal={pal} />
        </g>
      </g>
    );
  }

  const skyTop = interpolateColors(0.5, [0, 1], ["#2e1065", "#451a03"]);
  const skyMid = "#b45309";
  const skyLow = "#fbbf24";

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="45%" stopColor={skyMid} />
          <stop offset="85%" stopColor={skyLow} />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <radialGradient id={`${uid}-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity={0.95} />
          <stop offset="38%" stopColor="#fbbf24" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78523f" />
          <stop offset="45%" stopColor="#5c3d2e" />
          <stop offset="100%" stopColor="#291d18" />
        </linearGradient>
      </defs>

      {/* Plane 1: Sky, Setting Sun & Diagonal Dusk God Rays */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-300} width={2900} height={1350} fill={`url(#${uid}-sky)`} />
        <circle cx={260} cy={430} r={255} fill={`url(#${uid}-sun)`} />
        <circle cx={260} cy={430} r={54} fill="#fef3c7" opacity={0.92} />
        {/* Subtle sunbeams radiating across the dusk sky */}
        {[-28, -10, 12, 32].map((ang, i) => (
          <path
            key={i}
            d={`M260 430 L${260 + Math.cos((ang * Math.PI) / 180) * 950} ${430 + Math.sin((ang * Math.PI) / 180) * 520} L${260 + Math.cos(((ang + 7) * Math.PI) / 180) * 950} ${430 + Math.sin(((ang + 7) * Math.PI) / 180) * 520} Z`}
            fill="#fef3c7"
            opacity={0.07}
          />
        ))}
        <CloudPuff x={120 + Math.sin(now * 0.08) * 30} y={240} scale={1.2} fill="#fed7aa" opacity={0.34} />
        <CloudPuff x={780 + Math.cos(now * 0.06) * 26} y={290} scale={1.05} fill="#fde68a" opacity={0.28} />
        <CloudPuff x={480 + Math.sin(now * 0.05) * 20} y={180} scale={0.9} fill="#fdba74" opacity={0.24} />
      </g>

      {/* Plane 2: Far Sculpted Makkan Basalt Ridges, Strata & Hillside Watchtowers */}
      <g transform={layer(0.2)}>
        <path
          d="M-900 720 L-480 510 L-160 610 L180 480 L540 590 L920 470 L1380 580 L2000 720 L2000 1200 L-900 1200 Z"
          fill="#451a03"
          opacity={0.78}
        />
        {/* Cliff strata & canyon crevices */}
        <path d="M180 480 L215 620 L150 675 M920 470 L885 610 L940 670" fill="none" stroke="#291d18" strokeWidth={3} opacity={0.45} />
        <path
          d="M-480 510 L-160 610 L180 480 L540 590 L920 470 L1380 580"
          fill="none"
          stroke="#fbbf24"
          strokeWidth={2.2}
          opacity={0.38}
        />
        {/* Distant hillside stone watchtower */}
        <path d="M620 620 L624 548 L664 548 L668 620 Z" fill="#3b1f10" stroke="#291d18" strokeWidth={1.5} />
        <rect x={620} y={540} width={48} height={9} fill="#451a03" />
        {/* Closer basalt massif */}
        <path
          d="M-900 745 L-320 605 L120 670 L480 570 L890 660 L1420 585 L2000 745 L2000 1200 L-900 1200 Z"
          fill="#5c341d"
          opacity={0.88}
        />
        <path d="M480 570 L520 680 L455 725" fill="none" stroke="#291d18" strokeWidth={2.5} opacity={0.38} />
      </g>

      {/* Plane 3: Mid-Far Makkan Estate Residences, Courtyard Arch Wall, Palms & Scrub */}
      <g transform={layer(0.45)}>
        {/* Connecting low courtyard stone wall with crenellations */}
        <rect x={-350} y={712} width={1780} height={48} fill="#6d4c3d" stroke="#291d18" strokeWidth={1.6} />
        {[-220, -100, 320, 440, 560, 680].map((wx, i) => (
          <rect key={i} x={wx} y={702} width={34} height={12} fill="#78523f" stroke="#291d18" strokeWidth={1.2} />
        ))}
        <MakkanStoneHouse x={-260} y={760} w={175} h={175} fill="#8b624b" shade="#5c4033" hasAwning hasStairs />
        <MakkanStoneHouse x={-40} y={756} w={155} h={150} fill="#9c7258" shade="#6d4c3d" />
        <MakkanStoneHouse x={820} y={758} w={180} h={185} fill="#8b624b" shade="#5c4033" hasAwning hasStairs />
        <MakkanStoneHouse x={1050} y={762} w={165} h={155} fill="#78523f" shade="#4a3228" />
        <GoodPalmTree x={220} y={760} scale={0.68} pal={pal} t={now} />
        <GoodPalmTree x={755} y={762} scale={0.64} pal={pal} t={now} />
        <ClayJars x={135} y={762} scale={0.72} t={now} pal={pal} />
        <DesertVegetation x={390} y={758} scale={0.7} t={now} pal={pal} />
        <DesertVegetation x={650} y={760} scale={0.65} t={now + 1} pal={pal} />
      </g>

      {/* Plane 4: Bespoke Perspective-Converging Courtyard Floor & Stone Colonnade */}
      <g transform={layer(0.85)}>
        <rect x={-900} y={745} width={2900} height={680} fill={`url(#${uid}-floor)`} />
        {/* Stone colonnade pillars framing the courtyard */}
        {[-120, 960].map((px, i) => (
          <g key={i} transform={`translate(${px}, 745)`}>
            <rect x={-28} y={-320} width={56} height={320} fill="#78523f" stroke="#291d18" strokeWidth={2} />
            <rect x={4} y={-320} width={24} height={320} fill="#4a3228" opacity={0.55} />
            <rect x={-36} y={-338} width={72} height={22} fill="#9c7258" stroke="#291d18" strokeWidth={2} />
            <rect x={-34} y={-14} width={68} height={18} fill="#5c4033" stroke="#291d18" strokeWidth={2} />
          </g>
        ))}
        {/* Perspective paving lines */}
        {[-600, -340, -120, 120, 340, 540, 740, 960, 1200, 1480].map((gx, i) => (
          <line
            key={i}
            x1={540 + (gx - 540) * 0.44}
            y1={745}
            x2={gx}
            y2={1320}
            stroke="#291d18"
            strokeWidth={2}
            opacity={0.42}
          />
        ))}
        {[785, 845, 925, 1030].map((gy, j) => (
          <line
            key={j}
            x1={-900}
            y1={gy}
            x2={2000}
            y2={gy}
            stroke="#291d18"
            strokeWidth={1.8}
            opacity={0.35}
          />
        ))}
        {/* Weathered stone slab cracks & sand drifts */}
        <path d="M120 820 L175 845 L155 872 M910 810 L860 842 L885 875" fill="none" stroke="#291d18" strokeWidth={1.6} opacity={0.42} />
        {/* Woven crimson-gold Makkan courtyard rug */}
        <path
          d="M270 818 L810 818 L875 918 L205 918 Z"
          fill="#7f1d1d"
          stroke="#fbbf24"
          strokeWidth={2.5}
          opacity={0.86}
        />
        <path
          d="M295 828 L785 828 L840 906 L240 906 Z"
          fill="none"
          stroke="#fde68a"
          strokeWidth={1.4}
          strokeDasharray="8 6"
          opacity={0.65}
        />
      </g>

      {/* Plane 5: Floating Golden Dust Motes */}
      <g transform={layer(0.95)} pointerEvents="none">
        {Array.from({ length: 18 }).map((_, i) => {
          const mx = -200 + ((random(i * 11 + 3) * 1550 + now * 26) % 1650);
          const my = 320 + random(i * 17 + 7) * 520 + Math.sin(now * 1.5 + i) * 14;
          return (
            <circle
              key={i}
              cx={mx}
              cy={my}
              r={1.6 + (i % 2)}
              fill="#fef08a"
              opacity={0.32 + (i % 3) * 0.12}
            />
          );
        })}
      </g>
    </g>
  );
};
HijaziWealthCourtyardSet.hasForeground = true;

/**
 * 2. Unseen Celestial Ledger (19:78-79) — Deep indigo/violet cosmic void
 * with luminous celestial veils, constellation arcs, twin horizon pillars, and crimson judgment shift.
 */
export const UnseenCelestialLedgerSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const danger = world.fire ?? 0;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)} pointerEvents="none">
        <path
          d={`M-200 ${180 + Math.sin(now * 0.7) * 16} Q180 120 420 260 L-200 320 Z`}
          fill={danger > 0.35 ? "#450a0a" : "#0f172a"}
          opacity={0.5}
        />
        <path
          d={`M1280 ${210 + Math.cos(now * 0.6) * 16} Q920 140 680 280 L1280 340 Z`}
          fill={danger > 0.35 ? "#450a0a" : "#0f172a"}
          opacity={0.5}
        />
        {Array.from({ length: 12 }).map((_, i) => {
          const mx = 60 + random(i * 23 + 9) * 960;
          const my = 200 + ((random(i * 19 + 4) * 1100 - now * 38) % 1100);
          return (
            <circle
              key={i}
              cx={mx}
              cy={my < 0 ? my + 1100 : my}
              r={2 + (i % 2)}
              fill={danger > 0.35 ? "#fbbf24" : "#93c5fd"}
              opacity={0.48}
            />
          );
        })}
      </g>
    );
  }

  const skyTop = interpolateColors(danger, [0, 1], ["#090d26", "#1e070a"]);
  const skyMid = interpolateColors(danger, [0, 1], ["#1e1b4b", "#450a0a"]);
  const skyLow = interpolateColors(danger, [0, 1], ["#312e81", "#7c2d12"]);

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-csky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="55%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyLow} />
        </linearGradient>
        <radialGradient id={`${uid}-nebula`} cx="50%" cy="42%" r="48%">
          <stop offset="0%" stopColor={danger > 0.35 ? "#f59e0b" : "#6366f1"} stopOpacity={0.38} />
          <stop offset="60%" stopColor={danger > 0.35 ? "#991b1b" : "#3730a3"} stopOpacity={0.16} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Plane 1: Deep Celestial Sky, Starfield & Sweeping Nebula Veils */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-300} width={2900} height={1450} fill={`url(#${uid}-csky)`} />
        <ellipse cx={540} cy={460} rx={580} ry={420} fill={`url(#${uid}-nebula)`} />
        {/* Luminous Veil Curtains of the Unseen */}
        <path
          d="M-300 260 Q140 160 540 240 T1380 200 L1380 420 Q920 350 540 410 T-300 380 Z"
          fill={danger > 0.35 ? "#b91c1c" : "#4338ca"}
          opacity={0.18}
        />
        <path
          d="M-300 390 Q240 310 540 370 T1380 330 L1380 510 Q900 460 540 500 T-300 480 Z"
          fill={danger > 0.35 ? "#d97706" : "#6366f1"}
          opacity={0.12}
        />
        {Array.from({ length: 48 }).map((_, i) => {
          const sx = -260 + random(i * 13 + 1) * 1600;
          const sy = -100 + random(i * 29 + 3) * 900;
          const tw = 0.35 + 0.55 * Math.abs(Math.sin(now * 2.2 + i));
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={1.2 + (i % 3) * 0.7}
              fill={i % 5 === 0 ? "#fde68a" : "#e0e7ff"}
              opacity={tw}
            />
          );
        })}
      </g>

      {/* Plane 2: Towering Celestial Veil & Horizon Arcs */}
      <g transform={layer(0.22)}>
        <path
          d="M-900 840 Q540 620 2000 840 L2000 1250 L-900 1250 Z"
          fill="#0f172a"
          opacity={0.74}
        />
        <path
          d="M-900 840 Q540 620 2000 840"
          fill="none"
          stroke={danger > 0.35 ? "#f59e0b" : "#818cf8"}
          strokeWidth={2.5}
          opacity={0.5}
        />
      </g>

      {/* Plane 3: Rotating Golden Astrolabe Rings & Twin Threshold Pillars */}
      <g transform={layer(0.48)}>
        <g opacity={0.48}>
          <g transform={`translate(540, 480) rotate(${now * 6})`}>
            <ellipse cx={0} cy={0} rx={380} ry={132} fill="none" stroke="#fbbf24" strokeWidth={1.8} strokeDasharray="10 8" />
            <ellipse cx={0} cy={0} rx={340} ry={116} fill="none" stroke="#fde68a" strokeWidth={0.9} opacity={0.5} />
          </g>
          <g transform={`translate(540, 480) rotate(${-now * 4 - 22})`}>
            <ellipse cx={0} cy={0} rx={295} ry={102} fill="none" stroke="#93c5fd" strokeWidth={1.4} />
          </g>
        </g>
        {/* Twin monumental celestial threshold pillars framing the sides */}
        {[110, 970].map((px, i) => (
          <g key={i} opacity={0.45}>
            <rect x={px - 22} y={140} width={44} height={700} fill={danger > 0.35 ? "#450a0a" : "#1e1b4b"} stroke={danger > 0.35 ? "#f59e0b" : "#818cf8"} strokeWidth={1.4} />
            <line x1={px} y1={160} x2={px} y2={820} stroke="#fde68a" strokeWidth={1.2} strokeDasharray="14 10" opacity={0.55} />
          </g>
        ))}
      </g>

      {/* Plane 4: Obsidian Chasm Floor Far Below */}
      <g transform={layer(0.85)}>
        <rect x={-900} y={820} width={2900} height={600} fill="#090d16" />
        {[-450, -180, 90, 360, 540, 720, 990, 1260].map((gx, i) => (
          <line
            key={i}
            x1={540 + (gx - 540) * 0.35}
            y1={820}
            x2={gx}
            y2={1320}
            stroke={danger > 0.35 ? "#dc2626" : "#4f46e5"}
            strokeWidth={1.5}
            opacity={0.34}
          />
        ))}
      </g>
    </g>
  );
};
UnseenCelestialLedgerSet.hasForeground = true;

/**
 * 3. Solitary Reckoning Plain (19:80) — Tiered barren mountain massifs,
 * scattered shattered relics, cracked ash floor, and long solitary shadows.
 */
export const SolitaryReckoningPlainSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass,
}) => {
  if (pass === "fg") {
    return (
      <g transform={layer(1.28)} pointerEvents="none">
        <path d="M-120 1120 L40 980 L190 1050 L270 1120 Z" fill="#0f172a" opacity={0.85} />
        <path d="M840 1120 L950 1010 L1140 970 L1240 1120 Z" fill="#0f172a" opacity={0.85} />
        {Array.from({ length: 14 }).map((_, i) => {
          const ax = -150 + ((random(i * 17 + 2) * 1400 + now * 85) % 1450);
          const ay = 380 + random(i * 23 + 5) * 620;
          return (
            <line
              key={i}
              x1={ax}
              y1={ay}
              x2={ax + 28}
              y2={ay + 4}
              stroke="#cbd5e1"
              strokeWidth={1.5}
              opacity={0.3}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-ashsky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="45%" stopColor="#1e293b" />
          <stop offset="85%" stopColor="#475569" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`${uid}-ashfloor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="45%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Plane 1: Stark Overcast Twilight Sky */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-300} width={2900} height={1350} fill={`url(#${uid}-ashsky)`} />
        <CloudPuff x={240 + Math.sin(now * 0.08) * 35} y={240} scale={1.3} fill="#94a3b8" opacity={0.22} />
        <CloudPuff x={820 + Math.cos(now * 0.06) * 28} y={310} scale={1.15} fill="#cbd5e1" opacity={0.18} />
        <CloudPuff x={520 + Math.sin(now * 0.05) * 22} y={175} scale={0.95} fill="#64748b" opacity={0.2} />
      </g>

      {/* Plane 2: Tiered Barren Crags with Rim Light & Valley Mist */}
      <g transform={layer(0.2)}>
        <path
          d="M-900 730 L-420 510 L-120 620 L260 490 L640 625 L1040 480 L1480 595 L2000 730 L2000 1200 L-900 1200 Z"
          fill="#1e293b"
          opacity={0.82}
        />
        <path
          d="M-420 510 L-120 620 L260 490 L640 625 L1040 480 L1480 595"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth={1.8}
          opacity={0.28}
        />
        <path
          d="M-900 745 L-280 615 L140 680 L510 585 L890 670 L1400 605 L2000 745 L2000 1200 L-900 1200 Z"
          fill="#283548"
          opacity={0.88}
        />
        <rect x={-900} y={710} width={2900} height={45} fill="#94a3b8" opacity={0.14} />
      </g>

      {/* Plane 3: Shattered Relics, Crumbled Pillars & Ghostly Vanished Chests */}
      <g transform={layer(0.46)} opacity={0.34 + Math.sin(now * 1.8) * 0.06}>
        <path d="M135 745 L145 645 L168 658 L182 632 L196 745 Z" fill="#475569" stroke="#94a3b8" strokeWidth={1.2} />
        <path d="M210 745 L214 708 Q242 694 270 708 L266 745 Z" fill="#334155" stroke="#94a3b8" strokeWidth={1.2} strokeDasharray="5 4" />
        {/* Half-buried broken wheel */}
        <circle cx={340} cy={746} r={22} fill="none" stroke="#64748b" strokeWidth={3} strokeDasharray="6 4" />
        <path d="M845 745 L855 628 L882 642 L898 618 L912 745 Z" fill="#475569" stroke="#94a3b8" strokeWidth={1.2} />
        <path d="M775 745 L780 712 Q805 700 830 712 L826 745 Z" fill="#334155" stroke="#94a3b8" strokeWidth={1.2} strokeDasharray="5 4" />
      </g>

      {/* Plane 4: Vast Cracked Slate-and-Ash Plain & Solitary Cast Shadow */}
      <g transform={layer(0.85)}>
        <rect x={-900} y={745} width={2900} height={680} fill={`url(#${uid}-ashfloor)`} />
        {[-520, -240, 20, 280, 540, 800, 1060, 1340].map((gx, i) => (
          <line
            key={i}
            x1={540 + (gx - 540) * 0.38}
            y1={745}
            x2={gx}
            y2={1320}
            stroke="#0f172a"
            strokeWidth={2}
            opacity={0.45}
          />
        ))}
        {/* Cracked earth fissures */}
        <path
          d="M190 825 L310 858 L275 912 M790 838 L685 882 L735 942 M460 885 L525 925 L495 965"
          fill="none"
          stroke="#0f172a"
          strokeWidth={2.2}
          opacity={0.58}
        />
        {/* Scattered basalt stones */}
        {[160, 295, 670, 845, 920].map((sx, i) => (
          <ellipse key={i} cx={sx} cy={815 + (i % 3) * 28} rx={7 + (i % 3) * 3} ry={3.5} fill="#1e293b" opacity={0.65} />
        ))}
      </g>
    </g>
  );
};
SolitaryReckoningPlainSet.hasForeground = true;

/**
 * 4. Torchlit Idol Sanctuary (19:81) — Monumental pre-Islamic Makkan stone temple
 * with masonry courses, recessed idol alcoves, wall torch sconces, banners, and flickering braziers.
 */
export const IdolSanctuarySet: SceneSetComponent = ({
  pal,
  now,
  uid,
  layer,
  pass,
}) => {
  const flicker = 0.8 + 0.2 * Math.sin(now * 6.5);

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)} pointerEvents="none">
        <path d="M-120 -120 L140 -120 L105 1120 L-120 1120 Z" fill="#090504" opacity={0.78} />
        <path d="M940 -120 L1200 -120 L1200 1120 L975 1120 Z" fill="#090504" opacity={0.78} />
        {Array.from({ length: 14 }).map((_, i) => {
          const ex = 80 + random(i * 19 + 7) * 920 + Math.sin(now * 2 + i) * 16;
          const ey = 1100 - ((now * 90 + random(i * 13 + 3) * 900) % 950);
          return (
            <circle
              key={i}
              cx={ex}
              cy={ey}
              r={2 + (i % 2)}
              fill={i % 2 === 0 ? "#fbbf24" : "#ef4444"}
              opacity={0.52}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-idsky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0c0a09" />
          <stop offset="50%" stopColor="#291512" />
          <stop offset="100%" stopColor="#5c1d12" />
        </linearGradient>
        <linearGradient id={`${uid}-idfloor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="50%" stopColor="#1c1917" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <radialGradient id={`${uid}-torchglow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.35 * flicker} />
          <stop offset="55%" stopColor="#ea580c" stopOpacity={0.14 * flicker} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Plane 1: Smoky Nocturnal Sky */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-300} width={2900} height={1350} fill={`url(#${uid}-idsky)`} />
      </g>

      {/* Plane 2: Monumental Stone Sanctuary Wall, Masonry, Recessed Niches & Fluted Columns */}
      <g transform={layer(0.24)}>
        <rect x={-400} y={240} width={1880} height={540} fill="#18100e" opacity={0.92} />
        {/* Horizontal stone block masonry courses */}
        {[310, 380, 450, 520, 590, 660].map((my, i) => (
          <line key={i} x1={-400} y1={my} x2={1480} y2={my} stroke="#0c0a09" strokeWidth={1.6} opacity={0.55} />
        ))}
        {/* Recessed arched stone alcoves behind the 3 idols */}
        {[350, 540, 730].map((ax, i) => (
          <path
            key={i}
            d={`M${ax - 62} 755 L${ax - 62} 440 Q${ax} 375 ${ax + 62} 440 L${ax + 62} 755 Z`}
            fill="#0c0a09"
            stroke="#3f2a22"
            strokeWidth={2}
            opacity={0.78}
          />
        ))}
        {/* Upper stone architrave beam */}
        <rect x={-400} y={210} width={1880} height={44} fill="#291d18" stroke="#0c0a09" strokeWidth={2} />
        <line x1={-400} y1={254} x2={1480} y2={254} stroke="#78350f" strokeWidth={2} opacity={0.35} />
        {[-120, 180, 445, 635, 900, 1200].map((cx, i) => (
          <g key={i}>
            <rect x={cx - 28} y={254} width={56} height={506} fill="#291d18" stroke="#0c0a09" strokeWidth={2} />
            <rect x={cx + 4} y={254} width={24} height={506} fill="#140d0b" opacity={0.62} />
            <line x1={cx - 12} y1={264} x2={cx - 12} y2={748} stroke="#44403c" strokeWidth={2} opacity={0.35} />
            <path d={`M${cx - 38} 254 L${cx + 38} 254 L${cx + 32} 280 L${cx - 32} 280 Z`} fill="#3f2a22" stroke="#0c0a09" strokeWidth={1.8} />
            <path d={`M${cx - 36} 735 L${cx + 36} 735 L${cx + 42} 760 L${cx - 42} 760 Z`} fill="#3f2a22" stroke="#0c0a09" strokeWidth={1.8} />
          </g>
        ))}
        {/* Wall-mounted torch sconces with radial warm glow */}
        {[260, 820].map((tx, i) => (
          <g key={i} transform={`translate(${tx}, 410)`}>
            <circle cx={0} cy={-16} r={95} fill={`url(#${uid}-torchglow)`} />
            <path d="M-6 26 L6 26 L4 -6 L-4 -6 Z" fill="#44403c" stroke="#0c0a09" strokeWidth={1.4} />
            <path d="M0 -6 Q-10 -22 0 -36 Q10 -22 0 -6 Z" fill="#f59e0b" opacity={0.9 * flicker} />
            <path d="M0 -8 Q-5 -18 0 -28 Q5 -18 0 -8 Z" fill="#fef08a" opacity={0.95} />
          </g>
        ))}
      </g>

      {/* Plane 3: Draped Sanctuary Banners & Flickering Bronze Braziers */}
      <g transform={layer(0.5)}>
        {[265, 815].map((bx, i) => (
          <path
            key={i}
            d={`M${bx - 22} 260 L${bx + 22} 260 L${bx + 22} 395 L${bx} 375 L${bx - 22} 395 Z`}
            fill="#7f1d1d"
            stroke="#b45309"
            strokeWidth={1.5}
            opacity={0.75}
          />
        ))}
        <FlameBrazier x={210} y={762} scale={0.95} t={now} pal={pal} />
        <FlameBrazier x={870} y={762} scale={0.95} t={now + 1.2} pal={pal} />
      </g>

      {/* Plane 4: Basalt Sanctuary Floor, Stepped Altar & Flagstone Cracks */}
      <g transform={layer(0.85)}>
        <rect x={-900} y={745} width={2900} height={680} fill={`url(#${uid}-idfloor)`} />
        <path
          d="M220 795 L860 795 L910 835 L170 835 Z"
          fill="#292524"
          stroke="#0c0a09"
          strokeWidth={2.5}
        />
        {[-520, -240, 20, 280, 540, 800, 1060, 1340].map((gx, i) => (
          <line
            key={i}
            x1={540 + (gx - 540) * 0.42}
            y1={745}
            x2={gx}
            y2={1320}
            stroke="#09090b"
            strokeWidth={2}
            opacity={0.5}
          />
        ))}
        <path d="M180 865 L240 890 L210 925 M820 855 L765 895 L790 930" fill="none" stroke="#09090b" strokeWidth={1.8} opacity={0.55} />
      </g>
    </g>
  );
};
IdolSanctuarySet.hasForeground = true;
