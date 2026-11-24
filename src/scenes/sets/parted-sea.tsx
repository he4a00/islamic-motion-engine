import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";

/**
 * Parted Sea Set (انفلاق البحر)
 * Towering translucent walls of water flanking a dry seabed path under dramatic skies.
 */
export const PartedSeaSet: React.FC<SceneSetProps> = ({
  pal,
  world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  if (pass !== "bg") return null;

  const waveShift = Math.sin(now * 2.4) * 8;
  const mistPulse = 0.65 + Math.sin(now * 1.8) * 0.15;

  return (
    <g>
      <defs>
        <linearGradient id={`seaSky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="55%" stopColor={pal.skyTop} />
          <stop offset="100%" stopColor={pal.skyBottom} />
        </linearGradient>
        <linearGradient id={`waterWallL-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#0c4a6e" />
          <stop offset="60%" stopColor="#0284c7" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={`waterWallR-${uid}`} x1="1" y1="0" x2="0" y2="0.4">
          <stop offset="0%" stopColor="#0c4a6e" />
          <stop offset="60%" stopColor="#0284c7" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Sky Backdrop */}
      <g transform={layer(0.1)}>
        <rect x="-200" y="-200" width="1480" height="1200" fill={`url(#seaSky-${uid})`} />
      </g>

      {/* Distant Horizon Sea */}
      <g transform={layer(0.35)}>
        <rect x="-200" y="620" width="1480" height="320" fill={pal.waterDeep} opacity={0.85} />
      </g>

      {/* Dry Seabed Path Down the Center (طريقًا في البحر يبسًا) */}
      <g transform={layer(0.75)}>
        <polygon
          points="450,620 630,620 880,1200 200,1200"
          fill={pal.ground}
          stroke={pal.ink}
          strokeWidth={2}
        />
        <polygon
          points="480,620 600,620 760,1200 320,1200"
          fill={pal.groundDeep}
          opacity={0.35}
        />
      </g>

      {/* Towering Parted Water Walls (Left & Right) */}
      <g transform={layer(0.88)}>
        {/* Left Wall of Water */}
        <path
          d={`M -200 260 Q 120 ${240 + waveShift} 340 ${300 - waveShift} C 390 460 400 680 370 960 L -200 960 Z`}
          fill={`url(#waterWallL-${uid})`}
          stroke={pal.cream}
          strokeWidth={2.2}
        />
        {/* Right Wall of Water */}
        <path
          d={`M 1280 260 Q 960 ${240 - waveShift} 740 ${300 + waveShift} C 690 460 680 680 710 960 L 1280 960 Z`}
          fill={`url(#waterWallR-${uid})`}
          stroke={pal.cream}
          strokeWidth={2.2}
        />

        {/* Animated Foam Crests & Sea Spray */}
        {Array.from({ length: 8 }, (_, idx) => {
          const y = 320 + idx * 72;
          const xL = 335 + Math.sin(now * 3 + idx) * 10;
          const xR = 745 - Math.sin(now * 3 + idx) * 10;
          return (
            <g key={idx} opacity={mistPulse * (0.7 + world.waves * 0.3)}>
              <ellipse cx={xL} cy={y} rx="18" ry="8" fill="#e0f2fe" />
              <ellipse cx={xR} cy={y} rx="18" ry="8" fill="#e0f2fe" />
            </g>
          );
        })}
      </g>
    </g>
  );
};

PartedSeaSet.displayName = "PartedSeaSet";
(PartedSeaSet as SceneSetComponent).hasForeground = false;
