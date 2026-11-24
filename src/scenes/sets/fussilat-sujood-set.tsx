import { CosmicMoon } from "../props/cosmicMoon";
import { CosmicSun } from "../props/cosmicSun";
import { DesertVegetation } from "../props/desertVegetation";
import { GoodPalmTree } from "../props/goodPalmTree";
import { PrayerRug } from "../props/prayerRug";
import type { SceneSetComponent } from "./types";

const NIGHT_STARS = [
  { x: -160, y: 120, r: 2.3, p: 0.2 },
  { x: -40, y: 210, r: 1.8, p: 1.1 },
  { x: 90, y: 145, r: 2.8, p: 2.0 },
  { x: 210, y: 95, r: 2.1, p: 0.7 },
  { x: 320, y: 185, r: 2.5, p: 1.8 },
  { x: 430, y: 115, r: 1.9, p: 2.5 },
  { x: 540, y: 230, r: 2.7, p: 0.4 },
  { x: 650, y: 130, r: 2.2, p: 1.4 },
  { x: 760, y: 175, r: 2.9, p: 2.2 },
  { x: 890, y: 105, r: 2.0, p: 0.9 },
  { x: 1010, y: 215, r: 2.4, p: 1.6 },
  { x: 1140, y: 140, r: 1.7, p: 2.8 },
  { x: 160, y: 310, r: 2.0, p: 1.3 },
  { x: 390, y: 280, r: 2.3, p: 0.5 },
  { x: 710, y: 295, r: 2.1, p: 2.1 },
  { x: 960, y: 330, r: 2.4, p: 1.0 },
];

/**
 * Multi-pass sculpted organic cloud (shadow base, layered puffs, rim highlight, wisps).
 */
const SculptedCloud = ({
  x,
  y,
  s = 1,
  body,
  shadow,
  light,
  opacity = 0.82,
  now,
}: {
  x: number;
  y: number;
  s?: number;
  body: string;
  shadow: string;
  light: string;
  opacity?: number;
  now: number;
}) => {
  const wisp = Math.sin(now * 1.1 + x * 0.01) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <path
        d="M -170 32 C -184 10 -142 -16 -100 -8 C -74 -42 -20 -50 18 -24 C 54 -52 116 -38 136 -6 C 174 -2 184 22 154 36 C 108 44 -124 44 -170 32 Z"
        fill={shadow}
        opacity={0.75}
      />
      <path
        d="M -164 22 C -176 0 -138 -24 -100 -14 C -82 -48 -30 -54 4 -32 C 28 -62 86 -58 108 -22 C 140 -36 174 -12 160 14 C 166 28 146 32 118 30 L -146 30 C -158 30 -162 28 -164 22 Z"
        fill={body}
      />
      <path
        d="M -106 14 C -94 -14 -54 -22 -26 -6 C -2 -28 44 -26 64 -4 C 86 -16 118 -4 120 16 C 67 24 -50 24 -106 14 Z"
        fill={shadow}
        opacity={0.22}
      />
      <path
        d="M -152 2 C -142 -16 -120 -22 -100 -14 M -78 -34 C -54 -48 -22 -48 0 -32 M 28 -46 C 56 -58 90 -48 104 -24"
        fill="none"
        stroke={light}
        strokeWidth={2.5}
        strokeLinecap="round"
        opacity={0.65}
      />
      <path
        d={`M -182 ${18 + wisp * 0.4} C -148 12 -114 22 -84 16 M 132 ${16 - wisp * 0.4} C 166 10 192 20 216 ${14 + wisp * 0.3}`}
        fill="none"
        stroke={light}
        strokeWidth={1.7}
        strokeLinecap="round"
        opacity={0.38}
      />
    </g>
  );
};

/**
 * Multi-pass sculpted mountain massif:
 * 1. Base craggy ridge silhouette
 * 2. Deep shadowed gullies & facets on the shaded flank
 * 3. Sunlit slope highlights
 * 4. Layered geological strata + crisp sunlit crest rim
 */
