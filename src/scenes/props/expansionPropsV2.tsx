import { type FC, useId } from "react";
import { interpolateColors } from "remotion";
import { computeShadowGeometry, useLight } from "../kit/LightRig";
import type { PropProps } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

const propTransform = (x: number, y: number, scale = 1, flip = false) =>
  `translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`;

/* 1. SevenEarWheatSheaf — Surah Al-Baqarah parable sheaf of 7 golden stalks */
export const SevenEarWheatSheaf: FC<PropProps> = ({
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
  const sway = Math.sin(t * 1.9) * 4;
  const stalk = shade(pal.saffron, pal.wood, 0.35);
  const grain = pal.saffronLight;
  const offsets = [-18, -12, -6, 0, 6, 12, 18];

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse
        cx={shadowGeo.contactOffsetX * (flip ? -1 : 1) * 0.65}
        cy={6}
        rx={34}
        ry={7}
        fill={light.shadowColor}
        opacity={0.28}
      />
      {offsets.map((dx, idx) => {
        const fanX = dx * 2.1 + sway * (1 + Math.abs(idx - 3) * 0.08);
        const topY = -126 + Math.abs(idx - 3) * 7;
        return (
          <g key={idx}>
            <path
              d={`M ${dx * 0.35} 2 Q ${dx * 0.9} -62 ${fanX} ${topY}`}
              fill="none"
              stroke={stalk}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            {[0, 1, 2].map((g) => (
              <ellipse
                key={g}
                cx={fanX + g * (dx >= 0 ? 4 : -4) * 0.6}
                cy={topY + g * 8}
                rx={5}
                ry={9}
                transform={`rotate(${dx * 1.1} ${fanX} ${topY + g * 8})`}
                fill={grain}
                stroke={stalk}
                strokeWidth={1.3}
              />
            ))}
          </g>
        );
      })}
      {/* Bound twine cord */}
      <rect x={-14} y={-46} width={28} height={9} rx={3} fill={pal.terracotta} stroke={pal.ink} strokeWidth={1.8} />
    </g>
  );
};

/* 2. MihrabStoneNiche — Carved limestone prayer niche with glowing suspended lamp */
export const MihrabStoneNiche: FC<PropProps> = ({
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
  const stoneOut = shade(pal.paperDeep, pal.ground, 0.32);
  const nicheIn = shade(pal.groundDeep, pal.ink, 0.32);
  const pulse = 1 + Math.sin(t * 6.2) * 0.08;

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <defs>
        <radialGradient id={`msn-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.9} />
          <stop offset="50%" stopColor={pal.saffronLight} stopOpacity={0.42} />
          <stop offset="100%" stopColor={pal.saffron} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={light.castX * 12} cy={6} rx={58} ry={10} fill={light.shadowColor} opacity={0.3} />
      <rect x={-52} y={-165} width={104} height={165} rx={4} fill={stoneOut} stroke={pal.ink} strokeWidth={2.4} />
      <path
        d="M -34 0 L -34 -96 Q -34 -136 0 -144 Q 34 -136 34 -96 L 34 0 Z"
        fill={nicheIn}
        stroke={pal.ink}
        strokeWidth={2.2}
      />
      <line x1={0} y1={-144} x2={0} y2={-98} stroke={pal.saffron} strokeWidth={2} />
      <circle cx={0} cy={-86} r={28 * pulse} fill={`url(#msn-glow-${uid})`} />
      <path d="M -8 -96 L 8 -96 L 5 -80 L -5 -80 Z" fill={pal.saffronLight} stroke={pal.ink} strokeWidth={1.4} />
    </g>
  );
};

/* 3. WoodenArkProw — Monumental timber hull prow on gentle swells */
export const WoodenArkProw: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const heave = Math.sin(t * 1.45) * 3.5;
  const rock = Math.sin(t * 1.1) * 2;
  const wood = shade(pal.wood, pal.ink, 0.25);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <g transform={`translate(0 ${heave}) rotate(${rock})`}>
        <path
          d="M -75 0 C -62 24, -18 30, 56 26 C 84 22, 102 -12, 114 -72 L 72 -58 L -68 -52 Z"
          fill={wood}
          stroke={pal.ink}
          strokeWidth={2.6}
          strokeLinejoin="round"
        />
        <path d="M -64 -34 L 84 -40" stroke={pal.saffron} strokeWidth={3} strokeLinecap="round" />
        <path d="M -56 -14 L 74 -18" stroke={pal.ink} strokeOpacity={0.38} strokeWidth={2} strokeLinecap="round" />
        {[-38, -8, 22, 52].map((rx, idx) => (
          <circle key={idx} cx={rx} cy={-26} r={2.8} fill={pal.ink} />
        ))}
      </g>
      <ellipse cx={16} cy={28} rx={92} ry={9} fill="none" stroke={pal.water} strokeWidth={2.2} opacity={0.62} />
    </g>
  );
};

