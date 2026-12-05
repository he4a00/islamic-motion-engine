import { type FC, useId } from "react";
import { interpolateColors } from "remotion";
import { computeShadowGeometry, useLight } from "../kit/LightRig";
import type { PropProps } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

const propTransform = (x: number, y: number, scale = 1, flip = false) =>
  `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`;

/* 1. MizanBeamScale — Brass & light justice balance scale (zero 8-pointed stars) */
export const MizanBeamScale: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);
  const tilt = Math.sin(t * 1.35) * 6;
  const brassMain = pal.saffron;
  const brassLit = pal.saffronLight;
  const brassDark = shade(pal.saffron, pal.ink, 0.45);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <defs>
        <linearGradient id={`mbs-brass-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={brassLit} />
          <stop offset="55%" stopColor={brassMain} />
          <stop offset="100%" stopColor={brassDark} />
        </linearGradient>
      </defs>

      <ellipse
        cx={shadowGeo.contactOffsetX * (flip ? -1 : 1) * 0.7}
        cy={6}
        rx={42}
        ry={8}
        fill={light.shadowColor}
        opacity={0.28}
      />

      {/* Stepped pedestal & slender column */}
      <path
        d="M -34 2 L 34 2 L 24 -10 L -24 -10 Z"
        fill={`url(#mbs-brass-${uid})`}
        stroke={pal.ink}
        strokeWidth={2}
      />
      <rect x={-16} y={-20} width={32} height={10} rx={3} fill={brassDark} stroke={pal.ink} strokeWidth={1.8} />
      <rect x={-5} y={-136} width={10} height={116} rx={4} fill={`url(#mbs-brass-${uid})`} stroke={pal.ink} strokeWidth={2} />
      <circle cx={0} cy={-136} r={10} fill={pal.cream} stroke={pal.ink} strokeWidth={2} />
      <circle cx={0} cy={-152} r={5} fill={brassLit} stroke={pal.ink} strokeWidth={1.6} />

      {/* Oscillating balance beam + plumb hanging pans */}
      <g transform={`translate(0 -136) rotate(${tilt})`}>
        <path
          d="M -72 0 Q 0 -10 72 0 Q 0 8 -72 0 Z"
          fill={`url(#mbs-brass-${uid})`}
          stroke={pal.ink}
          strokeWidth={2}
        />
        <g transform={`translate(-66 0) rotate(${-tilt})`}>
          <line x1={0} y1={0} x2={-18} y2={62} stroke={brassDark} strokeWidth={1.8} />
          <line x1={0} y1={0} x2={18} y2={62} stroke={brassDark} strokeWidth={1.8} />
          <path d="M -22 62 Q 0 78 22 62 Z" fill={`url(#mbs-brass-${uid})`} stroke={pal.ink} strokeWidth={1.8} />
        </g>
        <g transform={`translate(66 0) rotate(${-tilt})`}>
          <line x1={0} y1={0} x2={-18} y2={62} stroke={brassDark} strokeWidth={1.8} />
          <line x1={0} y1={0} x2={18} y2={62} stroke={brassDark} strokeWidth={1.8} />
          <path d="M -22 62 Q 0 78 22 62 Z" fill={`url(#mbs-brass-${uid})`} stroke={pal.ink} strokeWidth={1.8} />
        </g>
      </g>
    </g>
  );
};

/* 2. ReedRiverCradle — Woven papyrus basket gently bobbing on water ripples */
export const ReedRiverCradle: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const bobY = Math.sin(t * 2.1) * 3.5;
  const rock = Math.sin(t * 1.4) * 3;
  const reedLight = shade(pal.paper, pal.saffronLight, 0.35);
  const reedDark = shade(pal.groundDeep, pal.wood, 0.45);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <defs>
        <radialGradient id={`rrc-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.55} />
          <stop offset="100%" stopColor={pal.saffron} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Water ripples beneath cradle */}
      <ellipse cx={0} cy={8 + bobY * 0.3} rx={64} ry={10} fill="none" stroke={pal.cream} strokeWidth={1.6} opacity={0.48} />
      <ellipse cx={0} cy={12 + bobY * 0.2} rx={82} ry={13} fill="none" stroke={pal.water} strokeWidth={1.5} opacity={0.42} />

      <g transform={`translate(0 ${bobY}) rotate(${rock})`}>
        <circle cx={0} cy={-26} r={54} fill={`url(#rrc-halo-${uid})`} />
        {/* Woven reed hull */}
        <path
          d="M -48 -18 C -42 10, -24 18, 0 18 C 24 18, 42 10, 48 -18 Z"
          fill={reedDark}
          stroke={pal.ink}
          strokeWidth={2.4}
        />
        {/* Rim & woven bands */}
        <ellipse cx={0} cy={-18} rx={50} ry={12} fill={reedLight} stroke={pal.ink} strokeWidth={2.2} />
        <ellipse cx={0} cy={-18} rx={38} ry={8} fill={shade(pal.paperDeep, pal.ink, 0.25)} />
        {/* Protective linen wrap inside */}
        <ellipse cx={-4} cy={-19} rx={22} ry={6} fill={pal.cream} stroke={pal.inkSoft} strokeWidth={1.4} />
        {[-26, -10, 8, 26].map((rx, idx) => (
          <path
            key={idx}
            d={`M ${rx} -6 Q ${rx + 2} 6 ${rx - 2} 14`}
            fill="none"
            stroke={pal.ink}
            strokeOpacity={0.35}
            strokeWidth={1.6}
          />
        ))}
      </g>
    </g>
  );
};

