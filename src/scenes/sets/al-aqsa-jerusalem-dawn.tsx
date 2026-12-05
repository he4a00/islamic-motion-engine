import { interpolateColors } from "remotion";
import {
  BirdFlock,
  CloudBank,
  CypressTree,
  OliveGroveTree,
  StoneColonade,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Jerusalem sanctuary terrace at dawn: Jerusalem limestone plazas, colonnade bays,
 * gilded dome & Qibli dome in midground, flanked by ancient olive and cypress trees.
 */
export const AlAqsaJerusalemDawnSet: SceneSetComponent = ({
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
  const limestone = shade(pal.paperDeep, pal.cream, 0.42);
  const limestoneDark = shade(pal.ground, pal.groundDeep, 0.48);
  const goldDome = shade(pal.saffron, pal.sun, 0.55);
  const leadDome = shade(pal.teal, pal.inkSoft, 0.48);

  if (pass === "fg") {
    return (
      <g transform={layer(1.12)} style={{ pointerEvents: "none" }}>
        {/* Foreground limestone piers framing far edges outside center safe lane */}
        <rect x={16} y={horizon - 220} width={52} height={base - horizon + 460} rx={6} fill={limestoneDark} stroke={pal.ink} strokeWidth={2.4} />
        <rect x={1012} y={horizon - 220} width={52} height={base - horizon + 460} rx={6} fill={limestoneDark} stroke={pal.ink} strokeWidth={2.4} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`aqsa-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="60%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`aqsa-stone-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={limestone} />
          <stop offset="100%" stopColor={limestoneDark} />
        </linearGradient>
      </defs>

      {/* Plane 1: Dawn sky over Mount of Olives */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 140} fill={`url(#aqsa-sky-${uid})`} />
        <CloudBank pal={pal} y={195} count={4} width={920} t={now} speed={0.35 + world.wind * 0.3} opacity={0.42} seed={1701} />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 790 : 290}
          y={0}
          width={310}
          length={horizon + 170}
          angle={light.castX * 12}
          t={now}
          intensity={0.34}
        />
        <BirdFlock pal={pal} x={470} y={240} span={260} count={6} t={now} seed={1703} />
      </g>

      {/* Plane 2: Distant Jerusalem hill silhouette */}
      <g transform={layer(0.22)}>
        <path
          d={`M -60 ${horizon + 18} Q 250 ${horizon - 70} 540 ${horizon - 28} Q 820 ${horizon - 82} 1140 ${horizon + 14} L 1140 ${horizon + 140} L -60 ${horizon + 140} Z`}
          fill={pal.hillFar}
          opacity={0.78}
        />
      </g>

      {/* Plane 3: Sanctuary skyline — gilded dome & lead Qibli dome + stone parapet */}
      <g transform={layer(0.42)}>
        {/* Distant Qibli dome on left */}
        <g transform={`translate(250 ${horizon - 48})`}>
          <rect x={-52} y={0} width={104} height={64} fill={limestone} stroke={pal.ink} strokeWidth={2.2} />
          <path d="M -38 0 C -38 -48 38 -48 38 0 Z" fill={leadDome} stroke={pal.ink} strokeWidth={2.2} />
          <line x1={0} y1={-36} x2={0} y2={-52} stroke={goldDome} strokeWidth={2.5} />
          <circle cx={0} cy={-54} r={3.5} fill={goldDome} />
        </g>

        {/* Central octagonal drum & gilded dome (no 8-pointed stars) */}
        <g transform={`translate(560 ${horizon - 62})`}>
          <rect x={-78} y={10} width={156} height={74} rx={4} fill={limestone} stroke={pal.ink} strokeWidth={2.4} />
          <rect x={-54} y={-22} width={108} height={34} fill={shade(pal.teal, pal.paperDeep, 0.3)} stroke={pal.ink} strokeWidth={2} />
          <path d="M -52 -22 C -52 -88 52 -88 52 -22 Z" fill={goldDome} stroke={pal.ink} strokeWidth={2.5} />
          <path d="M -18 -70 C -10 -78 10 -78 18 -70" fill="none" stroke={pal.sunGlow} strokeWidth={3} opacity={0.65} />
          <line x1={0} y1={-72} x2={0} y2={-94} stroke={goldDome} strokeWidth={3} />
          <circle cx={0} cy={-96} r={4.5} fill={goldDome} />
        </g>

        {/* Raised stone terrace wall & colonnade bays */}
        <rect x={-60} y={horizon + 20} width={1200} height={80} fill={limestoneDark} stroke={pal.ink} strokeWidth={2.2} />
        <StoneColonade pal={pal} x={190} y={horizon - 4} count={5} archWidth={70} archHeight={66} variant="pointed" seed={1705} opacity={0.85} />
      </g>

      {/* Plane 4: Olive & cypress sanctuary groves */}
      <g transform={layer(0.66)}>
        <OliveGroveTree pal={pal} x={130} y={base - 18} scale={0.92} wind={world.wind} t={now} seed={1707} />
        <CypressTree pal={pal} x={925} y={base - 20} scale={0.95} wind={world.wind} t={now} seed={1709} />
      </g>

      {/* Plane 5: Paved Jerusalem limestone flagstones */}
      <g transform={layer(1.0)}>
        <rect x="-80" y={base - 10} width="1240" height={640} fill={`url(#aqsa-stone-${uid})`} />
        <line x1={-60} y1={base - 10} x2={1140} y2={base - 10} stroke={pal.ink} strokeWidth={2.5} opacity={0.45} />
        {[40, 120, 220].map((dy) => (
          <line key={dy} x1={-60} y1={base + dy} x2={1140} y2={base + dy} stroke={pal.ink} strokeWidth={1.6} opacity={0.22} />
        ))}
      </g>
    </g>
  );
};

AlAqsaJerusalemDawnSet.hasForeground = true;
