import { type FC, useId } from "react";
import { interpolateColors } from "remotion";
import { computeShadowGeometry, useLight } from "./kit/LightRig";
import type { PropProps } from "./props/types";
import { mulberry32 } from "./random";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

const rigTransform = (x: number, y: number, scale = 1, flip = false) =>
  `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`;

/* 1. FlyingHoopoeRig — Prophet Sulaiman's messenger hoopoe gliding with feathered crest */
export const FlyingHoopoeRig: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const light = useLight();
  const flap = Math.sin(t * 9.5) * 18;
  const glideX = Math.sin(t * 1.4) * 14;
  const glideY = Math.cos(t * 2.1) * 8;
  const featherRust = shade(pal.terracotta, pal.saffron, 0.35);

  return (
    <g transform={rigTransform(x + glideX, y + glideY, scale, flip)} opacity={opacity}>
      <ellipse cx={light.castX * 8} cy={52} rx={22} ry={5} fill={light.shadowColor} opacity={0.18} />
      {/* Wing behind */}
      <path
        d={`M -6 -4 Q -24 ${-28 - flap} -46 ${-18 - flap * 1.1} Q -24 2 -6 2 Z`}
        fill={pal.cream}
        stroke={pal.ink}
        strokeWidth={1.8}
      />
      {/* Body, barred tail & slender beak */}
      <path
        d="M -42 8 L -14 -2 C -4 -10, 14 -10, 22 -2 L 34 -4 L 22 2 C 14 10, -4 10, -14 4 L -42 14 Z"
        fill={featherRust}
        stroke={pal.ink}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      {/* Signature fanned hoopoe crown crest */}
      {[-12, -4, 4, 12].map((ang, idx) => (
        <line
          key={idx}
          x1={14}
          y1={-7}
          x2={10 + ang * 0.8}
          y2={-22}
          stroke={featherRust}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
      ))}
      <circle cx={11} cy={-21} r={2} fill={pal.ink} />
      <circle cx={19} cy={-21} r={2} fill={pal.ink} />
      {/* Wing front */}
      <path
        d={`M -2 0 Q -20 ${-24 + flap * 0.9} -42 ${-12 + flap} Q -18 8 -2 4 Z`}
        fill={pal.saffronLight}
        stroke={pal.ink}
        strokeWidth={1.8}
      />
    </g>
  );
};

/* 2. DivingWhaleRig — Great sea whale arcing gently through waves with spray mist */
export const DivingWhaleRig: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const heave = Math.sin(t * 1.3) * 8;
  const pitch = Math.cos(t * 1.3) * 5;
  const skinCol = shade(pal.waterDeep, pal.ink, 0.45);
  const bellyCol = shade(pal.water, pal.cream, 0.3);

  return (
    <g transform={rigTransform(x, y + heave, scale, flip)} opacity={opacity}>
      <g transform={`rotate(${pitch})`}>
        {/* Whale arched back & tail fluke */}
        <path
          d="M -92 14 C -84 -18, -42 -42, 12 -38 C 64 -34, 96 -6, 108 18 C 72 24, 18 28, -42 22 C -68 20, -84 26, -96 42 L -114 28 L -102 18 L -118 4 Z"
          fill={skinCol}
          stroke={pal.ink}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        <path
          d="M -42 18 Q 20 26 88 18 Q 36 8 -34 10 Z"
          fill={bellyCol}
          opacity={0.75}
        />
        {/* Water mist spout */}
        <path d="M 38 -36 Q 30 -64 16 -74 M 42 -36 Q 50 -64 64 -74" fill="none" stroke={pal.cream} strokeWidth={2.6} strokeLinecap="round" opacity={0.68} />
      </g>
      <ellipse cx={0} cy={22} rx={118} ry={12} fill="none" stroke={pal.cream} strokeWidth={2.2} opacity={0.5} />
    </g>
  );
};

