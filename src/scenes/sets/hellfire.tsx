import React, { useId } from "react";
import type { SceneSetProps } from "./types";

// Natural Atmospheric Embers with varied depths, speeds, and soft glowing halos
const NATURAL_EMBERS = [
  { x: 90, y: 780, r: 2.4, p: 0.1, sp: 32, col: "#facc15" },
  { x: 180, y: 720, r: 1.8, p: 1.4, sp: 42, col: "#fb923c" },
  { x: 270, y: 810, r: 2.8, p: 2.8, sp: 28, col: "#f87171" },
  { x: 380, y: 690, r: 1.6, p: 0.8, sp: 48, col: "#facc15" },
  { x: 490, y: 760, r: 2.2, p: 1.9, sp: 36, col: "#ea580c" },
  { x: 590, y: 830, r: 1.9, p: 3.2, sp: 40, col: "#facc15" },
  { x: 690, y: 710, r: 2.6, p: 0.6, sp: 30, col: "#fb923c" },
  { x: 790, y: 770, r: 1.7, p: 2.1, sp: 44, col: "#f87171" },
  { x: 890, y: 670, r: 2.5, p: 1.2, sp: 34, col: "#facc15" },
  { x: 980, y: 740, r: 2.0, p: 2.7, sp: 38, col: "#ea580c" },
  { x: 140, y: 560, r: 1.7, p: 0.5, sp: 26, col: "#fb923c" },
  { x: 310, y: 510, r: 2.2, p: 1.7, sp: 35, col: "#facc15" },
  { x: 450, y: 540, r: 1.5, p: 3.1, sp: 45, col: "#f87171" },
  { x: 640, y: 520, r: 2.1, p: 2.3, sp: 33, col: "#facc15" },
  { x: 750, y: 580, r: 2.4, p: 0.2, sp: 29, col: "#ea580c" },
  { x: 870, y: 490, r: 1.8, p: 1.6, sp: 41, col: "#fb923c" },
  { x: 960, y: 550, r: 2.3, p: 2.4, sp: 36, col: "#facc15" },
  { x: 230, y: 410, r: 1.9, p: 0.9, sp: 27, col: "#f87171" },
  { x: 530, y: 390, r: 1.6, p: 2.5, sp: 38, col: "#facc15" },
  { x: 810, y: 430, r: 2.2, p: 1.3, sp: 31, col: "#fb923c" },
];

