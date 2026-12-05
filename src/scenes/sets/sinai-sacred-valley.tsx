import { interpolateColors } from "remotion";
import {
  CloudBank,
  MountainRidge,
  StarField,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Nocturnal Sacred Valley of Tuwa in Sinai with starlit ridges and radiant Sacred Fire.
 */
export const SinaiSacredValleySet: SceneSetComponent = ({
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
  const nightSkyTop = shade(pal.skyTop, pal.ink, 0.52);
  const nightSkyBot = shade(pal.skyBottom, pal.ink, 0.35);
  const flamePulse = 1 + Math.sin(now * 6.5) * 0.07;

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Flanking dark Sinai crag silhouettes */}
        <path
          d={`M -40 120 L 185 320 L 140 ${base + 220} L -40 ${base + 220} Z`}
          fill={shade(pal.groundDeep, pal.ink, 0.65)}
        />
        <path
          d={`M 1120 120 L 895 320 L 940 ${base + 220} L 1120 ${base + 220} Z`}
          fill={shade(pal.groundDeep, pal.ink, 0.65)}
        />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`ssv-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={nightSkyTop} />
          <stop offset="100%" stopColor={nightSkyBot} />
        </linearGradient>
        <radialGradient id={`ssv-fire-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.96} />
          <stop offset="28%" stopColor={pal.saffronLight} stopOpacity={0.78} />
          <stop offset="62%" stopColor={pal.saffron} stopOpacity={0.34} />
          <stop offset="100%" stopColor={pal.terracotta} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`ssv-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(pal.groundDeep, pal.ink, 0.35)} />
          <stop offset="65%" stopColor={pal.groundDeep} />
          <stop offset="100%" stopColor={shade(pal.groundDeep, pal.ink, 0.5)} />
        </linearGradient>
      </defs>

      {/* Plane 1: Starlit Sinai night vault */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#ssv-sky-${uid})`} />
        <StarField pal={pal} count={48} yOffset={24} height={horizon - 80} t={now} intensity={0.85} seed={911} />
        <CloudBank pal={pal} y={240} count={3} width={880} t={now} speed={0.25 + world.wind * 0.25} opacity={0.25} seed={912} />
      </g>

      {/* Plane 2: Rugged Sinai mountain slopes */}
      <g transform={layer(0.32)}>
        <MountainRidge pal={pal} y={horizon + 25} height={260} layers={3} seed={917} />
      </g>

      {/* Plane 3: Radiant Sacred Fire illuminating the green desert shrub */}
      <g transform={layer(0.55)}>
        <g transform={`translate(${light.rimSide >= 0 ? 735 : 345} ${horizon - 28})`}>
          <circle cx={0} cy={-48} r={145 * flamePulse} fill={`url(#ssv-fire-${uid})`} />
          <ellipse cx={0} cy={-16} rx={48} ry={28} fill={shade(pal.olive, pal.ink, 0.25)} stroke={pal.ink} strokeWidth={2} />
          <path
            d={`M -22 -16 C -26 -54, -8 -84, 0 -106 C 12 -82, 28 -50, 22 -16 Z`}
            fill={pal.saffron}
            opacity={0.92}
          />
          <path
            d={`M -11 -16 C -14 -42, -4 -66, 0 -84 C 6 -66, 14 -40, 11 -16 Z`}
            fill={pal.cream}
            opacity={0.95}
          />
        </g>
      </g>

      {/* Plane 4: Basalt valley floor catching warm fire reflections */}
      <g transform={layer(0.76)}>
        <path
          d={`M -60 ${horizon - 10} Q 540 ${horizon - 30} 1140 ${horizon - 10} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={`url(#ssv-floor-${uid})`}
        />
        <ellipse
          cx={light.rimSide >= 0 ? 735 : 345}
          cy={horizon + 28}
          rx={220}
          ry={42}
          fill={pal.saffronLight}
          opacity={0.18 * flamePulse}
        />
      </g>

      {/* Plane 5: Midground Sinai stones */}
      <g transform={layer(0.95)}>
        {[235, 295, 795, 860].map((rx, idx) => (
          <ellipse
            key={idx}
            cx={rx}
            cy={base + 6 + (idx % 2) * 14}
            rx={34}
            ry={14}
            fill={shade(pal.groundDeep, pal.ink, 0.42)}
            stroke={pal.ink}
            strokeWidth={1.8}
          />
        ))}
      </g>
    </g>
  );
};
SinaiSacredValleySet.hasForeground = true;
