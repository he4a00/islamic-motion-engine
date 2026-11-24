import React from "react";
import type { PropProps } from "./types";

export const Cradle: React.FC<PropProps & { now?: number }> = ({
  pal,
  x,
  y,
  scale = 1,
  opacity = 1,
  now = 0,
}) => {
  const rock = Math.sin(now * 2.2) * 2.2;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale}) rotate(${rock} 0 24)`}
      opacity={opacity}
      style={{ filter: "drop-shadow(3px 6px 0 rgba(44,28,12,0.18))" }}
    >
      {/* Ground contact shadow */}
      <ellipse cx={0} cy={28} rx={60} ry={8} fill="#2d1e0d" opacity={0.25} />

      {/* Curved wooden rocking base runner */}
      <path
        d="M -62 20 Q 0 34 62 20 L 56 26 Q 0 40 -56 26 Z"
        fill={pal.wood ?? "#6f4e37"}
        stroke={pal.ink}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Cradle legs supporting the basket */}
      <path
        d="M -46 22 L -40 -12 L -34 -12 L -40 23 Z"
        fill="#5c3d2e"
        stroke={pal.ink}
        strokeWidth={2}
      />
      <path
        d="M 46 22 L 40 -12 L 34 -12 L 40 23 Z"
        fill="#5c3d2e"
        stroke={pal.ink}
        strokeWidth={2}
      />

      {/* Cradle Basket Outer Shell */}
      <path
        d="M -52 -14 C -56 12 -42 22 0 22 C 42 22 56 12 52 -14 Z"
        fill="#8b5e34"
        stroke={pal.ink}
        strokeWidth={3}
        strokeLinejoin="round"
      />

      {/* Inner cozy quilt and baby blanket lining */}
      <path
        d="M -46 -12 C -48 6 -36 14 0 14 C 36 14 48 6 46 -12 Z"
        fill="#fdf0d5"
        stroke={pal.ink}
        strokeWidth={1.8}
      />

      {/* Baby pillow / folded headrest on left */}
      <ellipse
        cx={-28}
        cy={-4}
        rx={14}
        ry={9}
        fill="#ffffff"
        stroke={pal.ink}
        strokeWidth={1.8}
      />

      {/* Folded soft blanket drape */}
      <path
        d="M -18 6 C -8 0 8 0 22 6 L 36 2 C 22 -4 -6 -4 -28 2 Z"
        fill="#ddb892"
        stroke={pal.ink}
        strokeWidth={1.6}
      />

      {/* Cradle front decorative slats / panels */}
      {[-34, -18, -2, 14, 30].map((sx) => (
        <path
          key={sx}
          d={`M ${sx} -8 L ${sx} 12`}
          stroke={pal.ink}
          strokeWidth={2.4}
          strokeLinecap="round"
          opacity={0.7}
        />
      ))}

      {/* Top rim of cradle basket */}
      <path
        d="M -54 -14 Q 0 -10 54 -14 L 54 -9 Q 0 -5 -54 -9 Z"
        fill="#a06e40"
        stroke={pal.ink}
        strokeWidth={2.2}
      />

      {/* Carved wooden end finials/knobs */}
      <circle cx={-52} cy={-16} r={5} fill="#5c3d2e" stroke={pal.ink} strokeWidth={2} />
      <circle cx={52} cy={-16} r={5} fill="#5c3d2e" stroke={pal.ink} strokeWidth={2} />
    </g>
  );
};
