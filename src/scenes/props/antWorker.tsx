import React from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Worker Ant (نملة عاملة) — Compact 3-segment silhouette with smooth
 * 6-leg tripod gait and organic phase derived from coordinates so colonies
 * scurry smoothly without random jitter.
 */
export const AntWorker: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const phase = (x * 0.03 + y * 0.05) % (Math.PI * 2);
  const stride = Math.sin(t * 11 + phase);
  const strideOpp = Math.sin(t * 11 + phase + Math.PI);
  const bob = Math.abs(stride) * -1.8;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <ellipse cx="0" cy="7" rx="22" ry="4" fill="#1c0f0a" opacity={0.28} />

      {/* Far legs */}
      <g stroke="#270e07" strokeWidth={2} strokeLinecap="round" fill="none" opacity={0.8}>
        <path d={`M -6 -2 L -11 ${-10 + strideOpp * 2} L -16 ${6 - strideOpp * 2}`} />
        <path d={`M 1 -3 L 0 ${-11 + stride * 2} L -2 ${6 - stride * 2}`} />
        <path d={`M 7 -2 L 11 ${-9 + strideOpp * 2} L 15 ${6 - strideOpp * 2}`} />
      </g>

      <g transform={`translate(0 ${bob})`}>
        {/* Gaster */}
        <ellipse cx="-13" cy="-6" rx="9" ry="5.8" fill="#5c1d0c" stroke="#1c0904" strokeWidth={1.4} />
        <ellipse cx="-14" cy="-8" rx="5" ry="2.2" fill="#d97706" opacity={0.35} />
        {/* Petiole */}
        <circle cx="-3" cy="-5" r="2.2" fill="#451a03" />
        {/* Thorax */}
        <ellipse cx="3" cy="-7" rx="6" ry="4" fill="#7c2d12" stroke="#1c0904" strokeWidth={1.4} />
        {/* Head & antennae */}
        <ellipse cx="12" cy="-7.5" rx="5" ry="4.4" fill="#7c2d12" stroke="#1c0904" strokeWidth={1.4} />
        <circle cx="13.5" cy="-8.5" r="1.1" fill="#0f0704" />
        <path
          d={`M 15 -10 L 20 ${-16 + stride * 1.5} L 24 ${-13 + stride * 2}`}
          stroke="#451a03"
          strokeWidth={1.3}
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Near legs */}
      <g stroke="#451a03" strokeWidth={2.1} strokeLinecap="round" fill="none">
        <path d={`M -5 -2 L -9 ${-9 + stride * 2.2} L -13 ${6 - stride * 2.2}`} />
        <path d={`M 2 -3 L 2 ${-10 + strideOpp * 2.2} L 2 ${7 - strideOpp * 2.2}`} />
        <path d={`M 8 -2 L 13 ${-9 + stride * 2.2} L 18 ${6 - stride * 2.2}`} />
      </g>
    </g>
  );
};
