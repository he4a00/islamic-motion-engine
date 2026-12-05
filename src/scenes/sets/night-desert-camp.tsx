import { interpolateColors } from "remotion";
import {
  CampfireGlow,
  CrescentHorizon,
  SandDunes,
  StarField,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Starlit desert encampment with CrescentHorizon, rolling dunes, nomad tents & CampfireGlow.
 */
export const NightDesertCampSet: SceneSetComponent = ({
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
  const nightTop = shade(pal.skyTop, pal.ink, 0.56);
  const nightBot = shade(pal.skyBottom, pal.ink, 0.38);
  const tentCloth = shade(pal.groundDeep, pal.ink, 0.45);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Desert dune rim silhouette edges keeping center open */}
        <path d={`M -40 ${base + 185} Q 95 ${base + 85} 215 ${base + 185} Z`} fill={shade(pal.groundDeep, pal.ink, 0.6)} />
        <path d={`M 1120 ${base + 185} Q 985 ${base + 85} 865 ${base + 185} Z`} fill={shade(pal.groundDeep, pal.ink, 0.6)} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`ndc-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={nightTop} />
          <stop offset="100%" stopColor={nightBot} />
        </linearGradient>
        <linearGradient id={`ndc-sand-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(pal.ground, pal.ink, 0.3)} />
          <stop offset="100%" stopColor={shade(pal.groundDeep, pal.ink, 0.5)} />
        </linearGradient>
      </defs>

      {/* Plane 1: Clear nocturnal desert sky & crescent moon */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#ndc-sky-${uid})`} />
        <StarField pal={pal} count={52} yOffset={24} height={horizon - 60} t={now} intensity={0.88} seed={1511} />
        <CrescentHorizon pal={pal} x={light.rimSide >= 0 ? 785 : 295} y={195} radius={42} glow={0.9} t={now} />
      </g>

      {/* Plane 2: Midnight desert dunes */}
      <g transform={layer(0.32)}>
        <SandDunes pal={pal} yBase={horizon + 24} height={165} layers={3} windDrift={world.wind} t={now} seed={1517} />
      </g>

      {/* Plane 3: Distant Bedouin nomad tents */}
      <g transform={layer(0.55)}>
        {[240, 825].map((tx, idx) => (
          <g key={idx} transform={`translate(${tx} ${horizon + 18})`}>
            <polygon points="-95,0 -35,-76 35,-76 95,0" fill={tentCloth} stroke={pal.ink} strokeWidth={2} />
            <polygon points="-24,0 -14,-52 14,-52 24,0" fill={pal.saffron} opacity={0.32} />
            <line x1={-35} y1={-76} x2={-115} y2={0} stroke={pal.inkSoft} strokeWidth={1.6} />
            <line x1={35} y1={-76} x2={115} y2={0} stroke={pal.inkSoft} strokeWidth={1.6} />
          </g>
        ))}
      </g>

      {/* Plane 4: Encampment ground catching warm central fire glow */}
      <g transform={layer(0.76)}>
        <rect x="-60" y={horizon - 4} width="1200" height={base - horizon + 260} fill={`url(#ndc-sand-${uid})`} />
      </g>

      {/* Plane 5: Warm CampfireGlow + travel carpet */}
      <g transform={layer(0.95)}>
        <ellipse cx={540} cy={base + 14} rx={165} ry={34} fill={shade(pal.terracotta, pal.groundDeep, 0.4)} opacity={0.55} />
        <CampfireGlow pal={pal} x={540} y={base + 18} scale={1.08} t={now} seed={1525} />
      </g>
    </g>
  );
};
NightDesertCampSet.hasForeground = true;