/* 4. CarvedWellPulley — Stone desert well curb with timber pulley & swaying rope bucket */
export const CarvedWellPulley: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const light = useLight();
  const sway = Math.sin(t * 1.7) * 4;
  const stone = shade(pal.paperDeep, pal.ground, 0.35);
  const wood = shade(pal.wood, pal.ink, 0.28);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse cx={light.castX * 10} cy={6} rx={52} ry={10} fill={light.shadowColor} opacity={0.28} />
      {/* Vertical posts & crossbar */}
      <rect x={-42} y={-146} width={9} height={106} fill={wood} stroke={pal.ink} strokeWidth={2} />
      <rect x={33} y={-146} width={9} height={106} fill={wood} stroke={pal.ink} strokeWidth={2} />
      <rect x={-48} y={-154} width={96} height={11} rx={3} fill={wood} stroke={pal.ink} strokeWidth={2} />
      {/* Wooden wheel pulley & swaying bucket */}
      <circle cx={0} cy={-124} r={16} fill={stone} stroke={pal.ink} strokeWidth={2.2} />
      <circle cx={0} cy={-124} r={5} fill={pal.saffron} />
      <line x1={0} y1={-108} x2={sway} y2={-62} stroke={pal.paperDeep} strokeWidth={2.6} />
      <path
        d={`M ${-11 + sway} -62 L ${11 + sway} -62 L ${8 + sway} -42 L ${-8 + sway} -42 Z`}
        fill={wood}
        stroke={pal.ink}
        strokeWidth={1.8}
      />
      {/* Stone well curb */}
      <rect x={-48} y={-44} width={96} height={46} rx={4} fill={stone} stroke={pal.ink} strokeWidth={2.4} />
      <ellipse cx={0} cy={-44} rx={48} ry={10} fill={shade(pal.groundDeep, pal.ink, 0.3)} stroke={pal.ink} strokeWidth={2} />
    </g>
  );
};

/* 5. StoneMilestones — Stacked desert wayfinder cairn marking caravan paths */
export const StoneMilestones: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => {
  const light = useLight();
  const s1 = shade(pal.paperDeep, pal.ground, 0.35);
  const s2 = shade(pal.ground, pal.groundDeep, 0.45);
  const s3 = shade(pal.groundDeep, pal.ink, 0.25);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse cx={light.castX * 12} cy={6} rx={46} ry={9} fill={light.shadowColor} opacity={0.3} />
      <ellipse cx={0} cy={-12} rx={38} ry={18} fill={s3} stroke={pal.ink} strokeWidth={2.2} />
      <ellipse cx={-2} cy={-38} rx={29} ry={15} fill={s2} stroke={pal.ink} strokeWidth={2.2} />
      <ellipse cx={3} cy={-62} rx={21} ry={12} fill={s1} stroke={pal.ink} strokeWidth={2} />
      <ellipse cx={0} cy={-82} rx={14} ry={10} fill={s2} stroke={pal.ink} strokeWidth={2} />
      <ellipse cx={1} cy={-98} rx={8} ry={7} fill={s1} stroke={pal.ink} strokeWidth={1.8} />
    </g>
  );
};

