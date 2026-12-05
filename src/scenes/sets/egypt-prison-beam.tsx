import { interpolateColors } from "remotion";
import {
  VolumetricBeam,
  useLight,
} from "../kit";
import { mulberry32 } from "../random";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Ancient Egyptian dressed-limestone prison chamber (Yusuf 12:36-41):
 * flat post-and-lintel masonry (strictly pre-Islamic), high barred shaft,
 * and a dramatic dust-mote volumetric light beam across the cell floor.
 */
export const EgyptPrisonBeamSet: SceneSetComponent = ({
  pal,
  now,
  uid,
  base,
  horizon,
  layer,
  pass = "bg",
}) => {
  const light = useLight();
  const stoneWall = shade(pal.ground, pal.paperDeep, 0.32);
  const stoneShadow = shade(pal.groundDeep, pal.ink, 0.54);
  const stoneDeep = shade(pal.ink, pal.groundDeep, 0.25);

  if (pass === "fg") {
    return (
      <g transform={layer(1.14)} style={{ pointerEvents: "none" }}>
        {/* Flanking massive dressed stone piers outside x: 240..840 */}
        <rect x={-16} y={horizon - 420} width={118} height={base - horizon + 680} fill={stoneDeep} stroke={pal.ink} strokeWidth={3} />
        <rect x={978} y={horizon - 420} width={118} height={base - horizon + 680} fill={stoneDeep} stroke={pal.ink} strokeWidth={3} />
      </g>
    );
  }

  const rand = mulberry32(1236);
  const courses = [0, 1, 2, 3, 4, 5, 6].map((r) => horizon - 380 + r * 92);
  const motes = Array.from({ length: 14 }, () => ({
    x: 340 + rand() * 400,
    y: horizon - 180 + rand() * (base - horizon + 200),
    r: 2 + rand() * 3.5,
    phase: rand() * Math.PI * 2,
  }));

  const winX = light.rimSide >= 0 ? 730 : 350;

  return (
    <g>
      <defs>
        <linearGradient id={`epb-wall-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stoneShadow} />
          <stop offset="55%" stopColor={stoneWall} />
          <stop offset="100%" stopColor={stoneShadow} />
        </linearGradient>
        <linearGradient id={`epb-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stoneShadow} />
          <stop offset="100%" stopColor={stoneDeep} />
        </linearGradient>
        <radialGradient id={`epb-pool-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.sunGlow} stopOpacity={0.48} />
          <stop offset="100%" stopColor={pal.sunGlow} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Plane 1: Sky glimpse behind high barred prison embrasure */}
      <g transform={layer(0.06)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 260} fill={stoneDeep} />
      </g>

      {/* Plane 2: Dressed flat-lintel limestone back wall & masonry courses */}
      <g transform={layer(0.28)}>
        <rect x="-60" y="-60" width="1200" height={horizon + 140} fill={`url(#epb-wall-${uid})`} />
        {courses.map((cy, idx) => (
          <line key={idx} x1={-60} y1={cy} x2={1140} y2={cy} stroke={pal.ink} strokeWidth={2} opacity={0.32} />
        ))}
        {/* Rectangular Egyptian flat-lintel embrasure window */}
        <g transform={`translate(${winX} ${horizon - 285})`}>
          <rect x={-72} y={-48} width={144} height={96} fill={pal.skyBottom} stroke={pal.ink} strokeWidth={3.5} />
          {/* Heavy stone lintel above */}
          <rect x={-96} y={-78} width={192} height={32} fill={stoneWall} stroke={pal.ink} strokeWidth={2.5} />
          {/* Vertical bronze/iron bars */}
          {[-40, 0, 40].map((bx) => (
            <line key={bx} x1={bx} y1={-48} x2={bx} y2={48} stroke={pal.ink} strokeWidth={5} />
          ))}
        </g>
      </g>

      {/* Plane 3: Heavy vertical stone pilasters framing inner chamber */}
      <g transform={layer(0.5)}>
        <rect x={95} y={horizon - 360} width={88} height={base - horizon + 420} fill={stoneWall} stroke={pal.ink} strokeWidth={2.5} />
        <rect x={897} y={horizon - 360} width={88} height={base - horizon + 420} fill={stoneWall} stroke={pal.ink} strokeWidth={2.5} />
        {/* Flat cross-lintel beam across ceiling */}
        <rect x={95} y={horizon - 395} width={890} height={46} fill={stoneShadow} stroke={pal.ink} strokeWidth={2.5} />
      </g>

      {/* Plane 4: Dramatic volumetric light shaft & floating dust motes */}
      <g transform={layer(0.72)}>
        <VolumetricBeam
          pal={pal}
          x={winX}
          y={horizon - 245}
          width={290}
          length={base - horizon + 420}
          angle={light.rimSide >= 0 ? -18 : 18}
          t={now}
          intensity={0.5}
          motes
          seed={1239}
        />
        {motes.map((m, idx) => (
          <circle
            key={idx}
            cx={m.x + Math.sin(now * 0.9 + m.phase) * 8}
            cy={m.y + Math.cos(now * 0.7 + m.phase) * 6}
            r={m.r}
            fill={pal.sunGlow}
            opacity={0.42}
          />
        ))}
      </g>

      {/* Plane 5: Flagstone cell floor with light pool */}
      <g transform={layer(1.0)}>
        <rect x="-80" y={base - 12} width="1240" height={640} fill={`url(#epb-floor-${uid})`} />
        <ellipse cx={540} cy={base + 48} rx={210} ry={46} fill={`url(#epb-pool-${uid})`} />
        <line x1={-60} y1={base + 64} x2={1140} y2={base + 64} stroke={pal.ink} strokeWidth={1.8} opacity={0.28} />
        <line x1={-60} y1={base + 148} x2={1140} y2={base + 148} stroke={pal.ink} strokeWidth={1.8} opacity={0.28} />
      </g>
    </g>
  );
};

EgyptPrisonBeamSet.hasForeground = true;
