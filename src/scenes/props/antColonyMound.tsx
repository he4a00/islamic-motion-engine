import React from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Ant Colony Mound (مساكن النمل) — Sculpted terracotta sandstone ridges,
 * recessed subterranean tunnel arches, scattered pebbles, and swaying reeds.
 */
export const AntColonyMound: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const reedSway = Math.sin(t * 1.8) * 6;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id="acm-earth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="40%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id="acm-ridge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#7c2d12" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="acm-tunnel" cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#090402" />
          <stop offset="70%" stopColor="#1c0a04" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>
      </defs>

      {/* Base shadow */}
      <ellipse cx="0" cy="18" rx="220" ry="26" fill="#291206" opacity={0.4} />

      {/* Main terraced earthen mound */}
      <path
        d="M -210 15 C -185 -45 -130 -95 -65 -118 C -20 -134 25 -130 75 -110 C 140 -82 185 -35 210 15 Z"
        fill="url(#acm-earth)"
        stroke="#451a03"
        strokeWidth={2.5}
      />
      {/* Sunlit rim highlight */}
      <path
        d="M -185 0 C -155 -55 -105 -95 -45 -114 C 5 -128 50 -120 105 -92"
        fill="none"
        stroke="url(#acm-ridge)"
        strokeWidth={8}
        strokeLinecap="round"
      />

      {/* Central subterranean tunnel arch (مسكن النمل الرئيسي) */}
      <path
        d="M -42 14 C -42 -42 -18 -64 0 -64 C 18 -64 42 -42 42 14 Z"
        fill="url(#acm-tunnel)"
        stroke="#78350f"
        strokeWidth={3}
      />
      {/* Secondary left & right colony arches */}
      <path
        d="M -128 14 C -128 -22 -110 -36 -96 -36 C -82 -36 -66 -22 -66 14 Z"
        fill="url(#acm-tunnel)"
        stroke="#78350f"
        strokeWidth={2.4}
      />
      <path
        d="M 72 14 C 72 -20 88 -34 102 -34 C 116 -34 134 -20 134 14 Z"
        fill="url(#acm-tunnel)"
        stroke="#78350f"
        strokeWidth={2.4}
      />

      {/* Sculpted pebbles & soil granules */}
      <g fill="#78350f" stroke="#451a03" strokeWidth={1.4}>
        <ellipse cx="-155" cy="10" rx="14" ry="8" />
        <ellipse cx="-55" cy="14" rx="10" ry="6" />
        <ellipse cx="58" cy="12" rx="12" ry="7" />
        <ellipse cx="152" cy="11" rx="16" ry="8" />
      </g>

      {/* Swaying desert reeds flanking the mound */}
      <g stroke="#65a30d" strokeWidth={3.2} strokeLinecap="round" fill="none">
        <path d={`M -182 12 Q ${-192 + reedSway} -55 ${-175 + reedSway * 1.4} -115`} />
        <path d={`M -168 12 Q ${-175 + reedSway * 0.8} -42 ${-155 + reedSway * 1.2} -88`} />
        <path d={`M 176 12 Q ${188 + reedSway} -50 ${170 + reedSway * 1.3} -108`} />
        <path d={`M 190 12 Q ${202 + reedSway * 0.7} -36 ${198 + reedSway * 1.1} -78`} />
      </g>
    </g>
  );
};