/* 6. BrassIncenseCenser — Perforated domed brass mabkhara with rising curling wisps */
export const BrassIncenseCenser: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const light = useLight();
  const brass = pal.saffron;
  const brassLit = pal.saffronLight;
  const drift1 = Math.sin(t * 2.1) * 7;
  const drift2 = Math.cos(t * 1.8) * 6;

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse cx={light.castX * 8} cy={5} rx={24} ry={6} fill={light.shadowColor} opacity={0.28} />
      {/* Footed base & cup */}
      <path d="M -20 2 L 20 2 L 10 -14 L -10 -14 Z" fill={brass} stroke={pal.ink} strokeWidth={2} />
      <path d="M -22 -42 Q 0 -16 22 -42 Z" fill={brass} stroke={pal.ink} strokeWidth={2} />
      {/* Pierced conical dome */}
      <path d="M -20 -42 C -18 -72, -6 -90, 0 -98 C 6 -90, 18 -72, 20 -42 Z" fill={brassLit} stroke={pal.ink} strokeWidth={2} />
      <circle cx={0} cy={-102} r={4.5} fill={brass} stroke={pal.ink} strokeWidth={1.5} />
      {/* Animated fragrant smoke curls */}
      <path
        d={`M 0 -106 Q ${drift1} -126 ${-drift2} -146 Q ${drift1} -166 ${drift2 * 0.5} -186`}
        fill="none"
        stroke={pal.cream}
        strokeWidth={2.8}
        strokeLinecap="round"
        opacity={0.62}
      />
    </g>
  );
};

/* 7. PalmDateHarvestBasket — Woven palm-leaf basket brimming with golden & ripe dates */
export const PalmDateHarvestBasket: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => {
  const light = useLight();
  const weave = shade(pal.paperDeep, pal.saffron, 0.35);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse cx={light.castX * 9} cy={6} rx={36} ry={8} fill={light.shadowColor} opacity={0.28} />
      {/* Mound of golden and dark ripe dates */}
      {[
        { cx: -18, cy: -36, col: pal.date },
        { cx: -6, cy: -42, col: pal.saffron },
        { cx: 7, cy: -44, col: pal.date },
        { cx: 18, cy: -36, col: pal.saffron },
        { cx: -10, cy: -34, col: pal.saffronLight },
        { cx: 2, cy: -36, col: pal.date },
        { cx: 13, cy: -33, col: pal.saffronLight },
      ].map((d, idx) => (
        <ellipse key={idx} cx={d.cx} cy={d.cy} rx={7.5} ry={5.5} fill={d.col} stroke={pal.ink} strokeWidth={1.3} />
      ))}
      <path d="M -32 -30 L 32 -30 L 24 4 Q 0 10 -24 4 Z" fill={weave} stroke={pal.ink} strokeWidth={2.2} />
      <ellipse cx={0} cy={-30} rx={32} ry={7} fill="none" stroke={pal.wood} strokeWidth={2.6} />
    </g>
  );
};

/* 8. ScrollShelfBay — Classical wooden bay housing neatly stacked parchment scrolls */
export const ScrollShelfBay: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => {
  const light = useLight();
  const wood = shade(pal.wood, pal.ink, 0.28);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse cx={light.castX * 10} cy={6} rx={52} ry={8} fill={light.shadowColor} opacity={0.28} />
      <rect x={-48} y={-152} width={96} height={154} rx={4} fill={wood} stroke={pal.ink} strokeWidth={2.4} />
      {[-116, -80, -44].map((sy, sIdx) => (
        <g key={sIdx}>
          <line x1={-44} y1={sy} x2={44} y2={sy} stroke={pal.ink} strokeWidth={3} />
          {[-34, -18, -2, 14, 30].map((sx, rIdx) => (
            <rect
              key={rIdx}
              x={sx}
              y={sy - 24}
              width={9}
              height={22}
              rx={2}
              fill={(rIdx + sIdx) % 2 === 0 ? pal.cream : pal.saffronLight}
              stroke={pal.ink}
              strokeWidth={1.3}
            />
          ))}
        </g>
      ))}
    </g>
  );
};

