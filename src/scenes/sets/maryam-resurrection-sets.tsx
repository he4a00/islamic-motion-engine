import { random } from "remotion";
import type { SceneSetComponent } from "./types";

/**
 * 1. Hijazi Bone Valley (19:66)
 * Stark amber-violet dusk over stratified Hijazi sandstone mesas, eroded rock arches,
 * gnarled desert acacias, dry cracked-clay wadi bed, and blowing dust.
 */
export const HijaziBoneValleySet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const wind = world.wind ?? 0.45;
  const glow = world.glow ?? 0.65;

  if (pass === "fg") {
    const swayL = Math.sin(now * 1.8) * (4 + wind * 8);
    const swayR = Math.sin(now * 1.8 - 0.55) * (4 + wind * 8);
    return (
      <g transform={layer(1.3)}>
        <path
          d="M -900 1350 L -900 780 Q -260 820 -40 940 Q 65 1010 140 1350 Z"
          fill="#140c08"
        />
        <g transform={`translate(-10, 880) rotate(${swayL * 0.45})`}>
          <path
            d="M -180 110 Q -40 15 110 -52 Q 165 -76 215 -65"
            fill="none"
            stroke="#1c110b"
            strokeWidth="11"
            strokeLinecap="round"
          />
          {Array.from({ length: 7 }).map((_, i) => (
            <path
              key={i}
              d={`M ${-40 + i * 38} ${12 - i * 12} Q ${-10 + i * 38} ${-32 - i * 11} ${18 + i * 38} ${-22 - i * 12}`}
              fill="none"
              stroke="#1c110b"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          ))}
        </g>

        <path
          d="M 2000 1350 L 2000 720 Q 1320 790 1090 935 Q 990 1010 940 1350 Z"
          fill="#140c08"
        />
        <g transform={`translate(1060, 935) rotate(${swayR * 0.4})`}>
          <path
            d="M 160 80 Q 40 -10 -110 -48"
            fill="none"
            stroke="#1c110b"
            strokeWidth="9.5"
            strokeLinecap="round"
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-hv-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#171426" />
          <stop offset="38%" stopColor="#4c1d3d" />
          <stop offset="72%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <radialGradient id={`${uid}-hv-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity={0.9 * glow} />
          <stop offset="45%" stopColor="#f59e0b" stopOpacity={0.38 * glow} />
          <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-hv-mesa`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c2d12" />
          <stop offset="55%" stopColor="#431407" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>
        <linearGradient id={`${uid}-hv-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="35%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1c0d06" />
        </linearGradient>
      </defs>

      {/* Plane 1: Sky (0.08) */}
      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1250" fill={`url(#${uid}-hv-sky)`} />
        <circle cx="540" cy={horizon - 130} r="310" fill={`url(#${uid}-hv-sun)`} />
        {Array.from({ length: 30 }).map((_, i) => {
          const sx = -750 + random(`${uid}-hsx-${i}`) * 2600;
          const sy = -200 + random(`${uid}-hsy-${i}`) * 440;
          const tw = 0.25 + Math.sin(now * 2 + i) * 0.2;
          return <circle key={i} cx={sx} cy={sy} r="1.8" fill="#fef3c7" opacity={tw} />;
        })}
        {Array.from({ length: 6 }).map((_, i) => {
          const cx = -500 + ((i * 480 + now * (8 + i * 2)) % 2800);
          const cy = 60 + (i % 3) * 85;
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`} opacity="0.52">
              <ellipse cx="0" cy="0" rx="210" ry="28" fill="#581c3a" />
              <ellipse cx="-65" cy="-12" rx="105" ry="22" fill="#7c2d12" />
              <path
                d="M -160 10 Q 0 20 160 10"
                fill="none"
                stroke="#fbbf24"
                strokeWidth="2.5"
                opacity="0.55"
              />
            </g>
          );
        })}
      </g>

      {/* Plane 2: Far stratified Hijazi mesas & rock spires (0.2) */}
      <g transform={layer(0.2)}>
        <path
          d={`M -900 ${horizon + 80} L -900 ${horizon - 175} Q -620 ${horizon - 210} -460 ${horizon - 125} L -310 ${horizon - 95} L -160 ${horizon - 185} L -20 ${horizon - 235} L 240 ${horizon - 225} L 380 ${horizon - 115} L 690 ${horizon - 125} L 870 ${horizon - 255} L 1180 ${horizon - 245} L 1460 ${horizon - 135} L 2000 ${horizon - 185} L 2000 ${horizon + 80} Z`}
          fill="#3b1820"
          opacity="0.9"
        />
        <path
          d={`M -20 ${horizon - 235} L 240 ${horizon - 225} M 870 ${horizon - 255} L 1180 ${horizon - 245}`}
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.5"
          opacity="0.48"
        />
      </g>

      {/* Plane 3: Mid-far eroded canyon buttresses, rock arch & gnarled acacias (0.44) */}
      <g transform={layer(0.44)}>
        <path
          d={`M -900 ${horizon + 160} L -900 ${horizon - 105} Q -650 ${horizon - 115} -410 ${horizon + 12} Q -180 ${horizon + 45} 90 ${horizon + 35} Q 340 ${horizon + 55} 620 ${horizon + 30} Q 960 ${horizon + 5} 1350 ${horizon - 85} L 2000 ${horizon - 120} L 2000 ${horizon + 160} Z`}
          fill={`url(#${uid}-hv-mesa)`}
        />
        {/* Eroded sandstone strata & vertical crevices */}
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d={`M -850 ${horizon - 55 + i * 16} Q -580 ${horizon - 65 + i * 16} -360 ${horizon + 8 + i * 10}`}
            fill="none"
            stroke="#d97706"
            strokeWidth="1.4"
            opacity="0.32"
          />
        ))}
        {/* Gnarled desert acacias on mid-left and mid-right */}
        <g transform={`translate(-90, ${horizon + 30})`}>
          <path
            d="M 0 0 Q -8 -45 6 -88 M 6 -72 L -52 -108 M 4 -78 L 58 -102"
            fill="none"
            stroke="#1c110b"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <ellipse
            cx={Math.sin(now * 1.4) * (3 + wind * 5)}
            cy="-112"
            rx="96"
            ry="18"
            fill="#1f140d"
          />
        </g>
        <g transform={`translate(1090, ${horizon + 16}) scale(0.85)`}>
          <path
            d="M 0 0 Q 10 -42 -4 -82 M -4 -66 L -48 -98 M -2 -70 L 48 -94"
            fill="none"
            stroke="#1c110b"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <ellipse
            cx={Math.sin(now * 1.4 - 0.5) * (3 + wind * 5)}
            cy="-102"
            rx="84"
            ry="16"
            fill="#1f140d"
          />
        </g>
      </g>

      {/* Plane 4: Stage bespoke cracked-clay & gravel wadi floor (0.82) */}
      <g transform={layer(0.82)}>
        <rect x="-900" y={horizon + 20} width="2900" height="860" fill={`url(#${uid}-hv-ground)`} />
        <path
          d={`M -620 1350 Q 140 940 460 ${horizon + 35} L 620 ${horizon + 35} Q 960 960 1720 1350 Z`}
          fill="#2e1307"
          opacity="0.62"
        />
        {Array.from({ length: 20 }).map((_, i) => {
          const rx = -450 + random(`${uid}-crx-${i}`) * 1950;
          const ry = horizon + 75 + random(`${uid}-cry-${i}`) * 460;
          const len = 36 + random(`${uid}-crl-${i}`) * 68;
          return (
            <path
              key={i}
              d={`M ${rx} ${ry} L ${rx + len * 0.5} ${ry + 7} L ${rx + len} ${ry - 4}`}
              fill="none"
              stroke="#140904"
              strokeWidth="2.2"
              opacity="0.56"
            />
          );
        })}
        {Array.from({ length: 9 }).map((_, i) => {
          const sx = -260 + i * 210 + (random(`${uid}-stx-${i}`) - 0.5) * 65;
          const sy = horizon + 65 + (i % 3) * 35;
          return (
            <ellipse
              key={i}
              cx={sx}
              cy={sy}
              rx={14 + (i % 3) * 6}
              ry={6 + (i % 2) * 3}
              fill="#44403c"
              stroke="#1c1917"
              strokeWidth="1.2"
            />
          );
        })}
      </g>

      {/* Plane 5: Atmosphere blowing desert dust (1.06) */}
      <g transform={layer(1.06)}>
        {Array.from({ length: 26 }).map((_, i) => {
          const phase = (now * (0.18 + wind * 0.14) + random(`${uid}-dp-${i}`)) % 1;
          const dx = -700 + phase * 2500;
          const dy = 260 + random(`${uid}-dy-${i}`) * 950 + Math.sin(now * 2 + i) * 18;
          return (
            <circle
              key={i}
              cx={dx}
              cy={dy}
              r={1.6 + random(`${uid}-dr-${i}`) * 2.5}
              fill="#fde68a"
              opacity={Math.sin(phase * Math.PI) * 0.38}
            />
          );
        })}
      </g>
    </g>
  );
};
HijaziBoneValleySet.hasForeground = true;

/**
 * 2. Cosmic Creation Void (19:67)
 * Deep indigo cosmic expanse with multi-layered nebulae, primordial dust ribbons,
 * floating mineral shards, and concentric creation ripples.
 */
export const CosmicCreationVoidSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const stars = world.stars ?? 0.95;
  const glow = world.glow ?? 0.85;

  if (pass === "fg") {
    return (
      <g transform={layer(1.28)}>
        <path
          d="M -900 -250 L 95 -250 Q 28 180 80 560 Q 110 820 -40 1350 L -900 1350 Z"
          fill="#070514"
          opacity="0.82"
        />
        <path
          d="M 2000 -250 L 985 -250 Q 1052 180 1000 560 Q 970 820 1120 1350 L 2000 1350 Z"
          fill="#070514"
          opacity="0.82"
        />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-cc-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#04030b" />
          <stop offset="55%" stopColor="#131033" />
          <stop offset="100%" stopColor="#2e1a16" />
        </linearGradient>
        <radialGradient id={`${uid}-cc-nebula`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.36 * glow} />
          <stop offset="45%" stopColor="#4338ca" stopOpacity="0.28" />
          <stop offset="78%" stopColor="#7c3aed" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#05040d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-cc-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e1b2e" />
          <stop offset="45%" stopColor="#110e1c" />
          <stop offset="100%" stopColor="#05040a" />
        </linearGradient>
      </defs>

      {/* Plane 1: Deep Cosmic Sky (0.08) */}
      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1450" fill={`url(#${uid}-cc-sky)`} />
        <circle cx="540" cy={horizon - 140} r="580" fill={`url(#${uid}-cc-nebula)`} />
        <ellipse
          cx="540"
          cy={horizon - 220}
          rx="720"
          ry="240"
          fill="#4338ca"
          opacity="0.14"
          transform="rotate(-12 540 420)"
        />
        {Array.from({ length: 85 }).map((_, i) => {
          const sx = -820 + random(`${uid}-csx-${i}`) * 2750;
          const sy = -220 + random(`${uid}-csy-${i}`) * 1020;
          const tw = (0.35 + Math.sin(now * 2.5 + i * 0.9) * 0.35) * stars;
          return (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={1 + random(`${uid}-csr-${i}`) * 2.3}
              fill={i % 5 === 0 ? "#fde68a" : "#e0e7ff"}
              opacity={tw}
            />
          );
        })}
      </g>

      {/* Plane 2: Far spiral nebula arcs (0.2) */}
      <g transform={layer(0.2)}>
        <ellipse
          cx="540"
          cy={horizon - 120}
          rx="760"
          ry="210"
          fill="none"
          stroke="#6366f1"
          strokeWidth="2.5"
          strokeDasharray="18 24"
          opacity="0.32"
        />
        <ellipse
          cx="540"
          cy={horizon - 120}
          rx="540"
          ry="145"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="1.8"
          strokeDasharray="12 18"
          opacity="0.28"
        />
      </g>

      {/* Plane 3: Mid-far sculpted primordial clay/mineral shards (0.45) */}
      <g transform={layer(0.45)}>
        {Array.from({ length: 14 }).map((_, i) => {
          const sx = -380 + i * 150;
          const sy = 250 + (i % 4) * 125 + Math.sin(now * 1.3 + i) * 14;
          return (
            <g key={i} transform={`translate(${sx}, ${sy})`}>
              <polygon
                points="0,0 20,-26 38,8 12,24"
                fill="#78350f"
                stroke="#fbbf24"
                strokeWidth="1.1"
                opacity="0.52"
              />
              <polygon points="0,0 20,-26 16,6" fill="#b45309" opacity="0.45" />
            </g>
          );
        })}
      </g>

      {/* Plane 4: Stage dark-earth & stardust horizon floor (0.82) */}
      <g transform={layer(0.82)}>
        <rect x="-900" y={horizon + 20} width="2900" height="860" fill={`url(#${uid}-cc-floor)`} />
        <ellipse
          cx="540"
          cy={horizon + 260}
          rx="440"
          ry="72"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.4"
          opacity="0.36"
        />
        <ellipse
          cx="540"
          cy={horizon + 260}
          rx="270"
          ry="40"
          fill="#d97706"
          opacity="0.16"
        />
      </g>

      {/* Plane 5: Atmosphere orbiting golden motes (1.08) */}
      <g transform={layer(1.08)}>
        {Array.from({ length: 28 }).map((_, i) => {
          const phase = (now * 0.14 + random(`${uid}-cmp-${i}`)) % 1;
          const mx = -500 + random(`${uid}-cmx-${i}`) * 2100;
          const my = 1200 - phase * 1150;
          return (
            <circle
              key={i}
              cx={mx + Math.sin(now * 2 + i) * 16}
              cy={my}
              r={1.8 + random(`${uid}-cmr-${i}`) * 2.2}
              fill="#fef08a"
              opacity={Math.sin(phase * Math.PI) * 0.62}
            />
          );
        })}
      </g>
    </g>
  );
};
CosmicCreationVoidSet.hasForeground = true;

/**
 * 3. Jahannam Gathering Brink (19:68-70)
 * Terrifying volcanic obsidian precipice with glowing lava veins, towering ash columns,
 * dense 3-tier cowering crowd silhouettes, and an abyssal pit rim.
 */
export const JahannamGatheringBrinkSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const fire = world.fire ?? 0.75;
  const crowd = world.crowd ?? 0.85;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        <path
          d="M -900 1350 L -900 420 L -220 580 L -30 780 L 65 980 L 115 1350 Z"
          fill="#080303"
        />
        <path
          d="M 2000 1350 L 2000 400 L 1320 560 L 1110 780 L 1015 980 L 965 1350 Z"
          fill="#080303"
        />
        <path
          d="M -220 580 L -30 780 L 65 980 M 1320 560 L 1110 780 L 1015 980"
          fill="none"
          stroke="#ea580c"
          strokeWidth="3.5"
          opacity={0.45 + fire * 0.45}
        />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-jg-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070204" />
          <stop offset="45%" stopColor="#2a0707" />
          <stop offset="80%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id={`${uid}-jg-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c0d0c" />
          <stop offset="40%" stopColor="#120909" />
          <stop offset="100%" stopColor="#070404" />
        </linearGradient>
      </defs>

      {/* Plane 1: Smoke-choked crimson sky + towering ash columns (0.08) */}
      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1250" fill={`url(#${uid}-jg-sky)`} />
        {/* Towering volcanic smoke pillars */}
        {[-120, 260, 780, 1140].map((cx, i) => (
          <g key={`col-${i}`} opacity="0.52">
            <ellipse cx={cx + Math.sin(now + i) * 14} cy="340" rx="140" ry="260" fill="#140505" />
            <ellipse cx={cx - 30} cy="220" rx="180" ry="120" fill="#1f0808" />
          </g>
        ))}
        {Array.from({ length: 7 }).map((_, i) => {
          const cx = -450 + ((i * 440 + now * 10) % 2800);
          const cy = 90 + (i % 3) * 95;
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`} opacity="0.68">
              <ellipse cx="0" cy="0" rx="230" ry="44" fill="#180808" />
              <path
                d="M -190 22 Q 0 38 190 22"
                fill="none"
                stroke="#ef4444"
                strokeWidth="3"
                opacity={0.35 + fire * 0.4}
              />
            </g>
          );
        })}
      </g>

      {/* Plane 2: Far jagged obsidian cliffs with glowing lava veins (0.2) */}
      <g transform={layer(0.2)}>
        <ellipse
          cx="540"
          cy={horizon + 20}
          rx="900"
          ry="190"
          fill="#ea580c"
          opacity={0.25 + fire * 0.4}
        />
        <path
          d={`M -900 ${horizon + 90} L -900 ${horizon - 155} L -480 ${horizon - 65} L -120 ${horizon - 165} L 220 ${horizon - 45} L 540 ${horizon - 105} L 880 ${horizon - 40} L 1240 ${horizon - 170} L 1650 ${horizon - 70} L 2000 ${horizon - 140} L 2000 ${horizon + 90} Z`}
          fill="#140606"
        />
        {/* Molten lava veins in far cliffs */}
        <path
          d={`M -120 ${horizon - 150} L -85 ${horizon - 90} L -105 ${horizon - 30} M 1240 ${horizon - 155} L 1195 ${horizon - 85} L 1220 ${horizon - 20}`}
          fill="none"
          stroke="#f97316"
          strokeWidth="3"
          opacity={0.45 + fire * 0.45}
        />
      </g>

      {/* Plane 3: Mid-far receding multi-tier cowering ranks (0.45) */}
      <g transform={layer(0.45)} opacity={crowd}>
        <path
          d={`M -900 ${horizon + 180} L -900 ${horizon + 15} L 2000 ${horizon + 15} L 2000 ${horizon + 180} Z`}
          fill="#1a0909"
        />
        {Array.from({ length: 24 }).map((_, i) => {
          const cx = -420 + i * 84 + (random(`${uid}-jcx-${i}`) - 0.5) * 24;
          const cy = horizon + 42 + (i % 3) * 18;
          const sc = 0.72 + (i % 3) * 0.1;
          return (
            <g key={i} transform={`translate(${cx}, ${cy}) scale(${sc})`} opacity="0.85">
              <ellipse cx="0" cy="14" rx="18" ry="6" fill="#090404" />
              <path
                d="M -12 12 Q -10 -14 2 -18 Q 14 -14 14 12 Z"
                fill="#140808"
                stroke="#7c2d12"
                strokeWidth="0.9"
              />
              <circle cx="4" cy="-23" r="7.5" fill="#140808" />
            </g>
          );
        })}
      </g>

      {/* Plane 4: Stage fractured basalt precipice & magma cracks (0.82) */}
      <g transform={layer(0.82)}>
        <rect x="-900" y={horizon + 20} width="2900" height="860" fill={`url(#${uid}-jg-floor)`} />
        <path
          d={`M -900 ${horizon + 115} L 2000 ${horizon + 115} L 2000 ${horizon + 145} L -900 ${horizon + 145} Z`}
          fill="#1f0d0c"
          opacity="0.88"
        />
        {Array.from({ length: 18 }).map((_, i) => {
          const fx = -480 + random(`${uid}-jfx-${i}`) * 2040;
          const fy = horizon + 85 + random(`${uid}-jfy-${i}`) * 460;
          const fl = 45 + random(`${uid}-jfl-${i}`) * 85;
          return (
            <path
              key={i}
              d={`M ${fx} ${fy} L ${fx + fl * 0.45} ${fy + 8} L ${fx + fl} ${fy - 5}`}
              fill="none"
              stroke="#ea580c"
              strokeWidth="2.6"
              opacity={0.32 + fire * 0.48}
            />
          );
        })}
      </g>

      {/* Plane 5: Swirling ember sparks & heat haze (1.06) */}
      <g transform={layer(1.06)}>
        {Array.from({ length: 34 }).map((_, i) => {
          const phase = (now * (0.28 + random(`${uid}-jer-${i}`) * 0.25) + random(`${uid}-jep-${i}`)) % 1;
          const ex = -500 + random(`${uid}-jex-${i}`) * 2100 + Math.sin(now * 3 + i) * 28;
          const ey = 1280 - phase * 1180;
          return (
            <circle
              key={i}
              cx={ex}
              cy={ey}
              r={1.8 + random(`${uid}-jes-${i}`) * 2.8}
              fill={i % 3 === 0 ? "#fef08a" : "#f97316"}
              opacity={Math.sin(phase * Math.PI) * (0.45 + fire * 0.5)}
            />
          );
        })}
      </g>
    </g>
  );
};
JahannamGatheringBrinkSet.hasForeground = true;

/**
 * 4. Sirat Abyss Crossing (19:71)
 * Vertical cutaway over the roaring Jahannam chasm with towering obsidian cliffs,
 * churning crimson smoke below, and radiant emerald-gold Paradise light shafts on the far horizon.
 */
export const SiratAbyssCrossingSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const fire = world.fire ?? 0.8;
  const glow = world.glow ?? 0.9;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        <path
          d="M -900 1350 L -900 280 L -180 490 L 15 760 L 90 1350 Z"
          fill="#070304"
        />
        <path
          d="M 2000 1350 L 2000 240 L 1260 470 L 1065 760 L 990 1350 Z"
          fill="#070304"
        />
        <path
          d="M -180 490 L 15 760 M 1260 470 L 1065 760"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.8"
          opacity="0.5"
        />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-sa-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a0714" />
          <stop offset="48%" stopColor="#1e1b2e" />
          <stop offset="82%" stopColor="#065f46" stopOpacity="0.68" />
          <stop offset="100%" stopColor="#450a0a" />
        </linearGradient>
        <radialGradient id={`${uid}-sa-farlight`} cx="86%" cy="28%" r="52%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.82 * glow} />
          <stop offset="42%" stopColor="#10b981" stopOpacity={0.34 * glow} />
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-sa-abyss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c0606" />
          <stop offset="55%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>

      {/* Plane 1: Split Sky + Paradise Light Shafts (0.08) */}
      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1450" fill={`url(#${uid}-sa-sky)`} />
        <rect x="-900" y="-250" width="2900" height="1200" fill={`url(#${uid}-sa-farlight)`} />
        <polygon
          points="1150,-250 1350,-250 620,760 460,760"
          fill="#fef9c3"
          opacity="0.08"
        />
        <polygon
          points="1420,-250 1650,-250 860,760 710,760"
          fill="#a7f3d0"
          opacity="0.07"
        />
      </g>

      {/* Plane 2: Far chasm walls & radiant distant shore (0.2) */}
      <g transform={layer(0.2)}>
        <path
          d={`M -900 ${horizon + 260} L -900 ${horizon - 260} L -280 ${horizon - 95} L 120 ${horizon + 120} L 120 ${horizon + 260} Z`}
          fill="#140707"
        />
        <path
          d={`M 920 ${horizon - 140} Q 1340 ${horizon - 170} 2000 ${horizon - 210} L 2000 ${horizon + 260} L 840 ${horizon + 260} Z`}
          fill="#064e3b"
          opacity="0.58"
        />
      </g>

      {/* Plane 3: Mid-far churning abyssal smoke & magma haze below (0.45) */}
      <g transform={layer(0.45)}>
        <rect
          x="-900"
          y={horizon + 90}
          width="2900"
          height="780"
          fill={`url(#${uid}-sa-abyss)`}
          opacity={0.72 + fire * 0.25}
        />
        {Array.from({ length: 10 }).map((_, i) => {
          const fx = -480 + i * 210;
          const fh = (120 + random(`${uid}-sfh-${i}`) * 110) * (0.6 + fire * 0.4);
          const sw = Math.sin(now * 3.1 + i) * 24;
          return (
            <path
              key={i}
              d={`M ${fx - 85} ${horizon + 380} C ${fx - 70} ${horizon + 260} ${fx + sw - 30} ${horizon + 340 - fh} ${fx + sw} ${horizon + 360 - fh} C ${fx + sw + 35} ${horizon + 340 - fh} ${fx + 70} ${horizon + 260} ${fx + 85} ${horizon + 380} Z`}
              fill="#ea580c"
              opacity="0.38"
            />
          );
        })}
      </g>

      {/* Plane 4: Stage near-side chasm ledge (0.82) */}
      <g transform={layer(0.82)}>
        <path
          d={`M -900 1350 L -900 ${horizon + 190} L 260 ${horizon + 250} L 80 1350 Z`}
          fill="#140808"
          stroke="#431407"
          strokeWidth="2.5"
        />
      </g>

      {/* Plane 5: Ascending Noor motes above & embers below (1.08) */}
      <g transform={layer(1.08)}>
        {Array.from({ length: 30 }).map((_, i) => {
          const isUpper = i % 2 === 0;
          const phase = (now * (0.2 + (i % 3) * 0.06) + random(`${uid}-sap-${i}`)) % 1;
          const px = -420 + random(`${uid}-sax-${i}`) * 1960;
          const py = isUpper ? 680 - phase * 620 : 1280 - phase * 420;
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={1.8 + random(`${uid}-sar-${i}`) * 2.4}
              fill={isUpper ? "#fef08a" : "#fb923c"}
              opacity={Math.sin(phase * Math.PI) * 0.76}
            />
          );
        })}
      </g>
    </g>
  );
};
SiratAbyssCrossingSet.hasForeground = true;
