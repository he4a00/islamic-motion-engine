import { interpolateColors } from "remotion";
import {
  CloudBank,
  CypressTree,
  PalmCluster,
  VineTrellis,
  VolumetricBeam,
  WaterRipple,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Parable of the Two Gardens — grapevine trellises, date palms, cypresses, and central stream.
 */
export const VineyardTwoGardensSet: SceneSetComponent = ({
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
  const leafDark = shade(pal.olive, pal.ink, 0.35);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Overhanging vine boughs & grape clusters keeping x:240..840 open */}
        <path d="M -20 110 Q 95 140 185 190" fill="none" stroke={pal.wood} strokeWidth={7} />
        <ellipse cx={46} cy={128} rx={48} ry={22} fill={leafDark} opacity={0.85} />
        <ellipse cx={125} cy={162} rx={38} ry={18} fill={pal.olive} opacity={0.85} />
        <circle cx={96} cy={186} r={7} fill={pal.grape} />
        <circle cx={108} cy={186} r={7} fill={pal.grape} />
        <circle cx={102} cy={196} r={6} fill={pal.grapeLight} />

        <path d="M 1100 110 Q 985 140 895 190" fill="none" stroke={pal.wood} strokeWidth={7} />
        <ellipse cx={1034} cy={128} rx={48} ry={22} fill={leafDark} opacity={0.85} />
        <ellipse cx={955} cy={162} rx={38} ry={18} fill={pal.olive} opacity={0.85} />
        <circle cx={984} cy={186} r={7} fill={pal.grape} />
        <circle cx={972} cy={186} r={7} fill={pal.grape} />
        <circle cx={978} cy={196} r={6} fill={pal.grapeLight} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`vtg-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="65%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`vtg-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.oliveLight} />
          <stop offset="55%" stopColor={pal.olive} />
          <stop offset="100%" stopColor={shade(pal.olive, pal.groundDeep, 0.4)} />
        </linearGradient>
      </defs>

      {/* Plane 1: Sunlit orchard sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#vtg-sky-${uid})`} />
        <CloudBank pal={pal} y={185} count={4} width={920} t={now} speed={0.35 + world.wind * 0.4} opacity={0.42} seed={1311} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 770 : 310}
          y={0}
          width={290}
          length={horizon + 150}
          angle={light.castX * 14}
          t={now}
          intensity={0.35}
        />
      </g>

      {/* Plane 2: Distant green hills & cypresses */}
      <g transform={layer(0.32)}>
        <path
          d={`M -60 ${horizon + 20} Q 290 ${horizon - 90} 540 ${horizon - 28} T 1140 ${horizon + 18} L 1140 ${horizon + 140} L -60 ${horizon + 140} Z`}
          fill={pal.hillFar}
        />
        <CypressTree pal={pal} x={175} y={horizon + 12} scale={0.78} wind={world.wind} t={now} seed={1315} />
        <CypressTree pal={pal} x={905} y={horizon + 12} scale={0.82} wind={world.wind} t={now} seed={1316} />
      </g>

      {/* Plane 3: Date palms flanking twin vineyard gardens */}
      <g transform={layer(0.55)}>
        <PalmCluster pal={pal} x={540} y={horizon + 8} count={2} scale={0.82} withDates wind={world.wind} t={now} seed={1321} />
      </g>

      {/* Plane 4: Terraced orchard meadow & central irrigation stream */}
      <g transform={layer(0.76)}>
        <rect x="-60" y={horizon - 4} width="1200" height={base - horizon + 260} fill={`url(#vtg-ground-${uid})`} />
        <path
          d={`M 505 ${horizon - 4} C 490 ${horizon + 65}, 455 ${base + 10}, 420 ${base + 220} L 660 ${base + 220} C 625 ${base + 10}, 590 ${horizon + 65}, 575 ${horizon - 4} Z`}
          fill={pal.water}
          opacity={0.88}
        />
        <WaterRipple pal={pal} x={430} y={base - 16} width={220} height={54} t={now} seed={1325} />
      </g>

      {/* Plane 5: Heavy grapevine trellises framing sides */}
      <g transform={layer(0.95)}>
        <VineTrellis pal={pal} x={215} y={base - 6} width={255} height={225} wind={world.wind} t={now} seed={1331} />
        <VineTrellis pal={pal} x={865} y={base - 6} width={255} height={225} wind={world.wind} t={now} seed={1332} />
      </g>
    </g>
  );
};
VineyardTwoGardensSet.hasForeground = true;
