import React from "react";
import type { PropProps } from "./types";

export const Rug: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  opacity = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <path
      d="M-240 0 L-210 -18 L210 -18 L240 0 L210 18 L-210 18 Z"
      fill={pal.terracotta}
      stroke={pal.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <path d="M-210 -8 L210 -8" stroke={pal.saffronLight} strokeWidth={3} opacity={0.8} />
    <path d="M-210 8 L210 8" stroke={pal.saffronLight} strokeWidth={3} opacity={0.8} />
    {[-150, -90, -30, 30, 90, 150].map((dx) => (
      <path
        key={dx}
        d={`M${dx} 0 L${dx + 16} 8 L${dx + 32} 0 L${dx + 16} -8 Z`}
        fill={pal.saffronLight}
        opacity={0.55}
      />
    ))}
  </g>
);
