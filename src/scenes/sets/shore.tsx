import React from "react";
import type { SceneSetProps } from "./types";

export const ShoreSet: React.FC<SceneSetProps> = ({
  pal,
  now,
  layer,
}) => {
  const waterLap = Math.sin(now * 1.5) * 8;
  const leafSway = Math.sin(now * 1.2) * 5;
  const sunPulse = 1 + Math.sin(now * 1.6) * 0.03;

  // Broad Gourd Leaf Generator (ورقة يقطين عريضة وارفة الظلال)
  const renderGourdLeaf = (
    key: number | string,
    cx: number,
    cy: number,
    scale: number,
    rot: number
  ) => (
    <g
      key={key}
      transform={`translate(${cx} ${cy}) rotate(${rot + leafSway}) scale(${scale})`}
    >
      {/* Broad lobed leaf silhouette */}
      <path
        d="M 0 0
           C -22 -16 -44 -20 -48 -42
           C -50 -58 -32 -76 -16 -78
           C -8 -78 0 -68 0 -58
           C 0 -68 8 -78 16 -78
           C 32 -76 50 -58 48 -42
           C 44 -20 22 -16 0 0 Z"
        fill={pal.olive}
        stroke={pal.ink}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      {/* Lighter leaf inner face */}
      <path
        d="M 0 -4
           C -18 -18 -36 -22 -40 -40
           C -42 -52 -28 -68 -14 -70
           C -6 -70 0 -60 0 -50
           C 0 -60 6 -70 14 -70
           C 28 -68 42 -52 40 -40
           C 36 -22 18 -18 0 -4 Z"
        fill={pal.oliveLight}
        opacity={0.5}
      />
      {/* Leaf veins */}
      <g stroke={pal.ink} strokeWidth={1.4} opacity={0.35} fill="none" strokeLinecap="round">
        <path d="M 0 0 L 0 -66" />
        <path d="M 0 -24 C -12 -34 -24 -38 -34 -44" />
        <path d="M 0 -24 C 12 -34 24 -38 34 -44" />
        <path d="M 0 -42 C -8 -50 -18 -54 -24 -60" />
        <path d="M 0 -42 C 8 -50 18 -54 24 -60" />
      </g>
    </g>
  );

  return (
    <>
      <defs>
        {/* Morning peaceful shore sky */}
        <linearGradient id="shore-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf6e6" />
          <stop offset="45%" stopColor="#f7e6c4" />
          <stop offset="75%" stopColor="#fed7aa" />
          <stop offset="100%" stopColor={pal.paper} />
        </linearGradient>

        {/* Calm morning sea */}
        <linearGradient id="shore-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="40%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#0e7490" />
        </linearGradient>

        {/* Warm sand dune gradient */}
        <linearGradient id="shore-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5deb3" />
          <stop offset="40%" stopColor="#e3c79b" />
          <stop offset="100%" stopColor="#b89a6c" />
        </linearGradient>

        {/* Sun radiance */}
        <radialGradient id="shore-sun-glow">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.8} />
          <stop offset="50%" stopColor={pal.saffronLight} stopOpacity={0.25} />
          <stop offset="100%" stopColor={pal.saffronLight} stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Layer 0.2: Morning Sun, Horizon & Calm Sea */}
      <g transform={layer(0.2)}>
        {/* Sky background */}
        <rect x={-80} y={-40} width={1240} height={1060} fill="url(#shore-sky)" />

        {/* Morning gentle sun of deliverance */}
        <circle cx={820} cy={280} r={280 * sunPulse} fill="url(#shore-sun-glow)" />
        <circle cx={820} cy={280} r={50} fill={pal.sun} stroke={pal.ink} strokeWidth={2.8} />

        {/* Gentle morning crepuscular rays */}
        <g stroke={pal.saffronLight} strokeWidth={2.6} opacity={0.35} strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * Math.PI * 2 + now * 0.04;
            return (
              <line
                key={i}
                x1={820 + Math.cos(angle) * 65}
                y1={280 + Math.sin(angle) * 65}
                x2={820 + Math.cos(angle) * 160}
                y2={280 + Math.sin(angle) * 160}
              />
            );
          })}
        </g>

        {/* Distant calm sea horizon */}
        <path
          d={`M -80 620
             Q 280 ${616 + waterLap * 0.4} 640 618
             Q 960 ${622 - waterLap * 0.4} 1160 620
             L 1160 720 L -80 720 Z`}
          fill="url(#shore-water)"
          opacity={0.85}
        />
        {/* Water shimmer highlights */}
        <path
          d={`M 140 635 L 320 635 M 480 645 L 720 645 M 840 638 L 980 638`}
          stroke="#ffffff"
          strokeWidth={1.8}
          opacity={0.45}
          strokeLinecap="round"
        />
      </g>

      {/* Layer 0.5: Sandy Dunes & Sea Foam Shoreline */}
      <g transform={layer(0.5)}>
        {/* Gentle lapping waves at shoreline */}
        <path
          d={`M -80 ${730 + waterLap}
             Q 340 ${710 - waterLap} 720 ${735 + waterLap}
             Q 980 ${715 - waterLap} 1160 ${730 + waterLap}
             L 1160 840 L -80 840 Z`}
          fill="url(#shore-water)"
          opacity={0.9}
        />
        {/* Lapping sea foam */}
        <path
          d={`M -80 ${726 + waterLap}
             Q 340 ${706 - waterLap} 720 ${731 + waterLap}
             Q 980 ${711 - waterLap} 1160 ${726 + waterLap}`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={3}
          opacity={0.7}
          strokeLinecap="round"
        />

        {/* Smooth sandy beach mounds */}
        <path
          d="M -80 760
             C 180 720 380 750 640 730
             C 860 710 1020 740 1160 720
             L 1160 920 L -80 920 Z"
          fill="url(#shore-sand)"
          stroke="#b89a6c"
          strokeWidth={2}
        />
      </g>

      {/* Layer 0.75: The Gourd Tree of Mercy (وَأَنبَتْنَا عَلَيْهِ شَجَرَةً مِّن يَقْطِينٍ) */}
      <g transform={layer(0.75)}>
        {/* Sandy foreground beach floor where Prophet Yunus rests */}
        <path
          d="M -80 910
             C 220 895 540 915 840 900
             C 980 890 1080 905 1160 895
             L 1160 1020 L -80 1020 Z"
          fill="url(#shore-sand)"
          stroke={pal.ink}
          strokeWidth={2.5}
        />

        {/* Smooth sea-washed beach stones & shells */}
        {[
          { x: 260, y: 914, rx: 12, ry: 6 },
          { x: 310, y: 922, rx: 8, ry: 4 },
          { x: 740, y: 912, rx: 14, ry: 7 },
          { x: 800, y: 918, rx: 9, ry: 5 },
        ].map((stone, si) => (
          <ellipse
            key={si}
            cx={stone.x}
            cy={stone.y}
            rx={stone.rx}
            ry={stone.ry}
            fill="#c4b59b"
            stroke={pal.ink}
            strokeWidth={1.5}
          />
        ))}

        {/* The Gourd Tree (شجرة اليقطين) Canopy Arcing from Left over the Center */}
        <g transform="translate(180 910)">
          {/* Main vine trunk rising and arching across */}
          <path
            d="M 0 0
               C 10 -80 40 -180 120 -240
               C 200 -300 360 -320 480 -270
               C 560 -230 620 -160 640 -80"
            fill="none"
            stroke={pal.wood}
            strokeWidth={12}
            strokeLinecap="round"
          />
          {/* Secondary green runner vine */}
          <path
            d="M 10 -10
               C 22 -90 54 -190 130 -250
               C 210 -310 370 -330 490 -280"
            fill="none"
            stroke={pal.olive}
            strokeWidth={6}
            strokeLinecap="round"
          />

          {/* Delicate spiral tendrils (معاليق شجرة اليقطين) */}
          <path
            d="M 180 -260 C 190 -280 210 -280 205 -265 C 200 -255 215 -250 220 -260"
            fill="none"
            stroke={pal.oliveLight}
            strokeWidth={2}
          />
          <path
            d="M 390 -310 C 405 -330 425 -325 420 -310 C 415 -300 430 -295 435 -305"
            fill="none"
            stroke={pal.oliveLight}
            strokeWidth={2}
          />

          {/* Hanging Ripe Gourds (ثمار اليقطين المباركة) */}
          {/* Gourd 1 */}
          <g transform="translate(240 -230)">
            <line x1="0" y1="0" x2="2" y2="16" stroke={pal.olive} strokeWidth={3} />
            <path
              d="M -10 16 C -18 30 -14 52 0 54 C 14 52 18 30 10 16 Z"
              fill={pal.saffron}
              stroke={pal.ink}
              strokeWidth={2.4}
            />
            <path d="M 0 18 L 0 52" stroke="#ffffff" strokeWidth={1.8} opacity={0.3} />
          </g>
          {/* Gourd 2 */}
          <g transform="translate(420 -250)">
            <line x1="0" y1="0" x2="-3" y2="18" stroke={pal.olive} strokeWidth={3} />
            <path
              d="M -12 18 C -22 34 -16 60 0 62 C 16 60 22 34 12 18 Z"
              fill={pal.saffron}
              stroke={pal.ink}
              strokeWidth={2.4}
            />
            <path d="M 0 20 L 0 60" stroke="#ffffff" strokeWidth={1.8} opacity={0.3} />
          </g>
          {/* Gourd 3 (smaller green gourd) */}
          <g transform="translate(520 -220)">
            <line x1="0" y1="0" x2="1" y2="14" stroke={pal.olive} strokeWidth={2.5} />
            <path
              d="M -8 14 C -14 24 -10 42 0 44 C 10 42 14 24 8 14 Z"
              fill={pal.oliveLight}
              stroke={pal.ink}
              strokeWidth={2}
            />
          </g>

          {/* Golden Gourd Blossoms (أزهار اليقطين الذهبية) */}
          {[
            { x: 160, y: -250, s: 0.9 },
            { x: 330, y: -305, s: 1.1 },
            { x: 470, y: -275, s: 1.0 },
          ].map((flower, fi) => (
            <g key={fi} transform={`translate(${flower.x} ${flower.y}) scale(${flower.s})`}>
              {/* Star-shaped golden petals */}
              <polygon
                points="0,-16 5,-5 16,-5 7,2 10,13 0,7 -10,13 -7,2 -16,-5 -5,-5"
                fill={pal.sun}
                stroke={pal.ink}
                strokeWidth={1.6}
              />
              <circle cx="0" cy="0" r="3.5" fill={pal.terracotta} />
            </g>
          ))}

          {/* Broad shading leaves arching over the Prophet (أوراق وارفة الظلال) */}
          {renderGourdLeaf("l1", 90, -180, 1.1, -25)}
          {renderGourdLeaf("l2", 150, -240, 1.35, -15)}
          {renderGourdLeaf("l3", 220, -280, 1.45, -5)}
          {renderGourdLeaf("l4", 300, -310, 1.5, 8)}
          {renderGourdLeaf("l5", 380, -305, 1.45, 20)}
          {renderGourdLeaf("l6", 460, -275, 1.35, 35)}
          {renderGourdLeaf("l7", 530, -230, 1.2, 45)}
          {renderGourdLeaf("l8", 580, -160, 1.05, 60)}

          {/* Shading cast by the gourd leaves on the ground */}
          <ellipse cx="360" cy="0" rx="140" ry="22" fill="#8f7a55" opacity={0.3} />
        </g>

        {/* Floating golden pollen motes in the morning breeze */}
        {Array.from({ length: 14 }, (_, pi) => {
          const px = 280 + (pi * 48 + Math.sin(now * 1.5 + pi) * 25) % 620;
          const py = 640 + ((now * 30 + pi * 35) % 270);
          return (
            <circle
              key={pi}
              cx={px}
              cy={py}
              r={1.6 + (pi % 2)}
              fill={pal.sun}
              opacity={0.5 + 0.35 * Math.sin(now * 2.5 + pi)}
            />
          );
        })}
      </g>
    </>
  );
};
