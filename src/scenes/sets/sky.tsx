import React from "react";
import type { SceneSetProps } from "./types";

export const SkySet: React.FC<SceneSetProps> = ({
  pal,
  world,
  now,
  layer,
}) => {
  const sunPulse = 1 + Math.sin(now * 1.8) * 0.04;
  const cloudSway = Math.sin(now * 0.12) * 16;
  const glow = Math.min(1, Math.max(0, world.glow));

  // Wheat stalk generator for the fields of provision (سنابل القمح المباركة)
  const renderWheatStalk = (
    key: number | string,
    x: number,
    baseY: number,
    height: number,
    swayOffset: number,
    flip: boolean = false
  ) => {
    const sway = Math.sin(now * 1.6 + swayOffset) * 6;
    const topX = x + (flip ? -sway : sway);
    const topY = baseY - height;
    const midX = x + (flip ? -sway * 0.4 : sway * 0.4);
    const midY = baseY - height * 0.5;

    return (
      <g key={key}>
        {/* Slender stalk */}
        <path
          d={`M ${x} ${baseY} Q ${midX} ${midY} ${topX} ${topY}`}
          fill="none"
          stroke={pal.saffron}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        {/* Curving leaf blade */}
        <path
          d={`M ${midX} ${midY + 15} Q ${midX + (flip ? -22 : 22)} ${midY - 8} ${midX + (flip ? -30 : 30)} ${midY + 4}`}
          fill="none"
          stroke={pal.saffron}
          strokeWidth={1.8}
          strokeLinecap="round"
          opacity={0.8}
        />

        {/* Bearded Wheat Head (سفَا وحبات القمح) */}
        {Array.from({ length: 7 }, (_, k) => {
          const tPos = k / 7;
          const kx = midX + (topX - midX) * (0.35 + tPos * 0.65);
          const ky = midY + (topY - midY) * (0.35 + tPos * 0.65);
          const side = k % 2 === 0 ? 1 : -1;
          const grainX = kx + side * 7;
          const grainY = ky - 2;
          const awnEndX = grainX + side * 14;
          const awnEndY = grainY - 26;

          return (
            <g key={k}>
              {/* Plump grain kernel */}
              <ellipse
                cx={grainX}
                cy={grainY}
                rx={4.5}
                ry={6.5}
                transform={`rotate(${side * 24} ${grainX} ${grainY})`}
                fill={pal.saffronLight}
                stroke={pal.ink}
                strokeWidth={1.2}
              />
              {/* Inner golden glow */}
              <circle cx={grainX} cy={grainY - 1} r={2} fill={pal.sun} opacity={0.6} />
              {/* Slender golden awn (السفا) */}
              <path
                d={`M ${grainX} ${grainY - 4} Q ${grainX + side * 4} ${grainY - 14} ${awnEndX} ${awnEndY}`}
                fill="none"
                stroke={pal.saffronLight}
                strokeWidth={1.2}
                strokeLinecap="round"
                opacity={0.9}
              />
            </g>
          );
        })}
        {/* Apex grain tip */}
        <ellipse
          cx={topX}
          cy={topY - 2}
          rx={3.5}
          ry={5.5}
          fill={pal.sun}
          stroke={pal.ink}
          strokeWidth={1.2}
        />
        <path
          d={`M ${topX} ${topY - 6} L ${topX + (flip ? -4 : 4)} ${topY - 32}`}
          stroke={pal.saffronLight}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      </g>
    );
  };

  return (
    <>
      <defs>
        <linearGradient id="sky-dhariyat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="60%" stopColor={pal.skyBottom} />
          <stop offset="85%" stopColor={pal.saffronLight} stopOpacity={0.6} />
          <stop offset="100%" stopColor={pal.paper} />
        </linearGradient>
        <radialGradient id="sky-sun-dhariyat">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.88} />
          <stop offset="40%" stopColor={pal.sun} stopOpacity={0.4} />
          <stop offset="100%" stopColor={pal.saffronLight} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="celestial-beam" x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.45} />
          <stop offset="60%" stopColor={pal.saffronLight} stopOpacity={0.16} />
          <stop offset="100%" stopColor={pal.saffronLight} stopOpacity={0.01} />
        </linearGradient>
        <linearGradient id="earth-soil-rizq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.wood} />
          <stop offset="35%" stopColor={pal.ground} />
          <stop offset="100%" stopColor={pal.ink} />
        </linearGradient>
      </defs>

      {/* Layer 0.2: Far Sky, Sunburst, Light Rays & Floating Provision */}
      <g transform={layer(0.2)}>
        {/* Luminous sky background */}
        <rect x={-80} y={-40} width={1240} height={1060} fill="url(#sky-dhariyat)" />

        {/* Celestial Sun Burst */}
        <circle cx={760} cy={290} r={360 * sunPulse * (1 + 0.2 * glow)} fill="url(#sky-sun-dhariyat)" />
        <circle cx={760} cy={290} r={68} fill={pal.saffronLight} opacity={0.45} />
        <circle
          cx={760}
          cy={290}
          r={56}
          fill={pal.sun}
          stroke={pal.ink}
          strokeWidth={2.8}
        />

        {/* 16 Golden Sun Rays radiating from the celestial sun */}
        <g
          stroke={pal.saffronLight}
          strokeWidth={3.2}
          opacity={0.4 + 0.18 * Math.sin(now * 2)}
          strokeLinecap="round"
        >
          {Array.from({ length: 16 }, (_, index) => {
            const angle = (index / 16) * Math.PI * 2 + now * 0.05;
            const innerR = 76;
            const outerR = 145 + (index % 2 === 0 ? 55 : 20);
            return (
              <path
                key={index}
                d={`M${760 + Math.cos(angle) * innerR} ${290 + Math.sin(angle) * innerR} L${760 + Math.cos(angle) * outerR} ${290 + Math.sin(angle) * outerR}`}
              />
            );
          })}
        </g>

        {/* Broad celestial light rays descending to earth (Provision / Rizq) */}
        {[
          "points='740,310 780,310 1020,950 820,950'",
          "points='720,310 760,310 720,950 540,950'",
          "points='700,310 740,310 460,950 260,950'",
          "points='760,310 800,310 1180,950 990,950'",
          "points='680,310 720,310 220,950 40,950'",
        ].map((pts, i) => (
          <polygon
            key={i}
            points={pts.replace("points='", "").replace("'", "")}
            fill="url(#celestial-beam)"
            opacity={0.45 + 0.18 * Math.sin(now * 1.5 + i * 0.8)}
          />
        ))}

        {/* Soaring Flock of Birds (الطير تغدو خماصاً وتروح بطاناً) */}
        <g opacity={0.88}>
          {[
            { x: 340, y: 220, s: 1.1, d: 0 },
            { x: 385, y: 195, s: 1.0, d: 0.2 },
            { x: 425, y: 180, s: 0.9, d: 0.4 },
            { x: 470, y: 165, s: 1.15, d: 0.6 },
            { x: 520, y: 185, s: 0.85, d: 0.8 },
            { x: 490, y: 225, s: 0.95, d: 1.0 },
            { x: 440, y: 245, s: 0.8, d: 1.2 },
            { x: 395, y: 260, s: 0.75, d: 1.4 },
          ].map((bird, idx) => {
            const bx = bird.x + Math.sin(now * 0.4 + bird.d) * 35 + ((now * 25) % 200) - 100;
            const by = bird.y + Math.cos(now * 0.5 + bird.d) * 12;
            const flap = Math.sin(now * 7.5 + bird.d * 4) * 5;
            return (
              <g
                key={idx}
                transform={`translate(${bx} ${by}) scale(${bird.s})`}
                stroke={pal.ink}
                strokeWidth={2.2}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Left wing, body, right wing */}
                <path d={`M -14 ${-2 + flap} Q -6 ${-10 - flap} 0 0 Q 6 ${-10 - flap} 14 ${-2 + flap}`} />
                <path d="M 0 0 L 0 5" strokeWidth={1.8} />
              </g>
            );
          })}
        </g>
      </g>

      {/* Layer 0.4: Majestic Clouds of Provision, Rain Streams & Floating Manna */}
      <g transform={layer(0.4)}>
        {/* Majestic Layered Clouds of Provision (سحب الرزق والبركة) */}
        <g transform={`translate(${cloudSway} 0)`}>
          {/* Back cloud layer */}
          <path
            d="M 80 390
               C 130 320 240 320 290 365
               C 340 310 460 320 500 375
               C 540 330 650 340 680 395
               C 620 440 160 440 80 390 Z"
            fill={pal.paperDeep}
            opacity={0.5}
          />

          {/* Front cloud layer with gold highlights */}
          <path
            d="M 540 480
               C 590 420 700 420 750 465
               C 790 410 900 420 940 475
               C 990 440 1070 460 1090 505
               C 1030 550 600 550 540 480 Z"
            fill={pal.paperDeep}
            opacity={0.55}
          />
          {/* Cloud rim gold light */}
          <path
            d="M 560 472
               C 610 422 696 424 746 462
               C 786 414 888 422 932 472
               C 978 442 1050 458 1076 498"
            fill="none"
            stroke={pal.saffronLight}
            strokeWidth={3.5}
            opacity={0.75}
            strokeLinecap="round"
          />

          {/* Gentle rain streaks of mercy and provision (غيث الرزق المبارك) */}
          <g
            stroke={pal.saffronLight}
            strokeWidth={2.4}
            opacity={0.55}
            strokeLinecap="round"
          >
            {[
              { x: 590, y: 530 },
              { x: 630, y: 540 },
              { x: 670, y: 530 },
              { x: 710, y: 545 },
              { x: 750, y: 535 },
              { x: 790, y: 550 },
              { x: 830, y: 538 },
              { x: 870, y: 546 },
              { x: 910, y: 532 },
              { x: 950, y: 544 },
            ].map((drop, idx) => {
              const dy = ((now * 90 + idx * 28) % 150);
              return (
                <line
                  key={idx}
                  x1={drop.x}
                  y1={drop.y + dy}
                  x2={drop.x - 14}
                  y2={drop.y + dy + 32}
                />
              );
            })}
          </g>
        </g>

        {/* Shimmering heavenly blessings / golden seeds of provision drifting down */}
        {Array.from({ length: 24 }, (_, i) => {
          const bx = 220 + (i * 37) % 680 + Math.sin(now * 1.4 + i) * 16;
          const by = 260 + ((now * 42 + i * 36) % 660);
          const r = 2 + (i % 3) * 1.2;
          return (
            <g key={i} transform={`translate(${bx} ${by})`}>
              <circle
                cx={0}
                cy={0}
                r={r * 1.8}
                fill={pal.saffronLight}
                opacity={0.3 + 0.25 * Math.sin(now * 2.5 + i)}
              />
              <ellipse
                cx={0}
                cy={0}
                rx={r}
                ry={r * 1.4}
                transform={`rotate(${i * 25} 0 0)`}
                fill={pal.sun}
                stroke={pal.cream}
                strokeWidth={0.8}
                opacity={0.75 + 0.25 * Math.sin(now * 2.5 + i)}
              />
            </g>
          );
        })}
      </g>

      {/* Layer 0.7: Fertile Earth Floor, Date Palm, and Wheat Fields of Provision */}
      <g transform={layer(0.7)}>
        {/* Fertile Earth Ground Plane */}
        <path
          d="M-80 920 L1160 920 L1160 1020 L-80 1020 Z"
          fill="url(#earth-soil-rizq)"
        />
        {/* Golden dawn rim light along earth horizon */}
        <path
          d="M-80 920 L1160 920"
          stroke={pal.saffron}
          strokeWidth={3.5}
          opacity={0.75}
        />
        <path
          d="M-80 923 L1160 923"
          stroke={pal.saffronLight}
          strokeWidth={1.5}
          opacity={0.5}
        />

        {/* Towering Date Palm on the Far Left (نخل باسط ذو طلع نضيد) */}
        <g transform="translate(60 924)">
          {/* Base mound */}
          <path
            d="M -70 0 C -40 -12 40 -12 70 0 Z"
            fill={pal.wood}
            stroke={pal.ink}
            strokeWidth={2.4}
          />
          {/* Palm trunk arching into the sky */}
          <path
            d="M -16 0 C -18 -80 -2 -180 34 -280 L 52 -276 C 18 -180 4 -80 14 0 Z"
            fill={pal.wood}
            stroke={pal.ink}
            strokeWidth={3}
          />
          {/* Trunk ring segments */}
          {[-40, -80, -120, -160, -200, -240].map((ty, idx) => (
            <path
              key={idx}
              d={`M ${-10 + idx * 7} ${ty} L ${10 + idx * 7} ${ty + 4}`}
              stroke={pal.ink}
              strokeWidth={2.2}
              opacity={0.4}
            />
          ))}

          {/* Heavy hanging date clusters (قنوان دانية وعراجين التمر) */}
          <g transform="translate(42 -274)">
            {/* Cluster 1 */}
            <g transform="translate(-14 18)">
              <path d="M 0 -12 C 4 0 6 12 4 24" fill="none" stroke={pal.saffron} strokeWidth={2} />
              {[-8, -2, 4, -5, 2, 8, -2, 4].map((dx, di) => (
                <ellipse
                  key={di}
                  cx={dx}
                  cy={di * 4.5}
                  rx={4.5}
                  ry={6}
                  fill={di % 2 === 0 ? pal.date : pal.sun}
                  stroke={pal.ink}
                  strokeWidth={1.2}
                />
              ))}
            </g>
            {/* Cluster 2 */}
            <g transform="translate(16 22)">
              <path d="M 0 -14 C -3 0 -5 14 -2 26" fill="none" stroke={pal.saffron} strokeWidth={2} />
              {[-6, 0, 6, -3, 3, -1, 5].map((dx, di) => (
                <ellipse
                  key={di}
                  cx={dx}
                  cy={di * 4.8}
                  rx={4.5}
                  ry={6}
                  fill={di % 2 === 0 ? pal.sun : pal.date}
                  stroke={pal.ink}
                  strokeWidth={1.2}
                />
              ))}
            </g>

            {/* Feathery arching palm fronds with detailed leaflets */}
            {[
              { d: "M 0 0 C 40 -40 120 -50 180 -10", w: 3 },
              { d: "M 0 0 C 60 -70 160 -80 230 -40", w: 3.2 },
              { d: "M 0 0 C 30 -90 100 -130 160 -110", w: 2.8 },
              { d: "M 0 0 C -30 -80 -70 -110 -120 -80", w: 2.8 },
              { d: "M 0 0 C -40 -50 -100 -60 -140 -20", w: 2.8 },
              { d: "M 0 0 C 10 -60 40 -100 80 -120", w: 2.5 },
            ].map((frond, fi) => (
              <g key={fi}>
                {/* Main rib */}
                <path
                  d={frond.d}
                  fill="none"
                  stroke={pal.ink}
                  strokeWidth={frond.w}
                  strokeLinecap="round"
                />
                <path
                  d={frond.d}
                  fill="none"
                  stroke={pal.olive}
                  strokeWidth={frond.w - 0.8}
                  strokeLinecap="round"
                />
                {/* Palm leaflets along frond rib */}
                {[0.2, 0.4, 0.6, 0.8].map((tFrond, ti) => (
                  <path
                    key={ti}
                    d={`M ${ti * 30 + 10} ${-ti * 20 - 5} L ${ti * 30 + 18} ${-ti * 20 + 18}`}
                    stroke={pal.olive}
                    strokeWidth={2}
                    strokeLinecap="round"
                    opacity={0.7}
                  />
                ))}
              </g>
            ))}
          </g>
        </g>

        {/* Lush Golden Wheat Stalks framing the scene (سنابل القمح الممتلئة بالخير) */}
        {/* Left wheat cluster */}
        {renderWheatStalk("wl1", 140, 924, 110, 0.2)}
        {renderWheatStalk("wl2", 175, 924, 135, 0.6)}
        {renderWheatStalk("wl3", 215, 924, 155, 1.1)}
        {renderWheatStalk("wl4", 255, 924, 140, 1.5)}
        {renderWheatStalk("wl5", 295, 924, 120, 2.0)}
        {renderWheatStalk("wl6", 335, 924, 95, 2.4)}

        {/* Right wheat cluster */}
        {renderWheatStalk("wr1", 750, 924, 100, 0.4, true)}
        {renderWheatStalk("wr2", 790, 924, 130, 0.9, true)}
        {renderWheatStalk("wr3", 835, 924, 150, 1.3, true)}
        {renderWheatStalk("wr4", 880, 924, 160, 1.7, true)}
        {renderWheatStalk("wr5", 925, 924, 135, 2.2, true)}
        {renderWheatStalk("wr6", 970, 924, 115, 2.6, true)}
        {renderWheatStalk("wr7", 1015, 924, 90, 3.0, true)}

        {/* Soft grass tufts along the fertile earth boundary */}
        {[370, 405, 715, 745].map((gx, gi) => (
          <g key={gi} transform={`translate(${gx} 924)`}>
            <path
              d="M -6 0 C -8 -10 -12 -16 -18 -20 M 0 0 C 0 -12 2 -22 6 -26 M 6 0 C 8 -10 14 -16 20 -18"
              fill="none"
              stroke={pal.olive}
              strokeWidth={1.8}
              strokeLinecap="round"
              opacity={0.65}
            />
          </g>
        ))}
      </g>
    </>
  );
};
