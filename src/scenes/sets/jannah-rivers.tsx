import { interpolateColors } from "remotion";
import {
  CloudBank,
  PalmCluster,
  StarField,
  StoneArch,
  VolumetricBeam,
  WaterRipple,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Gardens of Eternity beneath which rivers flow — 5-plane LightRig-aware oasis/pavilion set.
 */
export const JannahRiversSet: SceneSetComponent = ({
  pal,
  world,
  now,
  uid,
  base,
  horizon,
  layer,
  pass = "bg",
}) => {
  const light = useLight();

  if (pass === "fg") {
    const fgLeafDark = shade(pal.olive, pal.ink, 0.45);
    const fgLeafMid = shade(pal.olive, pal.ink, 0.25);
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Layered organic garden foliage boughs keeping central actor zone x:240..840 open */}
        <g opacity={0.84}>
          <path d="M -20 90 Q 90 120 198 192" fill="none" stroke={pal.wood} strokeWidth={8} strokeLinecap="round" />
          <ellipse cx={28} cy={112} rx={58} ry={28} transform="rotate(-14 28 112)" fill={fgLeafDark} />
          <ellipse cx={96} cy={142} rx={52} ry={24} transform="rotate(18 96 142)" fill={fgLeafMid} />
          <ellipse cx={162} cy={176} rx={38} ry={18} transform="rotate(24 162 176)" fill={fgLeafDark} />
          <ellipse cx={58} cy={166} rx={42} ry={20} transform="rotate(-8 58 166)" fill={fgLeafMid} />
        </g>
        <g opacity={0.84}>
          <path d="M 1100 90 Q 990 120 882 192" fill="none" stroke={pal.wood} strokeWidth={8} strokeLinecap="round" />
          <ellipse cx={1052} cy={112} rx={58} ry={28} transform="rotate(14 1052 112)" fill={fgLeafDark} />
          <ellipse cx={984} cy={142} rx={52} ry={24} transform="rotate(-18 984 142)" fill={fgLeafMid} />
          <ellipse cx={918} cy={176} rx={38} ry={18} transform="rotate(-24 918 176)" fill={fgLeafDark} />
          <ellipse cx={1022} cy={166} rx={42} ry={20} transform="rotate(8 1022 166)" fill={fgLeafMid} />
        </g>
        <ellipse cx={68} cy={156} rx={7} ry={10} fill={pal.saffron} opacity={0.9} />
        <ellipse cx={128} cy={182} rx={6.5} ry={9.5} fill={pal.date} opacity={0.9} />
        <ellipse cx={1012} cy={156} rx={7} ry={10} fill={pal.saffron} opacity={0.9} />
        <ellipse cx={952} cy={182} rx={6.5} ry={9.5} fill={pal.grape} opacity={0.9} />

        {/* Lower corner lush riverbank ferns */}
        <path
          d={`M -10 ${base + 190} Q 75 ${base + 80} 175 ${base + 195} Z`}
          fill={shade(pal.olive, pal.ink, 0.35)}
          opacity={0.72}
        />
        <path
          d={`M 1090 ${base + 190} Q 1000 ${base + 76} 905 ${base + 195} Z`}
          fill={shade(pal.olive, pal.ink, 0.35)}
          opacity={0.72}
        />
      </g>
    );
  }

  const grassLit = shade(pal.oliveLight, pal.cream, 0.22);
  const grassDark = shade(pal.olive, pal.groundDeep, 0.32);
  const waterGlow = shade(pal.water, pal.cream, 0.35);

  return (
    <g>
      <defs>
        <linearGradient id={`jr-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="55%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <radialGradient id={`jr-sun-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.9} />
          <stop offset="45%" stopColor={pal.sunGlow} stopOpacity={0.5} />
          <stop offset="100%" stopColor={pal.sunGlow} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`jr-river-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={waterGlow} />
          <stop offset="55%" stopColor={pal.water} />
          <stop offset="100%" stopColor={pal.waterDeep} />
        </linearGradient>
        <linearGradient id={`jr-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={grassLit} />
          <stop offset="48%" stopColor={pal.olive} />
          <stop offset="100%" stopColor={grassDark} />
        </linearGradient>
      </defs>

      {/* Plane 1: Luminous sky, drifting clouds & soft radiance */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 140} fill={`url(#jr-sky-${uid})`} />
        <StarField pal={pal} count={14} yOffset={20} height={240} t={now} intensity={0.22} seed={31} />
        <circle
          cx={light.rimSide >= 0 ? 790 : 290}
          cy={235}
          r={240}
          fill={`url(#jr-sun-${uid})`}
          opacity={0.75 + world.glow * 0.2}
        />
        <CloudBank pal={pal} y={195} count={4} width={960} t={now} speed={0.4 + world.wind * 0.5} opacity={0.42} seed={33} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={280}
          length={horizon + 120}
          angle={light.castX * 14}
          t={now}
          intensity={0.38}
        />
      </g>

      {/* Plane 2: Terraced emerald hills */}
      <g transform={layer(0.32)}>
        <path
          d={`M -60 ${horizon + 30} Q 210 ${horizon - 135} 540 ${horizon - 40} T 1140 ${horizon + 15} L 1140 ${horizon + 180} L -60 ${horizon + 180} Z`}
          fill={pal.hillFar}
        />
        <path
          d={`M -60 ${horizon + 70} Q 290 ${horizon - 78} 600 ${horizon - 12} T 1140 ${horizon + 55} L 1140 ${horizon + 200} L -60 ${horizon + 200} Z`}
          fill={pal.hillNear}
        />
      </g>

      {/* Plane 3: Distant arched garden pavilion colonnade */}
      <g transform={layer(0.54)}>
        <StoneArch pal={pal} x={235} y={horizon + 24} width={150} height={210} spandrelPadding={28} variant="pointed" opacity={0.76} seed={41} />
        <StoneArch pal={pal} x={845} y={horizon + 24} width={150} height={210} spandrelPadding={28} variant="pointed" opacity={0.76} seed={42} />
        <PalmCluster pal={pal} x={135} y={horizon + 36} count={2} scale={0.9} wind={world.wind + 0.2} t={now} opacity={0.85} seed={45} />
        <PalmCluster pal={pal} x={945} y={horizon + 36} count={2} scale={0.95} wind={world.wind + 0.2} t={now} opacity={0.85} seed={46} />
      </g>

      {/* Plane 4: Terraced meadow & converging crystal rivers */}
      <g transform={layer(0.76)}>
        <path
          d={`M -60 ${horizon + 4} Q 270 ${horizon - 16} 540 ${horizon} T 1140 ${horizon + 4} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={`url(#jr-ground-${uid})`}
        />
        {/* Left & right twin rivers converging */}
        <path
          d={`M 360 ${horizon} C 310 ${horizon + 58}, 220 ${base - 40}, 120 ${base + 240} L 340 ${base + 240} C 390 ${base - 40}, 430 ${horizon + 54}, 445 ${horizon} Z`}
          fill={`url(#jr-river-${uid})`}
          opacity={0.92}
        />
        <path
          d={`M 720 ${horizon} C 770 ${horizon + 58}, 860 ${base - 40}, 960 ${base + 240} L 740 ${base + 240} C 690 ${base - 40}, 650 ${horizon + 54}, 635 ${horizon} Z`}
          fill={`url(#jr-river-${uid})`}
          opacity={0.92}
        />
        <WaterRipple pal={pal} x={175} y={base - 30} width={175} height={54} t={now} seed={51} />
        <WaterRipple pal={pal} x={725} y={base - 30} width={175} height={54} t={now} seed={52} />

        {/* Central stone terrace promenade for puppets */}
        <path
          d={`M 335 ${base - 65} Q 540 ${base - 78} 745 ${base - 65} L 835 ${base + 110} Q 540 ${base + 128} 245 ${base + 110} Z`}
          fill={shade(pal.paper, pal.ground, 0.28)}
          stroke={pal.inkSoft}
          strokeOpacity={0.45}
          strokeWidth={2}
        />
      </g>

      {/* Plane 5: Midground blossoms & glowing fruit trees */}
      <g transform={layer(0.95)}>
        {[160, 290, 790, 920].map((fx, idx) => (
          <g key={idx} transform={`translate(${fx} ${base - 18 + (idx % 2) * 14})`}>
            <ellipse cx={0} cy={0} rx={22} ry={10} fill={pal.oliveLight} opacity={0.85} />
            <circle cx={-8} cy={-6} r={3} fill={pal.saffronLight} />
            <circle cx={6} cy={-8} r={2.8} fill={pal.cream} />
            <circle cx={12} cy={-3} r={2.5} fill={pal.saffron} />
          </g>
        ))}
      </g>
    </g>
  );
};
JannahRiversSet.hasForeground = true;