/* 3. BrassAstrolabe — Classical rotating celestial instrument (zero 8-pointed stars) */
export const BrassAstrolabe: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const reteRot = (t * 14) % 360;
  const pointerRot = Math.sin(t * 0.9) * 18 - 28;
  const brass = pal.saffron;
  const brassLight = pal.saffronLight;
  const brassDark = shade(pal.saffron, pal.ink, 0.48);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <defs>
        <radialGradient id={`ba-disc-${uid}`} cx="38%" cy="32%" r="72%">
          <stop offset="0%" stopColor={brassLight} />
          <stop offset="65%" stopColor={brass} />
          <stop offset="100%" stopColor={brassDark} />
        </radialGradient>
      </defs>

      <ellipse cx={light.castX * 8} cy={6} rx={36} ry={7} fill={light.shadowColor} opacity={0.26} />

      {/* Throne & suspension ring */}
      <circle cx={0} cy={-128} r={10} fill="none" stroke={brass} strokeWidth={4} />
      <path d="M -16 -104 Q 0 -124 16 -104 Z" fill={brassDark} stroke={pal.ink} strokeWidth={1.8} />

      {/* Mater outer plate */}
      <circle cx={0} cy={-56} r={52} fill={`url(#ba-disc-${uid})`} stroke={pal.ink} strokeWidth={2.4} />
      <circle cx={0} cy={-56} r={43} fill={shade(pal.groundDeep, pal.ink, 0.35)} stroke={brassLight} strokeWidth={1.6} />

      {/* Rotating rete arc */}
      <g transform={`translate(0 -56) rotate(${reteRot})`}>
        <circle cx={0} cy={0} r={34} fill="none" stroke={brassLight} strokeWidth={2} strokeDasharray="8 6" />
        <circle cx={0} cy={-14} r={18} fill="none" stroke={brass} strokeWidth={2.2} />
        <line x1={-38} y1={0} x2={38} y2={0} stroke={brassLight} strokeWidth={1.8} />
        <line x1={0} y1={-38} x2={0} y2={38} stroke={brassLight} strokeWidth={1.8} />
        <circle cx={14} cy={-20} r={3} fill={pal.cream} />
        <circle cx={-20} cy={14} r={2.8} fill={pal.cream} />
      </g>

      {/* Alidade pointer */}
      <g transform={`translate(0 -56) rotate(${pointerRot})`}>
        <line x1={-46} y1={0} x2={46} y2={0} stroke={pal.cream} strokeWidth={3.2} strokeLinecap="round" />
        <circle cx={0} cy={0} r={5.5} fill={brassDark} stroke={pal.cream} strokeWidth={1.6} />
      </g>
    </g>
  );
};

