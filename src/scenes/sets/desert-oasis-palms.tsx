import { interpolateColors } from "remotion";
import {
  BirdFlock,
  CloudBank,
  PalmCluster,
  SandDunes,
  VolumetricBeam,
  WaterRipple,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Arabian desert oasis lagoon framed by rolling dunes, swaying date palms, and sunlit ripples.
 */
export const DesertOasisPalmsSet: SceneSetComponent = ({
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
        {/* Date palm frond arcs in upper corners keeping center x:240..840 open */}
        <path d="M -20 110 Q 95 128 195 198" fill="none" stroke={leafDark} strokeWidth={12} strokeLinecap="round" opacity={0.85} />
        <path d="M -20 148 Q 75 162 155 224" fill="none" stroke={pal.olive} strokeWidth={9} strokeLinecap="round" opacity={0.8} />
        <path d="M 1100 110 Q 985 128 885 198" fill="none" stroke={leafDark} strokeWidth={12} strokeLinecap="round" opacity={0.85} />
        <path d="M 1100 148 Q 1005 162 925 224" fill="none" stroke={pal.olive} strokeWidth={9} strokeLinecap="round" opacity={0.8} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`dop-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="62%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`dop-pool-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(pal.water, pal.cream, 0.3)} />
          <stop offset="100%" stopColor={pal.waterDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Sunlit desert sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#dop-sky-${uid})`} />
        <CloudBank pal={pal} y={190} count={3} width={840} t={now} speed={0.4 + world.wind * 0.4} opacity={0.44} seed={1011} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={290}
          length={horizon + 150}
          angle={light.castX * 14}
          t={now}
          intensity={0.34}
        />
        <BirdFlock pal={pal} x={480} y={230} span={220} count={5} t={now} seed={1013} />
      </g>

      {/* Plane 2: Distant wind-swept dunes */}
      <g transform={layer(0.32)}>
        <SandDunes pal={pal} yBase={horizon + 20} height={155} layers={3} windDrift={world.wind} t={now} seed={1017} />
      </g>

      {/* Plane 3: Oasis date palm groves */}
      <g transform={layer(0.55)}>
        <PalmCluster pal={pal} x={225} y={horizon + 24} count={3} scale={0.95} withDates wind={world.wind + 0.25} t={now} seed={1021} />
        <PalmCluster pal={pal} x={855} y={horizon + 24} count={3} scale={0.95} withDates wind={world.wind + 0.25} t={now} seed={1022} />
      </g>

      {/* Plane 4: Oasis spring lagoon & sandy foreground shore */}
      <g transform={layer(0.76)}>
        <rect x="-60" y={horizon - 4} width="1200" height={base - horizon + 260} fill={pal.ground} />
        <ellipse cx={540} cy={horizon + 48} rx={360} ry={58} fill={`url(#dop-pool-${uid})`} stroke={pal.oliveLight} strokeWidth={4} />
        <WaterRipple pal={pal} x={290} y={horizon + 18} width={480} height={60} t={now} seed={1025} />
        <path
          d={`M -60 ${base - 48} Q 290 ${base - 68} 540 ${base - 50} T 1140 ${base - 46} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={shade(pal.ground, pal.paperDeep, 0.3)}
        />
      </g>

      {/* Plane 5: Midground oasis reeds & limestone rocks */}
      <g transform={layer(0.95)}>
        {[170, 240, 840, 910].map((ox, idx) => (
          <ellipse
            key={idx}
            cx={ox}
            cy={base - 6 + (idx % 2) * 12}
            rx={28}
            ry={11}
            fill={pal.groundDeep}
            stroke={pal.ink}
            strokeWidth={1.8}
          />
        ))}
      </g>
    </g>
  );
};
DesertOasisPalmsSet.hasForeground = true;
