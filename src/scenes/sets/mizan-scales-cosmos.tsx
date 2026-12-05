import { interpolateColors } from "remotion";
import {
  CloudBank,
  StarField,
  VolumetricBeam,
  useLight,
} from "../kit";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Solemn Cosmic Scales horizon with monumental luminous Balance beam (zero 8-pointed stars).
 */
export const MizanScalesCosmosSet: SceneSetComponent = ({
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
  const beamTilt = Math.sin(now * 0.55) * 4.5;
  const skyDeep = shade(pal.skyTop, pal.ink, 0.32);

  if (pass === "fg") {
    return (
      <g transform={layer(1.1)} style={{ pointerEvents: "none" }}>
        {/* Ethereal misty framing corners keeping center clear */}
        <ellipse cx={95} cy={base + 140} rx={210} ry={78} fill={pal.skyBottom} opacity={0.28} />
        <ellipse cx={985} cy={base + 140} rx={210} ry={78} fill={pal.skyBottom} opacity={0.28} />
        <ellipse cx={80} cy={140} rx={165} ry={58} fill={pal.saffronLight} opacity={0.14} />
        <ellipse cx={1000} cy={140} rx={165} ry={58} fill={pal.saffronLight} opacity={0.14} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`mzs-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyDeep} />
          <stop offset="58%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
        <radialGradient id={`mzs-aura-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.92} />
          <stop offset="45%" stopColor={pal.saffronLight} stopOpacity={0.42} />
          <stop offset="100%" stopColor={pal.saffron} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`mzs-plain-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(pal.skyBottom, pal.ground, 0.45)} />
          <stop offset="50%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.groundDeep} />
        </linearGradient>
      </defs>

      {/* Plane 1: Infinite deep celestial expanse */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 120} fill={`url(#mzs-sky-${uid})`} />
        <StarField pal={pal} count={46} yOffset={20} height={horizon - 60} t={now} intensity={0.68} seed={611} />
        <circle cx={540} cy={310} r={245} fill={`url(#mzs-aura-${uid})`} opacity={0.6 + world.glow * 0.3} />
        <VolumetricBeam
          pal={pal}
          x={540}
          y={0}
          width={280}
          length={horizon + 240}
          angle={light.castX * 8}
          t={now}
          intensity={0.46}
        />
      </g>

      {/* Plane 2: Celestial arcs & clouds */}
      <g transform={layer(0.32)}>
        <circle
          cx={540}
          cy={330}
          r={295}
          fill="none"
          stroke={pal.saffronLight}
          strokeWidth={1.6}
          strokeDasharray="10 14"
          opacity={0.34}
        />
        <CloudBank pal={pal} y={horizon - 85} count={4} width={980} t={now} speed={0.35 + world.wind * 0.35} opacity={0.35} seed={615} />
      </g>

      {/* Plane 3: Monumental luminous Balance pillar & oscillating beam */}
      <g transform={layer(0.55)}>
        {/* Vertical pillar */}
        <rect
          x={530}
          y={205}
          width={20}
          height={horizon - 185}
          rx={8}
          fill={pal.saffronLight}
          stroke={pal.saffron}
          strokeWidth={2}
          opacity={0.82}
        />
        <circle cx={540} cy={225} r={18} fill={pal.cream} stroke={pal.saffron} strokeWidth={2.4} />
        {/* Tilting beam + hanging scale pans */}
        <g transform={`translate(540 225) rotate(${beamTilt})`}>
          <line x1={-250} y1={0} x2={250} y2={0} stroke={pal.saffronLight} strokeWidth={7} strokeLinecap="round" />
          <circle cx={-245} cy={0} r={8} fill={pal.cream} />
          <circle cx={245} cy={0} r={8} fill={pal.cream} />
          {/* Left pan counter-rotated to hang plumb */}
          <g transform={`translate(-245 0) rotate(${-beamTilt})`}>
            <line x1={0} y1={0} x2={-44} y2={155} stroke={pal.saffronLight} strokeWidth={2} opacity={0.85} />
            <line x1={0} y1={0} x2={44} y2={155} stroke={pal.saffronLight} strokeWidth={2} opacity={0.85} />
            <path d="M -52 155 Q 0 186 52 155 Z" fill={pal.saffron} stroke={pal.cream} strokeWidth={2} opacity={0.9} />
          </g>
          {/* Right pan counter-rotated to hang plumb */}
          <g transform={`translate(245 0) rotate(${-beamTilt})`}>
            <line x1={0} y1={0} x2={-44} y2={155} stroke={pal.saffronLight} strokeWidth={2} opacity={0.85} />
            <line x1={0} y1={0} x2={44} y2={155} stroke={pal.saffronLight} strokeWidth={2} opacity={0.85} />
            <path d="M -52 155 Q 0 186 52 155 Z" fill={pal.saffron} stroke={pal.cream} strokeWidth={2} opacity={0.9} />
          </g>
        </g>
      </g>

      {/* Plane 4: Luminous horizon plain */}
      <g transform={layer(0.76)}>
        <path
          d={`M -60 ${horizon} Q 540 ${horizon - 22} 1140 ${horizon} L 1140 ${base + 260} L -60 ${base + 260} Z`}
          fill={`url(#mzs-plain-${uid})`}
        />
        {[-320, -160, 0, 160, 320].map((gx, idx) => (
          <line
            key={idx}
            x1={540 + gx * 0.4}
            y1={horizon}
            x2={540 + gx * 1.5}
            y2={base + 190}
            stroke={pal.saffronLight}
            strokeOpacity={0.18}
            strokeWidth={1.8}
          />
        ))}
      </g>

      {/* Plane 5: Midground light ripples around pillar foot */}
      <g transform={layer(0.95)}>
        <ellipse cx={540} cy={horizon + 24} rx={165} ry={16} fill={pal.saffronLight} opacity={0.22} />
        <ellipse cx={540} cy={horizon + 24} rx={88} ry={8} fill={pal.cream} opacity={0.35} />
      </g>
    </g>
  );
};
MizanScalesCosmosSet.hasForeground = true;
