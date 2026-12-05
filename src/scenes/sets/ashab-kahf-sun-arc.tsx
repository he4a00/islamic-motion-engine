import { interpolateColors } from "remotion";
import {
  CloudBank,
  MountainRidge,
  VolumetricBeam,
  useLight,
} from "../kit";
import { mulberry32 } from "../random";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Natural limestone sanctuary cave of the Companions (Al-Kahf 18:17):
 * craggy mountain mouth outside and an inclining sunbeam arc sweeping across the chamber.
 */
export const AshabKahfSunArcSet: SceneSetComponent = ({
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
  const rockDark = shade(pal.groundDeep, pal.ink, 0.56);
  const rockMid = shade(pal.ground, pal.groundDeep, 0.5);
  const rockWarm = shade(pal.paperDeep, pal.sunGlow, 0.28);

  if (pass === "fg") {
    return (
      <g transform={layer(1.14)} style={{ pointerEvents: "none" }}>
        {/* Flanking rough cave boulders outside center safe lane (x: 240..840) */}
        <path
          d={`M -40 ${horizon - 220} Q 130 ${horizon + 40} 150 ${base + 240} L -40 ${base + 240} Z`}
          fill={rockDark}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <path
          d={`M 1120 ${horizon - 240} Q 950 ${horizon + 20} 930 ${base + 240} L 1120 ${base + 240} Z`}
          fill={rockDark}
          stroke={pal.ink}
          strokeWidth={3}
        />
      </g>
    );
  }

  // Sun arc shifts azimuth smoothly over normalized time without touching sanctuary center
  const arcSwing = Math.sin(now * 0.45) * 0.5 + 0.5;
  const beamX = light.rimSide >= 0 ? 700 + arcSwing * 80 : 380 - arcSwing * 80;
  const beamAngle = light.rimSide >= 0 ? -18 + arcSwing * 10 : 18 - arcSwing * 10;

  const rand = mulberry32(1817);
  const pebbles = Array.from({ length: 14 }, () => ({
    x: 110 + rand() * 860,
    y: base + 12 + rand() * 140,
    rx: 8 + rand() * 16,
    ry: 4 + rand() * 7,
  }));

  return (
    <g>
      <defs>
        <linearGradient id={`kahf-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="65%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`kahf-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rockMid} />
          <stop offset="55%" stopColor={pal.groundDeep} />
          <stop offset="100%" stopColor={rockDark} />
        </linearGradient>
        <radialGradient id={`kahf-sunspot-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.sunGlow} stopOpacity={0.55} />
          <stop offset="100%" stopColor={pal.sunGlow} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Plane 1: Distant valley sky visible through cave mouth */}
      <g transform={layer(0.06)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 140} fill={`url(#kahf-sky-${uid})`} />
        <CloudBank
          pal={pal}
          y={210}
          count={3}
          width={680}
          t={now}
          speed={0.35 + world.wind * 0.3}
          opacity={0.45}
          seed={1819}
        />
      </g>

      {/* Plane 2: Craggy Anatolian/Levantine mountain ridge outside cave */}
      <g transform={layer(0.22)}>
        <MountainRidge pal={pal} y={horizon + 20} height={240} layers={2} seed={1821} opacity={0.85} />
      </g>

      {/* Plane 3: Vaulted stone cave mouth silhouette & natural rock ceiling */}
      <g transform={layer(0.45)}>
        <path
          d={`M -60 -60 L 1140 -60 L 1140 ${horizon + 120} L 910 ${horizon + 80} Q 870 ${horizon - 290} 540 ${horizon - 330} Q 210 ${horizon - 290} 170 ${horizon + 80} L -60 ${horizon + 120} Z`}
          fill={rockDark}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <path
          d={`M 155 ${horizon + 75} Q 200 ${horizon - 275} 540 ${horizon - 315} Q 880 ${horizon - 275} 925 ${horizon + 75}`}
          fill="none"
          stroke={rockWarm}
          strokeWidth={5}
          opacity={0.36}
        />
      </g>

      {/* Plane 4: Shifting oblique sunbeam glancing right/left */}
      <g transform={layer(0.68)}>
        <VolumetricBeam
          pal={pal}
          x={beamX}
          y={horizon - 310}
          width={280}
          length={base - horizon + 440}
          angle={beamAngle}
          t={now}
          intensity={0.44}
          motes
          seed={1823}
        />
        <ellipse
          cx={light.rimSide >= 0 ? 790 : 290}
          cy={base + 48}
          rx={190}
          ry={42}
          fill={`url(#kahf-sunspot-${uid})`}
        />
      </g>

      {/* Plane 5: Textured limestone floor & sheltered rocky sanctuary */}
      <g transform={layer(1.0)}>
        <rect x="-80" y={horizon + 40} width="1240" height={base + 620 - horizon} fill={`url(#kahf-floor-${uid})`} />
        <path
          d={`M -60 ${horizon + 75} Q 540 ${horizon + 38} 1140 ${horizon + 75}`}
          fill="none"
          stroke={rockMid}
          strokeWidth={4}
          opacity={0.65}
        />
        {pebbles.map((p, idx) => (
          <ellipse
            key={idx}
            cx={p.x}
            cy={p.y}
            rx={p.rx}
            ry={p.ry}
            fill={rockMid}
            stroke={pal.ink}
            strokeWidth={1.6}
            opacity={0.72}
          />
        ))}
      </g>
    </g>
  );
};

AshabKahfSunArcSet.hasForeground = true;
