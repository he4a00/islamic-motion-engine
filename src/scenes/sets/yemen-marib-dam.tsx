import { interpolateColors } from "remotion";
import {
  CloudBank,
  MountainRidge,
  PalmCluster,
  VineTrellis,
  VolumetricBeam,
  WaterRipple,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Twin gardens of Saba flanked by the stepped Himyarite Ma'rib dam (Saba 34:15):
 * pre-Islamic stepped stone sluice across the gorge feeding irrigated terraces on left and right.
 */
export const YemenMaribDamSet: SceneSetComponent = ({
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
  const stoneWarm = shade(pal.paperDeep, pal.ground, 0.35);
  const stoneDark = shade(pal.groundDeep, pal.ink, 0.45);
  const terraceGreen = shade(pal.olive, pal.oliveLight, 0.42);

  if (pass === "fg") {
    return (
      <g transform={layer(1.12)} style={{ pointerEvents: "none" }}>
        {/* Flanking lush date-palm fronds and dry stone parapet outside center x: 240..840 */}
        <rect x={-10} y={base + 18} width={155} height={220} rx={6} fill={stoneDark} stroke={pal.ink} strokeWidth={2.4} />
        <rect x={935} y={base + 18} width={155} height={220} rx={6} fill={stoneDark} stroke={pal.ink} strokeWidth={2.4} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`ymd-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="68%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`ymd-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={terraceGreen} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
        <clipPath id={`ymd-canal-${uid}`}>
          <path d={`M 455 ${base - 8} L 625 ${base - 8} L 690 ${base + 210} L 390 ${base + 210} Z`} />
        </clipPath>
      </defs>

      {/* Plane 1: Highland Saba valley sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 140} fill={`url(#ymd-sky-${uid})`} />
        <CloudBank pal={pal} y={195} count={4} width={920} t={now} speed={0.35 + world.wind * 0.3} opacity={0.44} seed={3415} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={300}
          length={horizon + 150}
          angle={light.castX * 14}
          t={now}
          intensity={0.34}
        />
      </g>

      {/* Plane 2: Framing mountain gorge behind the reservoir */}
      <g transform={layer(0.22)}>
        <MountainRidge pal={pal} y={horizon + 24} height={220} layers={2} seed={3417} opacity={0.88} />
      </g>

      {/* Plane 3: Stepped Himyarite stone sluice dam & reservoir water */}
      <g transform={layer(0.45)}>
        {/* Reservoir crest behind dam */}
        <rect x={280} y={horizon - 48} width={520} height={60} fill={pal.waterDeep} opacity={0.85} />
        {/* Stepped pre-Islamic masonry dam wall */}
        <path
          d={`M 210 ${horizon + 38} L 240 ${horizon - 28} L 840 ${horizon - 28} L 870 ${horizon + 38} Z`}
          fill={stoneWarm}
          stroke={pal.ink}
          strokeWidth={2.5}
        />
        {/* Flat sluice channels spilling to left and right gardens */}
        <rect x={310} y={horizon - 16} width={36} height={54} fill={pal.water} stroke={pal.ink} strokeWidth={2} />
        <rect x={734} y={horizon - 16} width={36} height={54} fill={pal.water} stroke={pal.ink} strokeWidth={2} />
        <WaterRipple pal={pal} x={295} y={horizon + 38} width={68} height={12} t={now} waveAmplitude={2.4} seed={3419} />
        <WaterRipple pal={pal} x={718} y={horizon + 38} width={68} height={12} t={now} waveAmplitude={2.4} seed={3421} />
      </g>

      {/* Plane 4: Twin lush gardens — right and left terraces */}
      <g transform={layer(0.68)}>
        <PalmCluster pal={pal} x={150} y={base - 14} scale={0.95} count={3} withDates wind={world.wind} t={now} seed={3423} />
        <PalmCluster pal={pal} x={930} y={base - 14} scale={0.95} count={3} withDates wind={world.wind} t={now} seed={3425} />
        <VineTrellis pal={pal} x={235} y={base - 12} width={175} height={125} wind={world.wind} t={now} seed={3427} />
        <VineTrellis pal={pal} x={845} y={base - 12} width={175} height={125} wind={world.wind} t={now} seed={3429} />
      </g>

      {/* Plane 5: Irrigated stone walkway & fertile valley floor */}
      <g transform={layer(1.0)}>
        <rect x="-80" y={base - 8} width="1240" height={640} fill={`url(#ymd-ground-${uid})`} />
        {/* Central irrigation canal path receding toward dam */}
        <path
          d={`M 455 ${base - 8} L 625 ${base - 8} L 690 ${base + 210} L 390 ${base + 210} Z`}
          fill={pal.waterDeep}
          stroke={stoneWarm}
          strokeWidth={5}
          opacity={0.78}
        />
        <g clipPath={`url(#ymd-canal-${uid})`}>
          <WaterRipple pal={pal} x={430} y={base + 95} width={220} height={24} t={now} waveAmplitude={2.5} seed={3431} />
        </g>
      </g>
    </g>
  );
};

YemenMaribDamSet.hasForeground = true;
