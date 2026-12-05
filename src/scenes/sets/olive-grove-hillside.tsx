import { interpolateColors } from "remotion";
import {
  BirdFlock,
  CloudBank,
  MountainRidge,
  OliveGroveTree,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Levantine terraced olive hillside with limestone dry-stone walls, swaying olive trees & bird flocks.
 */
export const OliveGroveHillsideSet: SceneSetComponent = ({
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
  const stoneWall = shade(pal.paperDeep, pal.ground, 0.35);

  if (pass === "fg") {
    const leafDark = shade(pal.olive, pal.ink, 0.4);
    const leafSilver = shade(pal.oliveLight, pal.cream, 0.2);
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Overhanging organic olive branches keeping x:240..840 open */}
        <g opacity={0.85}>
          <path d="M -20 92 Q 86 124 196 196" fill="none" stroke={pal.wood} strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={30} cy={112} rx={54} ry={24} transform="rotate(-12 30 112)" fill={leafDark} />
          <ellipse cx={98} cy={146} rx={48} ry={21} transform="rotate(18 98 146)" fill={leafSilver} />
          <ellipse cx={162} cy={178} rx={36} ry={16} transform="rotate(24 162 178)" fill={leafDark} />
          <ellipse cx={64} cy={164} rx={38} ry={17} transform="rotate(-8 64 164)" fill={leafSilver} />
        </g>
        <g opacity={0.85}>
          <path d="M 1100 92 Q 994 124 884 196" fill="none" stroke={pal.wood} strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={1050} cy={112} rx={54} ry={24} transform="rotate(12 1050 112)" fill={leafDark} />
          <ellipse cx={982} cy={146} rx={48} ry={21} transform="rotate(-18 982 146)" fill={leafSilver} />
          <ellipse cx={918} cy={178} rx={36} ry={16} transform="rotate(-24 918 178)" fill={leafDark} />
          <ellipse cx={1016} cy={164} rx={38} ry={17} transform="rotate(8 1016 164)" fill={leafSilver} />
        </g>
        <circle cx={96} cy={156} r={5} fill={pal.oliveLight} opacity={0.95} />
        <circle cx={142} cy={184} r={4.5} fill={pal.oliveLight} opacity={0.95} />
        <circle cx={984} cy={156} r={5} fill={pal.oliveLight} opacity={0.95} />
        <circle cx={938} cy={184} r={4.5} fill={pal.oliveLight} opacity={0.95} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`ogh-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="62%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`ogh-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.oliveLight} />
          <stop offset="48%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Golden Mediterranean hillside sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 110} fill={`url(#ogh-sky-${uid})`} />
        <CloudBank pal={pal} y={190} count={4} width={960} t={now} speed={0.4 + world.wind * 0.4} opacity={0.44} seed={411} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 780 : 300}
          y={0}
          width={290}
          length={horizon + 140}
          angle={light.castX * 15}
          t={now}
          intensity={0.34}
        />
        <BirdFlock pal={pal} x={520} y={240} span={240} count={6} t={now} seed={413} opacity={0.7} />
      </g>

      {/* Plane 2: Distant terraced hills */}
      <g transform={layer(0.32)}>
        <MountainRidge pal={pal} y={horizon + 20} height={190} layers={2} seed={417} opacity={0.9} />
      </g>

      {/* Plane 3: Upper stone terrace wall & distant olive trees */}
      <g transform={layer(0.55)}>
        <path
          d={`M -40 ${horizon + 12} L 1120 ${horizon - 6} L 1120 ${horizon + 62} L -40 ${horizon + 72} Z`}
          fill={stoneWall}
          stroke={pal.inkSoft}
          strokeWidth={2}
        />
        <OliveGroveTree pal={pal} x={240} y={horizon + 14} scale={0.72} wind={world.wind + 0.2} t={now} seed={421} opacity={0.85} />
        <OliveGroveTree pal={pal} x={855} y={horizon + 4} scale={0.76} flip wind={world.wind + 0.2} t={now} seed={422} opacity={0.85} />
      </g>

      {/* Plane 4: Terraced grassy hillside ground & dry-stone border */}
      <g transform={layer(0.76)}>
        <path
          d={`M -60 ${horizon + 38} Q 290 ${horizon + 12} 540 ${horizon + 24} T 1140 ${horizon + 34} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={`url(#ogh-ground-${uid})`}
        />
        {/* Dry-stone masonry joints */}
        {Array.from({ length: 11 }, (_, idx) => (
          <rect
            key={idx}
            x={30 + idx * 96}
            y={horizon + 28 + (idx % 2) * 10}
            width={78}
            height={18}
            rx={4}
            fill={stoneWall}
            stroke={pal.inkSoft}
            strokeWidth={1.6}
            opacity={0.76}
          />
        ))}
      </g>

      {/* Plane 5: Midground ancient gnarled olive trees framing actor terrace */}
      <g transform={layer(0.95)}>
        <OliveGroveTree pal={pal} x={155} y={base + 14} scale={1.08} wind={world.wind + 0.25} t={now} seed={431} />
        <OliveGroveTree pal={pal} x={925} y={base + 18} scale={1.04} flip wind={world.wind + 0.25} t={now} seed={432} />
      </g>
    </g>
  );
};
OliveGroveHillsideSet.hasForeground = true;
