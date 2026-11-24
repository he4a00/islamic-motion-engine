import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";

/**
 * Cave Sanctuary Set (الغار / الكهف)
 * Layered limestone rock walls, stalactites, desert floor, and volumetric sunbeam shaft.
 */
export const CaveSanctuarySet: React.FC<SceneSetProps> = ({
  pal,
  world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  if (pass !== "bg") return null;

  const beamPulse = 0.78 + Math.sin(now * 1.1) * 0.12;
  const dust = world.glow > 0 ? world.glow : 0.6;

  return (
    <g>
      <defs>
        <linearGradient id={`caveRock-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1512" />
          <stop offset="50%" stopColor="#3b2c23" />
          <stop offset="100%" stopColor="#211813" />
        </linearGradient>
        <linearGradient id={`caveBeam-${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.45 * beamPulse} />
          <stop offset="55%" stopColor={pal.saffronLight} stopOpacity={0.2 * beamPulse} />
          <stop offset="100%" stopColor={pal.saffron} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Deep Cavern Backdrop */}
      <g transform={layer(0.1)}>
        <rect x="-200" y="-200" width="1480" height="1400" fill={`url(#caveRock-${uid})`} />
      </g>

      {/* Far Cavern Arch Opening & Daylight */}
      <g transform={layer(0.35)}>
        <path
          d="M 380 860 C 370 620 420 460 540 440 C 660 460 710 620 700 860 Z"
          fill={pal.skyBottom}
          opacity={0.78}
        />
        <path
          d="M 420 860 C 415 660 450 510 540 490 C 630 510 665 660 660 860 Z"
          fill={pal.skyTop}
          opacity={0.55}
        />
      </g>

      {/* Midground Stalactites & Stratified Limestone Walls */}
      <g transform={layer(0.65)}>
        <path
          d="M -180 -100 L 1260 -100 L 1260 920 L 820 920 C 830 620 740 360 540 330 C 340 360 250 620 260 920 L -180 920 Z"
          fill="#2d211a"
          stroke={pal.ink}
          strokeWidth={2.4}
        />
        {/* Ceiling Stalactites */}
        {[120, 240, 380, 520, 680, 820, 960].map((sx, idx) => (
          <polygon
            key={idx}
            points={`${sx - 24},-20 ${sx + 24},-20 ${sx + (idx % 2 === 0 ? 4 : -4)},${70 + (idx % 3) * 32}`}
            fill="#241a14"
            stroke={pal.ink}
            strokeWidth={1.6}
          />
        ))}
      </g>

      {/* Stone Cave Floor */}
      <g transform={layer(0.85)}>
        <path
          d="M -200 830 Q 240 805 540 822 Q 840 838 1280 812 L 1280 1400 L -200 1400 Z"
          fill="#4a382c"
          stroke={pal.ink}
          strokeWidth={2.4}
        />
        <ellipse cx="320" cy="865" rx="48" ry="12" fill="#3a2b22" opacity={0.65} />
        <ellipse cx="780" cy="880" rx="62" ry="14" fill="#3a2b22" opacity={0.65} />
      </g>

      {/* Volumetric Sunbeam Shaft & Floating Dust Motes */}
      <g transform={layer(0.95)} style={{ pointerEvents: "none" }}>
        <polygon
          points="440,420 640,420 820,960 260,960"
          fill={`url(#caveBeam-${uid})`}
        />
        {Array.from({ length: 12 }, (_, idx) => {
          const mx = 360 + ((idx * 47 + Math.sin(now * 0.7 + idx) * 20) % 360);
          const my = 480 + ((idx * 39 + now * 14) % 380);
          return (
            <circle
              key={idx}
              cx={mx}
              cy={my}
              r={2 + (idx % 2)}
              fill={pal.cream}
              opacity={(0.25 + Math.sin(now * 2 + idx) * 0.15) * dust}
            />
          );
        })}
      </g>
    </g>
  );
};

CaveSanctuarySet.displayName = "CaveSanctuarySet";
(CaveSanctuarySet as SceneSetComponent).hasForeground = false;
