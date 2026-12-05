import { interpolateColors } from "remotion";
import {
  CloudBank,
  WaterRipple,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Dramatic open-sea storm swells with wooden ship gunwale rail and billowing sea spray.
 */
export const ShipOpenSeaStormSet: SceneSetComponent = ({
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
  const stormSkyTop = shade(pal.skyTop, pal.ink, 0.45);
  const stormSkyBot = shade(pal.waterDeep, pal.skyBottom, 0.38);
  const swellOffset = Math.sin(now * 2.1) * 18;
  const woodRail = shade(pal.wood, pal.ink, 0.4);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Wooden vessel side stanchions & gunwale corner framing keeping center open */}
        <path d={`M -40 ${base + 20} L 145 ${base - 40} L 145 ${base + 240} L -40 ${base + 240} Z`} fill={woodRail} stroke={pal.ink} strokeWidth={2.5} />
        <path d={`M 1120 ${base + 20} L 935 ${base - 40} L 935 ${base + 240} L 1120 ${base + 240} Z`} fill={woodRail} stroke={pal.ink} strokeWidth={2.5} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`soss-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stormSkyTop} />
          <stop offset="100%" stopColor={stormSkyBot} />
        </linearGradient>
        <linearGradient id={`soss-sea-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.water} />
          <stop offset="100%" stopColor={pal.waterDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Storm sky & heavy brooding clouds */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#soss-sky-${uid})`} />
        <CloudBank pal={pal} y={210} count={5} width={1040} t={now} speed={0.8 + world.wind * 0.6} opacity={0.78} seed={1111} />
        {/* Subtle distant lightning bolt on high storm */}
        {Math.sin(now * 5.3) > 0.72 && (
          <path
            d={`M ${light.rimSide >= 0 ? 760 : 320} 40 L ${light.rimSide >= 0 ? 730 : 350} 195 L ${light.rimSide >= 0 ? 775 : 305} 210 L ${light.rimSide >= 0 ? 720 : 360} 390`}
            fill="none"
            stroke={pal.cream}
            strokeWidth={4}
            opacity={0.85}
          />
        )}
      </g>

      {/* Plane 2: Far rolling sea horizon swell */}
      <g transform={layer(0.32)}>
        <path
          d={`M -120 ${horizon - 20} Q ${180 + swellOffset} ${horizon - 65} 480 ${horizon - 20} T 1180 ${horizon - 20} L 1180 ${horizon + 120} L -120 ${horizon + 120} Z`}
          fill={shade(pal.water, pal.ink, 0.25)}
        />
      </g>

      {/* Plane 3: Towering midground ocean waves */}
      <g transform={layer(0.55)}>
        <path
          d={`M -120 ${horizon + 24} Q ${240 - swellOffset * 1.2} ${horizon - 42} 560 ${horizon + 28} T 1200 ${horizon + 18} L 1200 ${base + 240} L -120 ${base + 240} Z`}
          fill={`url(#soss-sea-${uid})`}
          stroke={pal.cream}
          strokeOpacity={0.32}
          strokeWidth={3}
        />
        <WaterRipple pal={pal} x={180} y={horizon + 48} width={680} height={80} t={now} speed={1.5} seed={1121} />
      </g>

      {/* Plane 4: Ship timber deck plank stage for actors */}
      <g transform={layer(0.76)}>
        <path
          d={`M -60 ${base - 48} Q 540 ${base - 72} 1140 ${base - 48} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={pal.wood}
          stroke={pal.ink}
          strokeWidth={3}
        />
        {[base - 18, base + 22, base + 68].map((py, idx) => (
          <line key={idx} x1={0} y1={py} x2={1080} y2={py} stroke={pal.ink} strokeOpacity={0.35} strokeWidth={2.2} />
        ))}
      </g>

      {/* Plane 5: Coiled mooring rope & timber barrel on deck edges */}
      <g transform={layer(0.95)}>
        <ellipse cx={210} cy={base - 8} rx={30} ry={11} fill={pal.paperDeep} stroke={pal.ink} strokeWidth={2} />
        <ellipse cx={870} cy={base - 8} rx={30} ry={11} fill={pal.paperDeep} stroke={pal.ink} strokeWidth={2} />
      </g>
    </g>
  );
};
ShipOpenSeaStormSet.hasForeground = true;
