import { random } from "remotion";
import type { SceneSetComponent } from "./types";

/**
 * 1. Scene 1: The Overwhelming Calamity (79:34)
 * Color Arc: Deep cosmic slate & blinding white.
 * Vast fractured sky above a flat endless horizon of dark basalt (bottom 15%).
 * Volumetric light wall, blurred tectonic lightning cracks, sculpted billowing storm clouds,
 * and suspended basalt splinters.
 */
export const NaziatTammahCalamitySet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.2;
  const ruin = world.ruin ?? 0.0;
  const wind = world.wind ?? 0.3;
  const lowHorizon = Math.max(horizon + 75, 915);

  if (pass === "fg") {
    const tremor = ruin > 0.35 && ruin < 0.85 ? Math.sin(now * 28) * 3.5 * ruin : 0;
    return (
      <g transform={layer(1.3)}>
        <defs>
          <filter id={`${uid}-nt1-fg-blur`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
          </filter>
        </defs>
        {/* Sculpted basalt foreground cliffs */}
        <path
          d={`M -900 1350 L -900 ${790 + tremor} C -520 ${815 + tremor} -240 ${840 + tremor} -120 ${865 + tremor} L 25 ${918 + tremor} L 135 ${1005 + tremor} L 195 1350 Z`}
          fill="#05070c"
          stroke="#cbd5e1"
          strokeWidth={1.8}
          strokeOpacity={0.22 + glow * 0.4}
        />
        <path
          d={`M -160 ${860 + tremor} L 25 ${918 + tremor} L -45 ${985 + tremor} Z`}
          fill="#111827"
          opacity={0.78}
        />
        <path
          d={`M 2000 1350 L 2000 ${780 - tremor} C 1600 ${805 - tremor} 1320 ${835 - tremor} 1200 ${860 - tremor} L 1055 ${912 - tremor} L 945 ${1000 - tremor} L 890 1350 Z`}
          fill="#05070c"
          stroke="#cbd5e1"
          strokeWidth={1.8}
          strokeOpacity={0.22 + glow * 0.4}
        />
        {/* Suspended foreground basalt splinters & glowing embers */}
        {Array.from({ length: 18 }).map((_, i) => {
          const sx = (random(`nt-fg-s-${i}`) - 0.1) * 1280;
          const baseY = 200 + random(`nt-fg-y-${i}`) * 700;
          const lift = ruin * (40 + random(`nt-fg-l-${i}`) * 110);
          const freezeOsc = ruin > 0.7 ? Math.sin(now * 0.4 + i) * 2 : Math.sin(now * 3.2 + i) * 9;
          const sz = 7 + random(`nt-fg-sz-${i}`) * 16;
          return (
            <g key={`fg-debris-${i}`} opacity={0.45 + ruin * 0.55}>
              <polygon
                points={`${sx},${baseY - lift + freezeOsc} ${sx + sz},${baseY - lift + sz * 0.45 + freezeOsc} ${sx + sz * 0.3},${baseY - lift + sz * 1.15 + freezeOsc}`}
                fill="#0a0e17"
                stroke="#f8fafc"
                strokeWidth={1.1}
                strokeOpacity={0.35 + glow * 0.55}
              />
              {i % 3 === 0 && (
                <circle
                  cx={sx + sz * 0.5}
                  cy={baseY - lift + freezeOsc - 12}
                  r={2.8}
                  fill="#ffffff"
                  filter={`url(#${uid}-nt1-fg-blur)`}
                  opacity={0.5 + glow * 0.5}
                />
              )}
            </g>
          );
        })}
      </g>
    );
  }

  const riftHalfW = 4 + glow * 230 + ruin * 115;
  const flashOpacity = Math.min(0.95, Math.max(0, (glow - 0.55) * 1.65));

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-nt1-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#04060c" />
          <stop offset="45%" stopColor="#0f172a" />
          <stop offset="82%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`${uid}-nt1-rift`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0" />
          <stop offset="25%" stopColor="#e2e8f0" stopOpacity={0.45 + glow * 0.45} />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="75%" stopColor="#e2e8f0" stopOpacity={0.45 + glow * 0.45} />
          <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${uid}-nt1-shock`} cx="50%" cy="44%" r="58%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95 * glow} />
          <stop offset="38%" stopColor="#e2e8f0" stopOpacity={0.55 * glow} />
          <stop offset="75%" stopColor="#475569" stopOpacity={0.2 * glow} />
          <stop offset="100%" stopColor="#05070d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-nt1-cloud`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#090d16" stopOpacity="0.92" />
          <stop offset="65%" stopColor="#1e293b" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#334155" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-nt1-basalt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="35%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#030509" />
        </linearGradient>
        <filter id={`${uid}-nt1-glow`} x="-35%" y="-35%" width="170%" height="170%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
        </filter>
      </defs>

      {/* Plane 1: Deep Cosmic Slate Sky & Volumetric Vertical Wall of Light (0.08) */}
      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1450" fill={`url(#${uid}-nt1-sky)`} />
        <ellipse
          cx="540"
          cy={lowHorizon - 420}
          rx={420 + glow * 450}
          ry={580}
          fill={`url(#${uid}-nt1-shock)`}
          filter={`url(#${uid}-nt1-glow)`}
        />

        {/* Hairline pale sky cracks with soft volumetric bloom */}
        {[
          "M 540 -220 L 518 80 L 558 290 L 528 560 L 545 860",
          "M 518 80 L 402 195 L 325 315",
          "M 558 290 L 685 410 L 795 525",
          "M 528 560 L 380 675 L 285 795",
        ].map((d, i) => (
          <g key={`nt1-crack-${i}`}>
            <path
              d={d}
              fill="none"
              stroke="#ffffff"
              strokeWidth={i === 0 ? 10 + glow * 16 : 6 + glow * 8}
              filter={`url(#${uid}-nt1-glow)`}
              opacity={0.3 + glow * 0.45}
            />
            <path
              d={d}
              fill="none"
              stroke="#f8fafc"
              strokeWidth={i === 0 ? 2.5 + glow * 7 : 1.4 + glow * 3}
              strokeLinecap="round"
              opacity={0.45 + glow * 0.55}
            />
          </g>
        ))}

        {/* Blinding vertical wall of light tearing the sky open */}
        <rect
          x={540 - riftHalfW}
          y="-250"
          width={riftHalfW * 2}
          height="1350"
          fill={`url(#${uid}-nt1-rift)`}
        />
      </g>

      {/* Plane 2: Volumetric Tectonic Storm Cloud Massifs Splitting Apart (0.20) */}
      <g transform={layer(0.2)}>
        {[-1, 1].map((side) => {
          const splitShift = side * (35 + glow * 165 + ruin * 110);
          const sway = Math.sin(now * (0.25 + wind * 0.2) + side) * 12;
          const edgeX = side === -1 ? 430 + splitShift + sway : 650 + splitShift + sway;
          const farX = side === -1 ? -900 : 2000;
          return (
            <g key={`nt1-massif-${side}`} opacity={0.92 - flashOpacity * 0.28}>
              <path
                d={`M ${farX} -250 L ${edgeX - side * 70} -250 C ${edgeX + side * 40} 20 ${edgeX - side * 85} 180 ${edgeX + side * 15} 340 C ${edgeX - side * 60} 510 ${edgeX + side * 35} 680 ${edgeX - side * 45} 870 L ${farX} 870 Z`}
                fill="#0b1120"
              />
              {/* Volumetric cloud puffs along the torn edge */}
              {[60, 220, 390, 560, 730].map((cy, ci) => (
                <ellipse
                  key={`nt1-puff-${side}-${ci}`}
                  cx={edgeX - side * (95 + (ci % 2) * 55)}
                  cy={cy}
                  rx={165}
                  ry={115}
                  fill={`url(#${uid}-nt1-cloud)`}
                />
              ))}
              <path
                d={`M ${edgeX - side * 70} -250 C ${edgeX + side * 40} 20 ${edgeX - side * 85} 180 ${edgeX + side * 15} 340 C ${edgeX - side * 60} 510 ${edgeX + side * 35} 680 ${edgeX - side * 45} 870`}
                fill="none"
                stroke="#f8fafc"
                strokeWidth={3.5}
                filter={`url(#${uid}-nt1-glow)`}
                opacity={0.35 + glow * 0.55}
              />
            </g>
          );
        })}
      </g>

      {/* Plane 3: Distant Sculpted Dark Basalt Ridges (0.42) */}
      <g transform={layer(0.42)}>
        <path
          d={`M -900 ${lowHorizon + 30} C -620 ${lowHorizon - 65} -340 ${lowHorizon - 25} -120 ${lowHorizon - 48} C 80 ${lowHorizon - 70} 260 ${lowHorizon - 18} 420 ${lowHorizon - 26} C 600 ${lowHorizon - 62} 840 ${lowHorizon - 16} 1060 ${lowHorizon - 42} C 1320 ${lowHorizon - 75} 1650 ${lowHorizon - 20} 2000 ${lowHorizon + 30} Z`}
          fill="#0c1322"
          stroke="#94a3b8"
          strokeWidth={1.8}
          strokeOpacity={0.3 + glow * 0.4}
        />
      </g>

      {/* Plane 4: Endless Flat Dark Basalt Plain with Glowing Fissures (0.85) */}
      <g transform={layer(0.85)}>
        <rect x="-900" y={lowHorizon} width="2900" height="480" fill={`url(#${uid}-nt1-basalt)`} />
        <line
          x1="-900"
          y1={lowHorizon}
          x2="2000"
          y2={lowHorizon}
          stroke="#e2e8f0"
          strokeWidth={2.2}
          opacity={0.3 + glow * 0.55}
        />
        {[-520, -210, 90, 410, 740, 1080, 1420].map((bx, i) => (
          <path
            key={`nt1-fissure-${i}`}
            d={`M ${540 + (bx - 540) * 0.4} ${lowHorizon + 4} L ${bx} ${lowHorizon + 160} L ${bx + (i % 2 === 0 ? 45 : -45)} ${lowHorizon + 340}`}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth={2}
            opacity={0.22 + ruin * 0.42}
          />
        ))}
      </g>

      {/* Plane 5: Mid-air Cosmic Dust & Frozen Embers (1.10) */}
      <g transform={layer(1.1)}>
        {Array.from({ length: 28 }).map((_, i) => {
          const px = (random(`nt1-px-${i}`) - 0.1) * 1280;
          const py = 120 + random(`nt1-py-${i}`) * 780;
          const drift = ruin > 0.7 ? Math.sin(now * 0.3 + i) * 1.5 : ((now * 55 + i * 29) % 180);
          const r = 1.6 + random(`nt1-pr-${i}`) * 3.8;
          return (
            <circle
              key={`nt1-dust-${i}`}
              cx={px + (px < 540 ? -drift * 0.4 : drift * 0.4)}
              cy={py - drift * 0.35}
              r={r}
              fill={i % 3 === 0 ? "#ffffff" : "#cbd5e1"}
              opacity={0.25 + glow * 0.65}
            />
          );
        })}
        <rect
          x="-900"
          y="-250"
          width="2900"
          height="1650"
          fill="#ffffff"
          opacity={flashOpacity * 0.42}
        />
      </g>
    </g>
  );
};

