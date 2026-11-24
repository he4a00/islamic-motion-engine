import React, { useId } from "react";
import type { SceneSetProps } from "./types";

export const MountSinaiNightSet: React.FC<SceneSetProps> = ({
  now,
}) => {
  const uid = useId().replace(/:/g, "");

  const starPulse = 0.85 + Math.sin(now * 2) * 0.15;
  const sacredGlow = 0.9 + Math.sin(now * 1.5) * 0.1;

  return (
    <g>
      <defs>
        {/* Night sky over Mount Sinai */}
        <linearGradient id={`sinai-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#030511" />
          <stop offset="25%" stopColor="#090d22" />
          <stop offset="55%" stopColor="#181738" />
          <stop offset="80%" stopColor="#2c2247" />
          <stop offset="100%" stopColor="#1a142e" />
        </linearGradient>

        {/* Sacred Divine Aura hovering over Mount Sinai */}
        <radialGradient id={`sacred-aura-${uid}`} cx="65%" cy="25%" r="60%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.42} />
          <stop offset="35%" stopColor="#fbbf24" stopOpacity={0.22} />
          <stop offset="70%" stopColor="#38bdf8" stopOpacity={0.10} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>

        {/* Granitic Rock Light Facet */}
        <linearGradient id={`rock-lit-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8a7696" />
          <stop offset="45%" stopColor="#634f71" />
          <stop offset="100%" stopColor="#3c2a47" />
        </linearGradient>

        {/* Granitic Rock Mid Facet */}
        <linearGradient id={`rock-mid-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#533f5f" />
          <stop offset="50%" stopColor="#3b2b45" />
          <stop offset="100%" stopColor="#221729" />
        </linearGradient>

        {/* Granitic Rock Deep Shadow Facet */}
        <linearGradient id={`rock-shadow-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#25182e" />
          <stop offset="60%" stopColor="#150d1b" />
          <stop offset="100%" stopColor="#0a050d" />
        </linearGradient>

        {/* Rock Strata Band Gradient */}
        <linearGradient id={`rock-strata-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#bfa181" stopOpacity={0.35} />
          <stop offset="50%" stopColor="#fbbf24" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#4a3728" stopOpacity={0.4} />
        </linearGradient>

        {/* Valley Floor Ground Gradient */}
        <linearGradient id={`valley-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241a2f" />
          <stop offset="40%" stopColor="#17101f" />
          <stop offset="100%" stopColor="#09060c" />
        </linearGradient>
      </defs>

      {/* 1. Deep Celestial Velvet Sky */}
      <rect x="0" y="0" width="1080" height="1080" fill={`url(#sinai-sky-${uid})`} />

      {/* 2. Ambient Sacred Mountain Aura in Upper Heavens */}
      <circle
        cx="670"
        cy="220"
        r={520 * sacredGlow}
        fill={`url(#sacred-aura-${uid})`}
        opacity={0.85}
      />

      {/* 3. Sinai Night Constellations & Twinkling Desert Stars */}
      {Array.from({ length: 54 }).map((_, i) => {
        const sx = ((i * 137.5) % 1040) + 20;
        const sy = ((i * 83.1) % 460) + 20;
        const r = (i % 4 === 0) ? 2.2 : (i % 2 === 0) ? 1.6 : 1.1;
        const tw = 0.35 + 0.65 * Math.sin(now * 2.5 + i * 1.7);
        return (
          <circle
            key={`sinai-star-${i}`}
            cx={sx}
            cy={sy}
            r={r}
            fill="#ffffff"
            opacity={tw * starPulse}
          />
        );
      })}

      {/* 4. Distant Background Ridges */}
      <path
        d="M -50 560 L 120 480 L 260 520 L 420 440 L 580 490 L 760 410 L 920 470 L 1120 420 L 1120 780 L -50 780 Z"
        fill="#120c1a"
        opacity={0.85}
      />

      {/* ============================================================== */}
      {/* 5. Realistic Detailed Mount Sinai (جبل الطور الأشم بتفاصيله الواقعية) */}
      {/* ============================================================== */}
      <g id="mount-sinai-peak">
        {/* Massive Main Mountain Geological Silhouette */}
        <path
          d="M 160 780 L 240 680 L 300 690 L 350 590 L 410 530 L 470 545 L 510 430 L 560 380 L 600 395 L 650 220 L 675 165 L 705 170 L 730 230 L 780 280 L 830 245 L 860 300 L 900 390 L 940 375 L 980 490 L 1030 600 L 1070 680 L 1140 780 Z"
          fill={`url(#rock-shadow-${uid})`}
        />

        {/* --- Buttress 1: Western Foothills & Lower Ridge (Left) --- */}
        <path
          d="M 160 780 L 240 680 L 300 690 L 350 590 L 410 530 L 370 640 L 300 720 L 220 780 Z"
          fill={`url(#rock-lit-${uid})`}
        />
        <path
          d="M 300 690 L 350 590 L 380 660 L 340 730 Z"
          fill={`url(#rock-mid-${uid})`}
        />

        {/* --- Buttress 2: Mid Shoulder Crags --- */}
        <path
          d="M 350 590 L 410 530 L 470 545 L 510 430 L 560 380 L 500 480 L 440 590 L 370 640 Z"
          fill={`url(#rock-lit-${uid})`}
        />
        <path
          d="M 470 545 L 510 430 L 490 520 L 440 590 Z"
          fill="#43324d"
          opacity={0.8}
        />

        {/* --- Buttress 3: Main Sacred Pinnacle (Summit Face) --- */}
        <path
          d="M 510 430 L 560 380 L 600 395 L 650 220 L 675 165 L 685 240 L 630 350 L 570 460 L 500 480 Z"
          fill={`url(#rock-lit-${uid})`}
        />
        <path
          d="M 600 395 L 650 220 L 675 165 L 665 240 L 620 360 Z"
          fill="#9d85ad"
          opacity={0.65}
        />

        {/* Summit Golden Starlight Peak Highlight */}
        <path
          d="M 660 195 L 675 165 L 690 170 L 685 210 L 665 205 Z"
          fill="#ffffff"
          opacity={0.7}
        />

        {/* --- Buttress 4: Summit Shadow Cleft & Saddle --- */}
        <path
          d="M 675 165 L 705 170 L 730 230 L 685 240 Z"
          fill="#1b1022"
        />
        <path
          d="M 705 170 L 730 230 L 780 280 L 730 350 L 685 240 Z"
          fill="#140a1a"
        />

        {/* --- Buttress 5: Eastern Tower Peak --- */}
        <path
          d="M 780 280 L 830 245 L 860 300 L 810 390 L 750 360 Z"
          fill={`url(#rock-mid-${uid})`}
        />
        <path
          d="M 830 245 L 860 300 L 890 330 L 850 390 L 810 390 Z"
          fill="#21142a"
        />

        {/* --- Buttress 6: Far Eastern Slopes & Couloirs --- */}
        <path
          d="M 860 300 L 900 390 L 940 375 L 980 490 L 910 570 L 850 490 Z"
          fill="#170c1f"
        />
        <path
          d="M 940 375 L 980 490 L 1030 600 L 1070 680 L 1140 780 L 1020 780 L 960 670 L 910 570 Z"
          fill="#0f0714"
        />

        {/* Sedimentary Strata Bands Across the Mountain Face */}
        {[
          { d: "M 240 670 Q 380 630 520 620 Q 680 610 860 640 Q 980 670 1060 690", w: 10, op: 0.35 },
          { d: "M 320 570 Q 440 530 580 520 Q 720 510 880 540 Q 960 560 1020 590", w: 8, op: 0.4 },
          { d: "M 410 480 Q 520 440 640 430 Q 750 420 860 450 Q 920 470 960 500", w: 9, op: 0.3 },
          { d: "M 520 370 Q 610 340 700 340 Q 780 340 840 370", w: 7, op: 0.45 },
          { d: "M 590 280 Q 650 250 720 260 Q 770 270 810 290", w: 5, op: 0.5 },
        ].map((strata, sIdx) => (
          <path
            key={`sinai-strata-${sIdx}`}
            d={strata.d}
            stroke={`url(#rock-strata-${uid})`}
            strokeWidth={strata.w}
            fill="none"
            opacity={strata.op}
          />
        ))}

        {/* Tectonic Fissure Crevices Splitting the Rock Walls */}
        {[
          "M 675 165 L 660 250 L 630 350 L 590 440 L 540 540 L 480 640 L 420 740",
          "M 685 240 L 710 320 L 740 420 L 780 520 L 820 630 L 860 740",
          "M 510 430 L 470 510 L 430 600 L 370 690",
          "M 780 280 L 810 360 L 850 460 L 900 570",
          "M 560 380 L 580 470 L 600 560 L 610 680",
        ].map((crevice, cIdx) => (
          <path
            key={`crevice-${cIdx}`}
            d={crevice}
            stroke="#060308"
            strokeWidth={3.8}
            fill="none"
            opacity={0.85}
          />
        ))}

        {/* Sharp Golden & Cyan Mountain Rim Highlights */}
        <path
          d="M 160 780 L 240 680 L 300 690 L 350 590 L 410 530 L 470 545 L 510 430 L 560 380 L 600 395 L 650 220 L 675 165"
          stroke="#fef08a"
          strokeWidth={2.6}
          fill="none"
          opacity={0.88}
        />
        <path
          d="M 675 165 L 705 170 L 730 230 L 780 280 L 830 245 L 860 300 L 900 390 L 940 375 L 980 490 L 1030 600 L 1070 680 L 1140 780"
          stroke="#38bdf8"
          strokeWidth={1.8}
          fill="none"
          opacity={0.65}
        />

        {/* Talus Scree & Boulders at Mountain Base */}
        <path
          d="M 120 780 Q 320 710 560 725 Q 800 705 1040 745 L 1140 780 L 0 780 Z"
          fill="#1b1223"
        />
        {[
          { x: 310, y: 735, rx: 32, ry: 18 },
          { x: 460, y: 745, rx: 46, ry: 24 },
          { x: 620, y: 730, rx: 38, ry: 20 },
          { x: 780, y: 748, rx: 52, ry: 26 },
          { x: 920, y: 738, rx: 40, ry: 21 },
        ].map((boulder, bIdx) => (
          <g key={`boulder-${bIdx}`}>
            <ellipse
              cx={boulder.x}
              cy={boulder.y}
              rx={boulder.rx}
              ry={boulder.ry}
              fill="#2b1f36"
              stroke="#443254"
              strokeWidth={1.5}
            />
            <path
              d={`M ${boulder.x - boulder.rx * 0.7} ${boulder.y - boulder.ry * 0.3} Q ${boulder.x} ${boulder.y - boulder.ry * 0.8} ${boulder.x + boulder.rx * 0.7} ${boulder.y - boulder.ry * 0.3}`}
              stroke="#fef08a"
              strokeWidth={1.2}
              fill="none"
              opacity={0.55}
            />
          </g>
        ))}
      </g>

      {/* ============================================================== */}
      {/* 6. Sacred Valley of Tuwa Floor (Foreground Platform) */}
      {/* ============================================================== */}
      <path
        d="M 0 755 Q 260 735 520 745 Q 800 730 1080 755 L 1080 1080 L 0 1080 Z"
        fill={`url(#valley-floor-${uid})`}
      />
      <path
        d="M 0 755 Q 260 735 520 745 Q 800 730 1080 755"
        stroke="#4a3b5c"
        strokeWidth={3}
        fill="none"
        opacity={0.7}
      />
      <path
        d="M 0 757 Q 260 737 520 747 Q 800 732 1080 757"
        stroke="#d4af37"
        strokeWidth={1.2}
        fill="none"
        opacity={0.5}
      />

      {/* Desert Stones on Sacred Ground */}
      {[
        { x: 90, y: 790, r: 8 },
        { x: 180, y: 810, r: 13 },
        { x: 380, y: 795, r: 11 },
        { x: 580, y: 820, r: 15 },
        { x: 740, y: 805, r: 12 },
        { x: 920, y: 830, r: 17 },
      ].map((stone, sIdx) => (
        <circle
          key={`ground-stone-${sIdx}`}
          cx={stone.x}
          cy={stone.y}
          r={stone.r}
          fill="#1c1322"
          stroke="#382944"
          strokeWidth={1.2}
        />
      ))}
    </g>
  );
};
