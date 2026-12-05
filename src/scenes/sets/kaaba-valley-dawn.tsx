import { interpolateColors } from "remotion";
import {
  CloudBank,
  CrowdBand,
  MountainRidge,
  StarField,
  StoneColonade,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Valley of Bakkah surrounded by Makkan ridges, distant dark-draped Sanctuary & quiet dawn.
 */
export const KaabaValleyDawnSet: SceneSetComponent = ({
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
  const basaltRock = shade(pal.groundDeep, pal.ink, 0.55);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Flanking Hijazi stone colonnade piers outside x:240..840 */}
        <path
          d={`M -40 160 L 140 245 L 110 ${base + 220} L -40 ${base + 220} Z`}
          fill={basaltRock}
          opacity={0.78}
        />
        <path
          d={`M 1120 160 L 940 245 L 970 ${base + 220} L 1120 ${base + 220} Z`}
          fill={basaltRock}
          opacity={0.78}
        />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`kvd-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="60%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`kvd-marble-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.cream} />
          <stop offset="55%" stopColor={pal.paperDeep} />
          <stop offset="100%" stopColor={pal.ground} />
        </linearGradient>
      </defs>

      {/* Plane 1: Dawn valley sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#kvd-sky-${uid})`} />
        <StarField pal={pal} count={22} yOffset={24} height={240} t={now} intensity={world.stars * 0.6 + 0.2} seed={811} />
        <CloudBank pal={pal} y={195} count={4} width={940} t={now} speed={0.35 + world.wind * 0.3} opacity={0.4} seed={812} />
        <VolumetricBeam
          pal={pal}
          x={540}
          y={0}
          width={340}
          length={horizon + 180}
          angle={light.castX * 14}
          t={now}
          intensity={0.42}
        />
      </g>

      {/* Plane 2: Surrounding Makkan basalt mountains */}
      <g transform={layer(0.32)}>
        <MountainRidge pal={pal} y={horizon + 15} height={235} layers={3} seed={817} opacity={0.92} />
      </g>

      {/* Plane 3: Distant sanctuary arcade & noble cubic Sanctuary */}
      <g transform={layer(0.55)}>
        <StoneColonade pal={pal} x={540} y={horizon + 10} count={5} archWidth={140} archHeight={180} variant="round" seed={821} opacity={0.72} />
        <g transform={`translate(540 ${horizon - 12})`}>
          <rect x={-72} y={-148} width={144} height={148} fill={shade(pal.ink, "#090a0f", 0.7)} stroke={pal.saffron} strokeWidth={2} />
          <rect x={-72} y={-114} width={144} height={14} fill={pal.saffron} />
          <rect x={-72} y={-112} width={144} height={4} fill={pal.saffronLight} />
          <rect x={16} y={-78} width={22} height={42} rx={2} fill={pal.saffron} />
        </g>
      </g>

      {/* Plane 4: Sunlit sanctuary courtyard floor + distant pilgrim silhouettes */}
      <g transform={layer(0.76)}>
        <rect x="-60" y={horizon - 4} width="1200" height={base - horizon + 260} fill={`url(#kvd-marble-${uid})`} />
        {[-320, -160, 0, 160, 320].map((gx, idx) => (
          <line
            key={idx}
            x1={540 + gx * 0.5}
            y1={horizon}
            x2={540 + gx * 1.4}
            y2={base + 180}
            stroke={pal.inkSoft}
            strokeOpacity={0.18}
            strokeWidth={1.6}
          />
        ))}
        <CrowdBand pal={pal} y={horizon + 64} count={10} minX={240} maxX={840} scale={0.4} variant="pilgrims" t={now} seed={827} opacity={0.8} />
      </g>

      {/* Plane 5: Midground stone courtyard rail & subtle shadow strips */}
      <g transform={layer(0.95)}>
        <ellipse cx={250 + light.castX * 10} cy={base + 14} rx={36} ry={10} fill={pal.ground} stroke={pal.inkSoft} strokeWidth={1.5} opacity={0.75} />
        <ellipse cx={830 + light.castX * 10} cy={base + 14} rx={36} ry={10} fill={pal.ground} stroke={pal.inkSoft} strokeWidth={1.5} opacity={0.75} />
      </g>
    </g>
  );
};
KaabaValleyDawnSet.hasForeground = true;
