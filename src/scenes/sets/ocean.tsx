import React from "react";
import type { SceneSetProps } from "./types";

export const OceanSet: React.FC<SceneSetProps> = ({
  pal,
  now,
  layer,
}) => {
  const waveSway = Math.sin(now * 1.8) * 24;
  const waveLift = Math.cos(now * 2.2) * 14;
  const shipPitch = Math.sin(now * 2.4) * 12;
  const shipRoll = Math.cos(now * 1.6) * 18;

  return (
    <>
      <defs>
        {/* Deep tempestuous sky gradient */}
        <linearGradient id="ocean-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1320" />
          <stop offset="45%" stopColor="#152238" />
          <stop offset="80%" stopColor="#1e3452" />
          <stop offset="100%" stopColor={pal.paper} />
        </linearGradient>

        {/* Deep sea water gradient */}
        <linearGradient id="ocean-water-deep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a334d" />
          <stop offset="40%" stopColor="#0f2236" />
          <stop offset="100%" stopColor="#06111e" />
        </linearGradient>

        {/* Cresting wave foam gradient */}
        <linearGradient id="wave-foam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7ba3c4" stopOpacity={0.8} />
          <stop offset="50%" stopColor="#d4e6f4" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#7ba3c4" stopOpacity={0.8} />
        </linearGradient>

        {/* Rain streak stroke */}
        <linearGradient id="rain-stroke" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#a3c4dc" stopOpacity={0.6} />
          <stop offset="100%" stopColor="#a3c4dc" stopOpacity={0.05} />
        </linearGradient>
      </defs>

      {/* Layer 0.15: Background Storm Clouds & Lightning */}
      <g transform={layer(0.15)}>
        {/* Tempest sky background */}
        <rect x={-80} y={-40} width={1240} height={1060} fill="url(#ocean-sky)" />

        {/* Distant rolling thunder storm clouds */}
        <path
          d="M -40 280
             C 60 220 180 230 260 280
             C 340 210 490 220 580 290
             C 680 230 840 240 920 300
             C 1000 240 1140 260 1180 320
             L 1180 500 L -40 500 Z"
          fill="#0c1626"
          opacity={0.85}
        />
        <path
          d="M 40 340
             C 140 280 260 290 340 340
             C 440 270 590 280 680 350
             C 760 290 920 300 1020 360
             L 1020 540 L 40 540 Z"
          fill="#132239"
          opacity={0.65}
        />

        {/* Rain slashing down from clouds */}
        {Array.from({ length: 28 }, (_, i) => {
          const rx = (i * 44 + ((now * 320) % 1200)) % 1180 - 40;
          const ry = 180 + ((i * 35 + now * 540) % 520);
          return (
            <line
              key={i}
              x1={rx}
              y1={ry}
              x2={rx - 18}
              y2={ry + 45}
              stroke="url(#rain-stroke)"
              strokeWidth={2}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* Layer 0.35: Tossed Merchant Ship on Distant Waves (الفلك المشحون) */}
      <g transform={layer(0.35)}>
        <g transform={`translate(${540 + shipRoll} ${520 + shipPitch * 0.8}) rotate(${shipPitch})`}>
          {/* Ship hull */}
          <path
            d="M -90 -10
               C -70 24 70 24 95 -10
               C 60 6 -60 6 -90 -10 Z"
            fill={pal.ink}
            stroke={pal.ink}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          {/* Main mast */}
          <line x1="0" y1="-10" x2="0" y2="-120" stroke={pal.ink} strokeWidth={4} strokeLinecap="round" />
          {/* Cross yardarm */}
          <line x1="-45" y1="-95" x2="45" y2="-90" stroke={pal.ink} strokeWidth={2.8} />
          {/* Furled storm sail */}
          <path
            d="M -42 -94 Q 0 -82 42 -89 Q 20 -86 -42 -94"
            fill="#d8cfbd"
            stroke={pal.ink}
            strokeWidth={2}
          />
          {/* Rigging stays */}
          <line x1="0" y1="-115" x2="-80" y2="-10" stroke={pal.ink} strokeWidth={1.5} opacity={0.6} />
          <line x1="0" y1="-115" x2="85" y2="-10" stroke={pal.ink} strokeWidth={1.5} opacity={0.6} />
          {/* Stern lantern glow */}
          <circle cx="88" cy="-18" r="4.5" fill={pal.sun} opacity={0.8} />
          <circle cx="88" cy="-18" r="14" fill={pal.sun} opacity={0.25} />
        </g>

        {/* Distant wave layer */}
        <path
          d={`M -60 580
             Q ${200 + waveSway * 0.5} ${540 + waveLift * 0.4} 460 575
             Q ${720 - waveSway * 0.5} ${610 - waveLift * 0.4} 980 570
             Q 1120 550 1180 580
             L 1180 660 L -60 660 Z`}
          fill="#11253d"
          stroke="#3d6288"
          strokeWidth={2}
          opacity={0.85}
        />
      </g>

      {/* Layer 0.65: Midground Crashing Storm Waves */}
      <g transform={layer(0.65)}>
        {/* Surging mid wave */}
        <path
          d={`M -80 720
             C 120 ${640 + waveLift} 240 ${790 - waveLift} 480 ${710 + waveLift * 0.8}
             C 720 ${630 - waveLift} 860 ${780 + waveLift} 1160 ${700 - waveLift * 0.8}
             L 1160 840 L -80 840 Z`}
          fill="url(#ocean-water-deep)"
          stroke="#1b395a"
          strokeWidth={3}
        />

        {/* Wave foam crest 1 */}
        <path
          d={`M -40 710
             Q 100 ${630 + waveLift} 240 ${720 + waveLift}
             M 460 ${700 + waveLift * 0.8}
             Q 700 ${620 - waveLift} 840 ${710 - waveLift}`}
          fill="none"
          stroke="url(#wave-foam)"
          strokeWidth={4.5}
          strokeLinecap="round"
        />

        {/* Rising oceanic spray & bubbles */}
        {Array.from({ length: 16 }, (_, i) => {
          const bx = 80 + (i * 68 + Math.sin(now * 2 + i) * 30) % 980;
          const by = 680 + ((now * 80 + i * 45) % 180);
          return (
            <circle
              key={i}
              cx={bx}
              cy={by}
              r={1.8 + (i % 3)}
              fill="#cbe3f7"
              opacity={0.35 + 0.3 * Math.sin(now * 3 + i)}
            />
          );
        })}
      </g>

      {/* Layer 0.85: Foreground Giant Surging Ocean Abyss (Ground level for character) */}
      <g transform={layer(0.85)}>
        {/* Massive churning foreground wave base */}
        <path
          d={`M -80 870
             C 140 ${810 - waveLift} 320 ${920 + waveLift} 560 ${860 - waveLift * 0.6}
             C 800 ${800 + waveLift} 960 ${910 - waveLift} 1180 ${850 + waveLift * 0.6}
             L 1180 1020 L -80 1020 Z`}
          fill="#081422"
          stroke="#162e49"
          strokeWidth={4}
        />

        {/* Crashing white sea foam on foreground crest */}
        <path
          d={`M -60 864
             C 140 ${804 - waveLift} 320 ${914 + waveLift} 560 ${854 - waveLift * 0.6}
             C 800 ${794 + waveLift} 960 ${904 - waveLift} 1160 ${844 + waveLift * 0.6}`}
          fill="none"
          stroke="url(#wave-foam)"
          strokeWidth={5.5}
          strokeLinecap="round"
        />
        <path
          d={`M -50 868
             C 150 ${808 - waveLift} 330 ${918 + waveLift} 570 ${858 - waveLift * 0.6}
             C 810 ${798 + waveLift} 970 ${908 - waveLift} 1150 ${848 + waveLift * 0.6}`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={2}
          opacity={0.65}
          strokeLinecap="round"
        />
      </g>
    </>
  );
};
