import React, { useId } from "react";
import type { SceneSetProps } from "./types";

export const MountSinaiAftermathSet: React.FC<SceneSetProps> = ({
  now,
}) => {
  const uid = useId().replace(/:/g, "");

  const dawnPulse = 0.9 + Math.sin(now * 1.2) * 0.1;
  const dustFloat = (now * 12) % 180;

  return (
    <g>
      <defs>
        {/* Soft Golden Dawn Sky following the Tajalli */}
        <linearGradient id={`aftermath-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080e22" />
          <stop offset="30%" stopColor="#1e183a" />
          <stop offset="55%" stopColor="#3d2247" />
          <stop offset="75%" stopColor="#7c3a27" />
          <stop offset="90%" stopColor="#d97706" />
          <stop offset="98%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#1e140d" />
        </linearGradient>

        {/* Serene Dawn Sunburst on the Horizon */}
        <radialGradient id={`dawn-glow-${uid}`} cx="50%" cy="75%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
          <stop offset="25%" stopColor="#fef08a" stopOpacity={0.75} />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity={0.4} />
          <stop offset="85%" stopColor="#38bdf8" stopOpacity={0.15} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>

        {/* Level Plain Earth Gradient */}
        <linearGradient id={`level-plain-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5c3f2c" />
          <stop offset="35%" stopColor="#3b261a" />
          <stop offset="70%" stopColor="#1f130c" />
          <stop offset="100%" stopColor="#0c0704" />
        </linearGradient>
      </defs>

      {/* 1. Dawn Sky */}
      <rect x="0" y="0" width="1080" height="1080" fill={`url(#aftermath-sky-${uid})`} />

      {/* 2. Radiant Dawn Glow upon the Horizon */}
      <rect
        x="0"
        y="420"
        width="1080"
        height="380"
        fill={`url(#dawn-glow-${uid})`}
        opacity={0.85 * dawnPulse}
      />

      {/* 3. Golden Beams of Celestial Serenity Radiating from Horizon */}
      <g transform="translate(540, 720)">
        {Array.from({ length: 22 }).map((_, rIdx) => {
          const ang = ((-160 + (rIdx * 140) / 21) * Math.PI) / 180;
          const rLen = 650 + (rIdx % 2 === 0 ? 120 : 0);
          return (
            <line
              key={`dawn-beam-${rIdx}`}
              x1={0}
              y1={0}
              x2={Math.cos(ang) * rLen}
              y2={Math.sin(ang) * rLen}
              stroke="#fef08a"
              strokeWidth={rIdx % 2 === 0 ? 3.2 : 1.6}
              opacity={0.25 + 0.1 * Math.sin(now * 1.8 + rIdx * 0.5)}
            />
          );
        })}
      </g>

      {/* 4. Distant Surrounding Mountains (Mount Sinai alone was leveled) */}
      <path
        d="M -50 620 L 120 560 L 240 590 L 320 640 L 400 680 L 680 680 L 760 640 L 840 580 L 960 610 L 1120 570 L 1120 780 L -50 780 Z"
        fill="#1e1628"
        opacity={0.8}
      />

      {/* 5. The Leveled Plain where Mount Sinai Stood (دكّاً مستوياً) */}
      <path
        d="M 0 720 Q 280 705 540 700 Q 800 705 1080 720 L 1080 780 L 0 780 Z"
        fill={`url(#level-plain-${uid})`}
      />
      <path
        d="M 120 715 Q 340 702 540 700 Q 740 702 960 715"
        stroke="#fef08a"
        strokeWidth={2}
        fill="none"
        opacity={0.7}
      />

      {/* 6. Haze of Settling Golden Dust Motes */}
      {Array.from({ length: 36 }).map((_, mIdx) => {
        const seed = mIdx * 29.7;
        const mx = ((mIdx * 31.4 + now * 18) % 1020) + 30;
        const my = 520 + ((seed + dustFloat) % 240);
        const r = 1.4 + (mIdx % 3) * 0.8;
        const op = Math.sin((my / 760) * Math.PI) * 0.65;
        return (
          <circle
            key={`aftermath-dust-${mIdx}`}
            cx={mx}
            cy={my}
            r={r}
            fill="#ffffff"
            stroke="#fbbf24"
            strokeWidth={0.6}
            opacity={Math.max(0, op)}
          />
        );
      })}

      {/* 7. Foreground Platform Floor (Sacred Valley of Tuwa) */}
      <path
        d="M 0 760 Q 280 735 540 745 Q 820 730 1080 760 L 1080 1080 L 0 1080 Z"
        fill="#17101f"
      />
      <path
        d="M 0 760 Q 280 735 540 745 Q 820 730 1080 760"
        stroke="#d4af37"
        strokeWidth={2.4}
        fill="none"
        opacity={0.75}
      />
    </g>
  );
};