const SculptedMountainMassif = ({
  bodyPath,
  shadowFacets,
  litFacets,
  strataPaths,
  rimPath,
  fill,
  shadow,
  lit,
  rim,
}: {
  bodyPath: string;
  shadowFacets: string[];
  litFacets: string[];
  strataPaths: string[];
  rimPath: string;
  fill: string;
  shadow: string;
  lit: string;
  rim: string;
}) => (
  <g>
    <path d={bodyPath} fill={fill} />
    {shadowFacets.map((sf, i) => (
      <path key={`sf-${i}`} d={sf} fill={shadow} opacity={0.48} />
    ))}
    {litFacets.map((lf, i) => (
      <path key={`lf-${i}`} d={lf} fill={lit} opacity={0.32} />
    ))}
    {strataPaths.map((sp, i) => (
      <path
        key={`st-${i}`}
        d={sp}
        fill="none"
        stroke={shadow}
        strokeWidth={2.1}
        opacity={0.42}
      />
    ))}
    <path
      d={rimPath}
      fill="none"
      stroke={rim}
      strokeWidth={3}
      strokeLinecap="round"
      opacity={0.72}
    />
  </g>
);

/**
 * 1. FussilatNightDayRidgeSet (41:37a — Split-horizon night-to-dawn desert ridge)
 */
