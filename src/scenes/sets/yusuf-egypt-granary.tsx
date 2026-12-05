import { interpolateColors } from "remotion";
import {
  CloudBank,
  PalmCluster,
  VolumetricBeam,
  WheatField,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Ancient Egyptian royal granary courtyard (Yusuf 12:47-55):
 * pre-Islamic mudbrick dome silos, flat-lintel colonnade, golden wheat fields,
 * and stacked grain bins inside the storehouse court.
 */
export const YusufEgyptGranarySet: SceneSetComponent = ({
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
  const mudbrick = shade(pal.ground, pal.paperDeep, 0.34);
  const mudDark = shade(pal.groundDeep, pal.ink, 0.42);
  const grainGold = shade(pal.saffron, pal.sun, 0.4);

  if (pass === "fg") {
    return (
      <g transform={layer(1.12)} style={{ pointerEvents: "none" }}>
        {/* Foreground flat-lintel columns & grain sacks outside center x: 240..840 */}
        <rect x={22} y={horizon - 260} width={64} height={base - horizon + 500} fill={mudDark} stroke={pal.ink} strokeWidth={2.5} />
        <rect x={994} y={horizon - 260} width={64} height={base - horizon + 500} fill={mudDark} stroke={pal.ink} strokeWidth={2.5} />
        <ellipse cx={126} cy={base + 115} rx={52} ry={34} fill={mudbrick} stroke={pal.ink} strokeWidth={2.2} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`yeg-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="68%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`yeg-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mudbrick} />
          <stop offset="100%" stopColor={mudDark} />
        </linearGradient>
      </defs>

      {/* Plane 1: Nile harvest morning sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 140} fill={`url(#yeg-sky-${uid})`} />
        <CloudBank pal={pal} y={205} count={4} width={900} t={now} speed={0.35 + world.wind * 0.3} opacity={0.4} seed={1247} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={310}
          length={horizon + 160}
          angle={light.castX * 13}
          t={now}
          intensity={0.34}
        />
      </g>

      {/* Plane 2: Distant Nile valley palms & fertile wheat expanse */}
      <g transform={layer(0.22)}>
        <PalmCluster pal={pal} x={190} y={horizon + 24} scale={0.72} count={3} wind={world.wind} t={now} seed={1249} />
        <PalmCluster pal={pal} x={890} y={horizon + 24} scale={0.72} count={3} wind={world.wind} t={now} seed={1251} />
        <WheatField pal={pal} y={horizon + 38} width={1080} count={28} height={68} wind={world.wind} t={now} seed={1253} opacity={0.78} />
      </g>

      {/* Plane 3: Row of pre-Islamic mudbrick beehive granary silos */}
      <g transform={layer(0.44)}>
        {[240, 440, 640, 840].map((sx, idx) => (
          <g key={sx} transform={`translate(${sx} ${horizon + 42})`}>
            <path
              d="M -78 24 L -68 -95 Q 0 -172 68 -95 L 78 24 Z"
              fill={idx % 2 === 0 ? mudbrick : shade(mudbrick, pal.groundDeep, 0.25)}
              stroke={pal.ink}
              strokeWidth={2.5}
            />
            {/* Top grain hatch opening & mudbrick step ladder */}
            <ellipse cx={0} cy={-122} rx={22} ry={8} fill={mudDark} stroke={pal.ink} strokeWidth={2} />
            <rect x={-18} y={-24} width={36} height={46} fill={mudDark} stroke={pal.ink} strokeWidth={2} />
            {/* Golden wheat mound spilling into loading chute */}
            <path d="M -22 24 Q 0 -8 22 24 Z" fill={grainGold} stroke={pal.ink} strokeWidth={1.6} />
          </g>
        ))}
        {/* Flat Egyptian cornice parapet behind silos */}
        <rect x={140} y={horizon + 36} width={800} height={26} fill={mudDark} stroke={pal.ink} strokeWidth={2.2} />
      </g>

      {/* Plane 4: Flat-lintel side porticoes framing storehouse courtyard */}
      <g transform={layer(0.7)}>
        <rect x={85} y={horizon - 40} width={88} height={base - horizon + 48} fill={mudbrick} stroke={pal.ink} strokeWidth={2.2} />
        <rect x={907} y={horizon - 40} width={88} height={base - horizon + 48} fill={mudbrick} stroke={pal.ink} strokeWidth={2.2} />
        <rect x={65} y={horizon - 64} width={140} height={28} fill={mudDark} stroke={pal.ink} strokeWidth={2.2} />
        <rect x={875} y={horizon - 64} width={140} height={28} fill={mudDark} stroke={pal.ink} strokeWidth={2.2} />
      </g>

      {/* Plane 5: Courtyard terrace floor with woven grain heaps */}
      <g transform={layer(1.0)}>
        <rect x="-80" y={base - 8} width="1240" height={640} fill={`url(#yeg-floor-${uid})`} />
        <path d={`M 180 ${base + 22} Q 250 ${base - 34} 320 ${base + 22} Z`} fill={grainGold} stroke={pal.ink} strokeWidth={2} opacity={0.88} />
        <path d={`M 760 ${base + 22} Q 830 ${base - 34} 900 ${base + 22} Z`} fill={grainGold} stroke={pal.ink} strokeWidth={2} opacity={0.88} />
      </g>
    </g>
  );
};

YusufEgyptGranarySet.hasForeground = true;
