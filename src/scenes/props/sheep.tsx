import React from "react";
import type { PropProps } from "./types";

/**
 * Sheep / Flock (الأغنام / الماشية) - Flocks of prophets like Musa, Shu'ayb, and peaceful pasturing.
 */
export const Sheep: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const graze = Math.sin(t * 1.8) * 1.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Shadow */}
      <ellipse cx="0" cy="6" rx="42" ry="10" fill="#000000" opacity={0.3} />

      {/* Legs (Wooden/Earth hoof pegs) */}
      <g stroke="#1c1917" strokeWidth={2.4} fill="#44403c">
        {/* Back Legs */}
        <line x1="-22" y1="-10" x2="-25" y2="4" strokeLinecap="round" />
        <line x1="16" y1="-10" x2="14" y2="4" strokeLinecap="round" />
        {/* Fore Legs */}
        <line x1="-14" y1="-6" x2="-16" y2="5" strokeLinecap="round" />
        <line x1="22" y1="-6" x2="22" y2="5" strokeLinecap="round" />
      </g>

      {/* Woolly Body (Layered Cloud Fleece) */}
      <g fill="#f5f5f4" stroke="#292524" strokeWidth={2.8} strokeLinejoin="round">
        <path
          d="M -30 -15
             C -38 -25 -32 -42 -15 -42
             C -5 -50 15 -50 25 -42
             C 40 -40 42 -22 35 -12
             C 40 2 25 10 5 8
             C -15 10 -35 2 -30 -15 Z"
        />
        {/* Inner Fleece Texture Creases */}
        <ellipse cx="-12" cy="-22" rx="14" ry="10" fill="#e7e5e4" stroke="#d6d3d1" strokeWidth={1.5} />
        <ellipse cx="10" cy="-20" rx="16" ry="11" fill="#fafaf9" stroke="#d6d3d1" strokeWidth={1.5} />
      </g>

      {/* Short Woolly Tail */}
      <ellipse cx="-32" cy="-18" rx="5" ry="4" fill="#f5f5f4" stroke="#292524" strokeWidth={2} />

      {/* Head in Grazing / Peaceful Posture */}
      <g transform={`translate(28, ${-22 + graze})`}>
        {/* Head Silhouette */}
        <path
          d="M 0 0 C 4 -12 18 -12 24 -4 C 28 4 22 14 12 14 L 0 6 Z"
          fill="#44403c"
          stroke="#1c1917"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        {/* Drooping Sheep Ear */}
        <path d="M 4 -6 C 2 2 -4 8 -8 6 C -6 2 -2 -4 4 -6 Z" fill="#292524" stroke="#1c1917" strokeWidth={1.6} />

        {/* Muzzle */}
        <ellipse cx="22" cy="4" rx="4" ry="3" fill="#1c1917" />
        {/* Peaceful Eye Slit */}
        <ellipse cx="12" cy="-2" rx="2" ry="1" fill="#fafaf9" />
      </g>
    </g>
  );
};