export const FussilatNightDayRidgeSet: SceneSetComponent = ({
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const windShift = Math.sin(now * 1.8) * 6;
  const cloudDrift = (now * 16) % 1600;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.3)}>
          <path
            d="M -360 980 C -220 890 -80 885 45 955 C 95 985 120 1030 135 1100 L 135 1350 L -360 1350 Z"
            fill="#090714"
            opacity={0.94}
          />
          <path
            d="M 960 990 C 1035 910 1160 880 1320 905 L 1460 950 L 1460 1350 L 960 1350 Z"
            fill="#170e07"
            opacity={0.92}
          />
          <g transform={`translate(1055 770) rotate(${windShift * 0.45})`}>
            <path
              d="M 0 0 C -65 -38 -135 -20 -185 24 C -125 -2 -58 -12 0 10 Z"
              fill="#110b06"
              opacity={0.86}
            />
            <path
              d="M 0 0 C -50 -70 -115 -82 -165 -52 C -108 -56 -52 -42 0 4 Z"
              fill="#110b06"
              opacity={0.82}
            />
          </g>
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`split-sky-${uid}`} x1="0" y1="0" x2="1" y2="0.45">
          <stop offset="0%" stopColor="#070b24" />
          <stop offset="38%" stopColor="#1e1b4b" />
          <stop offset="68%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id={`ridge-ground-${uid}`} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#1e1b38" />
          <stop offset="50%" stopColor="#452c20" />
          <stop offset="100%" stopColor="#784826" />
        </linearGradient>
      </defs>

      {/* Layer 0.08: Split Night-to-Dawn Sky with High-Detail CosmicMoon & CosmicSun */}
      <g transform={layer(0.08)}>
        <rect x={-500} y={-250} width={2200} height={1150} fill={`url(#split-sky-${uid})`} />
        {NIGHT_STARS.filter((s) => s.x < 680).map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#e0f2fe"
            opacity={0.35 + 0.6 * (0.5 + 0.5 * Math.sin(now * 2.6 + s.p))}
          />
        ))}
        <CosmicMoon x={210} y={210} scale={0.38} pal={pal} t={now} glowIntensity={0.85} />
        <CosmicSun x={895} y={275} scale={0.62} pal={pal} t={now} prominenceIntensity={0.95} />
        <SculptedCloud
          x={-200 + cloudDrift}
          y={240}
          s={0.9}
          body="#64748b"
          shadow="#1e293b"
          light="#fde68a"
          opacity={0.55}
          now={now}
        />
      </g>

      {/* Layer 0.22: Distant Sculpted Craggy Mountain Range */}
      <g transform={layer(0.22)}>
        <SculptedMountainMassif
          bodyPath="M -420 750 L -290 545 L -210 585 L -120 475 L -20 530 L 85 455 L 185 565 L 270 500 L 380 595 L 485 495 L 590 565 L 705 460 L 820 535 L 925 430 L 1055 510 L 1190 420 L 1340 535 L 1480 610 L 1480 790 L -420 790 Z"
          shadowFacets={[
            "M -120 475 L -155 620 L -75 680 L -20 530 Z",
            "M 85 455 L 40 640 L 130 685 L 185 565 Z",
            "M 485 495 L 440 655 L 540 690 L 590 565 Z",
            "M 705 460 L 660 660 L 760 700 L 820 535 Z",
            "M 925 430 L 875 650 L 980 695 L 1055 510 Z",
          ]}
          litFacets={[
            "M 85 455 L 185 565 L 130 685 Z",
            "M 705 460 L 820 535 L 760 700 Z",
            "M 925 430 L 1055 510 L 980 695 Z",
            "M 1190 420 L 1340 535 L 1245 705 Z",
          ]}
          strataPaths={[
            "M -260 610 L -15 625",
            "M 45 585 L 340 610",
            "M 465 595 L 860 570",
            "M 885 565 L 1310 580",
          ]}
          rimPath="M -120 475 L -20 530 M 85 455 L 185 565 M 485 495 L 590 565 M 705 460 L 820 535 M 925 430 L 1055 510 M 1190 420 L 1340 535"
          fill="#2d2342"
          shadow="#120d21"
          lit="#6b443b"
          rim="#fbbf24"
        />
      </g>

      {/* Layer 0.48: Mid-far Stratified Canyon Ridges & Palms */}
      <g transform={layer(0.48)}>
        <SculptedMountainMassif
          bodyPath="M -380 790 L -210 620 L -75 615 L 40 670 L 210 745 L 800 740 L 940 610 L 1110 605 L 1265 655 L 1460 770 L 1460 830 L -380 830 Z"
          shadowFacets={[
            "M -210 620 L -160 755 L -95 755 L -75 615 Z",
            "M 940 610 L 905 760 L 985 760 L 1020 608 Z",
          ]}
          litFacets={[
            "M -75 615 L 40 670 L 10 755 L -95 755 Z",
            "M 1020 608 L 1110 605 L 1265 655 L 1180 760 L 985 760 Z",
          ]}
          strataPaths={[
            "M -195 660 L 25 670",
            "M -150 705 L 95 712",
            "M 925 655 L 1240 668",
            "M 910 705 L 1295 718",
          ]}
          rimPath="M -210 620 L -75 615 L 40 670 M 940 610 L 1110 605 L 1265 655"
          fill="#4a3128"
          shadow="#24150f"
          lit="#85523a"
          rim="#f59e0b"
        />
        <GoodPalmTree x={165} y={760} scale={0.55} pal={pal} t={now} />
        <GoodPalmTree x={920} y={755} scale={0.58} pal={pal} t={now + 0.6} />
      </g>

      {/* Layer 1.0: Stage Desert Ridge Floor with Perspective Wind Ripples */}
      <g transform={layer(1.0)}>
        <rect x={-450} y={760} width={2050} height={620} fill={`url(#ridge-ground-${uid})`} />
        {[790, 825, 868, 920, 985, 1060].map((ry, i) => (
          <path
            key={i}
            d={`M -420 ${ry} Q 240 ${ry - 14} 540 ${ry + 6} T 1500 ${ry - 10}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={1.6}
            opacity={0.18 + i * 0.03}
          />
        ))}
        <DesertVegetation x={120} y={840} scale={0.85} pal={pal} t={now} />
        <DesertVegetation x={940} y={860} scale={0.95} pal={pal} t={now + 0.4} />
      </g>
    </g>
  );
};
FussilatNightDayRidgeSet.hasForeground = true;

/**
 * 2. FussilatSunMoonHorizonSet (41:37b — Wide panoramic valley with CosmicSun & CosmicMoon above)
 */
export const FussilatSunMoonHorizonSet: SceneSetComponent = ({
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const cloudDrift = (now * 20) % 1600;
  const sunBob = Math.sin(now * 0.7) * 8;
  const moonBob = Math.cos(now * 0.65) * 6;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.32)}>
          <path
            d="M -260 120 C -220 420 -205 780 -215 1300 L -290 1300 C -295 800 -285 430 -310 120 Z"
            fill="#1c120a"
            opacity={0.92}
          />
          <path
            d="M 1020 960 C 1100 890 1240 875 1420 925 L 1420 1320 L 1020 1320 Z"
            fill="#1a1109"
            opacity={0.92}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`horizon-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="35%" stopColor="#1e3a8a" />
          <stop offset="72%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id={`valley-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="50%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      <g transform={layer(0.09)}>
        <rect x={-500} y={-250} width={2200} height={1150} fill={`url(#horizon-sky-${uid})`} />
        {NIGHT_STARS.slice(0, 10).map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r * 0.85}
            fill="#f8fafc"
            opacity={0.25 + 0.45 * (0.5 + 0.5 * Math.sin(now * 2.2 + s.p))}
          />
        ))}
        <CosmicSun x={810} y={240 + sunBob} scale={0.68} pal={pal} t={now} prominenceIntensity={1} />
        <CosmicMoon x={245} y={195 + moonBob} scale={0.42} pal={pal} t={now} glowIntensity={0.9} />
        <SculptedCloud
          x={-160 + cloudDrift}
          y={330}
          s={1.05}
          body="#f8fafc"
          shadow="#64748b"
          light="#fef3c7"
          opacity={0.62}
          now={now}
        />
      </g>

      <g transform={layer(0.25)}>
        <SculptedMountainMassif
          bodyPath="M -420 750 L -210 510 L -60 490 L 85 555 L 245 645 L 440 530 L 590 485 L 755 565 L 945 450 L 1140 475 L 1315 560 L 1480 680 L 1480 790 L -420 790 Z"
          shadowFacets={[
            "M -210 510 L -150 690 L -85 700 L -60 490 Z",
            "M 590 485 L 540 685 L 640 700 L 755 565 Z",
            "M 945 450 L 895 695 L 995 710 L 1140 475 Z",
          ]}
          litFacets={[
            "M -60 490 L 85 555 L 25 705 L -85 700 Z",
            "M 945 450 L 1140 475 L 1065 715 L 995 710 Z",
          ]}
          strataPaths={[
            "M -180 580 L 110 595",
            "M 470 590 L 790 605",
            "M 920 535 L 1280 560",
          ]}
          rimPath="M -210 510 L -60 490 L 85 555 M 440 530 L 590 485 L 755 565 M 945 450 L 1140 475 L 1315 560"
          fill="#5c3424"
          shadow="#2c160d"
          lit="#9a5b3a"
          rim="#fde68a"
        />
      </g>

      <g transform={layer(0.52)}>
        <GoodPalmTree x={210} y={765} scale={0.65} pal={pal} t={now} />
        <GoodPalmTree x={885} y={770} scale={0.72} pal={pal} t={now + 0.5} />
      </g>

      <g transform={layer(1.0)}>
        <rect x={-450} y={760} width={2050} height={620} fill={`url(#valley-floor-${uid})`} />
        {[805, 855, 920, 1000].map((ry, i) => (
          <path
            key={i}
            d={`M -400 ${ry} Q 540 ${ry - 18} 1480 ${ry + 8}`}
            fill="none"
            stroke="#fde68a"
            strokeWidth={1.5}
            opacity={0.16}
          />
        ))}
        <DesertVegetation x={140} y={855} scale={0.9} pal={pal} t={now} />
        <DesertVegetation x={930} y={850} scale={1.0} pal={pal} t={now + 0.3} />
      </g>
    </g>
  );
};
FussilatSunMoonHorizonSet.hasForeground = true;

