import React, { useId } from "react";
import type { SceneSetProps } from "./types";
import { JinnEntity } from "./jinn-entity";

export const CosmicSubmissionSet: React.FC<SceneSetProps> = ({ now }) => {
  const uid = useId().replace(/:/g, "");
  const beat4Start = 42.8;
  const elapsed = Math.max(0, now - beat4Start);
  const appear = Math.min(1, elapsed / 1.8);
  const breath = Math.sin(now * 1.2) * 0.05 + 0.95;

  // Settling gold stardust motes
  const motes = Array.from({ length: 32 }, (_, i) => {
    const yOffset = (elapsed * 24 + i * 28) % 700;
    const x = 80 + ((i * 47) % 920);
    const y = 140 + yOffset;
    const r = 1.6 + ((i * 3) % 2.5);
    const op = 0.3 + 0.5 * Math.sin(now * 1.8 + i);
    return { x, y, r, op };
  });

  return (
    <g>
      <defs>
        {/* Dawn Sapphire & Golden Twilight Sky */}
        <linearGradient id={`submissionSky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#080e24" />
          <stop offset="35%" stopColor="#101e42" />
          <stop offset="65%" stopColor="#1e293b" />
          <stop offset="85%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>

        {/* Serene Radiant Dawn Rays */}
        <radialGradient id={`sereneRays-${uid}`} cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="rgba(254, 240, 138, 0.45)" />
          <stop offset="40%" stopColor="rgba(251, 191, 36, 0.22)" />
          <stop offset="75%" stopColor="rgba(199, 210, 254, 0.08)" />
          <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
        </radialGradient>

        {/* Ground Silhouette under Dawn */}
        <linearGradient id={`sereneGroundGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#252438" />
          <stop offset="35%" stopColor="#161524" />
          <stop offset="100%" stopColor="#0a0a12" />
        </linearGradient>
      </defs>

      {/* 1. Base Serene Twilight Sky */}
      <rect x="0" y="0" width="1080" height="980" fill={`url(#submissionSky-${uid})`} />

      {/* 2. Soft Breathing Nebula of Peace */}
      <ellipse
        cx="540"
        cy="380"
        rx="520"
        ry="240"
        fill="rgba(99, 102, 241, 0.18)"
        transform={`scale(${breath})`}
      />
      <rect x="0" y="0" width="1080" height="980" fill={`url(#sereneRays-${uid})`} opacity={appear} />

      {/* 3. Golden Radiant Dawn Beams */}
      <g opacity={appear * 0.75}>
        {[-40, -25, -10, 0, 10, 25, 40].map((deg) => (
          <polygon
            key={deg}
            points={`540,320 ${540 + deg * 22 - 60},920 ${540 + deg * 22 + 60},920`}
            fill="rgba(254, 240, 138, 0.09)"
          />
        ))}
      </g>

      {/* 4. Restored Tranquil Celestial Rings */}
      <g stroke="rgba(254, 240, 138, 0.38)" strokeWidth="1.4" fill="none">
        <ellipse
          cx="540"
          cy="420"
          rx="510"
          ry="310"
          strokeDasharray="8 6"
          opacity="0.6"
          transform={`rotate(${(now * 0.5) % 360} 540 420)`}
        />
        <ellipse
          cx="540"
          cy="420"
          rx="410"
          ry="250"
          stroke="rgba(199, 210, 254, 0.35)"
          strokeWidth="1.5"
          strokeDasharray="12 6"
          transform={`rotate(${(-now * 0.7) % 360} 540 420)`}
        />
        <ellipse
          cx="540"
          cy="420"
          rx="290"
          ry="170"
          stroke="rgba(253, 224, 71, 0.5)"
          strokeWidth="1.8"
          strokeDasharray="6 4"
          transform={`rotate(${(now * 0.9) % 360} 540 420)`}
        />
      </g>

      {/* 5. Settling Golden Stardust Motes */}
      {motes.map((m, idx) => (
        <circle
          key={idx}
          cx={m.x}
          cy={m.y}
          r={m.r}
          fill="#fef08a"
          opacity={m.op * appear}
        />
      ))}

      {/* 6. Distant Mountain Ridge Silhouettes */}
      <polygon points="-50,780 140,680 320,770" fill="#141424" />
      <polygon points="260,770 480,660 680,780" fill="#1b1a2e" />
      <polygon points="620,780 840,650 1020,760" fill="#161528" />
      <polygon points="940,760 1100,690 1180,780" fill="#121120" />

      {/* 7. Foreground Left Crags */}
      <path
        d="M -60 840 L 80 770 L 220 740 L 340 760 L 440 810 L 440 980 L -60 980 Z"
        fill={`url(#sereneGroundGrad-${uid})`}
      />

      {/* 8. Foreground Right Mesa */}
      <path
        d="M 440 810 L 560 790 L 760 780 L 980 790 L 1140 820 L 1140 980 L 440 980 Z"
        fill={`url(#sereneGroundGrad-${uid})`}
      />
      {/* Soft Golden Rim Line */}
      <path
        d="M -60 840 Q 540 780 1140 820"
        stroke="rgba(254, 240, 138, 0.65)"
        strokeWidth="3.5"
        fill="none"
      />

      {/* 9. JINN IN PROSTRATION / HUMBLE SUBMISSION (فلك الحمد) */}
      <JinnEntity
        x={220}
        y={770}
        scale={0.88}
        pose="prostrate"
        now={now}
        variant="leader"
      />
      <JinnEntity
        x={340}
        y={785}
        scale={0.72}
        pose="prostrate"
        now={now}
        variant="scout"
      />
    </g>
  );
};
