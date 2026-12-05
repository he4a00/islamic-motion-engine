import { interpolateColors } from "remotion";
import {
  CloudBank,
  MountainRidge,
  StarField,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Contemplative basalt mountain cave looking out toward layered Makkan dawn ridges.
 */
export const CaveHiraDawnSet: SceneSetComponent = ({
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
  const rockDark = shade(pal.groundDeep, pal.ink, 0.64);
  const rockMid = shade(pal.groundDeep, pal.inkSoft, 0.35);
  const rockRim = shade(pal.paperDeep, pal.saffronLight, 0.3);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Deep rugged basalt cavern mouth silhouette keeping center x:240..840 open */}
        <path
          d={`M -40 -40 L 1120 -40 L 1120 ${base + 240} L 915 ${base + 240} C 920 ${base - 60}, 975 340, 885 160 C 760 80, 320 82, 195 168 C 110 340, 165 ${base - 60}, 170 ${base + 240} L -40 ${base + 240} Z`}
          fill={rockDark}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <path
          d="M 195 168 C 320 82, 760 80, 885 160"
          fill="none"
          stroke={rockRim}
          strokeWidth={2.5}
          opacity={0.35 + light.intensity * 0.25}
        />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`chd-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="55%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <radialGradient id={`chd-dawn-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.9} />
          <stop offset="42%" stopColor={pal.sun} stopOpacity={0.45} />
          <stop offset="100%" stopColor={pal.sunGlow} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`chd-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rockMid} />
          <stop offset="52%" stopColor={pal.groundDeep} />
          <stop offset="100%" stopColor={rockDark} />
        </linearGradient>
      </defs>

      {/* Plane 1: Dawn horizon sky & fading stars */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#chd-sky-${uid})`} />
        <StarField pal={pal} count={20} yOffset={35} height={235} t={now} intensity={0.32} seed={71} />
        <circle
          cx={light.rimSide <= 0 ? 420 : 660}
          cy={horizon - 135}
          r={220}
          fill={`url(#chd-dawn-${uid})`}
          opacity={0.72 + world.glow * 0.24}
        />
        <CloudBank pal={pal} y={240} count={3} width={860} t={now} speed={0.35 + world.wind * 0.4} opacity={0.35} seed={74} />
      </g>

      {/* Plane 2: Distant Makkan valley ridges */}
      <g transform={layer(0.32)}>
        <MountainRidge pal={pal} y={horizon + 24} height={240} layers={3} seed={79} opacity={0.94} />
      </g>

      {/* Plane 3: Inner cave wall stone shelves */}
      <g transform={layer(0.55)}>
        <path
          d={`M 40 ${horizon + 30} L 295 215 L 255 ${base + 40} L 40 ${base + 40} Z`}
          fill={shade(pal.groundDeep, pal.ink, 0.42)}
          opacity={0.78}
        />
        <path
          d={`M 1040 ${horizon + 30} L 785 215 L 825 ${base + 40} L 1040 ${base + 40} Z`}
          fill={shade(pal.groundDeep, pal.ink, 0.42)}
          opacity={0.78}
        />
      </g>

      {/* Plane 4: Textured basalt cavern floor & light shaft */}
      <g transform={layer(0.76)}>
        <path
          d={`M 60 ${horizon - 8} Q 540 ${horizon - 28} 1020 ${horizon - 8} L 1080 ${base + 240} L 0 ${base + 240} Z`}
          fill={`url(#chd-floor-${uid})`}
        />
        <VolumetricBeam
          pal={pal}
          x={540}
          y={110}
          width={380}
          length={base - 80}
          angle={light.castX * 16}
          t={now}
          intensity={0.44 + world.glow * 0.22}
        />
      </g>

      {/* Plane 5: Midground fractured boulders & pebbles */}
      <g transform={layer(0.95)}>
        {[
          { x: 225, y: base - 16, rx: 46, ry: 22 },
          { x: 280, y: base + 12, rx: 28, ry: 13 },
          { x: 845, y: base - 12, rx: 52, ry: 24 },
          { x: 780, y: base + 14, rx: 24, ry: 12 },
        ].map((stone, idx) => (
          <g key={idx}>
            <ellipse
              cx={stone.x + light.castX * 14}
              cy={stone.y + 8}
              rx={stone.rx * 1.05}
              ry={stone.ry * 0.45}
              fill={light.shadowColor}
              opacity={0.32}
            />
            <ellipse
              cx={stone.x}
              cy={stone.y}
              rx={stone.rx}
              ry={stone.ry}
              fill={shade(pal.ground, pal.groundDeep, 0.52)}
              stroke={pal.ink}
              strokeWidth={2}
            />
          </g>
        ))}
      </g>
    </g>
  );
};
CaveHiraDawnSet.hasForeground = true;