/**
 * 3. FussilatSunTempleSet (41:37c — Outdoor blazing desert hilltop under the real Sun in the sky)
 */
export const FussilatSunTempleSet: SceneSetComponent = ({
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const rayPulse = 0.85 + Math.sin(now * 2.1) * 0.15;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.3)}>
          <path
            d="M -380 960 C -220 880 -60 885 75 965 L 95 1340 L -380 1340 Z"
            fill="#241005"
            opacity={0.92}
          />
          <path
            d="M 985 975 C 1100 895 1260 885 1440 945 L 1440 1340 L 985 1340 Z"
            fill="#241005"
            opacity={0.92}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`blazing-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c2d12" />
          <stop offset="45%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>
        <linearGradient id={`sun-dune-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="55%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      {/* Layer 0.08: Blazing Solar Sky with huge CosmicSun */}
      <g transform={layer(0.08)}>
        <rect x={-500} y={-250} width={2200} height={1150} fill={`url(#blazing-sky-${uid})`} />
        <CosmicSun x={740} y={245} scale={0.95} pal={pal} t={now} prominenceIntensity={1.15} />
        {/* Diagonal solar light shafts streaming down onto the worshiper */}
        <polygon
          points="560,-100 940,-100 860,920 340,920"
          fill="#fef9c3"
          opacity={0.14 * rayPulse}
        />
      </g>

      {/* Layer 0.28: Sun-baked Sculpted Desert Crags */}
      <g transform={layer(0.28)}>
        <SculptedMountainMassif
          bodyPath="M -420 760 L -190 545 L -30 570 L 145 485 L 330 605 L 540 535 L 735 595 L 950 490 L 1160 540 L 1480 690 L 1480 800 L -420 800 Z"
          shadowFacets={[
            "M 145 485 L 95 690 L 185 710 L 330 605 Z",
            "M 950 490 L 895 700 L 1015 715 L 1160 540 Z",
          ]}
          litFacets={[
            "M -190 545 L -30 570 L -85 710 L -225 700 Z",
            "M 540 535 L 735 595 L 640 715 L 500 700 Z",
          ]}
          strataPaths={[
            "M -165 615 L 175 630",
            "M 520 620 L 1120 600",
          ]}
          rimPath="M -190 545 L -30 570 L 145 485 M 540 535 L 735 595 L 950 490 L 1160 540"
          fill="#6b3410"
          shadow="#3b1905"
          lit="#b45309"
          rim="#fde68a"
        />
      </g>

      {/* Layer 0.55: Midground Palms */}
      <g transform={layer(0.55)}>
        <GoodPalmTree x={150} y={765} scale={0.6} pal={pal} t={now} />
        <GoodPalmTree x={955} y={770} scale={0.56} pal={pal} t={now + 0.5} />
      </g>

      {/* Layer 1.0: Sunlit Desert Ridge Sand */}
      <g transform={layer(1.0)}>
        <rect x={-450} y={760} width={2050} height={620} fill={`url(#sun-dune-${uid})`} />
        {[805, 860, 930, 1020].map((ry, i) => (
          <path
            key={i}
            d={`M -400 ${ry} Q 540 ${ry - 16} 1480 ${ry + 10}`}
            fill="none"
            stroke="#fde68a"
            strokeWidth={1.6}
            opacity={0.22}
          />
        ))}
        <DesertVegetation x={125} y={855} scale={0.9} pal={pal} t={now} />
      </g>
    </g>
  );
};
FussilatSunTempleSet.hasForeground = true;

