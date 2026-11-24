import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Sacred Fig Tree (شجرة التين)
 * Broad lobed leaves, smooth silver-grey bark, and clustered purple-amber figs.
 */
export const FigTree: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 1.2) * 2;

  const canopies = [
    { cx: -46, cy: -136, rx: 46, ry: 28, c: "#2f5d34" },
    { cx: 48, cy: -134, rx: 46, ry: 28, c: "#2f5d34" },
    { cx: -24, cy: -168, rx: 52, ry: 32, c: "#3f7a44" },
    { cx: 26, cy: -166, rx: 50, ry: 30, c: "#3f7a44" },
    { cx: 0, cy: -190, rx: 56, ry: 34, c: "#4e9252" },
    { cx: 0, cy: -152, rx: 48, ry: 26, c: "#5ca65f" },
  ];

  const figs = [
    { x: -38, y: -130 },
    { x: -16, y: -148 },
    { x: 22, y: -146 },
    { x: 42, y: -128 },
    { x: -4, y: -176 },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`figBark-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#645b53" />
          <stop offset="50%" stopColor="#94897f" />
          <stop offset="100%" stopColor="#524a43" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="6" rx="56" ry="11" fill={pal.ink} opacity={0.26} />

      {/* Smooth Silver-Grey Spreading Trunk */}
      <path
        d="M -20 6 C -14 -24 -12 -58 -14 -92 C -24 -112 -40 -124 -52 -136 L -40 -142 C -26 -128 -12 -116 -2 -102 C 10 -116 26 -128 44 -140 L 52 -130 C 34 -116 18 -106 14 -90 C 12 -56 16 -24 22 6 Z"
        fill={`url(#figBark-${uid})`}
        stroke={pal.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />

      {/* Lush Canopy & Ripening Figs */}
      <g transform={`translate(${sway}, 0)`}>
        {canopies.map((cn, idx) => (
          <ellipse
            key={idx}
            cx={cn.cx}
            cy={cn.cy}
            rx={cn.rx}
            ry={cn.ry}
            fill={cn.c}
            stroke={pal.ink}
            strokeWidth={1.5}
          />
        ))}
        {figs.map((fg, idx) => (
          <g key={idx} transform={`translate(${fg.x} ${fg.y})`}>
            <path
              d="M 0 -4 C 4 -2 5 4 0 7 C -5 4 -4 -2 0 -4 Z"
              fill={pal.grape}
              stroke={pal.ink}
              strokeWidth={1}
            />
          </g>
        ))}
      </g>
    </g>
  );
};