/* 4. SandHourglass — Carved brass & wood hourglass with streaming grains */
export const SandHourglass: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const cycle = (t * 0.25) % 1;
  const woodDark = shade(pal.wood, pal.ink, 0.35);
  const sandCol = pal.saffronLight;
  const glassTint = shade(pal.paper, pal.water, 0.28);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <defs>
        <linearGradient id={`sh-glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={glassTint} stopOpacity={0.62} />
          <stop offset="50%" stopColor={pal.cream} stopOpacity={0.28} />
          <stop offset="100%" stopColor={glassTint} stopOpacity={0.58} />
        </linearGradient>
      </defs>

      <ellipse cx={light.castX * 10} cy={6} rx={38} ry={8} fill={light.shadowColor} opacity={0.28} />

      {/* Outer timber pillars & brass end caps */}
      <rect x={-32} y={-4} width={64} height={10} rx={3} fill={woodDark} stroke={pal.ink} strokeWidth={2} />
      <rect x={-32} y={-122} width={64} height={10} rx={3} fill={woodDark} stroke={pal.ink} strokeWidth={2} />
      <rect x={-28} y={-112} width={5} height={108} fill={pal.saffron} stroke={pal.ink} strokeWidth={1.4} />
      <rect x={23} y={-112} width={5} height={108} fill={pal.saffron} stroke={pal.ink} strokeWidth={1.4} />

      {/* Glass bulbs */}
      <path
        d="M -22 -112 C -22 -78, -4 -66, -3 -58 C -4 -50, -22 -38, -22 -4 L 22 -4 C 22 -38, 4 -50, 3 -58 C 4 -66, 22 -78, 22 -112 Z"
        fill={`url(#sh-glass-${uid})`}
        stroke={pal.ink}
        strokeWidth={2}
      />

      {/* Draining upper sand cone & filling lower cone */}
      <path
        d={`M ${-16 * (1 - cycle * 0.55)} ${-82 + cycle * 16} L ${16 * (1 - cycle * 0.55)} ${-82 + cycle * 16} L 2 -60 L -2 -60 Z`}
        fill={sandCol}
      />
      <line x1={0} y1={-58} x2={0} y2={-6} stroke={sandCol} strokeWidth={2.2} strokeDasharray="4 3" strokeDashoffset={-t * 48} />
      <path
        d={`M -18 -5 L 18 -5 L 0 ${-16 - cycle * 18} Z`}
        fill={sandCol}
      />
    </g>
  );
};

/* 5. LateenDhow — Arabian wooden dhow with triangular billowing sail */
export const LateenDhow: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const rock = Math.sin(t * 1.55) * 2.5;
  const heave = Math.sin(t * 1.8) * 3.5;
  const sailBillow = Math.sin(t * 2.1) * 8;
  const hullWood = shade(pal.wood, pal.ink, 0.25);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <g transform={`translate(0 ${heave}) rotate(${rock})`}>
        {/* Mast & diagonal lateen yard */}
        <line x1={-6} y1={-22} x2={-10} y2={-172} stroke={hullWood} strokeWidth={6} strokeLinecap="round" />
        <line x1={-88} y1={-76} x2={72} y2={-188} stroke={hullWood} strokeWidth={4.5} strokeLinecap="round" />

        {/* Triangular lateen sail */}
        <path
          d={`M -82 -74 Q ${-10 + sailBillow} -135 66 -184 Q ${18 + sailBillow * 0.6} -112 -8 -38 Z`}
          fill={pal.cream}
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Carved wooden hull with swept prow */}
        <path
          d="M -92 -28 C -72 8, -32 16, 48 16 C 84 16, 108 -6, 118 -46 L 86 -36 L -74 -32 Z"
          fill={hullWood}
          stroke={pal.ink}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
        <path d="M -78 -22 L 96 -26" stroke={pal.saffron} strokeWidth={3} strokeLinecap="round" />
      </g>
      <ellipse cx={0} cy={14} rx={86} ry={8} fill="none" stroke={pal.water} strokeWidth={2} opacity={0.55} />
    </g>
  );
};

/* 6. CaravanCamelRig — Dromedary pack camel with woven saddle & gentle stride */
export const CaravanCamelRig: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);
  const stride = Math.sin(t * 2.4) * 5;
  const bob = Math.abs(Math.sin(t * 2.4)) * 2.5;
  const coatCol = shade(pal.ground, pal.groundDeep, 0.42);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse
        cx={shadowGeo.contactOffsetX * (flip ? -1 : 1) * 0.8}
        cy={6}
        rx={54}
        ry={10}
        fill={light.shadowColor}
        opacity={0.3}
      />

      <g transform={`translate(0 ${-bob})`}>
        {/* Four articulated legs */}
        <line x1={-30} y1={-48} x2={-34 + stride} y2={4} stroke={coatCol} strokeWidth={7} strokeLinecap="round" />
        <line x1={-16} y1={-48} x2={-18 - stride * 0.8} y2={4} stroke={shade(coatCol, pal.ink, 0.2)} strokeWidth={6.5} strokeLinecap="round" />
        <line x1={22} y1={-48} x2={26 - stride} y2={4} stroke={coatCol} strokeWidth={7} strokeLinecap="round" />
        <line x1={34} y1={-48} x2={36 + stride * 0.8} y2={4} stroke={shade(coatCol, pal.ink, 0.2)} strokeWidth={6.5} strokeLinecap="round" />

        {/* Body, hump & arched neck/head */}
        <path
          d="M -42 -66 C -38 -96, -10 -122, 6 -122 C 24 -122, 36 -96, 44 -72 C 56 -72, 68 -96, 72 -118 C 76 -126, 94 -124, 96 -112 C 94 -102, 82 -102, 76 -92 C 72 -72, 58 -48, 36 -46 L -34 -46 C -42 -48, -46 -56, -42 -66 Z"
          fill={coatCol}
          stroke={pal.ink}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />

        {/* Woven travel saddlebag */}
        <path
          d="M -16 -92 Q 6 -114 26 -90 L 30 -58 L -18 -58 Z"
          fill={pal.terracotta}
          stroke={pal.ink}
          strokeWidth={2}
        />
        <line x1={-14} y1={-72} x2={26} y2={-72} stroke={pal.saffronLight} strokeWidth={3} />
      </g>
    </g>
  );
};