/**
 * 4. FussilatMoonTempleSet (41:37d — Outdoor starlit desert ridge under the real Moon in the sky)
 */
export const FussilatMoonTempleSet: SceneSetComponent = ({
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.3)}>
          <path
            d="M -380 960 C -220 885 -60 890 75 970 L 95 1340 L -380 1340 Z"
            fill="#020617"
            opacity={0.94}
          />
          <path
            d="M 985 975 C 1100 895 1260 890 1440 950 L 1440 1340 L 985 1340 Z"
            fill="#020617"
            opacity={0.94}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`moon-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020617" />
          <stop offset="55%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={`moon-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d1a" />
        </linearGradient>
      </defs>

      {/* Layer 0.10: Nocturnal Sky & Large CosmicMoon */}
      <g transform={layer(0.1)}>
        <rect x={-500} y={-250} width={2200} height={1150} fill={`url(#moon-sky-${uid})`} />
        {NIGHT_STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#e2e8f0"
            opacity={0.35 + 0.55 * (0.5 + 0.5 * Math.sin(now * 2.4 + s.p))}
          />
        ))}
        <CosmicMoon x={735} y={240} scale={0.78} pal={pal} t={now} glowIntensity={1.1} />
        <polygon
          points="560,-80 910,-80 840,900 320,900"
          fill="#bae6fd"
          opacity={0.07}
        />
      </g>

      {/* Layer 0.30: Moonlit Sculpted Mountain Silhouette */}
      <g transform={layer(0.3)}>
        <SculptedMountainMassif
          bodyPath="M -420 760 L -200 545 L -40 580 L 155 485 L 340 610 L 555 540 L 750 600 L 960 495 L 1170 550 L 1480 695 L 1480 800 L -420 800 Z"
          shadowFacets={[
            "M 155 485 L 105 695 L 195 710 L 340 610 Z",
            "M 960 495 L 905 700 L 1020 715 L 1170 550 Z",
          ]}
          litFacets={[
            "M -200 545 L -40 580 L -90 710 L -230 700 Z",
            "M 555 540 L 750 600 L 650 715 L 510 700 Z",
          ]}
          strataPaths={[
            "M -165 620 L 185 635",
            "M 525 625 L 1125 605",
          ]}
          rimPath="M -200 545 L -40 580 L 155 485 M 555 540 L 750 600 L 960 495 L 1170 550"
          fill="#1e293b"
          shadow="#090d1a"
          lit="#334155"
          rim="#cbd5e1"
        />
      </g>

      {/* Layer 0.55: Midground Palms */}
      <g transform={layer(0.55)}>
        <GoodPalmTree x={155} y={765} scale={0.58} pal={pal} t={now} />
        <GoodPalmTree x={950} y={770} scale={0.55} pal={pal} t={now + 0.4} />
      </g>

      {/* Layer 1.0: Moonlit Desert Ridge */}
      <g transform={layer(1.0)}>
        <rect x={-450} y={760} width={2050} height={620} fill={`url(#moon-floor-${uid})`} />
        {[805, 865, 945, 1040].map((fy, i) => (
          <path
            key={i}
            d={`M -400 ${fy} Q 540 ${fy - 14} 1480 ${fy + 8}`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth={1.5}
            opacity={0.22}
          />
        ))}
        <DesertVegetation x={125} y={855} scale={0.85} pal={pal} t={now} />
      </g>
    </g>
  );
};
FussilatMoonTempleSet.hasForeground = true;

