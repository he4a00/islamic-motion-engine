import React from "react";
import type { PropProps } from "./types";

export const Throne: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  opacity = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <path
      d="M-96 -330 C-96 -360 -70 -374 -46 -374 L46 -374 C70 -374 96 -360 96 -330 L80 -150 L-80 -150 Z"
      fill={pal.terracotta}
      stroke={pal.ink}
      strokeWidth={3.6}
      strokeLinejoin="round"
    />
    <path
      d="M-64 -330 C-64 -352 -48 -360 -32 -360 L32 -360 C48 -360 64 -352 64 -330 L54 -170 L-54 -170 Z"
      fill={pal.saffronLight}
      stroke={pal.ink}
      strokeWidth={2.6}
      opacity={0.9}
    />
    <path
      d="M0 -334 L0 -180"
      stroke={pal.saffron}
      strokeWidth={3}
      opacity={0.55}
    />
    <rect
      x={-100}
      y={-170}
      width={200}
      height={34}
      rx={6}
      fill={pal.terracotta}
      stroke={pal.ink}
      strokeWidth={3.4}
    />
    <rect
      x={-86}
      y={-150}
      width={172}
      height={18}
      fill={pal.saffronLight}
      stroke={pal.ink}
      strokeWidth={2.4}
    />
    <path d="M-70 -140 L-76 0" stroke={pal.ink} strokeWidth={7} strokeLinecap="round" />
    <path d="M70 -140 L76 0" stroke={pal.ink} strokeWidth={7} strokeLinecap="round" />
    <circle cx={-80} cy={-374} r={9} fill={pal.saffron} stroke={pal.ink} strokeWidth={2.4} />
    <circle cx={80} cy={-374} r={9} fill={pal.saffron} stroke={pal.ink} strokeWidth={2.4} />
  </g>
);
