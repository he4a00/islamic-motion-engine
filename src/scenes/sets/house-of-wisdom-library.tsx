import { interpolateColors } from "remotion";
import {
  ArchitecturalWall,
  LanternGlow,
  StoneArch,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Classical Abbasid library hall with arched daylight windows, timber scroll shelves & lanterns.
 */
export const HouseOfWisdomLibrarySet: SceneSetComponent = ({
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
  const timberCol = shade(pal.wood, pal.ink, 0.3);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Flanking carved timber library columns outside x:240..840 */}
        <rect x={-25} y={80} width={140} height={base + 220} fill={timberCol} stroke={pal.ink} strokeWidth={2.5} />
        <rect x={965} y={80} width={140} height={base + 220} fill={timberCol} stroke={pal.ink} strokeWidth={2.5} />
        <LanternGlow pal={pal} x={140} y={255} scale={0.88} t={now} flicker={0.85} seed={1201} />
        <LanternGlow pal={pal} x={940} y={255} scale={0.88} t={now} flicker={0.85} seed={1202} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`hwl-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
        <linearGradient id={`hwl-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.paperDeep} />
          <stop offset="55%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Courtyard daylight behind tall library arches */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#hwl-sky-${uid})`} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 730 : 350}
          y={0}
          width={310}
          length={base + 30}
          angle={light.castX * 16}
          t={now}
          intensity={0.44 + world.glow * 0.18}
        />
      </g>

      {/* Plane 2: Tall pointed stone library window wall */}
      <g transform={layer(0.32)}>
        <StoneArch pal={pal} x={540} y={horizon + 14} width={220} height={310} spandrelPadding={40} variant="pointed" seed={1211} />
      </g>

      {/* Plane 3: Flanking recessed timber scroll bookcases */}
      <g transform={layer(0.55)}>
        <ArchitecturalWall pal={pal} x={40} y={280} width={295} height={470} niches={1} seed={1215} />
        <ArchitecturalWall pal={pal} x={745} y={280} width={295} height={470} niches={1} seed={1216} />
        {[170, 810].map((bx, bIdx) => (
          <g key={bIdx} transform={`translate(${bx} 420)`}>
            <rect x={0} y={0} width={115} height={240} rx={4} fill={timberCol} stroke={pal.ink} strokeWidth={2.2} />
            {[46, 98, 150, 202].map((sy, sIdx) => (
              <g key={sIdx}>
                <line x1={6} y1={sy} x2={109} y2={sy} stroke={pal.ink} strokeWidth={3} />
                {[16, 36, 56, 76, 94].map((rx, rIdx) => (
                  <rect
                    key={rIdx}
                    x={rx}
                    y={sy - 24}
                    width={11}
                    height={22}
                    rx={2}
                    fill={(rIdx + sIdx) % 2 === 0 ? pal.cream : pal.saffronLight}
                    stroke={pal.ink}
                    strokeWidth={1.2}
                  />
                ))}
              </g>
            ))}
          </g>
        ))}
      </g>

      {/* Plane 4: Polished limestone & woven study rug */}
      <g transform={layer(0.76)}>
        <rect x="-60" y={horizon - 4} width="1200" height={base - horizon + 260} fill={`url(#hwl-floor-${uid})`} />
        <path
          d={`M 320 ${base - 40} L 760 ${base - 40} L 835 ${base + 92} L 245 ${base + 92} Z`}
          fill={shade(pal.teal, pal.paperDeep, 0.25)}
          stroke={pal.saffron}
          strokeWidth={2.5}
          opacity={0.86}
        />
      </g>

      {/* Plane 5: Midground hanging brass lamps & rolled parchment jars */}
      <g transform={layer(0.95)}>
        <LanternGlow pal={pal} x={340} y={295} scale={0.82} t={now} flicker={0.82} seed={1221} />
        <LanternGlow pal={pal} x={740} y={295} scale={0.82} t={now} flicker={0.82} seed={1222} />
      </g>
    </g>
  );
};
HouseOfWisdomLibrarySet.hasForeground = true;
