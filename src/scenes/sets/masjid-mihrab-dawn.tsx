import { interpolateColors } from "remotion";
import {
  ArchitecturalWall,
  LanternGlow,
  StoneArch,
  StoneColonade,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Grand arched prayer hall with carved stone mihrab niche, hanging lamps, and dawn shafts.
 */
export const MasjidMihrabDawnSet: SceneSetComponent = ({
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
  const stoneShadow = shade(pal.groundDeep, pal.ink, 0.35);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Flanking arcade piers keeping central x:240..840 clear */}
        <rect x={-30} y={80} width={145} height={base + 220} fill={stoneShadow} stroke={pal.ink} strokeWidth={2.5} />
        <rect x={965} y={80} width={145} height={base + 220} fill={stoneShadow} stroke={pal.ink} strokeWidth={2.5} />
        <LanternGlow pal={pal} x={145} y={240} scale={0.9} t={now} flicker={0.85} seed={711} />
        <LanternGlow pal={pal} x={935} y={240} scale={0.9} t={now} flicker={0.85} seed={712} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`mmd-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
        <linearGradient id={`mmd-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.paperDeep} />
          <stop offset="55%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Dawn clerestory glow */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#mmd-sky-${uid})`} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 740 : 340}
          y={0}
          width={320}
          length={base + 40}
          angle={light.castX * 15}
          t={now}
          intensity={0.42 + world.glow * 0.2}
        />
      </g>

      {/* Plane 2: Outer colonnade depth */}
      <g transform={layer(0.32)}>
        <StoneColonade pal={pal} x={540} y={horizon + 20} count={3} archWidth={195} archHeight={290} variant="pointed" seed={715} opacity={0.78} />
      </g>

      {/* Plane 3: Carved Qibla sanctuary wall & central mihrab niche */}
      <g transform={layer(0.55)}>
        <ArchitecturalWall pal={pal} x={40} y={240} width={1000} height={horizon - 200} niches={2} seed={721} />
        <StoneArch pal={pal} x={540} y={horizon + 16} width={185} height={295} spandrelPadding={34} variant="horseshoe" seed={722} />
        {/* Mihrab sanctuary glow lamp inside niche */}
        <LanternGlow pal={pal} x={540} y={horizon - 180} scale={1.05} t={now} flicker={0.9} seed={725} />
      </g>

      {/* Plane 4: Stone marble floor & woven prayer carpet runner */}
      <g transform={layer(0.76)}>
        <rect x="-60" y={horizon - 6} width="1200" height={base - horizon + 260} fill={`url(#mmd-floor-${uid})`} />
        <path
          d={`M 260 ${horizon + 12} L 820 ${horizon + 12} L 910 ${base + 140} L 170 ${base + 140} Z`}
          fill={shade(pal.teal, pal.terracotta, 0.32)}
          stroke={pal.saffron}
          strokeWidth={3}
          opacity={0.86}
        />
        <line x1={290} y1={horizon + 56} x2={790} y2={horizon + 56} stroke={pal.saffronLight} strokeWidth={2} opacity={0.65} />
        <line x1={230} y1={base - 20} x2={850} y2={base - 20} stroke={pal.saffronLight} strokeWidth={2} opacity={0.65} />
      </g>

      {/* Plane 5: Midground hanging brass lamps */}
      <g transform={layer(0.95)}>
        <LanternGlow pal={pal} x={320} y={320} scale={0.85} t={now} flicker={0.8} seed={731} />
        <LanternGlow pal={pal} x={760} y={320} scale={0.85} t={now} flicker={0.8} seed={732} />
      </g>
    </g>
  );
};
MasjidMihrabDawnSet.hasForeground = true;
