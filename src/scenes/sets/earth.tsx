import React from "react";
import type { SceneSetProps } from "./types";

export const EarthSet: React.FC<SceneSetProps> = ({ pal, world, now, layer }) => {
  const grow = Math.min(1, Math.max(0, world.crops));
  const glow = Math.min(1, Math.max(0, world.glow));

  return (
    <>
      <defs>
        <linearGradient id="earth-sky-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="60%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.paper} />
        </linearGradient>
        <radialGradient id="seed-life-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.8} />
          <stop offset="50%" stopColor={pal.saffron} stopOpacity={0.35} />
          <stop offset="100%" stopColor={pal.ground} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="divine-sunbeam" x1="0.3" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.4} />
          <stop offset="100%" stopColor={pal.saffronLight} stopOpacity={0.02} />
        </linearGradient>
      </defs>

      <g transform={layer(0.5)}>
        {/* Sky background above the earth */}
        <rect x={-80} y={-40} width={1240} height={510} fill="url(#earth-sky-gradient)" />

        {/* Distant mountain silhouettes */}
        <path
          d="M-80 340 Q 180 260 420 310 T 920 280 T 1160 330 L 1160 470 L -80 470 Z"
          fill={pal.hillFar}
          opacity={0.55}
        />
        <path
          d="M-80 380 Q 220 320 540 360 T 1160 350 L 1160 470 L -80 470 Z"
          fill={pal.hillNear}
          opacity={0.7}
        />

        {/* Celestial light rays streaming onto the earth */}
        <polygon
          points="460,0 620,0 680,470 400,470"
          fill="url(#divine-sunbeam)"
          opacity={0.6 + 0.3 * glow}
        />
        <polygon
          points="280,0 380,0 460,470 240,470"
          fill="url(#divine-sunbeam)"
          opacity={0.3}
        />
        <polygon
          points="700,0 800,0 860,470 640,470"
          fill="url(#divine-sunbeam)"
          opacity={0.35}
        />

        {/* Ground surface grass line */}
        <path
          d="M-80 464 C 180 458 420 468 640 464 C 860 460 1020 466 1160 464"
          fill="none"
          stroke={pal.olive}
          strokeWidth={4.5}
        />

        {/* Underground fertile soil strata */}
        <path
          d="M-80 466 C 160 440 360 456 540 466 C 720 476 940 446 1160 466 L1160 1000 L-80 1000 Z"
          fill={pal.groundDeep}
        />
        <path
          d="M-80 580 C 200 550 420 570 620 586 C 820 600 1000 576 1160 590 L1160 1000 L-80 1000 Z"
          fill={pal.wood}
          opacity={0.35}
        />
        <path
          d="M-80 720 C 180 690 420 710 640 730 C 860 750 1020 720 1160 734 L1160 1000 L-80 1000 Z"
          fill={pal.ink}
          opacity={0.28}
        />

        {/* Geological earth strata texture lines */}
        <g stroke={pal.ink} strokeWidth={2} opacity={0.32} fill="none">
          <path d="M120 480 L152 512 L132 544 L172 576" />
          <path d="M820 476 L850 512 L832 552 L872 584" />
          <path d="M398 476 L418 502 L404 528" />
          <path d="M640 484 L660 510 L646 536" />
          <path d="M260 620 L290 650 L270 680" />
          <path d="M780 610 L810 640 L790 670" />
        </g>

        {/* Surface grass tufts */}
        {[140, 240, 360, 470, 610, 720, 840, 960].map((gx, idx) => (
          <g key={gx} transform={`translate(${gx} 464)`} opacity={0.75}>
            <path
              d={`M 0 0 C -4 -14 -10 -22 -14 -28 M 0 0 C 0 -18 2 -26 4 -32 M 0 0 C 6 -14 12 -22 16 -26`}
              fill="none"
              stroke={idx % 2 === 0 ? pal.olive : pal.oliveLight}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            {/* Tiny wildflower bud */}
            {idx % 3 === 0 && (
              <circle cx={-14} cy={-28} r={3} fill={pal.saffron} />
            )}
          </g>
        ))}

        {/* Mineral specks and pebbles */}
        {[
          { x: 250, y: 520, r: 7 },
          { x: 850, y: 548, r: 5 },
          { x: 400, y: 690, r: 4 },
          { x: 720, y: 740, r: 6 },
          { x: 300, y: 820, r: 5 },
          { x: 900, y: 850, r: 4 },
          { x: 510, y: 610, r: 3 },
          { x: 590, y: 660, r: 4 },
        ].map((stone, index) => (
          <ellipse
            key={index}
            cx={stone.x}
            cy={stone.y}
            rx={stone.r + 3}
            ry={stone.r}
            fill={pal.wood}
            stroke={pal.ink}
            strokeWidth={1.5}
            opacity={0.38}
          />
        ))}

        {/* Seed and Divine Plant Growth at Center */}
        {/* Seed aura when life emerges */}
        <circle cx={540} cy={472} r={36 + 24 * grow} fill="url(#seed-life-glow)" opacity={0.4 + 0.5 * grow} />

        {/* The Seed */}
        <g transform="translate(540 472)">
          <ellipse
            cx={0}
            cy={0}
            rx={14}
            ry={20}
            fill={pal.date}
            stroke={pal.ink}
            strokeWidth={2.6}
            transform="rotate(-10)"
          />
          {/* Seed crack opening with golden inner light */}
          {grow > 0.05 && (
            <>
              <path
                d="M -5 -10 L 0 0 L -4 10 M 2 -8 L 5 2"
                stroke={pal.saffronLight}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
              <circle cx={0} cy={0} r={4} fill={pal.cream} opacity={0.8} />
            </>
          )}
        </g>

        {/* Miraculous Plant Growth: Roots below & Stalk with Leaves above */}
        {grow > 0.01 && (
          <g transform={`translate(540 468)`}>
            {/* Deep Branching Roots into fertile earth */}
            <g
              stroke={pal.saffronLight}
              strokeWidth={3}
              fill="none"
              opacity={0.85 * grow}
              strokeLinecap="round"
            >
              <path d={`M 0 4 C -15 35 -30 65 -55 ${90 * grow}`} />
              <path d={`M 0 4 C 15 38 32 70 60 ${98 * grow}`} />
              <path d={`M 0 4 C -4 45 2 85 0 ${125 * grow}`} />
              <path d={`M -18 38 C -32 46 -42 62 -48 ${76 * grow}`} strokeWidth={2} />
              <path d={`M 18 42 C 32 48 42 64 48 ${82 * grow}`} strokeWidth={2} />
              <path d={`M -30 68 C -44 76 -56 94 -62 ${110 * grow}`} strokeWidth={1.6} />
              <path d={`M 28 72 C 40 80 52 98 58 ${116 * grow}`} strokeWidth={1.6} />
            </g>

            {/* Above-ground Sprout & Branching Foliage */}
            <g transform={`scale(${Math.max(0.01, grow)})`}>
              {/* Main sturdy green stem */}
              <path
                d="M 0 0 C -4 -45 4 -90 0 -150"
                stroke={pal.olive}
                strokeWidth={7}
                strokeLinecap="round"
                fill="none"
              />

              {/* Lower pair of leaves */}
              <path
                d="M 0 -50 C -34 -66 -52 -52 -46 -32 C -24 -32 -8 -42 0 -50 Z"
                fill={pal.olive}
                stroke={pal.ink}
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
              <path
                d="M 0 -68 C 32 -86 52 -70 46 -50 C 24 -50 8 -60 0 -68 Z"
                fill={pal.oliveLight}
                stroke={pal.ink}
                strokeWidth={2.6}
                strokeLinejoin="round"
              />

              {/* Upper pair of leaves */}
              <path
                d="M 0 -95 C -30 -115 -48 -100 -40 -82 C -20 -82 -6 -90 0 -95 Z"
                fill={pal.oliveLight}
                stroke={pal.ink}
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
              <path
                d="M 0 -115 C 28 -134 46 -118 38 -100 C 18 -100 6 -110 0 -115 Z"
                fill={pal.olive}
                stroke={pal.ink}
                strokeWidth={2.4}
                strokeLinejoin="round"
              />

              {/* Crown bud / Olive cluster */}
              <ellipse
                cx={0}
                cy={-155}
                rx={10}
                ry={15}
                fill={pal.saffronLight}
                stroke={pal.ink}
                strokeWidth={2.4}
              />
              <ellipse cx={-8} cy={-148} rx={6} ry={9} fill={pal.oliveLight} stroke={pal.ink} strokeWidth={2} />
              <ellipse cx={8} cy={-148} rx={6} ry={9} fill={pal.olive} stroke={pal.ink} strokeWidth={2} />

              {/* Floating life pollen specks ascending into light */}
              {Array.from({ length: 8 }, (_, i) => {
                const angle = (i / 8) * Math.PI * 2 + now * 1.5;
                const dist = 30 + (i % 3) * 15;
                return (
                  <circle
                    key={i}
                    cx={Math.cos(angle) * dist}
                    cy={-120 + Math.sin(angle) * 35}
                    r={2 + (i % 2)}
                    fill={pal.saffronLight}
                    opacity={0.6 + 0.3 * Math.sin(now * 3 + i)}
                  />
                );
              })}
            </g>
          </g>
        )}
      </g>
    </>
  );
};
