import React from "react";
import type { PropProps } from "./types";

export const Bowl: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  opacity = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <ellipse cx={0} cy={0} rx={46} ry={9} fill={pal.ink} opacity={0.12} />
    <path
      d="M-44 -14 C-40 8 40 8 44 -14 Z"
      fill={pal.paperDeep}
      stroke={pal.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <ellipse
      cx={0}
      cy={-14}
      rx={44}
      ry={10}
      fill={pal.paper}
      stroke={pal.ink}
      strokeWidth={2.6}
    />
    {[-26, -12, 2, 16, 28].map((dx, index) => (
      <circle
        key={dx}
        cx={dx}
        cy={-16 - (index % 2) * 3}
        r={7}
        fill={pal.date}
        stroke={pal.ink}
        strokeWidth={1.6}
      />
    ))}
    <path d="M-30 -12 C-18 -18 18 -18 30 -12" fill="none" stroke={pal.ink} strokeWidth={1.4} opacity={0.3} />
  </g>
);
