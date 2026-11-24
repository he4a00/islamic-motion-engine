import React from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 Queen Ant (النملة الملكة) — Anatomically articulated 3-segment chitin
 * silhouette with jointed antennae, mandibles, specular thorax/gaster highlights,
 * and smooth 6-leg tripod-gait sinusoidal motion.
 */
export const AntQueen: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const breathe = Math.sin(t * 2.6) * 1.4;
  const headNod = Math.sin(t * 2.2) * 3.5;
  const antWaveA = Math.sin(t * 3.8) * 7;
  const antWaveB = Math.cos(t * 3.4) * 6;
  const gaitA = Math.sin(t * 6.5) * 4;
  const gaitB = Math.sin(t * 6.5 + Math.PI) * 4;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id="aq-chitin" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="45%" stopColor="#5c1d0c" />
          <stop offset="100%" stopColor="#270e07" />
        </linearGradient>
        <linearGradient id="aq-gaster" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="35%" stopColor="#7c2d12" />
          <stop offset="80%" stopColor="#3b1208" />
          <stop offset="100%" stopColor="#1c0904" />
        </linearGradient>
        <radialGradient id="aq-gloss" cx="35%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fed7aa" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ground contact shadow */}
      <ellipse cx="0" cy="14" rx="58" ry="10" fill="#1c0f0a" opacity={0.32} />

      {/* Far-side legs (tripod group B) */}
      <g
        stroke="#270e07"
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity={0.85}
      >
        {/* Back far leg */}
        <path d={`M -16 -6 L -28 ${-24 + gaitB * 0.4} L -42 ${8 - gaitB * 0.5}`} />
        {/* Middle far leg */}
        <path d={`M -2 -8 L -4 ${-26 + gaitA * 0.4} L -10 ${10 - gaitA * 0.5}`} />
        {/* Front far leg */}
        <path d={`M 14 -6 L 24 ${-22 + gaitB * 0.4} L 34 ${10 - gaitB * 0.5}`} />
      </g>

      {/* Body with gentle breathing & posture */}
      <g transform={`translate(0 ${breathe})`}>
        {/* Segmented Gaster (Abdomen) */}
        <g transform="translate(-32 -14) rotate(-8)">
          <ellipse
            cx="0"
            cy="0"
            rx="24"
            ry="15"
            fill="url(#aq-gaster)"
            stroke="#1c0904"
            strokeWidth={2}
          />
          {/* Chitin tergum bands */}
          <path
            d="M -10 -13 C -6 -4 -6 4 -10 13 M 2 -14 C 6 -4 6 4 2 14 M 13 -11 C 16 -4 16 4 13 11"
            stroke="#d97706"
            strokeWidth={1.6}
            strokeOpacity={0.55}
            fill="none"
          />
          <ellipse cx="-4" cy="-5" rx="14" ry="6" fill="url(#aq-gloss)" />
        </g>

        {/* Petiole (narrow waist nodes) */}
        <ellipse
          cx="-8"
          cy="-12"
          rx="5"
          ry="4"
          fill="#451a03"
          stroke="#1c0904"
          strokeWidth={1.6}
        />

        {/* Sculpted Thorax (Mesosoma) */}
        <g transform="translate(8 -16)">
          <path
            d="M -14 4 C -14 -10 -2 -16 10 -12 C 18 -9 20 2 12 7 C 2 10 -10 8 -14 4 Z"
            fill="url(#aq-chitin)"
            stroke="#1c0904"
            strokeWidth={2}
          />
          <ellipse cx="2" cy="-6" rx="9" ry="4" fill="url(#aq-gloss)" />
        </g>

        {/* Articulated Head & Alert Antennae */}
        <g transform={`translate(30 -18) rotate(${headNod})`}>
          {/* Head capsule */}
          <path
            d="M -10 -4 C -10 -13 4 -15 12 -8 C 17 -3 16 6 9 10 C 0 13 -10 7 -10 -4 Z"
            fill="url(#aq-chitin)"
            stroke="#1c0904"
            strokeWidth={2}
          />
          {/* Compound eye */}
          <ellipse cx="4" cy="-4" rx="3.4" ry="2.6" fill="#0f0704" />
          <circle cx="5" cy="-5" r="1" fill="#fde68a" opacity={0.75} />

          {/* Curved Mandibles */}
          <path
            d="M 13 2 C 20 3 23 7 20 11 C 17 8 14 7 10 8 Z"
            fill="#451a03"
            stroke="#1c0904"
            strokeWidth={1.5}
          />

          {/* Left & Right Jointed Antennae */}
          <path
            d={`M 8 -9 L 18 ${-24 + antWaveA * 0.35} L 30 ${-20 + antWaveA * 0.7}`}
            stroke="#451a03"
            strokeWidth={2.2}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={`M 5 -11 L 12 ${-28 + antWaveB * 0.35} L 24 ${-26 + antWaveB * 0.7}`}
            stroke="#5c1d0c"
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </g>

      {/* Near-side legs (tripod group A) */}
      <g
        stroke="#451a03"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Back near leg */}
        <path d={`M -12 -6 L -22 ${-22 + gaitA * 0.45} L -32 ${12 - gaitA * 0.55}`} />
        {/* Middle near leg */}
        <path d={`M 4 -8 L 4 ${-25 + gaitB * 0.45} L 2 ${13 - gaitB * 0.55}`} />
        {/* Front near leg */}
        <path d={`M 18 -6 L 28 ${-20 + gaitA * 0.45} L 40 ${12 - gaitA * 0.55}`} />
      </g>
    </g>
  );
};
