import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 FortifiedCityGateProp — Towering ancient sandstone & limestone
 * city ramparts with arched iron-bound gates, flanking watchtowers,
 * merlons, and golden victory radiance (Al-Ma'idah 5:23).
 */
export const FortifiedCityGateProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const glow = 0.72 + 0.28 * Math.sin(t * 3.4);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`fcg-stone-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d6b88d" />
          <stop offset="60%" stopColor="#a1794c" />
          <stop offset="100%" stopColor="#6b4423" />
        </linearGradient>
        <radialGradient id={`fcg-noor-${uid}`} cx="0.5" cy="0.6" r="0.55">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.9 * glow} />
          <stop offset="55%" stopColor="#f59e0b" stopOpacity={0.35 * glow} />
          <stop offset="100%" stopColor="#78350f" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Outer golden victory radiance behind gate */}
      <circle cx="0" cy="-90" r="145" fill={`url(#fcg-noor-${uid})`} />

      {/* Left & Right flanking watchtowers */}
      {[-108, 66].map((tx, idx) => (
        <g key={idx} transform={`translate(${tx} -168)`}>
          <rect
            x="0"
            y="0"
            width="42"
            height="168"
            fill={`url(#fcg-stone-${uid})`}
            stroke="#3b1f04"
            strokeWidth={2.5}
          />
          {/* Crenellations / battlements */}
          {[0, 14, 28].map((mx, j) => (
            <rect
              key={j}
              x={mx}
              y="-12"
              width="10"
              height="12"
              fill="#b88c5a"
              stroke="#3b1f04"
              strokeWidth={1.8}
            />
          ))}
          {/* Arrow-slit window */}
          <rect x="17" y="42" width="8" height="24" rx="4" fill="#1c0d02" />
        </g>
      ))}

      {/* Central fortified gate wall */}
      <rect
        x="-66"
        y="-138"
        width="132"
        height="138"
        fill={`url(#fcg-stone-${uid})`}
        stroke="#3b1f04"
        strokeWidth={2.5}
      />
      {/* Top battlements */}
      {[-60, -34, -8, 18, 44].map((mx, i) => (
        <rect
          key={i}
          x={mx}
          y="-150"
          width="14"
          height="12"
          fill="#c49a6c"
          stroke="#3b1f04"
          strokeWidth={1.8}
        />
      ))}

      {/* Masonry courses */}
      <path
        d="M-66 -104 L66 -104 M-66 -70 L66 -70 M-32 -138 L-32 -104 M28 -138 L28 -104"
        stroke="#5c3309"
        strokeWidth={1.6}
        opacity={0.55}
      />

      {/* Grand arched city portal */}
      <path
        d="M-36 0 L-36 -66 Q0 -106 36 -66 L36 0 Z"
        fill="#1c0d02"
        stroke="#fbbf24"
        strokeWidth={2.5}
      />
      {/* Glowing interior archway */}
      <path
        d="M-28 0 L-28 -62 Q0 -96 28 -62 L28 0 Z"
        fill="#fef08a"
        opacity={0.42 * glow}
      />
      {/* Partially open heavy timber doors */}
      <path d="M-36 0 L-36 -66 L-18 -58 L-18 0 Z" fill="#5c3309" stroke="#271303" strokeWidth={2} />
      <path d="M36 0 L36 -66 L18 -58 L18 0 Z" fill="#5c3309" stroke="#271303" strokeWidth={2} />
    </g>
  );
};
