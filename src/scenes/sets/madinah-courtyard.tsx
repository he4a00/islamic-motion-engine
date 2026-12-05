import { interpolateColors } from "remotion";
import {
  ArchitecturalWall,
  LanternGlow,
  PalmCluster,
  StarField,
  StoneArch,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Classical Hijazi mudbrick and palm-truss courtyard with LightRig sunbeams and lanterns.
 */
export const MadinahCourtyardSet: SceneSetComponent = ({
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
  const timberCol = shade(pal.wood, pal.ink, 0.25);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Palm-trunk architectural posts at outer margins leaving center open */}
        <rect x={16} y={40} width={58} height={base + 220} fill={shade(timberCol, pal.ink, 0.35)} stroke={pal.ink} strokeWidth={2.6} />
        <rect x={1006} y={40} width={58} height={base + 220} fill={shade(timberCol, pal.ink, 0.35)} stroke={pal.ink} strokeWidth={2.6} />
        <LanternGlow pal={pal} x={105} y={245} scale={0.9} t={now} flicker={0.8} seed={201} />
        <LanternGlow pal={pal} x={975} y={245} scale={0.9} t={now} flicker={0.8} seed={202} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`mc-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="65%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`mc-sand-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.paperDeep} />
          <stop offset="50%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Warm Hijazi open courtyard sky */}
      <g transform={layer(0.08)}>
        <rect x="-60" y="-60" width="1200" height={horizon + 100} fill={`url(#mc-sky-${uid})`} />
        <StarField pal={pal} count={16} yOffset={25} height={195} t={now} intensity={world.stars * 0.7 + 0.15} seed={211} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 780 : 300}
          y={0}
          width={300}
          length={base + 20}
          angle={light.castX * 15}
          t={now}
          intensity={0.38}
        />
      </g>

      {/* Plane 2: Date palms rising beyond courtyard enclosure wall */}
      <g transform={layer(0.32)}>
        <PalmCluster pal={pal} x={225} y={horizon + 20} count={2} scale={1.0} wind={world.wind + 0.18} t={now} opacity={0.82} seed={215} />
        <PalmCluster pal={pal} x={855} y={horizon + 20} count={2} scale={0.95} wind={world.wind + 0.18} t={now} opacity={0.82} seed={216} />
      </g>

      {/* Plane 3: Hijazi colonnade arches & mudbrick walls */}
      <g transform={layer(0.55)}>
        <ArchitecturalWall pal={pal} x={40} y={420} width={1000} height={horizon - 375} niches={4} seed={221} />
        <StoneArch pal={pal} x={315} y={horizon + 14} width={170} height={250} spandrelPadding={30} variant="round" seed={222} />
        <StoneArch pal={pal} x={540} y={horizon + 14} width={190} height={275} spandrelPadding={30} variant="round" seed={223} />
        <StoneArch pal={pal} x={765} y={horizon + 14} width={170} height={250} spandrelPadding={30} variant="round" seed={224} />
        {/* Palm-trunk pergola roof beams casting LightRig stripes */}
        {[-360, -240, -120, 0, 120, 240, 360].map((bx, idx) => (
          <rect
            key={idx}
            x={540 + bx - 10}
            y={128}
            width={20}
            height={175}
            rx={6}
            fill={timberCol}
            stroke={pal.ink}
            strokeWidth={1.6}
            opacity={0.76}
          />
        ))}
        <rect x={40} y={138} width={1000} height={24} fill={timberCol} stroke={pal.ink} strokeWidth={2} />
      </g>

      {/* Plane 4: Packed earth floor with pergola shadow bars */}
      <g transform={layer(0.76)}>
        <rect x="-60" y={horizon - 4} width="1200" height={base - horizon + 260} fill={`url(#mc-sand-${uid})`} />
        {[-320, -190, -60, 70, 200, 330].map((sx, idx) => (
          <polygon
            key={idx}
            points={`${540 + sx},${horizon + 12} ${540 + sx + 28},${horizon + 12} ${540 + sx + 28 + light.castX * 85},${base + 140} ${540 + sx + light.castX * 85},${base + 140}`}
            fill={light.shadowColor}
            opacity={0.09 + light.intensity * 0.08}
          />
        ))}
      </g>

      {/* Plane 5: Midground clay water pitcher & woven floor mat */}
      <g transform={layer(0.95)}>
        <path
          d={`M 380 ${base + 18} L 700 ${base + 18} L 745 ${base + 78} L 335 ${base + 78} Z`}
          fill={shade(pal.paperDeep, pal.terracotta, 0.25)}
          stroke={pal.inkSoft}
          strokeWidth={2}
          opacity={0.78}
        />
        <ellipse cx={845 + light.castX * 10} cy={base + 6} rx={18} ry={5} fill={light.shadowColor} opacity={0.28} />
        <path
          d={`M 832 ${base - 38} C 824 ${base - 18}, 826 ${base + 2}, 836 ${base + 6} L 854 ${base + 6} C 864 ${base + 2}, 866 ${base - 18}, 858 ${base - 38} L 852 ${base - 48} L 838 ${base - 48} Z`}
          fill={pal.terracotta}
          stroke={pal.ink}
          strokeWidth={2}
        />
      </g>
    </g>
  );
};
MadinahCourtyardSet.hasForeground = true;
