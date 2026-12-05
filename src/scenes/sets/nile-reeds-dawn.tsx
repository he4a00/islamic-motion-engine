import { interpolateColors } from "remotion";
import {
  BirdFlock,
  CloudBank,
  PalmCluster,
  PapyrusReeds,
  VolumetricBeam,
  WaterRipple,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Pre-Islamic Nile riverbank at dawn with distant Pharaonic pylons, marsh reeds & water ripples.
 */
export const NileReedsDawnSet: SceneSetComponent = ({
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
  const pylonCol = shade(pal.paperDeep, pal.ground, 0.45);
  const mudBank = shade(pal.groundDeep, pal.olive, 0.32);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Tall swaying foreground papyrus reeds at far edges leaving center open */}
        <PapyrusReeds pal={pal} x={95} y={base + 195} width={155} count={8} height={310} wind={world.wind + 0.3} t={now} seed={301} opacity={0.88} />
        <PapyrusReeds pal={pal} x={985} y={base + 195} width={155} count={8} height={310} wind={world.wind + 0.3} t={now} seed={302} opacity={0.88} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`nrd-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="56%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`nrd-river-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(pal.water, pal.sunGlow, 0.4)} />
          <stop offset="45%" stopColor={pal.water} />
          <stop offset="100%" stopColor={pal.waterDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Dawn Nile sky & mist */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#nrd-sky-${uid})`} />
        <CloudBank pal={pal} y={205} count={4} width={960} t={now} speed={0.4 + world.wind * 0.4} opacity={0.36} seed={311} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={270}
          length={horizon + 160}
          angle={light.castX * 14}
          t={now}
          intensity={0.34}
        />
      </g>

      {/* Plane 2: Pre-Islamic Egyptian sandstone pylons & palms across the river */}
      <g transform={layer(0.32)}>
        <path
          d={`M -60 ${horizon + 20} Q 340 ${horizon - 28} 720 ${horizon - 10} T 1140 ${horizon + 15} L 1140 ${horizon + 120} L -60 ${horizon + 120} Z`}
          fill={pal.hillFar}
        />
        {/* Trapezoidal Pharaonic Pylon Pair & Obelisk */}
        <g transform={`translate(730 ${horizon - 6})`} opacity={0.78}>
          <polygon points="-74,0 -58,-112 -18,-112 -6,0" fill={pylonCol} stroke={pal.inkSoft} strokeWidth={1.8} />
          <polygon points="6,0 18,-112 58,-112 74,0" fill={pylonCol} stroke={pal.inkSoft} strokeWidth={1.8} />
          <rect x="-12" y="-76" width="24" height="76" fill={shade(pal.groundDeep, pal.ink, 0.4)} />
          <polygon points="-104,0 -100,-128 -95,-144 -90,-128 -86,0" fill={shade(pylonCol, pal.saffron, 0.2)} stroke={pal.inkSoft} strokeWidth={1.5} />
        </g>
        <PalmCluster pal={pal} x={210} y={horizon + 6} count={3} scale={0.88} wind={world.wind + 0.22} t={now} opacity={0.8} seed={315} />
        <BirdFlock pal={pal} x={430} y={235} span={220} count={5} t={now} seed={317} opacity={0.62} />
      </g>

      {/* Plane 3: Shimmering Nile water channel */}
      <g transform={layer(0.55)}>
        <rect x="-80" y={horizon - 12} width="1240" height={240} fill={`url(#nrd-river-${uid})`} />
        <WaterRipple pal={pal} x={165} y={horizon + 42} width={310} height={64} t={now} seed={320} />
        <WaterRipple pal={pal} x={600} y={horizon + 75} width={280} height={64} t={now} seed={321} />
      </g>

      {/* Plane 4: Foreground muddy riverbank & actor terrace */}
      <g transform={layer(0.76)}>
        <path
          d={`M -60 ${base - 88} Q 290 ${base - 118} 540 ${base - 92} T 1140 ${base - 84} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={mudBank}
          stroke={pal.inkSoft}
          strokeOpacity={0.4}
          strokeWidth={2}
        />
        <path
          d={`M -40 ${base - 32} Q 280 ${base - 56} 540 ${base - 36} T 1120 ${base - 28} L 1120 ${base + 260} L -40 ${base + 260} Z`}
          fill={shade(pal.ground, mudBank, 0.38)}
        />
      </g>

      {/* Plane 5: Midground riverbank reed clumps */}
      <g transform={layer(0.95)}>
        <PapyrusReeds pal={pal} x={185} y={base - 38} width={110} count={6} height={135} wind={world.wind + 0.25} t={now} seed={330} opacity={0.86} />
        <PapyrusReeds pal={pal} x={895} y={base - 34} width={110} count={6} height={135} wind={world.wind + 0.25} t={now} seed={331} opacity={0.86} />
      </g>
    </g>
  );
};
NileReedsDawnSet.hasForeground = true;
