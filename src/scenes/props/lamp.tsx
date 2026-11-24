import React from "react";
import type { PropProps } from "./types";

export const Lamp: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
}) => {
  const flicker = 0.9 + Math.sin(t * 7.3) * 0.06 + Math.sin(t * 13.7) * 0.04;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <ellipse cx={0} cy={0} rx={26} ry={7} fill={pal.ink} opacity={0.14} />
      <path
        d="M-4 0 L-3 -86 L3 -86 L4 0 Z"
        fill={pal.wood}
        stroke={pal.ink}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />
      <path
        d="M-18 -86 C-26 -114 -20 -140 0 -150 C20 -140 26 -114 18 -86 Z"
        fill={pal.saffronLight}
        stroke={pal.ink}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <g transform={`translate(0 -114) scale(${flicker}) translate(0 114)`}>
        <path
          d="M-11 -98 C-10 -114 -6 -124 0 -130 C6 -124 10 -114 11 -98 Z"
          fill={pal.saffron}
          opacity={0.9}
        />
      </g>
      <circle
        cx={0}
        cy={-114}
        r={30}
        fill={pal.saffronLight}
        opacity={0.14 + flicker * 0.06}
      />
      <path
        d="M-16 -88 L16 -88"
        stroke={pal.ink}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <path
        d="M-12 -150 L0 -160 L12 -150"
        fill="none"
        stroke={pal.ink}
        strokeWidth={2.4}
        strokeLinecap="round"
      />
    </g>
  );
};
