import { interpolateColors } from "remotion";
import {
  BirdFlock,
  CloudBank,
  MarketAwning,
  VolumetricBeam,
  WaterRipple,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Historic coastal harbor quay with stone lighthouse, bay ripples, and trade awnings.
 */
export const AncientHarborQuaysideSet: SceneSetComponent = ({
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
  const stoneMid = shade(pal.paperDeep, pal.ground, 0.38);
  const stoneDark = shade(pal.groundDeep, pal.ink, 0.4);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Mooring bollards at extreme corners outside x:240..840 */}
        <rect x={28} y={base - 20} width={54} height={240} rx={8} fill={stoneDark} stroke={pal.ink} strokeWidth={2.5} />
        <rect x={998} y={base - 20} width={54} height={240} rx={8} fill={stoneDark} stroke={pal.ink} strokeWidth={2.5} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`ahq-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="62%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`ahq-sea-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.water} />
          <stop offset="100%" stopColor={pal.waterDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Sea breeze sky & coastal sunbeams */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#ahq-sky-${uid})`} />
        <CloudBank pal={pal} y={190} count={4} width={900} t={now} speed={0.45 + world.wind * 0.4} opacity={0.44} seed={1611} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={290}
          length={horizon + 160}
          angle={light.castX * 14}
          t={now}
          intensity={0.34}
        />
        <BirdFlock pal={pal} x={450} y={230} span={240} count={6} t={now} seed={1613} />
      </g>

      {/* Plane 2: Harbor breakwater headland & classical stone lighthouse */}
      <g transform={layer(0.32)}>
        <path d={`M -60 ${horizon - 6} L 340 ${horizon - 44} L 420 ${horizon + 20} L -60 ${horizon + 20} Z`} fill={pal.hillFar} />
        <g transform={`translate(215 ${horizon - 28})`}>
          <polygon points="-28,0 -18,-155 18,-155 28,0" fill={stoneMid} stroke={pal.ink} strokeWidth={2} />
          <rect x={-22} y={-172} width={44} height={18} rx={3} fill={pal.saffron} stroke={pal.ink} strokeWidth={1.8} />
          <circle cx={0} cy={-186} r={14} fill={pal.cream} opacity={0.9} />
        </g>
      </g>

      {/* Plane 3: Shimmering harbor bay water */}
      <g transform={layer(0.55)}>
        <rect x="-80" y={horizon - 18} width="1240" height={235} fill={`url(#ahq-sea-${uid})`} />
        <WaterRipple pal={pal} x={220} y={horizon + 24} width={620} height={68} t={now} seed={1621} />
      </g>

      {/* Plane 4: Limestone quay pier deck */}
      <g transform={layer(0.76)}>
        <path
          d={`M -60 ${base - 48} L 1140 ${base - 48} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={stoneMid}
          stroke={pal.ink}
          strokeWidth={2.5}
        />
        {[120, 340, 560, 780, 960].map((qx, idx) => (
          <line key={idx} x1={qx} y1={base - 48} x2={qx + (qx - 540) * 0.22} y2={base + 140} stroke={pal.inkSoft} strokeOpacity={0.25} strokeWidth={2} />
        ))}
      </g>

      {/* Plane 5: Quayside trade awning & amphora crates */}
      <g transform={layer(0.95)}>
        <MarketAwning pal={pal} x={855} y={base - 190} width={210} height={66} wind={world.wind + 0.25} t={now} seed={1625} />
        <rect x={165} y={base - 32} width={58} height={36} rx={4} fill={pal.wood} stroke={pal.ink} strokeWidth={2} />
      </g>
    </g>
  );
};
AncientHarborQuaysideSet.hasForeground = true;
