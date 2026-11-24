import React from "react";
import type { PropProps } from "./types";

export const CouncilDais: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const bannerWave = Math.sin(t * 1.6) * 4;
  const flameBreathe = Math.sin(t * 4.5) * 0.12;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="dais-stone-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d6d3d1" />
          <stop offset="40%" stopColor="#a8a29e" />
          <stop offset="100%" stopColor="#57534e" />
        </linearGradient>

        <linearGradient id="dais-banner-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="60%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#450a0a" />
        </linearGradient>

        <radialGradient id="brazier-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.9} />
          <stop offset="40%" stopColor="#ea580c" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#9a3412" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* 1. Left Monolithic Carved Pillar */}
      <g transform="translate(-240, -180)">
        {/* Pillar Base Plinth */}
        <rect x="-35" y="160" width="70" height="25" fill="#44403c" stroke="#1c1917" strokeWidth={2} />
        {/* Pillar Shaft */}
        <polygon points="-28,0 28,0 32,160 -32,160" fill="url(#dais-stone-grad)" stroke="#292524" strokeWidth={2.4} />
        {/* Cuneiform / Ancient Engraved Horizontal Bands */}
        {[30, 65, 100, 135].map((by, bIdx) => (
          <g key={`l-pillar-band-${bIdx}`}>
            <line x1="-28" y1={by} x2="28" y2={by} stroke="#78716c" strokeWidth={2} />
            <line x1="-20" y1={by + 4} x2="20" y2={by + 4} stroke="#44403c" strokeWidth={1.2} strokeDasharray="4 3" />
          </g>
        ))}
        {/* Pillar Capital */}
        <polygon points="-42,-22 42,-22 30,0 -30,0" fill="#78716c" stroke="#1c1917" strokeWidth={2.2} />

        {/* Heraldic Red/Gold Silk Banner Suspended from Pillar */}
        <path
          d={`M -20 -15 Q 0 ${-12 + bannerWave * 0.3} 20 -15 L ${18 + bannerWave} 115 L ${-2 + bannerWave * 0.5} 95 L ${-22 + bannerWave} 115 Z`}
          fill="url(#dais-banner-grad)"
          stroke="#ca8a04"
          strokeWidth={1.8}
        />
        {/* Gold Sun Emblem on Banner */}
        <circle cx={bannerWave * 0.7} cy={35} r={8} fill="#fbbf24" stroke="#78350f" strokeWidth={1.2} />
        <line x1={-6 + bannerWave * 0.7} y1={35} x2={6 + bannerWave * 0.7} y2={35} stroke="#78350f" strokeWidth={1.2} />
        <line x1={bannerWave * 0.7} y1={29} x2={bannerWave * 0.7} y2={41} stroke="#78350f" strokeWidth={1.2} />
      </g>

      {/* 2. Right Monolithic Carved Pillar */}
      <g transform="translate(240, -180)">
        {/* Pillar Base Plinth */}
        <rect x="-35" y="160" width="70" height="25" fill="#44403c" stroke="#1c1917" strokeWidth={2} />
        {/* Pillar Shaft */}
        <polygon points="-28,0 28,0 32,160 -32,160" fill="url(#dais-stone-grad)" stroke="#292524" strokeWidth={2.4} />
        {/* Cuneiform / Ancient Engraved Horizontal Bands */}
        {[30, 65, 100, 135].map((by, bIdx) => (
          <g key={`r-pillar-band-${bIdx}`}>
            <line x1="-28" y1={by} x2="28" y2={by} stroke="#78716c" strokeWidth={2} />
            <line x1="-20" y1={by + 4} x2="20" y2={by + 4} stroke="#44403c" strokeWidth={1.2} strokeDasharray="4 3" />
          </g>
        ))}
        {/* Pillar Capital */}
        <polygon points="-42,-22 42,-22 30,0 -30,0" fill="#78716c" stroke="#1c1917" strokeWidth={2.2} />

        {/* Heraldic Red/Gold Silk Banner Suspended from Pillar */}
        <path
          d={`M -20 -15 Q 0 ${-12 - bannerWave * 0.3} 20 -15 L ${18 - bannerWave} 115 L ${-2 - bannerWave * 0.5} 95 L ${-22 - bannerWave} 115 Z`}
          fill="url(#dais-banner-grad)"
          stroke="#ca8a04"
          strokeWidth={1.8}
        />
        {/* Gold Sun Emblem on Banner */}
        <circle cx={-bannerWave * 0.7} cy={35} r={8} fill="#fbbf24" stroke="#78350f" strokeWidth={1.2} />
        <line x1={-6 - bannerWave * 0.7} y1={35} x2={6 - bannerWave * 0.7} y2={35} stroke="#78350f" strokeWidth={1.2} />
        <line x1={-bannerWave * 0.7} y1={29} x2={-bannerWave * 0.7} y2={41} stroke="#78350f" strokeWidth={1.2} />
      </g>

      {/* 3. The Grand Stepped Dais Platform */}
      {/* Lower Platform Tier */}
      <polygon
        points="-210,12 210,12 230,38 -230,38"
        fill="#78716c"
        stroke="#1c1917"
        strokeWidth={2}
      />
      {/* Middle Platform Tier */}
      <polygon
        points="-185,-12 185,-12 205,12 -205,12"
        fill="#a8a29e"
        stroke="#292524"
        strokeWidth={2}
      />
      {/* Upper Council Dais Surface */}
      <polygon
        points="-160,-32 160,-32 180,-12 -180,-12"
        fill="#d6d3d1"
        stroke="#44403c"
        strokeWidth={2.2}
      />

      {/* Ceremonial Crimson Carpet Runner on the Dais */}
      <polygon
        points="-55,-32 55,-32 68,38 -68,38"
        fill="#991b1b"
        stroke="#ca8a04"
        strokeWidth={1.8}
      />
      {/* Gold Medallion on Carpet */}
      <ellipse cx="0" cy="4" rx="28" ry="8" fill="none" stroke="#fbbf24" strokeWidth={1.6} strokeDasharray="4 2" />

      {/* 4. Left Bronze Flame Brazier */}
      <g transform="translate(-165, -34)">
        {/* Cast Bronze Tripod Legs */}
        <line x1="0" y1="0" x2="-14" y2="28" stroke="#451a03" strokeWidth={3} />
        <line x1="0" y1="0" x2="14" y2="28" stroke="#451a03" strokeWidth={3} />
        <line x1="0" y1="0" x2="0" y2="30" stroke="#78350f" strokeWidth={2.5} />
        {/* Brazier Basin */}
        <path d="M -18 -8 Q 0 10 18 -8 Z" fill="#b45309" stroke="#451a03" strokeWidth={2} />
        {/* Fiery Coals */}
        <ellipse cx="0" cy="-8" rx="16" ry="5" fill="#f97316" />
        {/* Radiance Bloom */}
        <circle cx="0" cy="-14" r={28 * (1 + flameBreathe)} fill="url(#brazier-glow)" />
        {/* Dancing Flame Tongue */}
        <path
          d={`M -8 -8 Q ${-2 + bannerWave * 0.5} ${-28 - flameBreathe * 15} 0 ${-32 - flameBreathe * 20} Q ${4 + bannerWave * 0.5} ${-26 - flameBreathe * 12} 8 -8 Z`}
          fill="#fbbf24"
        />
      </g>

      {/* 5. Right Bronze Flame Brazier */}
      <g transform="translate(165, -34)">
        {/* Cast Bronze Tripod Legs */}
        <line x1="0" y1="0" x2="-14" y2="28" stroke="#451a03" strokeWidth={3} />
        <line x1="0" y1="0" x2="14" y2="28" stroke="#451a03" strokeWidth={3} />
        <line x1="0" y1="0" x2="0" y2="30" stroke="#78350f" strokeWidth={2.5} />
        {/* Brazier Basin */}
        <path d="M -18 -8 Q 0 10 18 -8 Z" fill="#b45309" stroke="#451a03" strokeWidth={2} />
        {/* Fiery Coals */}
        <ellipse cx="0" cy="-8" rx="16" ry="5" fill="#f97316" />
        {/* Radiance Bloom */}
        <circle cx="0" cy="-14" r={28 * (1 + flameBreathe)} fill="url(#brazier-glow)" />
        {/* Dancing Flame Tongue */}
        <path
          d={`M -8 -8 Q ${2 - bannerWave * 0.5} ${-28 - flameBreathe * 15} 0 ${-32 - flameBreathe * 20} Q ${-4 - bannerWave * 0.5} ${-26 - flameBreathe * 12} 8 -8 Z`}
          fill="#fbbf24"
        />
      </g>
    </g>
  );
};