/**
 * 5. FussilatSujoodSanctuarySet (41:37e-f — Open-air sanctuary bathed in Noor for Sujood)
 */
export const FussilatSujoodSanctuarySet: SceneSetComponent = ({
  pal,
  world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const glow = Math.max(0.4, world.glow ?? 0.9);
  const pulse = 0.9 + Math.sin(now * 2.0) * 0.1;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.26)}>
          <path
            d="M -360 990 C -210 925 -60 935 55 1015 L 55 1350 L -360 1350 Z"
            fill="#141917"
            opacity={0.88}
          />
          <path
            d="M 1025 1010 C 1130 930 1280 925 1440 990 L 1440 1350 L 1025 1350 Z"
            fill="#141917"
            opacity={0.88}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`noor-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="42%" stopColor="#134e4a" />
          <stop offset="80%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
        <linearGradient id={`noor-shaft-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.72 * glow * pulse} />
          <stop offset="65%" stopColor="#fde68a" stopOpacity={0.22 * glow} />
          <stop offset="100%" stopColor="#fde68a" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`sanctuary-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7dec8" />
          <stop offset="45%" stopColor="#cbbfa4" />
          <stop offset="100%" stopColor="#9c8d71" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-500} y={-250} width={2200} height={1150} fill={`url(#noor-sky-${uid})`} />
        <CosmicSun x={290} y={175} scale={0.26} pal={pal} t={now} prominenceIntensity={0.7} />
        <CosmicMoon x={790} y={175} scale={0.22} pal={pal} t={now} glowIntensity={0.7} />
        <polygon points="360,-200 720,-200 880,920 200,920" fill={`url(#noor-shaft-${uid})`} />
      </g>

      <g transform={layer(0.4)}>
        <rect x={-300} y={690} width={1700} height={90} fill="#57534e" />
        <GoodPalmTree x={140} y={760} scale={0.58} pal={pal} t={now} />
        <GoodPalmTree x={945} y={760} scale={0.58} pal={pal} t={now + 0.5} />
      </g>

      <g transform={layer(1.0)}>
        <rect x={-450} y={760} width={2050} height={620} fill={`url(#sanctuary-floor-${uid})`} />
        {[805, 865, 945, 1045].map((fy, i) => (
          <line
            key={i}
            x1={-400}
            y1={fy}
            x2={1480}
            y2={fy}
            stroke="#78716c"
            strokeWidth={1.6}
            opacity={0.32}
          />
        ))}
        <PrayerRug x={245} y={845} scale={0.92} pal={pal} t={now} />
        <PrayerRug x={540} y={850} scale={1.02} pal={pal} t={now} />
        <PrayerRug x={835} y={845} scale={0.92} pal={pal} t={now} />
      </g>
    </g>
  );
};
FussilatSujoodSanctuarySet.hasForeground = true;

