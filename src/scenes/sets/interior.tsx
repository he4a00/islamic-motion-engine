import React from "react";
import { Bowl } from "../props/bowl";
import { Lamp } from "../props/lamp";
import type { SceneSetProps } from "./types";

const WINDOW_STARS = [
  { x: -32, y: -38, r: 1.8 },
  { x: 16, y: -30, r: 2.2 },
  { x: -6, y: -8, r: 1.5 },
  { x: 32, y: 16, r: 2.5 },
  { x: -30, y: 28, r: 1.6 },
  { x: 4, y: 42, r: 2.0 },
  { x: -18, y: -22, r: 1.3 },
  { x: 22, y: -12, r: 1.7 },
];

export const InteriorSet: React.FC<SceneSetProps> = ({
  pal,
  world,
  now,
  layer,
}) => {
  const glow = Math.min(1, Math.max(0, world.glow));
  const stars = Math.min(1, Math.max(0, world.stars));
  const rise = Math.min(1, Math.max(0, world.rise ?? 0));
  const lampFlicker = 0.9 + Math.sin(now * 6.8) * 0.08 + Math.sin(now * 12.4) * 0.04;

  return (
    <>
      <defs>
        <radialGradient id="lamp-room-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.35 * lampFlicker} />
          <stop offset="50%" stopColor={pal.saffron} stopOpacity={0.12 * lampFlicker} />
          <stop offset="100%" stopColor={pal.groundDeep} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="window-sunbeam" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.32 * rise + 0.12 * glow} />
          <stop offset="60%" stopColor={pal.saffron} stopOpacity={0.14 * rise} />
          <stop offset="100%" stopColor={pal.paper} stopOpacity={0} />
        </linearGradient>
      </defs>

      <g transform={layer(0.5)}>
        {/* Wall background */}
        <rect x={-80} y={-40} width={1240} height={800} fill={pal.groundDeep} />
        <path d="M-80 78 L1160 78" stroke={pal.ink} strokeWidth={1.5} opacity={0.06} />

        {/* Subtle decorative plaster border */}
        <path
          d="M140 205 C 240 188 300 224 380 208"
          fill="none"
          stroke={pal.ink}
          strokeWidth={1.4}
          opacity={0.06}
        />
        <path
          d="M742 336 C 802 320 866 350 942 334"
          fill="none"
          stroke={pal.ink}
          strokeWidth={1.4}
          opacity={0.05}
        />

        {/* Ceiling wood trim beam */}
        <rect
          x={-80}
          y={128}
          width={1240}
          height={24}
          fill={pal.wood}
          stroke={pal.ink}
          strokeWidth={2.4}
        />
        <path d="M-80 152 L1160 152" stroke={pal.ink} strokeWidth={1.2} opacity={0.24} />

        {/* Main central archway */}
        <path
          d="M410 760 L410 500 Q540 360 670 500 L670 760 Z"
          fill={pal.ink}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <path
          d="M432 760 L432 520 Q540 400 648 520 L648 760 Z"
          fill={pal.ground}
          stroke={pal.ink}
          strokeWidth={2.4}
        />
        {/* Arch keystone and carved apex motif */}
        <path d="M540 430 L540 472" stroke={pal.saffron} strokeWidth={3} opacity={0.35} />
        <path
          d="M506 456 Q540 430 574 456"
          fill="none"
          stroke={pal.saffron}
          strokeWidth={2.2}
          opacity={0.3}
        />

        {/* Left window with stars and dawn light */}
        <g transform="translate(220 520)">
          <rect
            x={-58}
            y={-64}
            width={116}
            height={128}
            fill={pal.ink}
            stroke={pal.ink}
            strokeWidth={4}
          />
          <rect x={-48} y={-54} width={96} height={108} fill={pal.ink} />
          {stars > 0.04 &&
            WINDOW_STARS.map((star, index) => (
              <circle
                key={index}
                cx={star.x}
                cy={star.y}
                r={star.r}
                fill={pal.cream}
                opacity={(0.3 + 0.6 * stars) * (0.8 + 0.2 * Math.sin(now * 3 + index))}
              />
            ))}
          {/* Dawn twilight fill through window */}
          <rect
            x={-48}
            y={-54}
            width={96}
            height={108}
            fill={pal.saffronLight}
            opacity={rise * 0.55 + glow * 0.25}
          />
          <rect
            x={-48}
            y={-54}
            width={96}
            height={108}
            fill={pal.paper}
            opacity={rise * 0.35}
          />
          {/* Window wooden lattice */}
          {[-30, -10, 10, 30].map((x) => (
            <path
              key={x}
              d={`M${x} -54 L${x} 54`}
              stroke={pal.wood}
              strokeWidth={2.6}
              opacity={0.85}
            />
          ))}
          {[-26, 0, 26].map((y) => (
            <path
              key={y}
              d={`M-48 ${y} L48 ${y}`}
              stroke={pal.wood}
              strokeWidth={2.6}
              opacity={0.85}
            />
          ))}
          <rect
            x={-64}
            y={-70}
            width={128}
            height={140}
            fill="none"
            stroke={pal.ink}
            strokeWidth={3}
          />
          <path d="M-76 70 L76 70" stroke={pal.ink} strokeWidth={3} opacity={0.3} />
        </g>

        {/* Dawn / Moonlight diagonal sunbeam angled down from the window */}
        {(rise > 0.05 || stars > 0.1) && (
          <polygon
            points="172,574 268,574 540,930 280,930"
            fill="url(#window-sunbeam)"
            opacity={rise > 0.1 ? 0.75 : 0.18}
          />
        )}

        {/* Right wooden doorway */}
        <g transform="translate(880 760)">
          <path
            d="M-92 0 L-92 -300 L92 -300 L92 0 Z"
            fill={pal.ink}
            stroke={pal.ink}
            strokeWidth={3}
          />
          <path
            d="M-86 0 L-86 -294 L86 -294 L86 0 Z"
            fill={pal.wood}
            stroke={pal.ink}
            strokeWidth={2.6}
          />
          {[-58, -28, 2, 30].map((x) => (
            <path
              key={x}
              d={`M${x} -6 L${x} -288`}
              stroke={pal.ink}
              strokeWidth={1.5}
              opacity={0.34}
            />
          ))}
          <circle
            cx={-56}
            cy={-150}
            r={5.5}
            fill={pal.saffron}
            stroke={pal.ink}
            strokeWidth={1.5}
          />
          <path
            d="M-86 -60 L86 -60"
            stroke={pal.ink}
            strokeWidth={2.6}
            opacity={0.4}
          />
        </g>

        {/* Wooden storage chest on left with brass latch */}
        <g transform="translate(100 760)">
          <rect
            x={-54}
            y={-46}
            width={108}
            height={46}
            rx={4}
            fill={pal.wood}
            stroke={pal.ink}
            strokeWidth={3}
          />
          <path
            d="M-54 -30 L54 -30"
            stroke={pal.ink}
            strokeWidth={2}
            opacity={0.35}
          />
          <path
            d="M-20 -46 C-10 -56 10 -56 20 -46"
            fill="none"
            stroke={pal.cream}
            strokeWidth={4}
            opacity={0.5}
          />
          <circle
            cx={0}
            cy={-22}
            r={4}
            fill={pal.saffron}
            stroke={pal.ink}
            strokeWidth={1.4}
          />
        </g>
      </g>

      {/* Midground Floor and Stage Props */}
      <g transform={layer(0.7)}>
        <path
          d="M-80 760 L1160 760 L1200 1000 L-120 1000 Z"
          fill={pal.ground}
        />
        <rect x={-80} y={760} width={1240} height={30} fill={pal.ink} opacity={0.12} />
        <path
          d="M-80 760 L1160 760"
          stroke={pal.ink}
          strokeWidth={2}
          opacity={0.3}
        />

        {/* Earthen water jug (قلة / جرة ماء) on floor left */}
        <g transform="translate(260 930)">
          <ellipse cx={0} cy={2} rx={30} ry={7} fill={pal.ink} opacity={0.15} />
          <path
            d="M-22 0 C-30 -26 -24 -54 -10 -66 L10 -66 C24 -54 30 -26 22 0 Z"
            fill={pal.terracotta}
            stroke={pal.ink}
            strokeWidth={2.8}
            strokeLinejoin="round"
          />
          <path
            d="M-10 -66 C-15 -75 -8 -82 0 -82 C8 -82 15 -75 10 -66"
            fill={pal.terracotta}
            stroke={pal.ink}
            strokeWidth={2.8}
          />
          <path
            d="M-16 -44 C-6 -39 6 -39 16 -44"
            fill="none"
            stroke={pal.cream}
            strokeWidth={2.6}
            opacity={0.6}
          />
        </g>

        {/* Small tea/dates table on floor right */}
        <g transform="translate(820 900)">
          <ellipse cx={0} cy={0} rx={36} ry={8} fill={pal.ink} opacity={0.15} />
          <path
            d="M-28 -34 L-24 0 M28 -34 L24 0"
            stroke={pal.wood}
            strokeWidth={4.6}
            strokeLinecap="round"
          />
          <rect
            x={-34}
            y={-50}
            width={68}
            height={14}
            rx={3}
            fill={pal.wood}
            stroke={pal.ink}
            strokeWidth={2.4}
          />
        </g>

        {/* Elegant Islamic Prayer Rug (سجادة صلاة بمحراب وأهداب) */}
        <g
          transform="translate(540 926)"
          opacity={stars > 0.05 || rise > 0.05 ? 1 : 0.28}
        >
          {/* Fringe tassels at both ends */}
          {[-70, -50, -30, -10, 10, 30, 50, 70].map((dx) => (
            <React.Fragment key={dx}>
              <line x1={dx * 1.15} y1={0} x2={dx * 1.15} y2={6} stroke={pal.cream} strokeWidth={2} strokeLinecap="round" />
              <line x1={dx * 0.95} y1={-92} x2={dx * 0.95} y2={-98} stroke={pal.cream} strokeWidth={1.8} strokeLinecap="round" />
            </React.Fragment>
          ))}
          {/* Main mat trapezoid in perspective */}
          <path
            d="M-96 0 L-74 -92 L74 -92 L96 0 Z"
            fill={pal.terracotta}
            stroke={pal.ink}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          {/* Outer geometric border */}
          <path
            d="M-82 -8 L-64 -84 L64 -84 L82 -8 Z"
            fill="none"
            stroke={pal.saffronLight}
            strokeWidth={2.6}
            opacity={0.85}
          />
          {/* Mihrab (prayer niche arch) */}
          <path
            d="M-42 -14 L-32 -66 Q0 -84 32 -66 L42 -14 Z"
            fill={pal.olive}
            stroke={pal.saffronLight}
            strokeWidth={2}
            opacity={0.65}
          />
          {/* Center Islamic 8-point geometric star in Mihrab */}
          <path
            d="M0 -66 L-10 -52 L0 -38 L10 -52 Z"
            fill="none"
            stroke={pal.cream}
            strokeWidth={2.2}
            opacity={0.9}
          />
          <circle cx={0} cy={-52} r={3.2} fill={pal.saffron} />
          {/* Horizontal decorative banding */}
          <path
            d="M-56 -14 L56 -14"
            stroke={pal.saffronLight}
            strokeWidth={2}
            opacity={0.55}
          />
        </g>

        {/* Ambient Oil Lamp standing beside table casting warm lantern light */}
        <circle cx={760} cy={810} r={160} fill="url(#lamp-room-glow)" />
        <Lamp pal={pal} x={760} y={850} scale={0.78} t={now} />
        <Bowl pal={pal} x={820} y={862} scale={0.75} t={now} />
      </g>
    </>
  );
};
