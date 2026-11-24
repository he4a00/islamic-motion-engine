import React from "react";
import type { PropProps } from "./types";

export const Column: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => (
  <g
    transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
    opacity={opacity}
  >
    <rect
      x={-28}
      y={-330}
      width={56}
      height={306}
      rx={3}
      fill={pal.cream}
      stroke={pal.ink}
      strokeWidth={3.4}
    />
    <rect
      x={-38}
      y={-348}
      width={76}
      height={20}
      rx={4}
      fill={pal.saffronLight}
      stroke={pal.ink}
      strokeWidth={3.2}
    />
    <path
      d="M-38 -328 Q0 -318 38 -328"
      fill="none"
      stroke={pal.ink}
      strokeWidth={2.4}
      opacity={0.5}
    />
    <rect
      x={-40}
      y={-26}
      width={80}
      height={26}
      rx={4}
      fill={pal.saffronLight}
      stroke={pal.ink}
      strokeWidth={3.2}
    />
    <path d="M-18 -320 L-18 -34" stroke={pal.ink} strokeWidth={1.6} opacity={0.22} />
    <path d="M0 -320 L0 -34" stroke={pal.ink} strokeWidth={1.2} opacity={0.16} />
    <path d="M18 -320 L18 -34" stroke={pal.ink} strokeWidth={1.6} opacity={0.22} />
    <path d="M-28 -300 L-28 -60" stroke="#ffffff" strokeWidth={4} opacity={0.18} />
  </g>
);