/* 7. BrassOilLampStand — Tall floor brass oil lamp with warm radial flame halo */
export const BrassOilLampStand: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const flicker = 1 + Math.sin(t * 9.5) * 0.08;
  const flameSway = Math.sin(t * 7.2) * 2.5;
  const brass = pal.saffron;
  const brassDark = shade(pal.saffron, pal.ink, 0.45);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <defs>
        <radialGradient id={`bol-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.85} />
          <stop offset="50%" stopColor={pal.saffron} stopOpacity={0.32} />
          <stop offset="100%" stopColor={pal.terracotta} stopOpacity={0} />
        </radialGradient>
      </defs>

      <ellipse cx={light.castX * 10} cy={5} rx={24} ry={6} fill={light.shadowColor} opacity={0.28} />
      <circle cx={0} cy={-160} r={46 * flicker} fill={`url(#bol-glow-${uid})`} />

      {/* Floor tripod & slender stem */}
      <path d="M -22 2 Q -8 -16 0 -18 Q 8 -16 22 2 Z" fill={brassDark} stroke={pal.ink} strokeWidth={2} />
      <rect x={-4} y={-142} width={8} height={124} rx={3} fill={brass} stroke={pal.ink} strokeWidth={1.8} />
      <ellipse cx={0} cy={-144} rx={18} ry={6} fill={pal.saffronLight} stroke={pal.ink} strokeWidth={1.8} />

      {/* Warm oil flame */}
      <path
        d={`M -6 -146 C -8 -162, ${flameSway} -176, ${flameSway} -182 C ${6 + flameSway * 0.5} -170, 8 -160, 6 -146 Z`}
        fill={pal.saffron}
      />
      <path
        d={`M -3 -146 C -4 -156, ${flameSway * 0.5} -166, ${flameSway * 0.5} -170 C 3 -162, 4 -154, 3 -146 Z`}
        fill={pal.cream}
      />
    </g>
  );
};

/* 8. QuillScrollDesk — Wooden folding lectern with calligraphy scroll & inkwell */
export const QuillScrollDesk: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);
  const wood = shade(pal.wood, pal.groundDeep, 0.25);
  const parchment = pal.cream;
  const quillDrift = Math.sin(t * 1.4) * 2;

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse
        cx={shadowGeo.contactOffsetX * (flip ? -1 : 1) * 0.65}
        cy={6}
        rx={42}
        ry={8}
        fill={light.shadowColor}
        opacity={0.28}
      />

      {/* X-frame folding timber lectern */}
      <line x1={-32} y1={2} x2={28} y2={-86} stroke={wood} strokeWidth={8} strokeLinecap="round" />
      <line x1={32} y1={2} x2={-28} y2={-86} stroke={wood} strokeWidth={8} strokeLinecap="round" />
      <polygon
        points="-44,-92 44,-92 36,-72 -36,-72"
        fill={wood}
        stroke={pal.ink}
        strokeWidth={2}
      />

      {/* Open calligraphy scroll */}
      <rect x={-32} y={-96} width={64} height={22} rx={4} fill={parchment} stroke={pal.ink} strokeWidth={1.8} />
      <line x1={-22} y1={-89} x2={18} y2={-89} stroke={pal.inkSoft} strokeWidth={1.6} />
      <line x1={-22} y1={-82} x2={12} y2={-82} stroke={pal.inkSoft} strokeWidth={1.6} />

      {/* Brass inkwell & swaying reed qalam */}
      <rect x={24} y={-104} width={10} height={10} rx={2} fill={pal.saffron} stroke={pal.ink} strokeWidth={1.6} />
      <line
        x1={29}
        y1={-102}
        x2={42 + quillDrift}
        y2={-130}
        stroke={pal.saffronLight}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
    </g>
  );
};