/* 9. HarborBeaconBrazier — Towering iron coastal beacon tripod with blazing signal flame */
export const HarborBeaconBrazier: FC<PropProps> = ({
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
  const iron = shade(pal.ink, pal.groundDeep, 0.35);
  const flicker = Math.sin(t * 9.5) * 4;
  const scalePulse = 1 + Math.sin(t * 11) * 0.08;

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <defs>
        <radialGradient id={`hbb-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.92} />
          <stop offset="45%" stopColor={pal.saffron} stopOpacity={0.42} />
          <stop offset="100%" stopColor={pal.terracotta} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={light.castX * 10} cy={6} rx={32} ry={8} fill={light.shadowColor} opacity={0.3} />
      <circle cx={0} cy={-148} r={54 * scalePulse} fill={`url(#hbb-glow-${uid})`} />
      <line x1={-20} y1={4} x2={-8} y2={-118} stroke={iron} strokeWidth={6} strokeLinecap="round" />
      <line x1={20} y1={4} x2={8} y2={-118} stroke={iron} strokeWidth={6} strokeLinecap="round" />
      <path d="M -26 -128 Q 0 -106 26 -128 L 20 -116 L -20 -116 Z" fill={iron} stroke={pal.ink} strokeWidth={2} />
      <path
        d={`M -14 -128 C -16 -152, ${-6 + flicker * 0.5} -172, ${flicker} -186 C ${8 + flicker * 0.5} -168, 16 -150, 14 -128 Z`}
        fill={pal.saffron}
      />
      <path
        d={`M -7 -128 C -8 -144, ${flicker * 0.3} -158, ${flicker * 0.5} -168 C 6 -154, 8 -140, 7 -128 Z`}
        fill={pal.cream}
      />
    </g>
  );
};

/* 10. CrescentCompassDial — Navigator brass sundial/compass (zero 8-pointed stars) */
export const CrescentCompassDial: FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const light = useLight();
  const needleDeg = Math.sin(t * 1.4) * 16 - 25;
  const brass = pal.saffron;
  const brassDark = shade(pal.saffron, pal.ink, 0.45);

  return (
    <g transform={propTransform(x, y, scale, flip)} opacity={opacity}>
      <ellipse cx={light.castX * 9} cy={6} rx={42} ry={8} fill={light.shadowColor} opacity={0.28} />
      <rect x={-26} y={-10} width={52} height={12} rx={3} fill={brassDark} stroke={pal.ink} strokeWidth={2} />
      <circle cx={0} cy={-62} r={46} fill={brass} stroke={pal.ink} strokeWidth={2.4} />
      <circle cx={0} cy={-62} r={37} fill={pal.paper} stroke={brassDark} strokeWidth={1.6} />
      {/* Cardinal tick marks only (4 clean ticks, zero 8-pointed star) */}
      <line x1={0} y1={-96} x2={0} y2={-86} stroke={pal.ink} strokeWidth={2.4} />
      <line x1={0} y1={-38} x2={0} y2={-28} stroke={pal.ink} strokeWidth={2.4} />
      <line x1={-34} y1={-62} x2={-24} y2={-62} stroke={pal.ink} strokeWidth={2.4} />
      <line x1={24} y1={-62} x2={34} y2={-62} stroke={pal.ink} strokeWidth={2.4} />
      {/* Rotating compass needle */}
      <g transform={`translate(0 -62) rotate(${needleDeg})`}>
        <polygon points="0,-28 5,0 -5,0" fill={pal.terracotta} stroke={pal.ink} strokeWidth={1.2} />
        <polygon points="0,28 5,0 -5,0" fill={pal.teal} stroke={pal.ink} strokeWidth={1.2} />
        <circle cx={0} cy={0} r={4.5} fill={brass} stroke={pal.ink} strokeWidth={1.4} />
      </g>
    </g>
  );
};