/**
 * 6. FussilatArrogantPrideSet (41:38a — Worm's-eye monumental stone dais under storm clouds)
 */
export const FussilatArrogantPrideSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const cloudDrift = (now * 24) % 1600;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.32)}>
          <path
            d="M -380 960 L 140 990 L 170 1340 L -380 1340 Z"
            fill="#09070d"
            opacity={0.94}
          />
          <path
            d="M 940 990 L 1460 960 L 1460 1340 L 910 1340 Z"
            fill="#09070d"
            opacity={0.94}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`pride-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="55%" stopColor="#334155" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      <g transform={layer(0.1)}>
        <rect x={-500} y={-250} width={2200} height={1150} fill={`url(#pride-sky-${uid})`} />
        <SculptedCloud
          x={-180 + cloudDrift}
          y={220}
          s={1.15}
          body="#334155"
          shadow="#0f172a"
          light="#94a3b8"
          opacity={0.85}
          now={now}
        />
        <SculptedCloud
          x={420 + cloudDrift * 0.7}
          y={310}
          s={0.95}
          body="#1e293b"
          shadow="#020617"
          light="#64748b"
          opacity={0.78}
          now={now}
        />
      </g>

      <g transform={layer(0.45)}>
        {[180, 900].map((px, i) => (
          <rect key={i} x={px - 36} y={140} width={72} height={640} fill="#1e293b" />
        ))}
      </g>

      <g transform={layer(1.0)}>
        <rect x={-450} y={760} width={2050} height={620} fill="#1e293b" />
        <path
          d="M 220 880 L 860 880 L 790 800 L 290 800 Z"
          fill="#334155"
          stroke="#0f172a"
          strokeWidth={2.5}
        />
        <path
          d="M 290 800 L 790 800 L 740 755 L 340 755 Z"
          fill="#475569"
          stroke="#0f172a"
          strokeWidth={2}
        />
      </g>
    </g>
  );
};
FussilatArrogantPrideSet.hasForeground = true;

