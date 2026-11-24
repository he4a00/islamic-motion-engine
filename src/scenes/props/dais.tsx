import React from "react";
import type { PropProps } from "./types";

export const Dais: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  opacity = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <path
      d="M-280 0 L-250 -30 L250 -30 L280 0 Z"
      fill={pal.paperDeep}
      stroke={pal.ink}
      strokeWidth={3.4}
      strokeLinejoin="round"
    />
    <rect
      x={-250}
      y={-66}
      width={500}
      height={36}
      fill={pal.paperDeep}
      stroke={pal.ink}
      strokeWidth={3.4}
    />
    <path
      d="M-250 -66 L-222 -88 L222 -88 L250 -66 Z"
      fill={pal.paper}
      stroke={pal.ink}
      strokeWidth={3.4}
      strokeLinejoin="round"
    />
    <rect
      x={-222}
      y={-118}
      width={444}
      height={30}
      fill={pal.paper}
      stroke={pal.ink}
      strokeWidth={3.4}
    />
    <path
      d="M-222 -118 L-198 -136 L198 -136 L222 -118 Z"
      fill={pal.paperDeep}
      stroke={pal.ink}
      strokeWidth={3.4}
      strokeLinejoin="round"
    />
    <path d="M-250 -36 L250 -36" stroke={pal.saffron} strokeWidth={4} opacity={0.7} />
    <path d="M-200 -112 L200 -112" stroke={pal.saffron} strokeWidth={3} opacity={0.6} />
  </g>
);