/* 3. WalkingSheCamelRig — Noble she-camel with articulated four-leg stride & LightRig shadow */
export const WalkingSheCamelRig: FC<PropProps> = ({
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
  const stride = Math.sin(t * 3.1) * 7;
  const bob = Math.abs(Math.sin(t * 3.1)) * 3;
  const coat = shade(pal.cream, pal.ground, 0.48);

  return (
    <g transform={rigTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse
        cx={shadowGeo.contactOffsetX * (flip ? -1 : 1) * 0.75}
        cy={6}
        rx={52}
        ry={10}
        fill={light.shadowColor}
        opacity={0.28}
      />
      <g transform={`translate(0 ${-bob})`}>
        <line x1={-28} y1={-46} x2={-32 + stride} y2={4} stroke={coat} strokeWidth={6.5} strokeLinecap="round" />
        <line x1={-14} y1={-46} x2={-16 - stride * 0.85} y2={4} stroke={shade(coat, pal.ink, 0.18)} strokeWidth={6} strokeLinecap="round" />
        <line x1={22} y1={-46} x2={26 - stride} y2={4} stroke={coat} strokeWidth={6.5} strokeLinecap="round" />
        <line x1={34} y1={-46} x2={36 + stride * 0.85} y2={4} stroke={shade(coat, pal.ink, 0.18)} strokeWidth={6} strokeLinecap="round" />
        <path
          d="M -42 -64 C -36 -96, -8 -122, 10 -120 C 28 -118, 38 -94, 46 -70 C 60 -70, 72 -96, 76 -118 C 80 -126, 98 -122, 98 -110 C 96 -100, 84 -100, 78 -90 C 74 -70, 60 -46, 36 -44 L -34 -44 C -42 -46, -44 -54, -42 -64 Z"
          fill={coat}
          stroke={pal.ink}
          strokeWidth={2.2}
          strokeLinejoin="round"
        />
        <path d="M 6 -116 Q 12 -98 28 -86" fill="none" stroke={pal.saffron} strokeWidth={2.4} opacity={0.75} />
      </g>
    </g>
  );
};

/* 4. MarchingAntColumnRig — Deterministic Valley of the Ants silhouette column */
export const MarchingAntColumnRig: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const antCol = shade(pal.ink, pal.groundDeep, 0.25);
  const ants = [0, 1, 2, 3, 4, 5, 6];

  return (
    <g transform={rigTransform(x, y, scale, flip)} opacity={opacity}>
      {ants.map((idx) => {
        const ax = -90 + ((idx * 30 + t * 18) % 190);
        const ay = Math.sin(idx * 0.9 + t * 2) * 3;
        const step = Math.sin(t * 14 + idx * 1.4) * 2;
        return (
          <g key={idx} transform={`translate(${ax} ${ay}) scale(0.85)`}>
            <ellipse cx={-7} cy={-4} rx={4.5} ry={3.2} fill={antCol} />
            <ellipse cx={0} cy={-4} rx={3} ry={2.4} fill={antCol} />
            <circle cx={5.5} cy={-5} r={2.4} fill={antCol} />
            <line x1={-3} y1={-2} x2={-5 + step} y2={3} stroke={antCol} strokeWidth={1.3} />
            <line x1={0} y1={-2} x2={step} y2={3} stroke={antCol} strokeWidth={1.3} />
            <line x1={3} y1={-2} x2={5 - step} y2={3} stroke={antCol} strokeWidth={1.3} />
          </g>
        );
      })}
    </g>
  );
};

/* 5. SoaringRavenRig — Soaring dark raven with steady deterministic wingbeats */
export const SoaringRavenRig: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const light = useLight();
  const wingY = Math.sin(t * 6.5) * 16;
  const hoverY = Math.cos(t * 2.2) * 6;
  const ravenBlack = shade(pal.ink, "#0b0d12", 0.65);

  return (
    <g transform={rigTransform(x, y + hoverY, scale, flip)} opacity={opacity}>
      <ellipse cx={light.castX * 8} cy={54} rx={20} ry={4.5} fill={light.shadowColor} opacity={0.18} />
      <path
        d={`M -6 -2 Q -26 ${-28 - wingY} -48 ${-12 - wingY} Q -24 6 -6 4 Z`}
        fill={ravenBlack}
        stroke={pal.inkSoft}
        strokeWidth={1.2}
      />
      <path
        d="M -34 4 L -12 -2 C -2 -8, 16 -8, 22 -2 L 34 0 L 22 4 C 14 10, -4 10, -14 4 L -34 10 Z"
        fill={ravenBlack}
        stroke={pal.inkSoft}
        strokeWidth={1.4}
      />
      <path
        d={`M 0 0 Q -20 ${-26 + wingY} -44 ${-10 + wingY} Q -18 8 0 4 Z`}
        fill={shade(ravenBlack, pal.inkSoft, 0.2)}
        stroke={pal.inkSoft}
        strokeWidth={1.2}
      />
    </g>
  );
};

/* 6. CaravanHorizonRig — Distant multi-camel & traveler caravan crossing the horizon */
export const CaravanHorizonRig: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 0.85,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const rand = mulberry32(433);
  const mounts = [0, 1, 2].map((idx) => ({
    dx: -78 + idx * 78,
    phase: rand() * Math.PI * 2,
    s: 0.72 + idx * 0.04,
  }));
  const sil = shade(pal.inkSoft, pal.groundDeep, 0.35);

  return (
    <g key={uid} transform={rigTransform(x, y, scale, flip)} opacity={opacity}>
      {mounts.map((m, idx) => {
        const bob = Math.abs(Math.sin(t * 2.5 + m.phase)) * 2;
        return (
          <g key={idx} transform={`translate(${m.dx} ${-bob}) scale(${m.s})`}>
            {/* Faceless guide silhouette ahead of first mount */}
            {idx === 0 && (
              <g transform="translate(-44 0)">
                <path d="M -8 -44 L 8 -44 L 11 2 L -11 2 Z" fill={sil} />
                <circle cx={0} cy={-52} r={6} fill={sil} />
                <line x1={9} y1={-52} x2={12} y2={2} stroke={sil} strokeWidth={2} />
              </g>
            )}
            <path
              d="M -24 -32 C -20 -48, -4 -62, 6 -62 C 16 -62, 22 -48, 26 -36 C 34 -36, 40 -48, 42 -60 C 45 -64, 54 -62, 54 -56 C 52 -50, 46 -50, 44 -44 C 42 -34, 34 -22, 20 -22 L -18 -22 Z"
              fill={sil}
            />
            <line x1={-16} y1={-22} x2={-18} y2={2} stroke={sil} strokeWidth={3.5} />
            <line x1={-6} y1={-22} x2={-6} y2={2} stroke={sil} strokeWidth={3.5} />
            <line x1={12} y1={-22} x2={12} y2={2} stroke={sil} strokeWidth={3.5} />
            <line x1={20} y1={-22} x2={22} y2={2} stroke={sil} strokeWidth={3.5} />
          </g>
        );
      })}
    </g>
  );
};
