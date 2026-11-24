import React from "react";
import type { PropProps } from "./types";

/**
 * Ancient Stone Water Well (البئر الحجرية) - The wells of Yusuf, Madyan, and Zamzam.
 * Features carved stone cylinder, wooden uprights, crossbeam pulley, wound rope, and clay bucket.
 */
export const WaterWell: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const bucketSway = Math.sin(t * 2) * 3;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Contact Shadow */}
      <ellipse cx="0" cy="14" rx="55" ry="15" fill="#000000" opacity={0.35} />

      {/* Deep Well Interior Hole (Dark Water Core) */}
      <ellipse cx="0" cy="-22" rx="36" ry="12" fill="#090d16" stroke="#1e293b" strokeWidth={2} />
      <ellipse cx="0" cy="-20" rx="30" ry="8" fill="#0284c7" opacity={0.35} />

      {/* Circular Stone Wall Basin (Aged Sandstone Masonry) */}
      <path
        d="M -42 -22
           C -44 14 44 14 42 -22
           C 35 -14 -35 -14 -42 -22 Z"
        fill="#78716c"
        stroke="#1c1917"
        strokeWidth={3}
        strokeLinejoin="round"
      />
      {/* Stone Rim Lip */}
      <ellipse
        cx="0"
        cy="-22"
        rx="42"
        ry="13"
        fill="#a8a29e"
        stroke="#1c1917"
        strokeWidth={3}
      />
      {/* Inner Rim Lip */}
      <ellipse
        cx="0"
        cy="-22"
        rx="36"
        ry="10"
        fill="none"
        stroke="#44403c"
        strokeWidth={2}
      />

      {/* Stone Masonry Mortar Creases */}
      <g stroke="#292524" strokeWidth={1.8} fill="none">
        <path d="M -35 -10 L -30 2" />
        <path d="M -12 -8 L -14 6" />
        <path d="M 15 -8 L 18 6" />
        <path d="M 32 -10 L 30 2" />
      </g>

      {/* Wooden Frame Uprights (Weathered Timber) */}
      <g stroke="#271105" strokeWidth={2.4}>
        {/* Left Timber Upright */}
        <polygon points="-32,-22 -36,-105 -28,-105 -24,-22" fill="#542b10" />
        {/* Right Timber Upright */}
        <polygon points="24,-22 28,-105 36,-105 32,-22" fill="#713f12" />
        {/* Top Horizontal Crossbeam */}
        <polygon points="-42,-112 42,-112 40,-102 -40,-102" fill="#451a03" />
      </g>

      {/* Wooden Pulley Wheel & Spindle */}
      <g transform="translate(0, -96)">
        <circle cx="0" cy="0" r="11" fill="#78350f" stroke="#1c1917" strokeWidth={2} />
        <circle cx="0" cy="0" r="7" fill="#451a03" />
        <circle cx="0" cy="0" r="2.5" fill="#facc15" />

        {/* Wound Hemp Rope around Pulley */}
        <path d="M -7 0 L -7 42" stroke="#d97706" strokeWidth={3} strokeDasharray="3 1" />
        <path d="M 7 0 L 7 24" stroke="#d97706" strokeWidth={3} strokeDasharray="3 1" />

        {/* Suspended Clay / Bronze Bucket */}
        <g transform={`translate(-7, ${42 + bucketSway * 0.5}) rotate(${bucketSway})`}>
          {/* Wire Handle */}
          <path d="M -10 0 C -10 -12 10 -12 10 0" fill="none" stroke="#271105" strokeWidth={2} />
          {/* Terracotta Bucket Vessel */}
          <polygon
            points="-10,0 10,0 8,18 -8,18"
            fill="#b45309"
            stroke="#1c1917"
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          {/* Rim */}
          <ellipse cx="0" cy="0" rx="10" ry="3" fill="#d97706" stroke="#1c1917" strokeWidth={1.6} />
          {/* Water sheen inside bucket */}
          <ellipse cx="0" cy="0" rx="8" ry="2" fill="#38bdf8" />
        </g>
      </g>
    </g>
  );
};
