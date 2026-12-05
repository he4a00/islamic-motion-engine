import { interpolateColors } from "remotion";
import {
  BirdFlock,
  CloudBank,
  MountainRidge,
  VolumetricBeam,
  WheatField,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Golden Valley of Harvest — swaying seven-ear wheat plains beneath sunlit hills.
 */
export const HarvestWheatFieldSet: SceneSetComponent = ({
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
  const goldDeep = shade(pal.saffron, pal.groundDeep, 0.35);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Foreground edge wheat clusters at bottom-left and bottom-right outside x:240..840 */}
        <WheatField pal={pal} y={base + 175} width={220} count={9} height={165} wind={world.wind + 0.3} t={now} seed={1401} opacity={0.9} />
        <g transform="translate(860 0)">
          <WheatField pal={pal} y={base + 175} width={220} count={9} height={165} wind={world.wind + 0.3} t={now} seed={1402} opacity={0.9} />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`hwf-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="65%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`hwf-field-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.saffronLight} />
          <stop offset="55%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={goldDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Harvest sky & sunbeams */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#hwf-sky-${uid})`} />
        <CloudBank pal={pal} y={195} count={4} width={920} t={now} speed={0.45 + world.wind * 0.4} opacity={0.46} seed={1411} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={320}
          length={horizon + 160}
          angle={light.castX * 15}
          t={now}
          intensity={0.38}
        />
        <BirdFlock pal={pal} x={520} y={225} span={240} count={6} t={now} seed={1413} />
      </g>

      {/* Plane 2: Distant harvest valley hills */}
      <g transform={layer(0.32)}>
        <MountainRidge pal={pal} y={horizon + 20} height={170} layers={2} seed={1417} opacity={0.86} />
      </g>

      {/* Plane 3: Far horizon wheat line */}
      <g transform={layer(0.55)}>
        <rect x="-60" y={horizon - 6} width="1200" height={base - horizon + 260} fill={`url(#hwf-field-${uid})`} />
        <WheatField pal={pal} y={horizon + 58} width={1080} count={36} height={85} wind={world.wind + 0.25} t={now} seed={1421} opacity={0.85} />
      </g>

      {/* Plane 4: Rich midground wheat field band */}
      <g transform={layer(0.76)}>
        <WheatField pal={pal} y={base - 18} width={1080} count={30} height={115} wind={world.wind + 0.3} t={now} seed={1425} opacity={0.9} />
        {/* Packed earthen harvest path in center foreground */}
        <path
          d={`M 360 ${base - 40} Q 540 ${base - 52} 720 ${base - 40} L 810 ${base + 115} L 270 ${base + 115} Z`}
          fill={shade(pal.paperDeep, pal.ground, 0.4)}
          opacity={0.78}
        />
      </g>

      {/* Plane 5: Woven harvest sacks & scythe on ground edge */}
      <g transform={layer(0.95)}>
        <ellipse cx={230 + light.castX * 8} cy={base + 18} rx={26} ry={9} fill={light.shadowColor} opacity={0.28} />
        <ellipse cx={225} cy={base + 4} rx={24} ry={18} fill={pal.paperDeep} stroke={pal.ink} strokeWidth={2} />
        <ellipse cx={855} cy={base + 4} rx={24} ry={18} fill={pal.paperDeep} stroke={pal.ink} strokeWidth={2} />
      </g>
    </g>
  );
};
HarvestWheatFieldSet.hasForeground = true;
