import React, { useId } from "react";
import type { SceneSetProps } from "./types";

export const HighestHorizonSet: React.FC<SceneSetProps> = ({
  now,
}) => {
  const uid = useId().replace(/:/g, "");

  const pulse = 1 + Math.sin(now * 1.5) * 0.04;

  return (
    <g>
      <defs>
        {/* Supreme Celestial Upper Horizon sky gradient */}
        <linearGradient id={`highest-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#030712" />
          <stop offset="25%" stopColor="#0b132b" />
          <stop offset="50%" stopColor="#1c2541" />
          <stop offset="72%" stopColor="#2e3856" />
          <stop offset="88%" stopColor="#d97706" />
          <stop offset="95%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>

        {/* Luminous Horizon Glow */}
        <radialGradient id={`horizon-glow-${uid}`} cx="50%" cy="85%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9} />
          <stop offset="25%" stopColor="#fef08a" stopOpacity={0.7} />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity={0.35} />
          <stop offset="85%" stopColor="#10b981" stopOpacity={0.15} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>

        {/* Divine Ray Gradient */}
        <linearGradient id={`celestial-ray-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.45} />
          <stop offset="40%" stopColor="#38bdf8" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#1e1b4b" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Sky backdrop */}
      <rect x="0" y="0" width="1080" height="1080" fill={`url(#highest-sky-${uid})`} />

      {/* Earth's curvature at the base of the cosmic frame */}
      <path
        d="M -100 890 Q 540 820 1180 890 L 1180 1080 L -100 1080 Z"
        fill="#0b0f19"
      />
      {/* Glowing atmospheric rim above Earth's horizon */}
      <path
        d="M -100 890 Q 540 820 1180 890"
        stroke="#38bdf8"
        strokeWidth={5}
        fill="none"
        opacity={0.75}
      />
      <path
        d="M -100 892 Q 540 822 1180 892"
        stroke="#fef08a"
        strokeWidth={2}
        fill="none"
        opacity={0.9}
      />

      {/* Radiant Horizon Center Glow */}
      <rect
        x="0"
        y="420"
        width="1080"
        height="480"
        fill={`url(#horizon-glow-${uid})`}
        opacity={0.85 * pulse}
      />

      {/* 28 Grand Celestial Rays shooting up from the Upper Horizon */}
      <g transform="translate(540, 830)">
        {Array.from({ length: 28 }).map((_, rayIdx) => {
          const baseAng = -160 + (rayIdx * 140) / 27; // Fan from -160 deg to -20 deg (upwards)
          const angle = (baseAng + Math.sin(now * 0.8 + rayIdx * 0.4) * 2) * (Math.PI / 180);
          const rLen = 820 + (rayIdx % 2 === 0 ? 120 : 0) * pulse;
          const x2 = Math.cos(angle) * rLen;
          const y2 = Math.sin(angle) * rLen;
          return (
            <line
              key={`horizon-ray-${rayIdx}`}
              x1={0}
              y1={0}
              x2={x2}
              y2={y2}
              stroke="#fef08a"
              strokeWidth={rayIdx % 2 === 0 ? 3.8 : 1.8}
              opacity={0.25 + 0.15 * Math.sin(now * 2 + rayIdx * 0.7)}
            />
          );
        })}
      </g>

      {/* Upper Cosmic Nebulae (Lapis and Emerald Veil) */}
      <ellipse
        cx="280"
        cy="240"
        rx="380"
        ry="160"
        fill="#047857"
        opacity={0.2}
      />
      <ellipse
        cx="820"
        cy="260"
        rx="360"
        ry="150"
        fill="#0369a1"
        opacity={0.25}
      />

      {/* Myriad Celestial Stars and Cosmic Orbs */}
      {Array.from({ length: 48 }).map((_, i) => {
        const sx = (Math.sin(i * 113.7) * 0.5 + 0.5) * 1040 + 20;
        const sy = (Math.cos(i * 61.3) * 0.5 + 0.5) * 620 + 20;
        const tw = 0.4 + 0.6 * Math.sin(now * 3.5 + i * 1.7);
        const r = (i % 6 === 0) ? 2.8 : (i % 3 === 0) ? 2.0 : 1.2;
        return (
          <circle
            key={`cosmic-star-${i}`}
            cx={sx}
            cy={sy}
            r={r}
            fill={i % 2 === 0 ? "#ffffff" : "#fef08a"}
            opacity={tw}
          />
        );
      })}

      {/* Mount Hira Summit silhouette in foreground right */}
      <path
        d="M 680 1080 L 760 790 L 860 760 L 980 810 L 1080 830 L 1080 1080 Z"
        fill="#0f172a"
      />
      <path
        d="M 760 790 L 860 760 L 980 810"
        stroke="#334155"
        strokeWidth={3}
        fill="none"
        opacity={0.8}
      />
    </g>
  );
};