export const HellfireSet: React.FC<SceneSetProps> = ({
  world,
  now,
  layer,
}) => {
  const uid = useId().replace(/:/g, "");
  const fireIntensity = Math.min(1.2, Math.max(0.6, world.fire || 1.0));

  // Fluid wave harmonics for organic liquid fire rolls
  const wave1 = Math.sin(now * 1.8) * 14;
  const wave2 = Math.cos(now * 2.2) * 12;
  const wave3 = Math.sin(now * 2.9 + 1.2) * 10;
  const heatPulse = 0.94 + Math.sin(now * 3.4) * 0.06;
  const smokeDrift = (now * 12) % 1200;

  return (
    <>
      <defs>
        {/* Soft, smoldering sky: Midnight Charcoal -> Warm Wine Crimson -> Deep Red Gloom */}
        <linearGradient id={`hell-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050204" />
          <stop offset="35%" stopColor="#180406" />
          <stop offset="65%" stopColor="#36080a" />
          <stop offset="85%" stopColor="#5c1012" />
          <stop offset="100%" stopColor="#831818" />
        </linearGradient>

        {/* Liquid Magma Basin: Deep Lava Flow */}
        <linearGradient id={`magma-flow-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7f1d1d" />
          <stop offset="30%" stopColor="#991b1b" />
          <stop offset="65%" stopColor="#c2410c" />
          <stop offset="90%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>

        {/* Liquid Flame Wave Gradient: Soft Blended Radiance */}
        <linearGradient id={`fire-wave-main-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#7f1d1d" stopOpacity={0.95} />
          <stop offset="35%" stopColor="#c2410c" stopOpacity={0.92} />
          <stop offset="70%" stopColor="#ea580c" stopOpacity={0.88} />
          <stop offset="92%" stopColor="#f59e0b" stopOpacity={0.82} />
          <stop offset="100%" stopColor="#fef08a" stopOpacity={0.5} />
        </linearGradient>

        {/* Foreground Blazing Crest Wave */}
        <linearGradient id={`fire-crest-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#c2410c" stopOpacity={0.95} />
          <stop offset="45%" stopColor="#f97316" stopOpacity={0.9} />
          <stop offset="80%" stopColor="#facc15" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0.65} />
        </linearGradient>

        {/* Weathered Basalt Rock Precipice */}
        <linearGradient id={`cliff-rock-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1917" />
          <stop offset="40%" stopColor="#141211" />
          <stop offset="80%" stopColor="#0c0a09" />
          <stop offset="100%" stopColor="#1f0a0a" />
        </linearGradient>

        {/* Soft Fiery Under-glow reflecting on rock overhang */}
        <linearGradient id={`cliff-underglow-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ea580c" stopOpacity={0.85} />
          <stop offset="40%" stopColor="#b91c1c" stopOpacity={0.55} />
          <stop offset="80%" stopColor="#7f1d1d" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </linearGradient>

        {/* Volumetric Smoke Cloud Puffs */}
        <radialGradient id={`smoke-cloud-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0a0507" stopOpacity={0.82} />
          <stop offset="55%" stopColor="#1c080b" stopOpacity={0.55} />
          <stop offset="85%" stopColor="#2e0d11" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>

        {/* Soft Atmospheric Blur Filter for Fire Glow */}
        <filter id={`fire-glow-soft-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
        </filter>

        {/* Delicate Ember Halos */}
        <filter id={`ember-halo-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" />
        </filter>
      </defs>

      {/* =========================================================================
          Layer 0.12: Volumetric Netherworld Gloom, Smooth Mountain Horizons & Smoke
          ========================================================================= */}
      <g transform={layer(0.12)}>
        {/* Soft Infinite Gloom Canvas */}
        <rect x="-100" y="-100" width="1280" height="1100" fill={`url(#hell-sky-${uid})`} />

        {/* Soft, Volumetric Billowing Smoke Clouds drifting across the upper expanse */}
        <g opacity={0.75}>
          {[-150, 250, 650, 1050].map((bx, i) => (
            <ellipse
              key={i}
              cx={bx + ((smokeDrift * 0.35) % 400)}
              cy={190 + Math.sin(now * 0.6 + i) * 16}
              rx={210}
              ry={95}
              fill={`url(#smoke-cloud-${uid})`}
            />
          ))}
          {[-50, 400, 850].map((bx, i) => (
            <ellipse
              key={i}
              cx={bx - ((smokeDrift * 0.25) % 400)}
              cy={270 + Math.cos(now * 0.5 + i) * 14}
              rx={180}
              ry={80}
              fill={`url(#smoke-cloud-${uid})`}
            />
          ))}
        </g>

        {/* Distant Smooth Volcanic Mountain Horizons (Organic rounded ridges, no jagged spikes!) */}
        <path
          d={`M -60 760
             C 60 560 160 520 280 610
             C 400 700 480 490 620 540
             C 740 590 840 510 960 570
             C 1060 620 1120 580 1180 760 Z`}
          fill="#1c0608"
          opacity={0.72}
        />
        <path
          d={`M -40 760
             C 80 610 180 580 320 660
             C 440 730 540 570 680 630
             C 800 680 920 600 1060 670
             C 1120 700 1150 720 1180 760 Z`}
          fill="#120305"
          opacity={0.88}
        />

        {/* Distant Radiant Magma Haze Shimmer across the horizon */}
        <ellipse
          cx="540"
          cy="710"
          rx="580"
          ry="150"
          fill="#ea580c"
          filter={`url(#fire-glow-soft-${uid})`}
          opacity={0.28 * fireIntensity * heatPulse}
        />
      </g>

      {/* =========================================================================
          Layer 0.40: The Ocean of Liquid Fire — Smooth, Rolling, Undulating Fire Swells
          ========================================================================= */}
      <g transform={layer(0.40)}>
        {/* 1. Deep Liquid Magma Base Flow */}
        <rect x="-80" y="680" width="1240" height="240" fill={`url(#magma-flow-${uid})`} opacity={0.92} />

        {/* 2. Deep Rolling Flame Wave (Back Swell - Smooth Sinusoidal Swells) */}
        <g opacity={0.88 * fireIntensity}>
          <path
            d={`M -60 790
               C ${100 + wave1} 690 ${220 + wave2} 660 ${340 + wave1} 720
               C ${460 + wave2} 670 ${580 + wave1} 650 ${700 + wave2} 710
               C ${820 + wave1} 660 ${940 + wave2} 680 1060 740
               C 1110 760 1140 775 1160 820
               L 1160 880 L -60 880 Z`}
            fill={`url(#fire-wave-main-${uid})`}
          />
        </g>

        {/* 3. Soft Radiant Glow Aura behind the rolling fire crests */}
        <path
          d={`M -60 790
             C ${100 + wave1} 690 ${220 + wave2} 660 ${340 + wave1} 720
             C ${460 + wave2} 670 ${580 + wave1} 650 ${700 + wave2} 710
             C ${820 + wave1} 660 ${940 + wave2} 680 1140 790
             L 1140 860 L -60 860 Z`}
          fill="#f97316"
          filter={`url(#fire-glow-soft-${uid})`}
          opacity={0.35 * heatPulse}
        />

        {/* 4. Foreground Sweeping Liquid Fire Swell (Smooth rolling crests) */}
        <g opacity={0.92 * fireIntensity}>
          <path
            d={`M -50 820
               C ${80 + wave2} 730 ${200 + wave3} 710 ${320 + wave2} 760
               C ${440 + wave1} 720 ${560 + wave2} 700 ${680 + wave3} 750
               C ${800 + wave2} 710 ${920 + wave1} 730 1040 780
               C 1090 800 1120 810 1150 840
               L 1150 900 L -50 900 Z`}
            fill={`url(#fire-crest-${uid})`}
          />
        </g>

        {/* 5. Delicate, Luminous Golden Highlights along the crest edges */}
        <path
          d={`M -50 820
             C ${80 + wave2} 730 ${200 + wave3} 710 ${320 + wave2} 760
             C ${440 + wave1} 720 ${560 + wave2} 700 ${680 + wave3} 750
             C ${800 + wave2} 710 ${920 + wave1} 730 1150 840`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={2.4}
          strokeLinecap="round"
          opacity={0.55 * heatPulse}
        />
      </g>

      {/* =========================================================================
          Layer 0.78: The Weathered Obsidian Precipice & Chasm Edge (شفا جرف الهلاك)
          "like they one inch and they will fell into it"
          ========================================================================= */}
      <g transform={layer(0.78)}>
        {/* Roaring Molten Abyss Directly Beneath and to the Right of the Ledge */}
        <g>
          {/* Boiling lava sheet in the bottom chasm */}
          <rect x="-80" y="890" width="1240" height="150" fill={`url(#magma-flow-${uid})`} />

          {/* Liquid fire waves surging under the cliff */}
          <path
            d={`M -60 920
               C ${120 + wave1} 885 ${260 + wave2} 910 ${400 + wave3} 885
               C ${540 + wave2} 870 ${680 + wave1} 905 ${840 + wave2} 880
               C ${980 + wave3} 870 1080 895 1150 925
               L 1150 1020 L -60 1020 Z`}
            fill={`url(#fire-crest-${uid})`}
            opacity={0.88}
          />
          {/* Luminous crest line under the cliff */}
          <path
            d={`M -60 920
               C ${120 + wave1} 885 ${260 + wave2} 910 ${400 + wave3} 885
               C ${540 + wave2} 870 ${680 + wave1} 905 ${840 + wave2} 880
               C ${980 + wave3} 870 1080 895 1150 925`}
            fill="none"
            stroke="#fef08a"
            strokeWidth={2.5}
            opacity={0.7}
          />
        </g>

        {/* The Natural, Weathered Obsidian Basalt Ledge (from x: -80 to x: 635, y: 885 to 980) */}
        <g>
          {/* Main Solid Rock Body of the Precipice: Smooth natural stone contours */}
          <path
            d={`M -80 884
               C 20 883 120 885 220 883
               C 320 882 420 886 510 888
               C 560 890 600 894 632 902
               C 644 914 642 926 628 938
               C 618 948 630 962 615 980
               L -80 980 Z`}
            fill={`url(#cliff-rock-${uid})`}
            stroke="#0a0a0c"
            strokeWidth={2.5}
          />

          {/* Smooth, Fiery Under-glow reflecting on the rock face from the boiling abyss */}
          <path
            d={`M -80 910
               C 150 915 320 918 480 920
               C 570 922 620 918 632 902
               C 644 914 642 926 628 938
               C 618 948 630 962 615 980
               L -80 980 Z`}
            fill={`url(#cliff-underglow-${uid})`}
          />

          {/* The Razor Brink Lip: Delicate glowing highlight along the edge */}
          <path
            d={`M -80 884
               C 20 883 120 885 220 883
               C 320 882 420 886 510 888
               C 560 890 600 894 632 902
               C 644 914 642 926 628 938`}
            stroke="#f97316"
            strokeWidth={2.8}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M 420 886
               C 510 888 560 890 600 894 632 902
               C 644 914 642 926 628 938`}
            stroke="#fef08a"
            strokeWidth={1.5}
            strokeLinecap="round"
            fill="none"
          />

          {/* Smooth, Pulsing Lava Fissures running through the rock beneath the sinners */}
          <g stroke="#f97316" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Smooth crack 1 */}
            <path
              d="M 180 885 Q 205 900 230 904 Q 255 908 275 920"
              strokeWidth={2.2}
              opacity={0.85}
            />
            {/* Smooth crack 2 */}
            <path
              d="M 360 886 Q 390 908 425 912 Q 450 916 470 932"
              strokeWidth={2.4}
              opacity={0.9}
            />
            {/* Deep dangerous fissure right under the brink (sinner 5) */}
            <path
              d="M 530 889 Q 560 905 590 914 Q 615 922 628 945"
              strokeWidth={2.8}
              stroke="#fbbf24"
              opacity={0.95 * heatPulse}
            />
          </g>

          {/* Crumbling Weathered Pebbles falling from the edge into the chasm */}
          {[
            { x: 632, baseY: 912, seed: 15, sz: 4.8 },
            { x: 624, baseY: 928, seed: 55, sz: 3.8 },
            { x: 636, baseY: 942, seed: 95, sz: 5.2 },
          ].map((pebble, pi) => {
            const dropProg = ((now * 85 + pebble.seed) % 150) / 150;
            const py = pebble.baseY + dropProg * 65;
            const px = pebble.x + Math.sin(dropProg * Math.PI) * 12;
            const pop = 1 - dropProg * 0.35;
            return (
              <g key={pi} transform={`translate(${px} ${py}) scale(${pop})`}>
                <ellipse rx={pebble.sz * 0.8} ry={pebble.sz * 0.6} fill="#0c0a09" stroke="#ea580c" strokeWidth={1} />
              </g>
            );
          })}
        </g>
      </g>

      {/* =========================================================================
          Layer 0.95: Natural Floating Embers, Sparks & Atmospheric Heat Drift
          ========================================================================= */}
      <g transform={layer(0.95)}>
        {/* Natural Floating Embers with soft radiant halos */}
        {NATURAL_EMBERS.map((emb, i) => {
          const cycle = (now * emb.sp + emb.p * 180) % 520;
          const ey = emb.y - cycle;
          const driftX = Math.sin(now * 1.8 + emb.p * 6) * 18;
          const twinkle = 0.7 + Math.sin(now * 4.5 + emb.p * 10) * 0.3;
          return (
            <g
              key={i}
              transform={`translate(${emb.x + driftX} ${ey})`}
              opacity={twinkle * fireIntensity}
            >
              <circle r={emb.r * 1.8} fill={emb.col} filter={`url(#ember-halo-${uid})`} opacity={0.4} />
              <circle r={emb.r} fill={emb.col} />
              <circle r={emb.r * 0.45} fill="#ffffff" />
            </g>
          );
        })}

        {/* Soft, Natural Basalt Framing Silhouette at the far lower left */}
        <path
          d={`M -50 1020
             L -50 935
             C 0 940 40 950 80 970
             C 100 980 110 995 125 1020 Z`}
          fill="#0c0a09"
          opacity={0.88}
        />
      </g>
    </>
  );
};