/**
 * 2. Scene 2: The Day of Remembrance (79:35)
 * Color Arc: Muted gold & ash.
 * Desolate mist-covered plain with weathered distant ruins, volumetric mist layers,
 * and glowing faceted memory shards orbiting the lone human figure.
 */
export const NaziatTammahRemembranceSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.5;
  const creation = world.creation ?? 0.4;
  const ruin = world.ruin ?? 0.0;
  const wind = world.wind ?? 0.4;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        <path
          d="M -900 1350 L -900 845 Q -240 875 -30 945 Q 80 995 155 1350 Z"
          fill="#0b0c10"
        />
        <path
          d="M 2000 1350 L 2000 835 Q 1320 870 1110 940 Q 995 995 925 1350 Z"
          fill="#0b0c10"
        />
        {Array.from({ length: 20 }).map((_, i) => {
          const ax = (random(`nt2-fg-x-${i}`) - 0.1) * 1280;
          const speed = 28 + random(`nt2-fg-sp-${i}`) * 45;
          const ay = 1040 - ((now * speed + random(`nt2-fg-y-${i}`) * 900) % 920);
          const sway = Math.sin(now * (1.2 + wind) + i) * 18;
          return (
            <ellipse
              key={`nt2-fg-ash-${i}`}
              cx={ax + sway}
              cy={ay}
              rx={3 + (i % 3)}
              ry={1.5 + (i % 2)}
              fill={i % 4 === 0 ? "#d4af37" : "#9ca3af"}
              opacity={0.28 + ruin * 0.52}
            />
          );
        })}
      </g>
    );
  }

  const shardCount = 8;
  const shardOpacity = Math.max(0, Math.min(1, creation * (1 - ruin * 0.85)));
  const shardPolygons = [
    "-32,-58 18,-66 44,-14 22,54 -28,48 -46,-12",
    "-24,-62 34,-48 40,12 10,60 -36,38 -40,-20",
    "-38,-46 20,-64 46,-2 14,58 -32,42 -42,-16",
    "-20,-60 38,-52 36,18 6,62 -38,34 -34,-26",
  ];

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-nt2-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#161922" />
          <stop offset="48%" stopColor="#333842" />
          <stop offset="84%" stopColor="#6b685f" />
          <stop offset="100%" stopColor="#b89f68" />
        </linearGradient>
        <radialGradient id={`${uid}-nt2-gold`} cx="50%" cy="62%" r="52%">
          <stop offset="0%" stopColor="#e5c158" stopOpacity={0.38 * glow} />
          <stop offset="60%" stopColor="#78716c" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1f242d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-nt2-plain`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4b4e54" />
          <stop offset="35%" stopColor="#2c2e33" />
          <stop offset="100%" stopColor="#121317" />
        </linearGradient>
        <linearGradient id={`${uid}-nt2-shard`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.72" />
          <stop offset="50%" stopColor="#d4af37" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#334155" stopOpacity="0.14" />
        </linearGradient>
        <filter id={`${uid}-nt2-blur`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
        </filter>
      </defs>

      {/* Plane 1: Ash-Gray Sky & Muted Gold Horizon Glow (0.09) */}
      <g transform={layer(0.09)}>
        <rect x="-900" y="-250" width="2900" height="1250" fill={`url(#${uid}-nt2-sky)`} />
        <circle
          cx="540"
          cy={horizon - 40}
          r="460"
          fill={`url(#${uid}-nt2-gold)`}
          filter={`url(#${uid}-nt2-blur)`}
        />
      </g>

      {/* Plane 2: Distant Ash Dunes, Weathered Ruins & Volumetric Mist (0.24) */}
      <g transform={layer(0.24)}>
        <path
          d={`M -900 ${horizon + 20} C -500 ${horizon - 65} -140 ${horizon - 30} 220 ${horizon - 22} C 560 ${horizon - 82} 920 ${horizon - 15} 1260 ${horizon - 45} L 2000 ${horizon + 20} Z`}
          fill="#2d3138"
          opacity={0.82}
        />
        {/* Distant crumbling stone pillars symbolizing fleeting worldly monuments */}
        {[170, 235, 865, 920].map((rx, i) => (
          <rect
            key={`nt2-ruin-${i}`}
            x={rx}
            y={horizon - 75 - (i % 2) * 28}
            width={16}
            height={75 + (i % 2) * 28}
            fill="#1f242d"
            opacity={0.6}
          />
        ))}
        <path
          d={`M -900 ${horizon + 15} Q -180 ${horizon - 35} 340 ${horizon - 10} Q 820 ${horizon - 40} 2000 ${horizon + 10} L 2000 ${horizon + 55} L -900 ${horizon + 55} Z`}
          fill="#d1d5db"
          filter={`url(#${uid}-nt2-blur)`}
          opacity={0.2}
        />
      </g>

      {/* Plane 3: Desolate Ash-Covered Plain & Footprints (0.82) */}
      <g transform={layer(0.82)}>
        <rect x="-900" y={horizon} width="2900" height="720" fill={`url(#${uid}-nt2-plain)`} />
        <ellipse
          cx="540"
          cy={horizon + 210}
          rx="520"
          ry="85"
          fill="#a89872"
          filter={`url(#${uid}-nt2-blur)`}
          opacity={0.16 * glow}
        />
        {Array.from({ length: 7 }).map((_, i) => (
          <ellipse
            key={`nt2-fp-${i}`}
            cx={522 + (i % 2 === 0 ? -12 : 12)}
            cy={horizon + 45 + i * 24}
            rx={7 + i * 0.7}
            ry={3 + i * 0.3}
            fill="#0b0c10"
            opacity={0.35}
          />
        ))}
      </g>

      {/* Plane 4: 360-degree Halo of Faceted Crystalline Memory Shards (1.02) */}
      <g transform={layer(1.02)} opacity={shardOpacity}>
        {Array.from({ length: shardCount }).map((_, i) => {
          const angle = (i / shardCount) * Math.PI * 2 + now * 0.28;
          const radiusX = 275 + (i % 2) * 42;
          const radiusY = 128 + (i % 3) * 22;
          const sx = 540 + Math.cos(angle) * radiusX;
          const sy = 640 + Math.sin(angle) * radiusY - ruin * 95;
          const tilt = Math.sin(now * 0.9 + i) * 10;
          const motif = i % 4;
          return (
            <g
              key={`nt2-shard-${i}`}
              transform={`translate(${sx}, ${sy}) rotate(${tilt}) scale(${0.85 + Math.sin(angle) * 0.16})`}
            >
              <polygon
                points={shardPolygons[i % shardPolygons.length]}
                fill="#fbbf24"
                filter={`url(#${uid}-nt2-blur)`}
                opacity={0.16}
              />
              <polygon
                points={shardPolygons[i % shardPolygons.length]}
                fill={`url(#${uid}-nt2-shard)`}
                stroke="#fde68a"
                strokeWidth={1.8}
                strokeOpacity={0.78}
              />
              <polygon points="-22,-46 12,-52 24,-18 -14,-14" fill="#ffffff" opacity={0.16} />
              {motif === 0 && (
                <path
                  d="M -14 -28 L 14 -28 L 3 0 L 14 28 L -14 28 L -3 0 Z"
                  fill="#0f172a"
                  opacity={0.62}
                />
              )}
              {motif === 1 && (
                <path
                  d="M -18 22 Q -10 -4 -4 -22 M -4 22 Q 2 -8 8 -24 M 10 22 Q 14 -2 18 -16"
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth={4}
                  strokeLinecap="round"
                  opacity={0.62}
                />
              )}
              {motif === 2 && (
                <path
                  d="M -6 -22 A 7 7 0 1 1 -5 -22 M -6 -12 L 6 6 L 20 22 M -4 -4 L -18 14"
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth={4.5}
                  strokeLinecap="round"
                  opacity={0.62}
                />
              )}
              {motif === 3 && (
                <g fill="#0f172a" opacity={0.62}>
                  <ellipse cx="-8" cy="-14" rx="5" ry="9" transform="rotate(-15 -8 -14)" />
                  <ellipse cx="9" cy="10" rx="5" ry="9" transform="rotate(-15 9 10)" />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
};

/**
 * 3. Scene 3: Hellfire Exposed (79:36)
 * Color Arc: Obsidian & searing ember orange.
 * Intimidating volcanic abyss with billowing smoke clouds, rolling ocean of liquid fire,
 * luminous crests, towering obsidian spires, and noticeable articulated crowd silhouettes.
 */
export const NaziatTammahHellfireExposedSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const fire = world.fire ?? 0.6;
  const shadow = world.shadow ?? 0.85;
  const smokePart = Math.min(1, Math.max(0, 1 - shadow * 0.85));
  const wave1 = Math.sin(now * 2.1) * 18;
  const wave2 = Math.cos(now * 2.6) * 15;
  const wave3 = Math.sin(now * 3.3 + 1.1) * 12;
  const heatPulse = 0.92 + Math.sin(now * 3.6) * 0.08;

  if (pass === "fg") {
    return (
      <g transform={layer(1.32)}>
        <defs>
          <filter id={`${uid}-nt3-fg-halo`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" />
          </filter>
        </defs>
        <path
          d="M -900 1350 L -900 845 L -160 895 L 25 975 L 95 1350 Z"
          fill="#050406"
        />
        <path
          d="M 2000 1350 L 2000 835 L 1260 890 L 1060 970 L 990 1350 Z"
          fill="#050406"
        />
        {Array.from({ length: 26 }).map((_, i) => {
          const ex = 60 + random(`nt3-fg-ex-${i}`) * 960;
          const ey = 1040 - ((now * (75 + (i % 4) * 32) + i * 63) % 980);
          return (
            <circle
              key={`nt3-fg-em-${i}`}
              cx={ex + Math.sin(now * 2.5 + i) * 18}
              cy={ey}
              r={2.2 + (i % 3) * 1.6}
              fill={i % 2 === 0 ? "#facc15" : "#fb923c"}
              filter={`url(#${uid}-nt3-fg-halo)`}
              opacity={0.45 + fire * 0.55}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-nt3-void`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050204" />
          <stop offset="32%" stopColor="#1c0507" />
          <stop offset="68%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
        <linearGradient id={`${uid}-nt3-magma`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7f1d1d" />
          <stop offset="35%" stopColor="#b91c1c" />
          <stop offset="70%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id={`${uid}-nt3-wave1`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#991b1b" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#ea580c" stopOpacity="0.92" />
          <stop offset="85%" stopColor="#f59e0b" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`${uid}-nt3-crest`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#c2410c" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#f97316" stopOpacity="0.92" />
          <stop offset="85%" stopColor="#facc15" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.7" />
        </linearGradient>
        <radialGradient id={`${uid}-nt3-smoke-puff`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0a0406" stopOpacity="0.9" />
          <stop offset="58%" stopColor="#1f080a" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-nt3-fire-blur`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="9" />
        </filter>
      </defs>

      {/* Plane 1: Netherworld Sky, Distant Volcanic Horizons & Billowing Smoke (0.10) */}
      <g transform={layer(0.1)}>
        <rect x="-900" y="-250" width="2900" height="1500" fill={`url(#${uid}-nt3-void)`} />
        {/* Volumetric billowing smoke clouds */}
        {[-120, 240, 580, 920].map((bx, i) => (
          <ellipse
            key={`nt3-bg-smoke-${i}`}
            cx={bx + Math.sin(now * 0.4 + i) * 35}
            cy={210 + (i % 2) * 75}
            rx={280}
            ry={115}
            fill={`url(#${uid}-nt3-smoke-puff)`}
          />
        ))}
        {/* Distant volcanic mountain ridges */}
        <path
          d="M -200 620 C 60 440 220 410 380 510 C 520 590 640 380 780 450 C 920 510 1060 430 1280 620 Z"
          fill="#160507"
          opacity={0.85}
        />
        {/* Intense radiant magma haze across the abyss */}
        <ellipse
          cx="540"
          cy="640"
          rx="640"
          ry="240"
          fill="#f97316"
          filter={`url(#${uid}-nt3-fire-blur)`}
          opacity={0.42 * fire * heatPulse}
        />
      </g>

      {/* Plane 2: Roaring Ocean of Liquid Fire & Towering Turbulent Waves (0.35) */}
      <g transform={layer(0.35)} opacity={0.5 + fire * 0.5}>
        <rect x="-200" y="540" width="1480" height="440" fill={`url(#${uid}-nt3-magma)`} />

        {/* Back surging fire wave */}
        <path
          d={`M -120 710 C ${90 + wave1} 490 ${220 + wave2} 450 ${350 + wave1} 570 C ${480 + wave2} 430 ${620 + wave1} 420 ${740 + wave2} 550 C ${860 + wave1} 450 ${990 + wave2} 480 1200 690 L 1200 940 L -120 940 Z`}
          fill={`url(#${uid}-nt3-wave1)`}
        />
        {/* Glowing fire aura */}
        <path
          d={`M -120 720 C ${110 + wave2} 540 ${250 + wave3} 520 ${380 + wave2} 610 C ${510 + wave1} 510 ${640 + wave2} 490 ${770 + wave3} 600 C ${890 + wave2} 520 ${1010 + wave1} 550 1200 720 L 1200 940 L -120 940 Z`}
          fill="#fb923c"
          filter={`url(#${uid}-nt3-fire-blur)`}
          opacity={0.45 * heatPulse}
        />
        {/* Foreground blazing crest wave */}
        <path
          d={`M -100 770 C ${100 + wave2} 600 ${230 + wave3} 575 ${360 + wave2} 660 C ${480 + wave1} 565 ${610 + wave2} 550 ${730 + wave3} 645 C ${850 + wave2} 575 ${970 + wave1} 595 1180 760 L 1180 960 L -100 960 Z`}
          fill={`url(#${uid}-nt3-crest)`}
        />
        {/* Luminous white-gold highlights on crests */}
        <path
          d={`M -100 770 C ${100 + wave2} 600 ${230 + wave3} 575 ${360 + wave2} 660 C ${480 + wave1} 565 ${610 + wave2} 550 ${730 + wave3} 645 C ${850 + wave2} 575 ${970 + wave1} 595 1180 760`}
          fill="none"
          stroke="#fef08a"
          strokeWidth={3}
          opacity={0.68 * heatPulse}
        />
      </g>

      {/* Plane 3: Craggy Volcanic Basalt Spires Flanking the Chasm (0.55) */}
      <g transform={layer(0.55)}>
        <path
          d="M -900 -250 L 160 -250 C 225 -60 175 110 250 280 C 195 450 275 630 220 820 L 295 960 L -900 960 Z"
          fill="#0a0608"
          stroke="#f97316"
          strokeWidth={2.8}
          strokeOpacity={0.45 + fire * 0.45}
        />
        <path
          d="M 2000 -250 L 920 -250 C 855 -50 905 120 830 290 C 885 460 805 640 860 825 L 785 960 L 2000 960 Z"
          fill="#0a0608"
          stroke="#f97316"
          strokeWidth={2.8}
          strokeOpacity={0.45 + fire * 0.45}
        />
      </g>

      {/* Plane 4: Craggy Cliff Precipice & Noticeable Articulated Crowd Silhouettes (0.85) */}
      <g transform={layer(0.85)}>
        <path
          d="M -900 895 Q 160 855 540 868 Q 920 855 2000 895 L 2000 1350 L -900 1350 Z"
          fill="#090608"
          stroke="#fb923c"
          strokeWidth={2.6}
          strokeOpacity={0.55 + fire * 0.4}
        />
        {/* 36 noticeable articulated silhouettes in 3 receding depth tiers */}
        {Array.from({ length: 36 }).map((_, i) => {
          const tier = i % 3;
          const sx = 55 + (i / 35) * 970 + (random(`nt3-cx-${i}`) - 0.5) * 16;
          const sy = 892 + tier * 26 + (random(`nt3-cy-${i}`) - 0.5) * 5;
          const sc = (0.44 + tier * 0.14) * (0.92 + random(`nt3-cs-${i}`) * 0.18);
          const breath = Math.sin(now * 1.4 + i) * 1.5;
          const shieldArm = i % 3 === 0;
          return (
            <g
              key={`nt3-sil-${i}`}
              transform={`translate(${sx}, ${sy + breath}) scale(${sc})`}
            >
              {/* Draped robe & shoulders */}
              <path
                d="M -22 0 C -20 -34 -18 -58 -14 -72 Q 0 -80 14 -72 C 18 -58 20 -34 22 0 Z"
                fill="#070508"
                stroke="#fb923c"
                strokeWidth={2}
                strokeOpacity={0.5 + fire * 0.45}
              />
              {/* Raised shielding/trembling arm */}
              {shieldArm ? (
                <path
                  d="M 12 -64 Q 26 -82 18 -102"
                  fill="none"
                  stroke="#070508"
                  strokeWidth={8}
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M -14 -64 Q -24 -42 -20 -24"
                  fill="none"
                  stroke="#070508"
                  strokeWidth={7}
                  strokeLinecap="round"
                />
              )}
              {/* Head & hood/turban silhouette */}
              <circle
                cx="0"
                cy="-90"
                r="13"
                fill="#070508"
                stroke="#fdba74"
                strokeWidth={1.8}
                strokeOpacity={0.55 + fire * 0.4}
              />
            </g>
          );
        })}
      </g>

      {/* Plane 5: Heavy Parting Black Smoke Curtains (1.12) */}
      <g transform={layer(1.12)} opacity={1 - smokePart * 0.8}>
        {Array.from({ length: 8 }).map((_, i) => {
          const isLeft = i % 2 === 0;
          const partOffset = (isLeft ? -1 : 1) * (smokePart * 620);
          const cx = (isLeft ? 310 : 770) + partOffset;
          const cy = 180 + Math.floor(i / 2) * 210 + Math.sin(now * 1.2 + i) * 18;
          return (
            <ellipse
              key={`nt3-smoke-${i}`}
              cx={cx}
              cy={cy}
              rx={380}
              ry={165}
              fill={`url(#${uid}-nt3-smoke-puff)`}
            />
          );
        })}
      </g>
    </g>
  );
};

/**
 * 4. Scene 4: The One Who Transgressed (79:37)
 * Color Arc: Cold metallic shadow with creeping crimson.
 * Chiseled 4-pass stone monoliths, weathered stone steps, heavy iron chain links,
 * and glowing broken boundary line.
 */
export const NaziatTammahTransgressorSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const fire = world.fire ?? 0.2;
  const glow = world.glow ?? 0.4;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        <polygon points="-900,1350 -900,810 -140,895 45,985 95,1350" fill="#05060a" />
        <polygon points="2000,1350 2000,800 1220,890 1035,980 985,1350" fill="#05060a" />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-nt4-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070a10" />
          <stop offset="55%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id={`${uid}-nt4-mono`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="65%" stopColor="#0f172a" />
          <stop offset="100%" stopColor={fire > 0.3 ? "#7f1d1d" : "#05070c"} />
        </linearGradient>
        <linearGradient id={`${uid}-nt4-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="45%" stopColor="#0b0f19" />
          <stop offset="100%" stopColor="#040509" />
        </linearGradient>
        <filter id={`${uid}-nt4-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
        </filter>
      </defs>

      {/* Plane 1: Cold Metallic Shadow Void & Volumetric Cold Rays (0.10) */}
      <g transform={layer(0.1)}>
        <rect x="-900" y="-250" width="2900" height="1350" fill={`url(#${uid}-nt4-sky)`} />
        <polygon points="260,-200 440,-200 620,900 320,900" fill="#94a3b8" opacity={0.05} />
        <polygon points="620,-200 760,-200 890,900 680,900" fill="#94a3b8" opacity={0.04} />
      </g>

      {/* Plane 2: Beveled Sharp-Angled Stone Monoliths with Stone Cracks (0.32) */}
      <g transform={layer(0.32)}>
        {[
          { x: 130, w: 120, h: 760 },
          { x: 320, w: 95, h: 640 },
          { x: 760, w: 105, h: 680 },
          { x: 940, w: 130, h: 780 },
        ].map((m, i) => (
          <g key={`nt4-mono-${i}`}>
            <polygon
              points={`${m.x - m.w * 0.5},${horizon + 90} ${m.x - m.w * 0.25},${horizon + 90 - m.h} ${m.x + m.w * 0.35},${horizon + 90 - m.h + 40} ${m.x + m.w * 0.5},${horizon + 90}`}
              fill={`url(#${uid}-nt4-mono)`}
              stroke="#64748b"
              strokeWidth={1.8}
              strokeOpacity={0.42}
            />
            <polygon
              points={`${m.x},${horizon + 90} ${m.x + m.w * 0.05},${horizon + 90 - m.h + 18} ${m.x + m.w * 0.35},${horizon + 90 - m.h + 40} ${m.x + m.w * 0.5},${horizon + 90}`}
              fill="#020617"
              opacity={0.45}
            />
            {/* Carved stone fracture */}
            <path
              d={`M ${m.x - 12} ${horizon - m.h * 0.45} L ${m.x + 8} ${horizon - m.h * 0.3} L ${m.x - 6} ${horizon - m.h * 0.15}`}
              fill="none"
              stroke="#475569"
              strokeWidth={1.6}
              opacity={0.5}
            />
            <polygon
              points={`${m.x - m.w * 0.48},${horizon + 90} ${m.x - m.w * 0.35},${horizon + 90 - 240 * fire} ${m.x + m.w * 0.42},${horizon + 90 - 200 * fire} ${m.x + m.w * 0.48},${horizon + 90}`}
              fill="#dc2626"
              filter={`url(#${uid}-nt4-glow)`}
              opacity={Math.max(0, 0.32 * fire + Math.sin(now * 2.2 + i) * 0.05)}
            />
          </g>
        ))}
      </g>

      {/* Plane 3: Obsidian Floor, Stepped Pedestal, Broken Boundary & Chains (0.88) */}
      <g transform={layer(0.88)}>
        <rect x="-900" y={horizon + 20} width="2900" height="650" fill={`url(#${uid}-nt4-floor)`} />
        <polygon
          points={`515,${horizon + 115} 565,${horizon + 115} ${620 + fire * 180},${horizon + 380} ${380 - fire * 120},${horizon + 380}`}
          fill="#020305"
          opacity={0.82}
        />
        {/* Stepped obsidian dais */}
        <polygon
          points={`330,${horizon + 165} 375,${horizon + 128} 705,${horizon + 128} 750,${horizon + 165}`}
          fill="#090d16"
          stroke="#475569"
          strokeWidth={2}
        />
        <polygon
          points={`380,${horizon + 135} 425,${horizon + 95} 655,${horizon + 95} 700,${horizon + 135}`}
          fill="#0f172a"
          stroke="#64748b"
          strokeWidth={2.5}
        />
        {/* Glowing broken boundary line */}
        <path
          d={`M 120 ${horizon + 160} L 470 ${horizon + 160} M 610 ${horizon + 160} L 960 ${horizon + 160}`}
          fill="none"
          stroke="#ef4444"
          strokeWidth={8}
          filter={`url(#${uid}-nt4-glow)`}
          opacity={0.45 + glow * 0.45}
        />
        <path
          d={`M 120 ${horizon + 160} L 470 ${horizon + 160} M 610 ${horizon + 160} L 960 ${horizon + 160}`}
          fill="none"
          stroke="#fca5a5"
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={0.6 + glow * 0.4}
        />
        {/* Shattered iron chain links */}
        {[-105, -75, -45, 50, 80, 110].map((cx, i) => (
          <ellipse
            key={`nt4-chain-${i}`}
            cx={540 + cx}
            cy={horizon + 150 + (i % 2) * 10}
            rx={14}
            ry={6}
            fill="none"
            stroke="#94a3b8"
            strokeWidth={3.2}
            transform={`rotate(${(i - 2.5) * 16} ${540 + cx} ${horizon + 150})`}
            opacity={0.8}
          />
        ))}
      </g>
    </g>
  );
};

/**
 * 5. Scene 5: Preferring the Worldly Life (79:38)
 * Color Arc: Mirage gold & neon-amber -> fracturing into black soot shards.
 */
export const NaziatTammahMirageSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.85;
  const ruin = world.ruin ?? 0.0;
  const intact = Math.max(0, 1 - ruin * 1.25);

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        {Array.from({ length: 24 }).map((_, i) => {
          const sx = (random(`nt5-fg-x-${i}`) - 0.05) * 1180;
          const fall = ruin > 0.2 ? ((now * 260 + i * 47) % 1050) : ((now * 24 + i * 71) % 900);
          const sy = ruin > 0.2 ? -60 + fall : 980 - fall;
          const sz = 10 + (i % 4) * 6;
          return ruin > 0.25 ? (
            <polygon
              key={`nt5-fg-soot-${i}`}
              points={`${sx},${sy} ${sx + sz},${sy + sz * 0.4} ${sx + sz * 0.3},${sy + sz * 1.15}`}
              fill="#09080a"
              stroke="#f59e0b"
              strokeWidth={1.1}
              strokeOpacity={0.55}
              opacity={0.9}
            />
          ) : (
            <circle
              key={`nt5-fg-dust-${i}`}
              cx={sx}
              cy={sy}
              r={2.5 + (i % 3)}
              fill="#fde68a"
              opacity={0.55 * glow}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-nt5-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={ruin > 0.5 ? "#1c1208" : "#451a03"} />
          <stop offset="48%" stopColor={ruin > 0.5 ? "#291a0a" : "#92400e"} />
          <stop offset="100%" stopColor={ruin > 0.5 ? "#0c0a09" : "#f59e0b"} />
        </linearGradient>
        <radialGradient id={`${uid}-nt5-amber`} cx="50%" cy="42%" r="54%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.88 * intact} />
          <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.42 * intact} />
          <stop offset="100%" stopColor="#1c1917" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-nt5-arch`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#b45309" stopOpacity="0.1" />
        </linearGradient>
        <filter id={`${uid}-nt5-blur`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="8" />
        </filter>
      </defs>

      {/* Plane 1: Intoxicating Neon-Amber Mirage Sky (0.10) */}
      <g transform={layer(0.1)}>
        <rect x="-900" y="-250" width="2900" height="1350" fill={`url(#${uid}-nt5-sky)`} />
        <circle
          cx="540"
          cy={horizon - 220}
          r="460"
          fill={`url(#${uid}-nt5-amber)`}
          filter={`url(#${uid}-nt5-blur)`}
        />
      </g>

      {/* Plane 2: Layered Golden Palace Arches with Fluted Columns & Capitals (0.34) */}
      <g transform={layer(0.34)} opacity={0.85 * intact}>
        {[220, 540, 860].map((ax, i) => (
          <g key={`nt5-arch-${i}`} transform={`translate(${ax}, ${horizon + 40})`}>
            <rect x="-124" y="-340" width="22" height="340" fill={`url(#${uid}-nt5-arch)`} />
            <rect x="102" y="-340" width="22" height="340" fill={`url(#${uid}-nt5-arch)`} />
            <rect x="-132" y="-352" width="38" height="14" rx="3" fill="#fde68a" opacity={0.7} />
            <rect x="94" y="-352" width="38" height="14" rx="3" fill="#fde68a" opacity={0.7} />
            <path
              d="M -113 -345 Q 0 -475 113 -345"
              fill="none"
              stroke="#fde68a"
              strokeWidth={7}
              strokeDasharray={ruin > 0.15 ? "14 10" : undefined}
            />
            <path
              d="M -88 0 L -88 -325 Q 0 -425 88 -325 L 88 0"
              fill="#fbbf24"
              fillOpacity={0.14}
              stroke="#fbbf24"
              strokeWidth={2.5}
              strokeOpacity={0.58}
            />
          </g>
        ))}
      </g>

      {/* Plane 3: Multi-Tiered Ornate Chandeliers (0.56) */}
      <g transform={layer(0.56)} opacity={0.88 * intact}>
        {[280, 800].map((cx, i) => {
          const sway = Math.sin(now * 1.4 + i) * 8;
          return (
            <g key={`nt5-chand-${i}`} transform={`translate(${cx + sway}, 235)`}>
              <line x1="0" y1="-260" x2="0" y2="0" stroke="#fde68a" strokeWidth={3} />
              <ellipse cx="0" cy="18" rx="74" ry="18" fill="none" stroke="#fbbf24" strokeWidth={4.5} />
              <ellipse cx="0" cy="48" rx="44" ry="11" fill="none" stroke="#fde68a" strokeWidth={3} />
              {[-52, -22, 22, 52].map((lx, j) => (
                <circle key={`nt5-l-${j}`} cx={lx} cy="16" r="6" fill="#fef08a" />
              ))}
            </g>
          );
        })}
      </g>

      {/* Plane 4: Mirage Floor, Coins, Hero Crown & Glass Shatter Shards (0.85) */}
      <g transform={layer(0.85)}>
        <rect
          x="-900"
          y={horizon + 40}
          width="2900"
          height="600"
          fill={ruin > 0.5 ? "#0b090a" : "#291807"}
        />
        {Array.from({ length: 14 }).map((_, i) => {
          const cx = 240 + (i % 7) * 100 + Math.sin(now * 1.2 + i) * 14;
          const cy = 440 + Math.floor(i / 7) * 130 + Math.cos(now * 1.5 + i) * 16 + ruin * 220;
          return (
            <g key={`nt5-coin-${i}`} opacity={intact}>
              <ellipse cx={cx} cy={cy} rx={17} ry={13} fill="#d97706" stroke="#fef08a" strokeWidth={2} />
              <ellipse cx={cx} cy={cy - 2} rx={11} ry={8} fill="#fbbf24" />
            </g>
          );
        })}

        <g transform={`translate(540, ${535 + Math.sin(now * 1.6) * 10})`} opacity={intact}>
          <circle cx="0" cy="0" r="85" fill="#fef08a" filter={`url(#${uid}-nt5-blur)`} opacity={0.35 * glow} />
          <path
            d="M -44 22 L -50 -20 L -22 4 L 0 -36 L 22 4 L 50 -20 L 44 22 Z"
            fill="#fbbf24"
            stroke="#fef9c3"
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <rect x="-44" y="22" width="88" height="14" rx="4" fill="#d97706" stroke="#fef9c3" strokeWidth={2} />
        </g>

        {ruin > 0.15 && (
          <g opacity={Math.min(1, ruin * 1.3)}>
            {Array.from({ length: 20 }).map((_, i) => {
              const ang = (i / 20) * Math.PI * 2;
              const dist = 60 + ruin * (140 + (i % 4) * 65);
              const fx = 540 + Math.cos(ang) * dist;
              const fy = 520 + Math.sin(ang) * dist * 0.75 + ruin * 180;
              const sz = 18 + (i % 5) * 9;
              return (
                <polygon
                  key={`nt5-shard-${i}`}
                  points={`${fx},${fy} ${fx + sz},${fy + sz * 0.35} ${fx + sz * 0.25},${fy + sz * 1.2}`}
                  fill="#09080a"
                  stroke="#fbbf24"
                  strokeWidth={1.4}
                  strokeOpacity={0.55}
                />
              );
            })}
          </g>
        )}
      </g>
    </g>
  );
};

/**
 * 6. Scene 6: The Final Refuge (79:39)
 * Color Arc: Consuming crimson & pitch black.
 * Enclosing crimson furnace dome with rolling liquid fire, volumetric smoke,
 * and craggy dark basalt walls closing inward into pitch black.
 */
export const NaziatTammahRefugeSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const fire = world.fire ?? 0.9;
  const shadow = world.shadow ?? 0.3;
  const closeIn = Math.min(1, shadow);
  const fadeOut = Math.max(0, (shadow - 0.72) / 0.28);
  const wave1 = Math.sin(now * 2.4) * 18;
  const wave2 = Math.cos(now * 3.1) * 14;

  if (pass === "fg") {
    const wallEdgeL = 120 + closeIn * 240;
    const wallEdgeR = 960 - closeIn * 240;
    return (
      <g transform={layer(1.32)}>
        <defs>
          <filter id={`${uid}-nt6-fg-halo`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" />
          </filter>
        </defs>
        <path
          d={`M -900 -250 L ${wallEdgeL} -250 L ${wallEdgeL + 45} 140 L ${wallEdgeL - 15} 380 L ${wallEdgeL + 55} 640 L ${wallEdgeL + 10} 920 L ${wallEdgeL + 40} 1350 L -900 1350 Z`}
          fill="#050304"
          stroke="#dc2626"
          strokeWidth={2.5}
          strokeOpacity={0.55 * (1 - fadeOut)}
        />
        <path
          d={`M 2000 -250 L ${wallEdgeR} -250 L ${wallEdgeR - 45} 150 L ${wallEdgeR + 15} 390 L ${wallEdgeR - 55} 650 L ${wallEdgeR - 10} 930 L ${wallEdgeR - 40} 1350 L 2000 1350 Z`}
          fill="#050304"
          stroke="#dc2626"
          strokeWidth={2.5}
          strokeOpacity={0.55 * (1 - fadeOut)}
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const ex = 220 + random(`nt6-em-x-${i}`) * 640;
          const ey = 1080 - ((now * (55 + (i % 5) * 18) + i * 51) % 1020);
          return (
            <circle
              key={`nt6-em-${i}`}
              cx={ex + Math.sin(now * 2 + i) * 14}
              cy={ey}
              r={2.2 + (i % 3)}
              fill="#ef4444"
              filter={`url(#${uid}-nt6-fg-halo)`}
              opacity={(1 - fadeOut * 0.8) * 0.8}
            />
          );
        })}
        <rect x="-900" y="-250" width="2900" height="1650" fill="#000000" opacity={fadeOut} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-nt6-dome`} cx="50%" cy="52%" r="60%">
          <stop offset="0%" stopColor="#f97316" stopOpacity={0.72 * fire} />
          <stop offset="45%" stopColor="#991b1b" stopOpacity={0.85 * fire} />
          <stop offset="85%" stopColor="#1a0505" />
          <stop offset="100%" stopColor="#030102" />
        </radialGradient>
        <linearGradient id={`${uid}-nt6-flame`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fb923c" />
          <stop offset="50%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#450a0a" stopOpacity="0" />
        </linearGradient>
        <filter id={`${uid}-nt6-blur`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" />
        </filter>
      </defs>

      {/* Plane 1: Enclosing Crimson Furnace Dome (0.10) */}
      <g transform={layer(0.1)}>
        <rect x="-900" y="-250" width="2900" height="1500" fill={`url(#${uid}-nt6-dome)`} />
      </g>

      {/* Plane 2: Sinuous Vaulted Flame Curtains & Rolling Magma Swells (0.35) */}
      <g transform={layer(0.35)} opacity={fire}>
        <ellipse
          cx="540"
          cy="680"
          rx="420"
          ry="200"
          fill="#ea580c"
          filter={`url(#${uid}-nt6-blur)`}
          opacity={0.45}
        />
        <path
          d={`M -120 820 C ${140 + wave1} 680 ${320 + wave2} 720 ${540 + wave1} 660 C ${760 + wave2} 710 ${940 + wave1} 680 1200 820 L 1200 1050 L -120 1050 Z`}
          fill={`url(#${uid}-nt6-flame)`}
        />
        {[120, 235, 845, 960].map((fx, i) => {
          const isLeft = i < 2;
          const shift = (isLeft ? 1 : -1) * closeIn * 140;
          const sway = Math.sin(now * 3.4 + i) * 28;
          const archY = 85 + closeIn * 175;
          return (
            <path
              key={`nt6-wall-${i}`}
              d={`M ${fx - 95 + shift} 1150 C ${fx - 55 + shift + sway} 780 ${fx + 40 + shift - sway} 440 ${540 + (isLeft ? -110 : 110)} ${archY} C ${fx + 115 + shift + sway} 450 ${fx + 105 + shift} 800 ${fx + 95 + shift} 1150 Z`}
              fill={`url(#${uid}-nt6-flame)`}
            />
          );
        })}
      </g>

      {/* Plane 3: Basalt Furnace Floor with Glowing Crimson Cracks (0.88) */}
      <g transform={layer(0.88)}>
        <rect x="-900" y={horizon + 25} width="2900" height="650" fill="#090405" />
        {[-320, -140, 120, 340, 680, 920].map((cx, i) => (
          <path
            key={`nt6-crack-${i}`}
            d={`M ${540 + (cx - 540) * 0.45} ${horizon + 30} L ${cx} ${horizon + 240}`}
            fill="none"
            stroke="#ef4444"
            strokeWidth={2.6}
            opacity={0.5 * fire}
          />
        ))}
      </g>
    </g>
  );
};
