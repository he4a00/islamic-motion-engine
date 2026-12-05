import { interpolateColors } from "remotion";
import {
  ArchitecturalWall,
  CloudBank,
  CrowdBand,
  LanternGlow,
  MarketAwning,
  StoneArch,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Sunlit classical souq corridor with pointed arch niches, billowing awnings, lanterns & crowd depth.
 */
export const AncientSouqBazaarSet: SceneSetComponent = ({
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
  const stoneWarm = shade(pal.paperDeep, pal.ground, 0.38);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Framing stone market piers & draped awning edge outside x:240..840 */}
        <rect
          x={-40}
          y={80}
          width={155}
          height={base + 220}
          fill={shade(pal.groundDeep, pal.ink, 0.45)}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <rect
          x={965}
          y={80}
          width={155}
          height={base + 220}
          fill={shade(pal.groundDeep, pal.ink, 0.45)}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <path
          d="M 110 140 Q 210 195 110 265 Z"
          fill={pal.terracotta}
          opacity={0.78}
        />
        <path
          d="M 970 140 Q 870 195 970 265 Z"
          fill={pal.terracotta}
          opacity={0.78}
        />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`sq-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
        <linearGradient id={`sq-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.paperDeep} />
          <stop offset="48%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Open courtyard sky strip between souq facades */}
      <g transform={layer(0.08)}>
        <rect x="-60" y="-60" width="1200" height={horizon + 90} fill={`url(#sq-sky-${uid})`} />
        <CloudBank pal={pal} y={145} count={3} width={820} t={now} speed={0.45 + world.wind * 0.4} opacity={0.42} seed={111} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 740 : 340}
          y={0}
          width={280}
          length={base + 40}
          angle={light.castX * 18}
          t={now}
          intensity={0.34}
        />
      </g>

      {/* Plane 2: Distant city dome & courtyard arches */}
      <g transform={layer(0.32)}>
        <StoneArch pal={pal} x={540} y={horizon + 20} width={250} height={310} spandrelPadding={42} variant="pointed" opacity={0.78} seed={114} />
        <path
          d={`M 140 ${horizon + 30} L 140 245 Q 245 185 350 245 L 350 ${horizon + 30} Z`}
          fill={pal.hillFar}
          opacity={0.72}
        />
        <path
          d={`M 730 ${horizon + 30} L 730 235 Q 840 178 950 235 L 950 ${horizon + 30} Z`}
          fill={pal.hillFar}
          opacity={0.72}
        />
      </g>

      {/* Plane 3: Flanking masonry shop walls with niches */}
      <g transform={layer(0.55)}>
        <ArchitecturalWall pal={pal} x={30} y={280} width={310} height={470} niches={2} seed={117} />
        <ArchitecturalWall pal={pal} x={740} y={280} width={310} height={470} niches={2} seed={118} />
        <MarketAwning pal={pal} x={225} y={495} width={220} height={68} wind={world.wind + 0.2} t={now} seed={120} />
        <MarketAwning pal={pal} x={855} y={495} width={220} height={68} wind={world.wind + 0.2} t={now} seed={121} />
      </g>

      {/* Plane 4: Cobblestone bazaar floor + background crowd */}
      <g transform={layer(0.76)}>
        <rect x="-60" y={horizon - 10} width="1200" height={base - horizon + 260} fill={`url(#sq-floor-${uid})`} />
        {/* Flagstone perspective lines */}
        {[-360, -180, 0, 180, 360].map((dx, idx) => (
          <line
            key={idx}
            x1={540 + dx * 0.45}
            y1={horizon}
            x2={540 + dx * 1.45}
            y2={base + 180}
            stroke={pal.inkSoft}
            strokeOpacity={0.22}
            strokeWidth={2}
          />
        ))}
        {[horizon + 50, horizon + 120, base - 20].map((ry, idx) => (
          <line
            key={idx}
            x1={-40}
            y1={ry}
            x2={1120}
            y2={ry}
            stroke={pal.inkSoft}
            strokeOpacity={0.2}
            strokeWidth={1.8}
          />
        ))}
        <CrowdBand pal={pal} y={horizon + 75} count={8} minX={260} maxX={820} scale={0.44} variant="market" t={now} seed={125} opacity={0.85} />
      </g>

      {/* Plane 5: Midground hanging brass lanterns & display amphorae */}
      <g transform={layer(0.95)}>
        <LanternGlow pal={pal} x={245} y={415} scale={0.95} t={now} flicker={0.85} seed={130} />
        <LanternGlow pal={pal} x={835} y={415} scale={0.95} t={now} flicker={0.85} seed={131} />
        {[175, 215, 865, 905].map((ax, idx) => (
          <g key={idx} transform={`translate(${ax} ${base - 4})`}>
            <ellipse cx={light.castX * 8} cy={4} rx={15} ry={4} fill={light.shadowColor} opacity={0.26} />
            <path
              d="M -10 -32 C -14 -16, -12 -2, -6 2 L 6 2 C 12 -2, 14 -16, 10 -32 L 5 -38 L -5 -38 Z"
              fill={idx % 2 === 0 ? pal.terracotta : stoneWarm}
              stroke={pal.ink}
              strokeWidth={1.8}
            />
          </g>
        ))}
      </g>
    </g>
  );
};
AncientSouqBazaarSet.hasForeground = true;
