import React, { useId } from "react";
import type { SceneSetProps } from "./types";
import { JinnEntity } from "./jinn-entity";

export const CosmicFireShuwadhSet: React.FC<SceneSetProps> = ({ now }) => {
  const uid = useId().replace(/:/g, "");
  const beat3Start = 29.8;
  const elapsed = Math.max(0, now - beat3Start);
  const p = Math.min(1, elapsed / 1.5); // fast dramatic ramp in

  // Pulsing flame and explosion energy
  const flamePulse = Math.sin(now * 14) * 0.15 + 0.85;
  const copperPulse = Math.cos(now * 18) * 0.2 + 0.8;

  // 6 Massive Shuwadh Fireballs / Meteors (شواظ من نار)
  const fireballs = [
    { startX: 180, startY: -50, endX: 260, endY: 740, r: 24, speed: 1.6, delay: 0 },
    { startX: 480, startY: -60, endX: 420, endY: 770, r: 32, speed: 1.9, delay: 0.3 },
    { startX: 780, startY: -40, endX: 680, endY: 760, r: 28, speed: 1.5, delay: 0.7 },
    { startX: 950, startY: -50, endX: 860, endY: 780, r: 22, speed: 1.8, delay: 1.1 },
    { startX: 320, startY: -70, endX: 380, endY: 750, r: 26, speed: 2.1, delay: 1.5 },
    { startX: 620, startY: -60, endX: 560, endY: 770, r: 30, speed: 1.7, delay: 1.9 },
  ];

  // Cascading Molten Copper Streams (نحاس مذاب)
  const copperStreams = [
    { x: 140, y: 180, h: 480, w: 8, delay: 0.2 },
    { x: 380, y: 150, h: 540, w: 12, delay: 0.6 },
    { x: 580, y: 120, h: 580, w: 15, delay: 0.1 },
    { x: 790, y: 160, h: 520, w: 10, delay: 0.9 },
    { x: 960, y: 200, h: 460, w: 7, delay: 1.3 },
  ];

  return (
    <g>
      <defs>
        {/* Blazing Crimson Hellfire Sky */}
        <linearGradient id={`shuwadhSky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b0707" />
          <stop offset="25%" stopColor="#5c0b0b" />
          <stop offset="55%" stopColor="#881313" />
          <stop offset="80%" stopColor="#541707" />
          <stop offset="100%" stopColor="#1f130e" />
        </linearGradient>

        {/* Shuwadh Pure Fireball Head Gradient */}
        <radialGradient id={`shuwadhHeadGrad-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="25%" stopColor="#fef08a" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="85%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="rgba(220, 38, 38, 0)" />
        </radialGradient>

        {/* Shuwadh Flame Tail Gradient */}
        <linearGradient id={`shuwadhTailGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(254, 240, 138, 0)" />
          <stop offset="30%" stopColor="rgba(249, 115, 22, 0.65)" />
          <stop offset="70%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>

        {/* Molten Copper Metallic Liquid Gradient */}
        <linearGradient id={`copperLiquidGrad-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="35%" stopColor="#fed7aa" />
          <stop offset="65%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#9a3412" />
        </linearGradient>

        {/* Celestial Defense Barrier Grid */}
        <linearGradient id={`barrierGridGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(249, 115, 22, 0.5)" />
          <stop offset="50%" stopColor="rgba(239, 68, 68, 0.75)" />
          <stop offset="100%" stopColor="rgba(245, 158, 11, 0.5)" />
        </linearGradient>

        {/* Ground Silhouette under Blazing Sky */}
        <linearGradient id={`fireGroundGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c1616" />
          <stop offset="35%" stopColor="#1c0d0d" />
          <stop offset="100%" stopColor="#0d0505" />
        </linearGradient>
      </defs>

      {/* 1. Base Crimson Fiery Sky */}
      <rect x="0" y="0" width="1080" height="980" fill={`url(#shuwadhSky-${uid})`} />

      {/* 2. Turbulent Smoke and Fire Clouds in Upper Atmosphere */}
      <ellipse
        cx="340"
        cy="240"
        rx="420"
        ry="180"
        fill="rgba(220, 38, 38, 0.35)"
        filter="blur(16px)"
      />
      <ellipse
        cx="720"
        cy="280"
        rx="460"
        ry="190"
        fill="rgba(234, 88, 12, 0.35)"
        filter="blur(16px)"
      />

      {/* 3. Celestial Spheres in Red Alert Force-Barrier Grid */}
      <g stroke={`url(#barrierGridGrad-${uid})`} strokeWidth="2.2" fill="none" opacity={p * flamePulse}>
        <ellipse
          cx="540"
          cy="420"
          rx="510"
          ry="310"
          strokeDasharray="12 6"
          transform={`rotate(${(now * 6) % 360} 540 420)`}
        />
        <ellipse
          cx="540"
          cy="420"
          rx="410"
          ry="250"
          strokeDasharray="18 8"
          transform={`rotate(${(-now * 8) % 360} 540 420)`}
        />
        <ellipse
          cx="540"
          cy="420"
          rx="290"
          ry="170"
          strokeDasharray="8 4"
          transform={`rotate(${(now * 10) % 360} 540 420)`}
        />
      </g>

      {/* 4. Molten Copper Streams (نحاس مذاب يُصب من السماء) */}
      {copperStreams.map((cs, idx) => {
        const streamFlow = (Math.sin(now * 8 + cs.delay) * 0.15 + 0.85) * copperPulse;
        return (
          <g key={idx} opacity={p * streamFlow}>
            {/* Molten Column */}
            <rect
              x={cs.x - cs.w / 2}
              y={cs.y}
              width={cs.w}
              height={cs.h}
              fill={`url(#copperLiquidGrad-${uid})`}
              filter="drop-shadow(0 0 10px rgba(249, 115, 22, 0.8))"
              rx={cs.w / 2}
            />
            {/* Sizzling Splash Core at Base */}
            <ellipse
              cx={cs.x}
              cy={cs.y + cs.h}
              rx={cs.w * 2.5}
              ry={cs.w * 0.8}
              fill="#ffffff"
              filter="drop-shadow(0 0 12px rgba(254, 215, 170, 0.9))"
            />
          </g>
        );
      })}

      {/* 5. Giant Shuwadh Fireballs / Pure Fire Comets (شواظ من نار) */}
      {fireballs.map((fb, idx) => {
        const cycle = (elapsed * fb.speed + fb.delay) % 1.6;
        if (cycle > 1) return null;
        const prog = cycle;
        const curX = fb.startX + (fb.endX - fb.startX) * prog;
        const curY = fb.startY + (fb.endY - fb.startY) * prog;
        const angle = Math.atan2(fb.endY - fb.startY, fb.endX - fb.startX);
        const tailLen = 260 * prog;
        const tailX = curX - Math.cos(angle) * tailLen;
        const tailY = curY - Math.sin(angle) * tailLen;

        return (
          <g key={idx} opacity={p}>
            {/* Blazing Flame Sheath Tail */}
            <polygon
              points={`
                ${tailX},${tailY} 
                ${curX - Math.sin(angle) * (fb.r * 1.5)},${curY + Math.cos(angle) * (fb.r * 1.5)} 
                ${curX + Math.cos(angle) * (fb.r * 1.2)},${curY + Math.sin(angle) * (fb.r * 1.2)} 
                ${curX + Math.sin(angle) * (fb.r * 1.5)},${curY - Math.cos(angle) * (fb.r * 1.5)}
              `}
              fill={`url(#shuwadhTailGrad-${uid})`}
              filter="drop-shadow(0 0 18px rgba(234, 88, 12, 0.8))"
            />

            {/* Glowing Fireball Head */}
            <circle
              cx={curX}
              cy={curY}
              r={fb.r * flamePulse}
              fill={`url(#shuwadhHeadGrad-${uid})`}
              filter="drop-shadow(0 0 28px rgba(254, 240, 138, 0.95))"
            />
            {/* Blinding White Hot Core */}
            <circle
              cx={curX}
              cy={curY}
              r={fb.r * 0.45}
              fill="#ffffff"
            />
          </g>
        );
      })}

      {/* 6. Distant Rugged Mountain Peaks in Fiery Silhouette */}
      <polygon points="-50,780 140,680 320,770" fill="#1c0909" />
      <polygon points="260,770 480,660 680,780" fill="#240e0e" />
      <polygon points="620,780 840,650 1020,760" fill="#1e0a0a" />
      <polygon points="940,760 1100,690 1180,780" fill="#180707" />

      {/* 7. Foreground Left Crags (Jinn Sheltering in Terror) */}
      <path
        d="M -60 840 L 80 770 L 220 740 L 340 760 L 440 810 L 440 980 L -60 980 Z"
        fill={`url(#fireGroundGrad-${uid})`}
      />
      {/* Fiery Rim Reflection */}
      <path
        d="M -60 840 Q 540 780 1140 820"
        stroke="rgba(249, 115, 22, 0.85)"
        strokeWidth="4.5"
        fill="none"
        filter="drop-shadow(0 0 14px rgba(239, 68, 68, 0.9))"
      />

      {/* 8. JINN ENTITIES IN FLEE / SHIELDING POSE (فلا تنتصران) */}
      <JinnEntity
        x={200}
        y={745}
        scale={0.88}
        pose="flee"
        now={now}
        variant="leader"
      />
      <JinnEntity
        x={310}
        y={765}
        scale={0.72}
        pose="flee"
        now={now}
        variant="scout"
      />

      {/* 9. Fiery Flash Overlay on Impacts */}
      <rect
        x="0"
        y="0"
        width="1080"
        height="980"
        fill="rgba(254, 240, 138, 0.12)"
        opacity={p * (Math.sin(now * 16) > 0.6 ? 0.4 : 0)}
      />
    </g>
  );
};
