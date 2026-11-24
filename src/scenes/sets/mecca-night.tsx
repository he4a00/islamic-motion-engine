import React, { useId } from "react";
import type { SceneSetProps } from "./types";

export const MeccaNightSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
}) => {
  const uid = useId().replace(/:/g, "");

  // Shooting stars animation for Beat 1 (وَالنَّجْمِ إِذَا هَوَىٰ)
  const shootingStars = [
    { seed: 1.2, speed: 0.8, x0: 880, y0: 80, dx: -380, dy: 160 },
    { seed: 3.7, speed: 1.1, x0: 640, y0: 40, dx: -420, dy: 190 },
    { seed: 6.1, speed: 0.9, x0: 950, y0: 150, dx: -340, dy: 140 },
  ];

  return (
    <g>
      <defs>
        {/* Deep velvet night sky gradient */}
        <linearGradient id={`mecca-night-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020617" />
          <stop offset="35%" stopColor="#090d24" />
          <stop offset="65%" stopColor="#171e3d" />
          <stop offset="100%" stopColor="#2e2b52" />
        </linearGradient>

        {/* Mountain ridge gradient */}
        <linearGradient id={`mecca-mtn-back-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e2238" />
          <stop offset="100%" stopColor="#0d1021" />
        </linearGradient>
        <linearGradient id={`mecca-mtn-mid-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#252438" />
          <stop offset="100%" stopColor="#12131f" />
        </linearGradient>
        <linearGradient id={`mecca-hira-summit-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d374d" />
          <stop offset="60%" stopColor="#262333" />
          <stop offset="100%" stopColor="#15141c" />
        </linearGradient>

        {/* Starlight glow filter */}
        <filter id={`starlight-glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        {/* Meteor head glow */}
        <radialGradient id={`meteor-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="40%" stopColor="#fef08a" stopOpacity={0.8} />
          <stop offset="80%" stopColor="#fbbf24" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Sky backdrop */}
      <rect x="0" y="0" width="1080" height="1080" fill={`url(#mecca-night-sky-${uid})`} />

      {/* Ambient Celestial Nebula in Upper Heavens */}
      <ellipse
        cx="540"
        cy="180"
        rx="460"
        ry="130"
        fill="#3b2d54"
        opacity={0.35 + 0.08 * Math.sin(now * 0.8)}
      />
      <ellipse
        cx="720"
        cy="140"
        rx="280"
        ry="80"
        fill="#1e3a5f"
        opacity={0.3}
      />

      {/* Constellations and Fixed Desert Stars */}
      {Array.from({ length: 42 }).map((_, i) => {
        const seedX = (Math.sin(i * 91.3) * 0.5 + 0.5) * 1040 + 20;
        const seedY = (Math.cos(i * 47.7) * 0.5 + 0.5) * 440 + 20;
        const twinkle = 0.4 + 0.6 * Math.sin(now * 3 + i * 2.1);
        const r = (i % 5 === 0) ? 2.5 : (i % 2 === 0) ? 1.8 : 1.2;
        return (
          <circle
            key={`desert-star-${i}`}
            cx={seedX}
            cy={seedY}
            r={r}
            fill="#ffffff"
            opacity={twinkle}
            filter={i % 4 === 0 ? `url(#starlight-glow-${uid})` : undefined}
          />
        );
      })}

      {/* Animated Shooting Stars (وَالنَّجْمِ إِذَا هَوَىٰ) */}
      {shootingStars.map((m, idx) => {
        const cycle = (now * m.speed + m.seed) % 5.5; // Every 5.5s
        if (cycle > 1.2) return null; // Visible for 1.2s
        const tProgress = cycle / 1.2;
        const curX = m.x0 + m.dx * tProgress;
        const curY = m.y0 + m.dy * tProgress;
        const tailLen = 95 * Math.sin(tProgress * Math.PI);
        const opacity = Math.sin(tProgress * Math.PI);

        return (
          <g key={`shooting-star-${idx}`} opacity={opacity}>
            {/* Blazing streak tail */}
            <line
              x1={curX}
              y1={curY}
              x2={curX - (m.dx / 380) * tailLen}
              y2={curY - (m.dy / 160) * (tailLen * 0.42)}
              stroke="#fef08a"
              strokeWidth={2.4}
              strokeLinecap="round"
            />
            <line
              x1={curX}
              y1={curY}
              x2={curX - (m.dx / 380) * (tailLen * 0.55)}
              y2={curY - (m.dy / 160) * (tailLen * 0.22)}
              stroke="#ffffff"
              strokeWidth={3.8}
              strokeLinecap="round"
            />
            {/* Blazing meteor nucleus */}
            <circle cx={curX} cy={curY} r={8} fill={`url(#meteor-glow-${uid})`} />
            <circle cx={curX} cy={curY} r={3} fill="#ffffff" />
          </g>
        );
      })}

      {/* Distant Meccan Mountain Ridges (Layer 1) */}
      <path
        d="M 0 540 Q 180 490 320 520 Q 480 470 640 510 Q 820 460 1080 525 L 1080 720 L 0 720 Z"
        fill={`url(#mecca-mtn-back-${uid})`}
        opacity={0.85}
      />

      {/* Midground Rugged Granite Peaks around Valley of Mecca (Layer 2) */}
      <path
        d="M 0 590 L 140 535 L 260 575 L 440 510 L 590 565 L 750 495 L 920 550 L 1080 510 L 1080 760 L 0 760 Z"
        fill={`url(#mecca-mtn-mid-${uid})`}
      />

      {/* Mount Hira Summit Crags (Foreground Platform) */}
      <path
        d="M 0 680 Q 220 660 420 685 Q 660 655 880 675 Q 980 665 1080 680 L 1080 1080 L 0 1080 Z"
        fill={`url(#mecca-hira-summit-${uid})`}
      />

      {/* Rocky stratified ledges on Mount Hira */}
      <path
        d="M 80 730 L 280 725 L 340 750 L 580 740 L 720 760 L 980 735"
        stroke="#4f4761"
        strokeWidth={3}
        fill="none"
        opacity={0.6}
      />
      <path
        d="M 120 780 L 460 775 L 760 785 L 1020 770"
        stroke="#353042"
        strokeWidth={4}
        fill="none"
        opacity={0.7}
      />

      {/* Desert starlight sheen on rocky ground */}
      <rect
        x="0"
        y="780"
        width="1080"
        height="300"
        fill="#fef08a"
        opacity={0.03}
      />
    </g>
  );
};