/**
 * 7. FussilatAngelsTasbihSet (41:38b-c — Celestial heavens cycling night & day with tireless tasbih)
 */
export const FussilatAngelsTasbihSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const dayMix = 0.5 + 0.5 * Math.sin(now * 0.75);
  const cloudDrift = (now * 26) % 1600;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          <SculptedCloud
            x={160}
            y={975}
            s={1.25}
            body="#fef3c7"
            shadow="#475569"
            light="#ffffff"
            opacity={0.42}
            now={now}
          />
          <SculptedCloud
            x={920}
            y={990}
            s={1.2}
            body="#e0f2fe"
            shadow="#334155"
            light="#ffffff"
            opacity={0.42}
            now={now + 1}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`angel-night-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020617" />
          <stop offset="55%" stopColor="#1e1b4b" />
          <stop offset="100%" stopColor="#312e81" />
        </linearGradient>
        <linearGradient id={`angel-day-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="55%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <radialGradient id={`angel-noor-${uid}`} cx="50%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.55} />
          <stop offset="45%" stopColor="#fef08a" stopOpacity={0.22} />
          <stop offset="100%" stopColor="#fef08a" stopOpacity={0} />
        </radialGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-500} y={-250} width={2200} height={1500} fill={`url(#angel-night-${uid})`} />
        <rect
          x={-500}
          y={-250}
          width={2200}
          height={1500}
          fill={`url(#angel-day-${uid})`}
          opacity={dayMix * 0.65}
        />
        <rect x={-500} y={-250} width={2200} height={1500} fill={`url(#angel-noor-${uid})`} />
        {NIGHT_STARS.map((s, i) => (
          <circle
            key={i}
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill="#ffffff"
            opacity={(1 - dayMix * 0.6) * (0.4 + 0.6 * (0.5 + 0.5 * Math.sin(now * 2.8 + s.p)))}
          />
        ))}
      </g>

      <g transform={layer(0.25)}>
        <g transform={`translate(540 520) rotate(${now * 4})`}>
          <circle cx={0} cy={0} r={340} fill="none" stroke="#fef08a" strokeWidth={1.6} opacity={0.26} strokeDasharray="14 10" />
          <circle cx={0} cy={0} r={460} fill="none" stroke="#e0f2fe" strokeWidth={1.4} opacity={0.22} strokeDasharray="8 12" />
        </g>
        <SculptedCloud
          x={-180 + cloudDrift}
          y={760}
          s={1.2}
          body="#e2e8f0"
          shadow="#475569"
          light="#ffffff"
          opacity={0.55}
          now={now}
        />
      </g>

      <g transform={layer(0.55)}>
        <SculptedCloud
          x={220}
          y={840}
          s={1.0}
          body="#fef3c7"
          shadow="#64748b"
          light="#ffffff"
          opacity={0.62}
          now={now + 0.4}
        />
        <SculptedCloud
          x={840}
          y={825}
          s={1.08}
          body="#f1f5f9"
          shadow="#475569"
          light="#ffffff"
          opacity={0.62}
          now={now + 1.1}
        />
      </g>

      <g transform={layer(1.0)}>
        <ellipse cx={540} cy={920} rx={680} ry={110} fill="#fef9c3" opacity={0.18} />
      </g>
    </g>
  );
};
FussilatAngelsTasbihSet.hasForeground = true;
