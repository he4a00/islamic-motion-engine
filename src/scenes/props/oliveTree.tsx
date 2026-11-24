import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Blessed Olive Tree (شجرة مباركة زيتونة)
 * Gnarled sculptural trunk, layered silvery-sage foliage clusters, and ripening olives.
 */
export const OliveTree: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 1.1) * 1.8;

  const clusters = [
    { cx: -52, cy: -145, rx: 42, ry: 24, c: "#4d6b45" },
    { cx: 52, cy: -142, rx: 44, ry: 24, c: "#4d6b45" },
    { cx: -28, cy: -175, rx: 48, ry: 26, c: "#65855a" },
    { cx: 30, cy: -172, rx: 46, ry: 25, c: "#65855a" },
    { cx: 0, cy: -195, rx: 52, ry: 28, c: "#7f9e73" },
    { cx: -6, cy: -158, rx: 44, ry: 22, c: "#90ad84" },
  ];

  const olives = [
    { x: -48, y: -138, c: "#3f6212" },
    { x: -32, y: -152, c: "#1e1b18" },
    { x: 18, y: -162, c: "#3f6212" },
    { x: 44, y: -134, c: "#1e1b18" },
    { x: -8, y: -182, c: "#4d7c0f" },
    { x: 28, y: -148, c: "#3f6212" },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`oliveBark-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b2616" />
          <stop offset="50%" stopColor="#6b4b32" />
          <stop offset="100%" stopColor="#301e11" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="6" rx="58" ry="11" fill={pal.ink} opacity={0.26} />

      {/* Gnarled Ancient Trunk & Forked Boughs */}
      <path
        d="M -22 6 C -14 -24 -12 -58 -16 -96 C -22 -118 -42 -132 -54 -146 L -42 -152 C -26 -136 -10 -122 -2 -106 C 10 -122 26 -136 46 -148 L 54 -138 C 34 -124 18 -110 14 -92 C 12 -56 16 -24 24 6 Z"
        fill={`url(#oliveBark-${uid})`}
        stroke={pal.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path d="M -6 -20 C -2 -48 2 -72 -4 -95" fill="none" stroke="#26170d" strokeWidth={1.8} opacity={0.55} />
      <path d="M 5 -14 C 6 -42 3 -68 8 -88" fill="none" stroke="#8c6747" strokeWidth={1.6} opacity={0.5} />

      {/* Silvery-Green Canopy & Ripening Olives */}
      <g transform={`translate(${sway}, 0)`}>
        {clusters.map((cl, idx) => (
          <ellipse
            key={idx}
            cx={cl.cx}
            cy={cl.cy}
            rx={cl.rx}
            ry={cl.ry}
            fill={cl.c}
            stroke={pal.ink}
            strokeWidth={1.4}
            opacity={0.94}
          />
        ))}
        {olives.map((ol, idx) => (
          <ellipse
            key={idx}
            cx={ol.x}
            cy={ol.y}
            rx={3.2}
            ry={4.4}
            fill={ol.c}
            stroke={pal.ink}
            strokeWidth={0.9}
          />
        ))}
      </g>
    </g>
  );
};
