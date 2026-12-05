import { interpolateColors } from "remotion";
import {
  BirdFlock,
  CloudBank,
  CrowdBand,
  MountainRidge,
  StarField,
  TorchBrazier,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Steep Aqabah mountain canyon pass with winding caravan trail, distant travelers & braziers.
 */
export const MountainCaravanPassSet: SceneSetComponent = ({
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
  const cliffDark = shade(pal.groundDeep, pal.ink, 0.48);
  const cliffMid = shade(pal.ground, pal.groundDeep, 0.56);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Left & right towering canyon crags outside x:240..840 */}
        <path
          d={`M -40 40 L 175 180 L 135 540 L 190 ${base + 240} L -40 ${base + 240} Z`}
          fill={cliffDark}
          stroke={pal.ink}
          strokeWidth={2.6}
        />
        <path
          d={`M 1120 40 L 905 180 L 945 540 L 890 ${base + 240} L 1120 ${base + 240} Z`}
          fill={cliffDark}
          stroke={pal.ink}
          strokeWidth={2.6}
        />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`mcp-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="60%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`mcp-trail-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.paperDeep} />
          <stop offset="55%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: High mountain pass sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#mcp-sky-${uid})`} />
        <StarField pal={pal} count={18} yOffset={30} height={230} t={now} intensity={world.stars * 0.8 + 0.12} seed={511} />
        <CloudBank pal={pal} y={195} count={3} width={880} t={now} speed={0.4 + world.wind * 0.4} opacity={0.38} seed={512} />
        <BirdFlock pal={pal} x={540} y={210} span={210} count={5} t={now} seed={513} opacity={0.68} />
      </g>

      {/* Plane 2: Steep layered mountain crags */}
      <g transform={layer(0.32)}>
        <MountainRidge pal={pal} y={horizon + 40} height={270} layers={3} seed={517} snowCaps />
      </g>

      {/* Plane 3: Flanking canyon walls forming narrow pass */}
      <g transform={layer(0.55)}>
        <path
          d={`M -40 280 L 340 420 L 295 ${horizon + 95} L -40 ${horizon + 95} Z`}
          fill={cliffMid}
          stroke={pal.ink}
          strokeWidth={2.2}
        />
        <path
          d={`M 1120 265 L 740 420 L 785 ${horizon + 95} L 1120 ${horizon + 95} Z`}
          fill={cliffMid}
          stroke={pal.ink}
          strokeWidth={2.2}
        />
      </g>

      {/* Plane 4: Winding rocky mountain trail + distant caravan travelers */}
      <g transform={layer(0.76)}>
        <path
          d={`M -60 ${horizon + 20} L 1140 ${horizon + 20} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={`url(#mcp-trail-${uid})`}
        />
        <path
          d={`M 455 ${horizon + 20} C 430 ${horizon + 75}, 620 ${horizon + 125}, 565 ${base + 240} L 285 ${base + 240} C 360 ${horizon + 125}, 395 ${horizon + 75}, 415 ${horizon + 20} Z`}
          fill={shade(pal.paperDeep, pal.ground, 0.5)}
          opacity={0.72}
        />
        <CrowdBand pal={pal} y={horizon + 68} count={7} minX={340} maxX={740} scale={0.42} variant="caravan" t={now} seed={523} opacity={0.86} />
      </g>

      {/* Plane 5: Midground boulders & waystation torch braziers */}
      <g transform={layer(0.95)}>
        <TorchBrazier pal={pal} x={230} y={base + 6} scale={0.92} t={now} seed={530} glowIntensity={0.82} />
        <TorchBrazier pal={pal} x={850} y={base + 6} scale={0.92} t={now} seed={531} glowIntensity={0.82} />
        <ellipse cx={275 + light.castX * 8} cy={base + 24} rx={36} ry={13} fill={cliffMid} stroke={pal.ink} strokeWidth={1.8} />
        <ellipse cx={805 + light.castX * 8} cy={base + 24} rx={38} ry={14} fill={cliffMid} stroke={pal.ink} strokeWidth={1.8} />
      </g>
    </g>
  );
};
MountainCaravanPassSet.hasForeground = true;
