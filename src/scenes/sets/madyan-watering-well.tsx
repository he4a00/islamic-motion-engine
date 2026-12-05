import { interpolateColors } from "remotion";
import {
  CloudBank,
  PalmCluster,
  SandDunes,
  VolumetricBeam,
  WaterRipple,
  useLight,
} from "../kit";
import { mulberry32 } from "../random";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Desert well of Madyan (Al-Qasas 28:23-24): pre-Islamic carved limestone wellhead,
 * stone watering troughs, desert ridge, and shaded tree canopy off to the side.
 */
export const MadyanWateringWellSet: SceneSetComponent = ({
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
  const stoneLight = shade(pal.paperDeep, pal.ground, 0.35);
  const stoneDark = shade(pal.groundDeep, pal.ink, 0.45);
  const shadeGreen = shade(pal.olive, pal.oliveLight, 0.38);

  if (pass === "fg") {
    return (
      <g transform={layer(1.12)} style={{ pointerEvents: "none" }}>
        {/* Foreground desert boulders at bottom corners outside center x: 240..840 */}
        <path
          d={`M -30 ${base + 230} Q 35 ${base + 60} 128 ${base + 145} Q 150 ${base + 185} 165 ${base + 230} Z`}
          fill={stoneDark}
          stroke={pal.ink}
          strokeWidth={2.5}
        />
        <path
          d={`M 1110 ${base + 230} Q 1030 ${base + 65} 945 ${base + 150} Q 915 ${base + 185} 900 ${base + 230} Z`}
          fill={stoneDark}
          stroke={pal.ink}
          strokeWidth={2.5}
        />
      </g>
    );
  }

  const rand = mulberry32(2823);
  const pebbles = Array.from({ length: 12 }, () => ({
    x: 110 + rand() * 860,
    y: base + 22 + rand() * 140,
    r: 6 + rand() * 10,
  }));

  return (
    <g>
      <defs>
        <linearGradient id={`mad-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="68%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`mad-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Midday desert heat sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 140} fill={`url(#mad-sky-${uid})`} />
        <CloudBank pal={pal} y={200} count={3} width={780} t={now} speed={0.3 + world.wind * 0.25} opacity={0.35} seed={2825} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={300}
          length={horizon + 160}
          angle={light.castX * 14}
          t={now}
          intensity={0.32}
        />
      </g>

      {/* Plane 2: Layered Midian desert dunes & dry sandstone hills */}
      <g transform={layer(0.24)}>
        <SandDunes pal={pal} yBase={horizon + 32} layers={3} height={170} windDrift={0.25} t={now} seed={2827} />
      </g>

      {/* Plane 3: Shaded acacia/palm refuge at left side of valley */}
      <g transform={layer(0.48)}>
        <PalmCluster pal={pal} x={145} y={base - 8} scale={0.92} count={2} wind={world.wind} withDates t={now} seed={2829} />
        {/* Deep cast shade pool beneath the tree */}
        <ellipse cx={165} cy={base + 18} rx={155} ry={28} fill={shade(pal.ink, pal.groundDeep, 0.45)} opacity={0.35} />
      </g>

      {/* Plane 4: Carved ancient stone wellhead & watering trough */}
      <g transform={layer(0.75)}>
        {/* Rectangular stone trough */}
        <g transform={`translate(730 ${base - 48})`}>
          <rect x={0} y={14} width={155} height={54} rx={6} fill={stoneLight} stroke={pal.ink} strokeWidth={2.4} />
          <rect x={10} y={20} width={135} height={18} rx={4} fill={pal.waterDeep} stroke={pal.ink} strokeWidth={1.6} />
          <WaterRipple pal={pal} x={78} y={29} width={120} height={10} t={now} waveAmplitude={2.2} seed={2831} />
        </g>

        {/* Rough stone wellhead offset slightly left of center */}
        <g transform={`translate(430 ${base - 84})`}>
          <ellipse cx={0} cy={88} rx={115} ry={20} fill={stoneDark} opacity={0.38} />
          <rect x={-76} y={12} width={152} height={74} rx={8} fill={stoneLight} stroke={pal.ink} strokeWidth={2.6} />
          <line x1={-76} y1={38} x2={76} y2={38} stroke={pal.ink} strokeWidth={1.8} opacity={0.45} />
          <line x1={-76} y1={62} x2={76} y2={62} stroke={pal.ink} strokeWidth={1.8} opacity={0.45} />
          <line x1={-24} y1={12} x2={-24} y2={38} stroke={pal.ink} strokeWidth={1.8} opacity={0.45} />
          <line x1={26} y1={38} x2={26} y2={62} stroke={pal.ink} strokeWidth={1.8} opacity={0.45} />
          <ellipse cx={0} cy={12} rx={76} ry={18} fill={stoneDark} stroke={pal.ink} strokeWidth={2.5} />
          <ellipse cx={0} cy={12} rx={58} ry={11} fill={pal.waterDeep} />
          {/* Heavy unhewn rock lid beside well rim */}
          <path d="M 52 22 Q 95 -8 122 14 Q 112 34 62 32 Z" fill={stoneDark} stroke={pal.ink} strokeWidth={2.4} />
          {/* Sparse desert tuft by base */}
          <path d="M -92 84 Q -105 64 -116 68 M -92 84 Q -84 62 -76 66" stroke={shadeGreen} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      </g>

      {/* Plane 5: Packed desert sand ground plane */}
      <g transform={layer(1.0)}>
        <rect x="-80" y={base - 6} width="1240" height={640} fill={`url(#mad-ground-${uid})`} />
        {pebbles.map((p, idx) => (
          <circle key={idx} cx={p.x} cy={p.y} r={p.r} fill={stoneDark} opacity={0.45} />
        ))}
      </g>
    </g>
  );
};

MadyanWateringWellSet.hasForeground = true;
