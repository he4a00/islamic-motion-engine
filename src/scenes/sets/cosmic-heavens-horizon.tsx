import React, { useId } from "react";
import type { SceneSetProps } from "./types";
import { JinnEntity } from "./jinn-entity";

export const CosmicHeavensHorizonSet: React.FC<SceneSetProps> = ({ now }) => {
  const uid = useId().replace(/:/g, "");

  // Beat 2 transition (starts at 21.8s)
  const isBeat2 = now >= 21.8 && now < 29.8;
  const beat2Progress = isBeat2 ? Math.min(1, Math.max(0, (now - 21.8) / 2.0)) : 0;
  const jinnPose = isBeat2 ? "bow" : "reach";

  const breath = Math.sin(now * 1.5) * 0.08 + 0.92;

  // Star twinkling
  const stars = [
    { cx: 120, cy: 120, r: 2.2, phase: 0.1 },
    { cx: 280, cy: 80, r: 1.6, phase: 0.4 },
    { cx: 450, cy: 150, r: 2.8, phase: 0.8 },
    { cx: 620, cy: 95, r: 1.8, phase: 1.2 },
    { cx: 790, cy: 130, r: 2.4, phase: 1.7 },
    { cx: 960, cy: 110, r: 1.5, phase: 2.1 },
    { cx: 160, cy: 260, r: 2.0, phase: 2.6 },
    { cx: 340, cy: 220, r: 3.2, phase: 3.1 },
    { cx: 580, cy: 280, r: 1.9, phase: 3.6 },
    { cx: 740, cy: 240, r: 2.6, phase: 4.0 },
    { cx: 910, cy: 300, r: 1.7, phase: 4.5 },
  ];

  return (
    <g>
      <defs>
        {/* Deep Cosmic Sky Gradient */}
        <linearGradient id={`cosmicSkyGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#030511" />
          <stop offset="25%" stopColor="#070d24" />
          <stop offset="55%" stopColor="#0d1b3e" />
          <stop offset="80%" stopColor="#132752" />
          <stop offset="100%" stopColor="#1a335c" />
        </linearGradient>

        {/* Earth Atmosphere Rim Glow */}
        <radialGradient id={`atmoGlow-${uid}`} cx="50%" cy="85%" r="65%">
          <stop offset="0%" stopColor="rgba(56, 189, 248, 0.4)" />
          <stop offset="45%" stopColor="rgba(37, 99, 235, 0.22)" />
          <stop offset="85%" stopColor="rgba(15, 23, 42, 0)" />
        </radialGradient>

        {/* Golden Divine Radiance for Beat 2 */}
        <radialGradient id={`divineAlaaGlow-${uid}`} cx="50%" cy="15%" r="70%">
          <stop offset="0%" stopColor="rgba(253, 224, 71, 0.45)" />
          <stop offset="35%" stopColor="rgba(234, 179, 8, 0.25)" />
          <stop offset="70%" stopColor="rgba(202, 138, 4, 0.08)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
        </radialGradient>

        {/* Foreground Mountain Crag Gradient */}
        <linearGradient id={`earthCragGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c303d" />
          <stop offset="35%" stopColor="#1a1e28" />
          <stop offset="100%" stopColor="#0c0e14" />
        </linearGradient>

        {/* Mountain Shadow Facets */}
        <linearGradient id={`rockFacetGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3d4454" />
          <stop offset="100%" stopColor="#131720" />
        </linearGradient>

        {/* Celestial Gate Light Beam */}
        <linearGradient id={`celestialGateBeam-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.7} />
          <stop offset="40%" stopColor="#fef08a" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* 1. Base Cosmic Night Sky */}
      <rect x="0" y="0" width="1080" height="980" fill={`url(#cosmicSkyGrad-${uid})`} />

      {/* 2. Glowing Nebulae */}
      <ellipse
        cx="220"
        cy="220"
        rx="340"
        ry="180"
        fill="rgba(124, 58, 237, 0.15)"
        transform={`rotate(-15 220 220) scale(${breath})`}
      />
      <ellipse
        cx="840"
        cy="260"
        rx="360"
        ry="190"
        fill="rgba(14, 165, 233, 0.16)"
        transform={`rotate(20 840 260) scale(${breath})`}
      />

      {/* 3. Twinkling Stars */}
      {stars.map((s, idx) => {
        const alpha = 0.4 + 0.6 * Math.sin(now * 2.5 + s.phase);
        return (
          <g key={idx}>
            <circle cx={s.cx} cy={s.cy} r={s.r * 2.2} fill="#ffffff" opacity={alpha * 0.25} />
            <circle cx={s.cx} cy={s.cy} r={s.r} fill="#ffffff" opacity={alpha} />
          </g>
        );
      })}

      {/* 4. The Seven Heavens & Celestial Vaults (أقطار السماوات والأرض) */}
      <g stroke="rgba(217, 249, 157, 0.25)" strokeWidth="1.4" fill="none">
        {/* Sphere 7: Outermost Celestial Dome */}
        <ellipse
          cx="540"
          cy="420"
          rx="510"
          ry="310"
          strokeDasharray="10 6"
          opacity="0.6"
          transform={`rotate(${(now * 0.6) % 360} 540 420)`}
        />
        {/* Sphere 6: Stellar Sphere */}
        <ellipse
          cx="540"
          cy="420"
          rx="430"
          ry="260"
          stroke="rgba(125, 211, 252, 0.3)"
          strokeWidth="1.5"
          strokeDasharray="14 8 4 8"
          transform={`rotate(${(-now * 0.9) % 360} 540 420)`}
        />
        {/* Sphere 5: Planetary Gateway */}
        <ellipse
          cx="540"
          cy="420"
          rx="340"
          ry="200"
          stroke="rgba(253, 224, 71, 0.4)"
          strokeWidth="1.8"
          strokeDasharray="8 6"
          transform={`rotate(${(now * 1.2) % 360} 540 420)`}
        />
        {/* Sphere 4: Inner Core Vault */}
        <ellipse
          cx="540"
          cy="420"
          rx="240"
          ry="140"
          stroke="rgba(254, 240, 138, 0.5)"
          strokeWidth="2"
        />
      </g>

      {/* Celestial Gateway Zenith & Light Beam */}
      <polygon
        points="480,0 600,0 720,540 360,540"
        fill={`url(#celestialGateBeam-${uid})`}
        opacity={0.4 + 0.15 * Math.sin(now * 2)}
      />
      <ellipse
        cx="540"
        cy="40"
        rx="90"
        ry="25"
        fill="#fef08a"
        filter="drop-shadow(0 0 24px rgba(253, 224, 71, 0.9))"
        opacity="0.85"
      />

      {/* Astrolabe / Celestial Coordinates Markers */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const mx = 540 + Math.cos(rad) * 340;
        const my = 420 + Math.sin(rad) * 200;
        return (
          <g key={deg}>
            <circle cx={mx} cy={my} r="3" fill="#fef08a" opacity="0.8" />
            <line
              x1={540}
              y1={420}
              x2={mx}
              y2={my}
              stroke="rgba(254, 240, 138, 0.08)"
              strokeDasharray="3 3"
            />
          </g>
        );
      })}

      {/* 5. Atmosphere Glow along Curved Earth Horizon */}
      <rect x="0" y="560" width="1080" height="380" fill={`url(#atmoGlow-${uid})`} />

      {/* 6. Distant Rugged Mountain Peaks (Cosmic Range) */}
      <polygon points="-50,780 140,680 320,770" fill="#151924" />
      <polygon points="260,770 480,660 680,780" fill="#1b2230" />
      <polygon points="620,780 840,650 1020,760" fill="#151b28" />
      <polygon points="940,760 1100,690 1180,780" fill="#121620" />

      {/* 7. Foreground Left Crags (Jinn's Realm of Fire Peaks) */}
      <path
        d="M -60 840 L 80 770 L 220 740 L 340 760 L 440 810 L 440 980 L -60 980 Z"
        fill={`url(#rockFacetGrad-${uid})`}
      />
      <polygon points="-20,840 80,770 180,840" fill="#202534" />
      <polygon points="120,830 220,740 310,830" fill="#293040" />

      {/* 8. Foreground Right Mesa (Humans' Gathering Ridge) */}
      <path
        d="M 440 810 L 560 790 L 760 780 L 980 790 L 1140 820 L 1140 980 L 440 980 Z"
        fill={`url(#earthCragGrad-${uid})`}
      />
      <polygon points="520,820 640,770 760,820" fill="#32384a" />
      <polygon points="720,820 860,765 1010,830" fill="#242938" />

      {/* Golden Earth Rim Line */}
      <path
        d="M -60 840 Q 540 780 1140 820"
        stroke="rgba(253, 224, 71, 0.55)"
        strokeWidth="3.5"
        fill="none"
      />

      {/* 9. REAL JINN FIGURES (معشر الجن) on the Left Crags */}
      {/* Jinn Leader (Ethereal Azure/Cyan Flame) */}
      <JinnEntity
        x={210}
        y={740}
        scale={0.88}
        pose={jinnPose}
        now={now}
        variant="leader"
      />

      {/* Jinn Scout (Ethereal Magenta/Violet Flame) */}
      <JinnEntity
        x={330}
        y={760}
        scale={0.72}
        pose={jinnPose}
        now={now}
        variant="scout"
      />

      {/* 10. Beat 2 Divine Radiance Bloom */}
      {beat2Progress > 0 && (
        <rect
          x="0"
          y="0"
          width="1080"
          height="980"
          fill={`url(#divineAlaaGlow-${uid})`}
          opacity={beat2Progress}
        />
      )}
    </g>
  );
};
