import React, { useId } from "react";
import type { SceneSetProps } from "./types";

export const CelestialDescentSet: React.FC<SceneSetProps> = ({
  now,
}) => {
  const uid = useId().replace(/:/g, "");

  const pulse = 1 + Math.sin(now * 2) * 0.05;
  const shimmer = 0.85 + Math.sin(now * 3.5) * 0.15;

  return (
    <g>
      <defs>
        {/* Sky gradient for celestial proximity */}
        <linearGradient id={`descent-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020617" />
          <stop offset="35%" stopColor="#0b1329" />
          <stop offset="65%" stopColor="#1e1b4b" />
          <stop offset="85%" stopColor="#2e1065" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        {/* Golden bow gradient for Qab Qawsayn */}
        <linearGradient id={`qawsayn-glow-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
          <stop offset="30%" stopColor="#fef08a" stopOpacity={0.8} />
          <stop offset="70%" stopColor="#fbbf24" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#d97706" stopOpacity={0.1} />
        </linearGradient>

        {/* Ambient divine halo */}
        <radialGradient id={`proximity-aura-${uid}`} cx="50%" cy="40%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.8} />
          <stop offset="25%" stopColor="#fef08a" stopOpacity={0.6} />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity={0.25} />
          <stop offset="85%" stopColor="#10b981" stopOpacity={0.1} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Sky backdrop */}
      <rect x="0" y="0" width="1080" height="1080" fill={`url(#descent-sky-${uid})`} />

      {/* Radiant Proximity Aura in Central Sky */}
      <circle
        cx="540"
        cy="420"
        r={380 * pulse}
        fill={`url(#proximity-aura-${uid})`}
        opacity={0.65}
      />

      {/* Divine Conduit of Revelation and Sacred Proximity (نور الوحي ودنو القرب الإلهي) */}
      <g opacity={0.88 * shimmer}>
        {/* Soft celestial aura expanding between heaven and the Prophet */}
        <ellipse cx="540" cy="460" rx={240 * pulse} ry={160 * pulse} fill={`url(#proximity-aura-${uid})`} opacity={0.85} />
        <circle cx="540" cy="460" r={90 * pulse} fill="#ffffff" opacity={0.25} />

        {/* Ethereal Luminous Light Ribbons flowing from celestial heights to the Prophet */}
        {[
          { d: "M 280 280 C 420 360 480 440 680 660", w: 18, op: 0.18, c: "#fef08a" },
          { d: "M 320 300 C 440 380 500 460 700 670", w: 10, op: 0.35, c: "#ffffff" },
          { d: "M 320 300 C 440 380 500 460 700 670", w: 3, op: 0.85, c: "#fbbf24" },
          { d: "M 240 250 C 380 340 440 430 650 650", w: 14, op: 0.22, c: "#38bdf8" },
          { d: "M 360 320 C 480 400 530 480 720 680", w: 8, op: 0.28, c: "#fef08a" },
        ].map((beam, bIdx) => (
          <path
            key={`rev-beam-${bIdx}`}
            d={beam.d}
            stroke={beam.c}
            strokeWidth={beam.w}
            strokeLinecap="round"
            fill="none"
            opacity={beam.op}
          />
        ))}

        {/* Sacred radiant center of revelation communion */}
        <circle cx="500" cy="450" r={20 * pulse} fill="#ffffff" opacity={0.95} />
        <circle cx="500" cy="450" r={45 * pulse} fill="#fef08a" opacity={0.5} />
        <circle cx="500" cy="450" r={80 * pulse} fill="#38bdf8" opacity={0.22} />
      </g>

      {/* Streams of Divine Revelation (Cascading Golden Sparkle Orbs) */}
      {Array.from({ length: 32 }).map((_, i) => {
        const seed = i * 23.7;
        const x = 320 + Math.sin(seed + now * 1.8) * 240;
        const y = ((now * 80 + i * 28) % 650) + 120;
        const r = 2.2 + (i % 3);
        const op = Math.sin((y / 770) * Math.PI) * 0.85;
        return (
          <circle
            key={`stream-spark-${i}`}
            cx={x}
            cy={y}
            r={r}
            fill="#ffffff"
            stroke="#fbbf24"
            strokeWidth={0.8}
            opacity={Math.max(0, op)}
          />
        );
      })}

      {/* Mountain of Hira Crags (Foreground Platform) */}
      <path
        d="M 0 680 Q 220 660 420 685 Q 660 655 880 675 Q 980 665 1080 680 L 1080 1080 L 0 1080 Z"
        fill="#121324"
      />
      <path
        d="M 80 730 L 280 725 L 340 750 L 580 740 L 720 760 L 980 735"
        stroke="#2c2847"
        strokeWidth={3}
        fill="none"
        opacity={0.7}
      />
      <path
        d="M 120 780 L 460 775 L 760 785 L 1020 770"
        stroke="#1a1930"
        strokeWidth={4}
        fill="none"
        opacity={0.8}
      />
    </g>
  );
};
