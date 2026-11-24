import React from "react";
import type { PropProps } from "./types";

export const GroundTomb: React.FC<PropProps & { depth?: number; dustProgress?: number }> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  t = 0,
  depth: _depth = 1,
  dustProgress = 0,
}) => {
  const dustBreathe = Math.sin(t * 2.4) * 0.15;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* 1. Geological Subterranean Strata Cavity */}
      <defs>
        <linearGradient id="tomb-strata-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#292524" />
          <stop offset="35%" stopColor="#1c1917" />
          <stop offset="70%" stopColor="#0c0a09" />
          <stop offset="100%" stopColor="#000000" />
        </linearGradient>

        <linearGradient id="tomb-dirt-mound" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="45%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>

        <linearGradient id="tomb-dust-fall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ca8a04" stopOpacity={0} />
          <stop offset="40%" stopColor="#ca8a04" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#ca8a04" stopOpacity={0.8} />
        </linearGradient>
      </defs>

      {/* 2. The Excavated Grave Pit / Trench Shaft */}
      {/* Outer Trench Border */}
      <path
        d="M -95 0 L -85 130 C -85 145 -70 155 -55 155 L 55 155 C 70 155 85 145 85 130 L 95 0 Z"
        fill="url(#tomb-strata-grad)"
        stroke="#1c1917"
        strokeWidth={3}
      />

      {/* Earth Strata Sedimentary Layers inside the Pit Walls */}
      {/* Topsoil Layer */}
      <path
        d="M -94 8 Q -40 14 0 9 Q 40 14 94 8 L 92 38 Q 40 44 0 39 Q -40 44 -92 38 Z"
        fill="#57534e"
        opacity={0.65}
      />
      {/* Gravel & Limestone Fissure Band */}
      <path
        d="M -91 42 Q -45 48 0 44 Q 45 48 91 42 L 89 74 Q 45 80 0 76 Q -45 80 -89 74 Z"
        fill="#44403c"
        opacity={0.85}
      />
      {/* Deep Subterranean Clay & Bedrock */}
      <path
        d="M -88 78 Q -40 84 0 80 Q 40 84 88 78 L 86 130 Q 0 138 -86 130 Z"
        fill="#1c1917"
      />

      {/* Embedded Mineral Pebbles & Ancient Shells in Strata Walls */}
      {[-70, -45, -20, 15, 40, 65].map((px, pIdx) => (
        <circle
          key={`tomb-pebble-${pIdx}`}
          cx={px}
          cy={55 + ((pIdx * 17) % 25)}
          r={2.2 + (pIdx % 2)}
          fill="#a8a29e"
          stroke="#292524"
          strokeWidth={0.8}
        />
      ))}

      {/* 3. Rough Stone Retaining Blocks Lining the Grave Mouth */}
      {/* Left Retaining Stones */}
      <path
        d="M -102 -4 L -78 -6 L -74 8 L -98 10 Z"
        fill="#78716c"
        stroke="#292524"
        strokeWidth={1.8}
      />
      <path
        d="M -126 -2 L -100 -4 L -96 12 L -122 14 Z"
        fill="#57534e"
        stroke="#292524"
        strokeWidth={1.8}
      />
      {/* Right Retaining Stones */}
      <path
        d="M 78 -6 L 102 -4 L 98 10 L 74 8 Z"
        fill="#78716c"
        stroke="#292524"
        strokeWidth={1.8}
      />
      <path
        d="M 100 -4 L 126 -2 L 122 14 L 96 12 Z"
        fill="#57534e"
        stroke="#292524"
        strokeWidth={1.8}
      />

      {/* 4. Mounds of Freshly Excavated Earth & Dark Dirt Piled Beside the Pit */}
      {/* Left Dirt Mound */}
      <path
        d="M -175 0 Q -135 -38 -98 0 Z"
        fill="url(#tomb-dirt-mound)"
        stroke="#292524"
        strokeWidth={2}
      />
      {/* Mound Details / Clods of Soil */}
      <circle cx="-142" cy="-14" r="5" fill="#451a03" />
      <circle cx="-125" cy="-22" r="6.5" fill="#57534e" />
      <circle cx="-110" cy="-10" r="4.5" fill="#292524" />

      {/* Right Smaller Soil Drift */}
      <path
        d="M 98 0 Q 130 -24 162 0 Z"
        fill="url(#tomb-dirt-mound)"
        stroke="#292524"
        strokeWidth={1.8}
      />
      <circle cx="128" cy="-8" r="4.5" fill="#451a03" />

      {/* 5. Deep Pit Shadows & Floor Burial Dust Bed */}
      <ellipse cx="0" cy="142" rx="60" ry="12" fill="#000000" opacity={0.75} />
      <path
        d="M -60 142 Q 0 135 60 142 L 55 155 Q 0 158 -55 155 Z"
        fill="#78350f"
        opacity={0.7}
      />

      {/* 6. Active Falling Dust Motes Drifting Down into the Pit */}
      <g opacity={0.6 + dustBreathe}>
        {Array.from({ length: 16 }).map((_, dIdx) => {
          const dx = ((dIdx * 37 + t * 24) % 150) - 75;
          const dy = (dIdx * 23 + t * 45) % 145;
          return (
            <circle
              key={`tomb-dust-${dIdx}`}
              cx={dx}
              cy={dy}
              r={1.2 + (dIdx % 2) * 0.8}
              fill="#d97706"
              opacity={0.35 + 0.35 * Math.sin(t * 3 + dIdx)}
            />
          );
        })}
      </g>

      {/* 7. Shroud of Settling Dust over the Grave (Ramps with dustProgress) */}
      {dustProgress > 0 && (
        <g opacity={Math.min(1, dustProgress)}>
          <polygon
            points="-85,15 85,15 75,150 -75,150"
            fill="url(#tomb-dust-fall)"
          />
          <ellipse
            cx="0"
            cy={142 - dustProgress * 30}
            rx={58}
            ry={14}
            fill="#a16207"
            opacity={0.65}
          />
        </g>
      )}
    </g>
  );
};
