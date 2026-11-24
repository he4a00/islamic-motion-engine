import React from "react";
import type { PropProps } from "./types";

/**
 * Great Fish / Whale (الحوت) - The ocean creature in the story of Prophet Yunus.
 * Majestic deep-ocean silhouette with undulating swimming tail and blowhole spray.
 */
export const Whale: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const swimWave = Math.sin(t * 1.8) * 8;
  const tailWave = Math.cos(t * 1.8) * 12;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Deep Ocean Water Glow */}
      <ellipse cx="-10" cy="-25" rx="140" ry="60" fill="#0284c7" opacity={0.2} filter="blur(8px)" />

      {/* Main Massive Whale Body */}
      <g transform={`translate(0 ${swimWave * 0.3})`}>
        {/* Massive Body Silhouette (Deep Midnight Oceanic Slate) */}
        <path
          d={`
            M 110 -25
            C 115 10 70 35 15 32
            C -45 28 -85 10 ${-120 + tailWave * 0.3} -8
            C ${-155 + tailWave} -22 ${-160 + tailWave} -30 ${-175 + tailWave} -30
            C ${-155 + tailWave} -38 ${-140 + tailWave} -42 -110 -38
            C -60 -36 10 -55 75 -50
            C 105 -48 115 -35 110 -25 Z
          `}
          fill="#0f172a"
          stroke="#020617"
          strokeWidth={3.8}
          strokeLinejoin="round"
        />

        {/* Lighter Throat Grooves / Ventral Pleats */}
        <path
          d="M 105 -20 C 100 12 60 26 15 24 C -20 22 -40 14 -55 4 L -50 0 C -25 10 10 16 55 12 C 90 8 100 -8 105 -20 Z"
          fill="#1e293b"
          opacity="0.85"
        />
        {/* Pleat lines */}
        {[8, 14, 20].map((ly, i) => (
          <path
            key={i}
            d={`M 95 ${-10 + i * 4} C 65 ${ly} 20 ${ly + 2} -35 ${ly - 4}`}
            fill="none"
            stroke="#334155"
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        ))}

        {/* Flukes / Powerful Tail Fin */}
        <g transform={`translate(${-175 + tailWave}, -30) rotate(${tailWave * 0.8})`}>
          <path
            d="M 0 0 C -15 -25 -38 -32 -48 -24 C -36 -12 -15 -4 0 0 C -15 4 -36 12 -48 24 C -38 32 -15 25 0 0 Z"
            fill="#0f172a"
            stroke="#020617"
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>

        {/* Pectoral Flipper (Side Fin) */}
        <path
          d="M 25 5 C 10 25 -5 45 -18 52 C -22 48 -14 30 5 12 Z"
          fill="#1e293b"
          stroke="#020617"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />

        {/* Calm Deep-Sea Eye */}
        <circle cx="82" cy="-30" r="3.2" fill="#38bdf8" />
        <circle cx="82" cy="-30" r="1.5" fill="#000000" />

        {/* Blowhole Water Vapor Spray */}
        <g transform="translate(65, -48)">
          <path
            d="M 0 0 C -4 -18 -12 -35 -24 -46 C -14 -32 -4 -18 0 0"
            fill="#e0f2fe"
            opacity="0.65"
          />
          <path
            d="M 0 0 C 4 -22 14 -38 26 -50 C 16 -35 6 -20 0 0"
            fill="#e0f2fe"
            opacity="0.65"
          />
          <circle cx="-24" cy="-48" r="3" fill="#ffffff" opacity="0.75" />
          <circle cx="26" cy="-52" r="3.5" fill="#ffffff" opacity="0.75" />
          <circle cx="2" cy="-42" r="2.2" fill="#ffffff" opacity="0.6" />
        </g>
      </g>
    </g>
  );
};
