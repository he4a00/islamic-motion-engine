import React from "react";
import type { PropProps } from "./types";

/**
 * Carved ancient limestone sundial / astrolabe plinth whose gnomon shadow
 * sweeps with `now` to visualize the alternation of night and day.
 */
export const FussilatSundialProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const shadowAngle = -42 + Math.sin(t * 0.55) * 48;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Ground contact shadow */}
      <ellipse cx={0} cy={8} rx={78} ry={16} fill="#09070a" opacity={0.42} />

      {/* Stepped limestone base */}
      <path
        d="M -68 6 L 68 6 L 58 -18 L -58 -18 Z"
        fill="#574736"
        stroke="#2c2218"
        strokeWidth={2}
      />
      <path
        d="M -52 -18 L 52 -18 L 42 -96 L -42 -96 Z"
        fill="#78634c"
        stroke="#2c2218"
        strokeWidth={2}
      />
      {/* Highlighted sunward bevel */}
      <path
        d="M 10 -18 L 52 -18 L 42 -96 L 8 -96 Z"
        fill="#a3896c"
        opacity={0.42}
      />
      {/* Carved stone masonry cracks */}
      <path
        d="M -36 -56 L -12 -52 M 16 -72 L 36 -66 M -26 -30 L 8 -34"
        stroke="#3c2f23"
        strokeWidth={1.6}
        fill="none"
        opacity={0.6}
      />

      {/* Tilted dial plate */}
      <ellipse
        cx={0}
        cy={-106}
        rx={54}
        ry={22}
        fill="#c4ab89"
        stroke="#3c2f23"
        strokeWidth={2.5}
      />
      <ellipse
        cx={0}
        cy={-107}
        rx={44}
        ry={16}
        fill="none"
        stroke="#78634c"
        strokeWidth={1.4}
        strokeDasharray="5 4"
      />
      {/* Hour ticks */}
      {[-36, -22, -8, 8, 22, 36].map((tx, i) => (
        <line
          key={i}
          x1={tx * 0.72}
          y1={-107 + Math.abs(tx) * 0.14}
          x2={tx}
          y2={-107 + Math.abs(tx) * 0.24}
          stroke="#4a3828"
          strokeWidth={1.6}
        />
      ))}
      {/* Sweeping gnomon shadow */}
      <g transform={`translate(0 -107) rotate(${shadowAngle})`}>
        <polygon points="0,0 38,-4 36,3" fill="#2c2218" opacity={0.55} />
      </g>
      {/* Bronze gnomon */}
      <polygon
        points="-3,-107 3,-107 0,-138"
        fill="#b45309"
        stroke="#451a03"
        strokeWidth={1.2}
      />
    </g>
  );
};

/**
 * Ancient carved stone sun-disc idol on a stepped basalt pedestal.
 */
export const SunDiscPedestalProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const pulse = 0.85 + Math.sin(t * 2.4) * 0.15;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={10} rx={92} ry={18} fill="#050408" opacity={0.48} />

      {/* Two-tier dark basalt plinth */}
      <path
        d="M -82 8 L 82 8 L 70 -20 L -70 -20 Z"
        fill="#292524"
        stroke="#0c0a09"
        strokeWidth={2}
      />
      <path
        d="M -56 -20 L 56 -20 L 46 -138 L -46 -138 Z"
        fill="#44403c"
        stroke="#1c1917"
        strokeWidth={2}
      />
      {/* Warm bronze trim & relief lines */}
      <rect
        x={-48}
        y={-144}
        width={96}
        height={10}
        rx={2}
        fill="#92400e"
        stroke="#451a03"
        strokeWidth={1.5}
      />
      <path
        d="M -28 -110 L 28 -110 M -22 -78 L 22 -78 M 0 -122 L 0 -52"
        stroke="#78716c"
        strokeWidth={1.5}
        opacity={0.45}
      />

      {/* Carved solar disc idol */}
      <g transform="translate(0 -204)">
        <circle cx={0} cy={0} r={68} fill="#f59e0b" opacity={0.14 * pulse} />
        {/* 12 carved stone sun rays */}
        {Array.from({ length: 12 }).map((_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <polygon
              points="-6,-44 6,-44 0,-68"
              fill="#b45309"
              stroke="#451a03"
              strokeWidth={1.4}
            />
          </g>
        ))}
        <circle
          cx={0}
          cy={0}
          r={44}
          fill="#d97706"
          stroke="#451a03"
          strokeWidth={2.5}
        />
        <circle
          cx={0}
          cy={0}
          r={30}
          fill="#fbbf24"
          stroke="#78350f"
          strokeWidth={1.8}
          opacity={0.85}
        />
        <circle cx={0} cy={0} r={14} fill="#fef3c7" opacity={0.75 * pulse} />
      </g>
    </g>
  );
};

/**
 * Ancient carved crescent-moon stone pedestal with cool silver inlay.
 */
export const MoonCrescentPedestalProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const shimmer = 0.8 + Math.sin(t * 2.1 + 1.2) * 0.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={10} rx={86} ry={17} fill="#020617" opacity={0.5} />

      {/* Stepped slate-stone plinth */}
      <path
        d="M -76 8 L 76 8 L 64 -18 L -64 -18 Z"
        fill="#1e293b"
        stroke="#020617"
        strokeWidth={2}
      />
      <path
        d="M -50 -18 L 50 -18 L 40 -132 L -40 -132 Z"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth={2}
      />
      <rect
        x={-44}
        y={-138}
        width={88}
        height={10}
        rx={2}
        fill="#475569"
        stroke="#0f172a"
        strokeWidth={1.5}
      />

      {/* Carved stone crescent moon */}
      <g transform="translate(0 -198)">
        <circle cx={0} cy={0} r={62} fill="#93c5fd" opacity={0.14 * shimmer} />
        <path
          d="M 10 -46 A 46 46 0 1 0 10 46 A 34 38 0 1 1 10 -46 Z"
          fill="#cbd5e1"
          stroke="#334155"
          strokeWidth={2.5}
        />
        {/* Rim light on inner crescent */}
        <path
          d="M 4 -40 A 40 40 0 0 0 4 40"
          fill="none"
          stroke="#f8fafc"
          strokeWidth={2.5}
          opacity={0.75 * shimmer}
        />
      </g>
    </g>
  );
};
