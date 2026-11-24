import React, { useId } from "react";
import type { PropProps } from "./types";

export interface MiracleSheCamelProps extends PropProps {
  glowIntensity?: number;
  drinking?: boolean;
}

/**
 * MiracleSheCamel: The miraculous She-Camel of Allah given to Thamud as a sign
 * representing "فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا"
 * Uses a seamless, anatomically sculpted Arabian dromedary silhouette (no pasted-on
 * stick legs or oval seams), with her graceful neck dipping down to drink from the
 * ancient stone cistern, ornate royal lapis & gold saddlecloth, and divine noor aura.
 */
export const MiracleSheCamel: React.FC<MiracleSheCamelProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  glowIntensity = 1,
  drinking = true,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const breathe = Math.sin(t * 1.8) * 2;
  const pulse = Math.sin(t * 2.5) * 0.1 + 0.9;
  const waterRipple = Math.sin(t * 4.5) * 4;
  const drinkSip = Math.sin(t * 3.2) * 1.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Divine White Camel Coat Gradient */}
        <linearGradient id={`camelCoatGrad-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#f8fafc" />
          <stop offset="78%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>

        {/* Shadowed Far Legs Coat */}
        <linearGradient id={`camelShadowCoat-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        {/* Ceremonial Lapis Lazuli & Gold Saddlecloth */}
        <linearGradient id={`saddleClothGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e3a8a" />
          <stop offset="45%" stopColor="#2563eb" />
          <stop offset="80%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>

        {/* Ancient Sandstone Cistern Basin */}
        <linearGradient id={`cisternBasin-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#451a03" />
          <stop offset="35%" stopColor="#78350f" />
          <stop offset="75%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>

        {/* Pure Oasis Well Water Gradient */}
        <linearGradient id={`oasisWater-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#083344" />
          <stop offset="45%" stopColor="#06b6d4" />
          <stop offset="75%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#083344" />
        </linearGradient>

        {/* Divine Noor Aura Filter */}
        <filter id={`camelAuraFilter-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. GROUND CAST SHADOW */}
      <ellipse cx="-25" cy="5" rx="145" ry="20" fill="#1c1917" opacity={0.42} />

      {/* 2. DIVINE RADIANCE HALO (نَاقَةُ اللَّهِ) */}
      <g filter={`url(#camelAuraFilter-${uid})`} opacity={0.65 * glowIntensity * pulse}>
        <ellipse cx="-30" cy="-120" rx="170" ry="110" fill="#fef08a" opacity={0.35} />
        <ellipse cx="65" cy="-75" rx="85" ry="65" fill="#ffffff" opacity={0.45} />
      </g>

      {/* Ascending Divine Noor Light Motes */}
      {Array.from({ length: 9 }, (_, mIdx) => {
        const mx = -90 + (mIdx * 32);
        const my = -60 - ((t * 22 + mIdx * 28) % 130);
        return (
          <circle
            key={mIdx}
            cx={mx}
            cy={my}
            r={2.2}
            fill="#ffffff"
            opacity={0.8}
            filter={`url(#camelAuraFilter-${uid})`}
          />
        );
      })}

      {/* 3. UNIFIED SCULPTED CAMEL ANATOMY */}
      <g id="camel-anatomy">
        {/* Far-side Hind Leg (Shaded) */}
        <path
          d="M-108 -75 C-112 -45 -122 -25 -118 0 L-102 0 C-102 -25 -96 -45 -92 -75 Z"
          fill={`url(#camelShadowCoat-${uid})`}
          stroke="#64748b"
          strokeWidth={1.5}
        />
        <ellipse cx="-110" cy="2" rx="10" ry="4" fill="#475569" />

        {/* Far-side Front Leg (Shaded) */}
        <path
          d="M6 -75 C4 -42 2 -20 4 0 L18 0 C18 -20 20 -42 24 -75 Z"
          fill={`url(#camelShadowCoat-${uid})`}
          stroke="#64748b"
          strokeWidth={1.5}
        />
        <ellipse cx="11" cy="2" rx="10" ry="4" fill="#475569" />

        {/* Seamless Unified Camel Body, Hump, Near Legs, and Arched Neck */}
        <path
          d={`M-128 -115
             C-126 -140 -105 -150 -88 -155
             C-72 -205 -18 -205 -2 -152
             C18 -145 38 -135 55 -115
             C80 -95 105 -65 128 -35
             L114 -20
             C92 -48 70 -72 48 -88
             C44 -55 40 -25 42 2
             L25 2
             C24 -25 26 -55 24 -78
             C-5 -68 -42 -68 -72 -82
             C-76 -52 -82 -24 -80 2
             L-97 2
             C-100 -24 -96 -52 -102 -85
             C-118 -92 -130 -102 -128 -115 Z`}
          fill={`url(#camelCoatGrad-${uid})`}
          stroke="#94a3b8"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Near-side Padded Desert Feet */}
        <ellipse cx="-88" cy="3" rx="12" ry="4.5" fill="#64748b" />
        <ellipse cx="33" cy="3" rx="12" ry="4.5" fill="#64748b" />

        {/* Subtle Flowing Tail */}
        <path
          d="M-126 -118 C-138 -95 -142 -70 -138 -52"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth={4.5}
          strokeLinecap="round"
        />
        <ellipse cx="-138" cy="-48" rx="4" ry="8" fill="#94a3b8" />

        {/* Noble Arabian Dromedary Head sipping from Cistern */}
        <g transform={`translate(126 ${-30 + drinkSip})`}>
          <path
            d="M-12 -14
               C2 -22 22 -16 32 -4
               C38 4 34 14 22 16
               C10 18 -4 10 -14 -2 Z"
            fill={`url(#camelCoatGrad-${uid})`}
            stroke="#94a3b8"
            strokeWidth={1.8}
          />
          {/* Rounded Camel Ear */}
          <ellipse cx="-6" cy="-19" rx="4.5" ry="10" transform="rotate(-30 -6 -19)" fill="#e2e8f0" stroke="#94a3b8" strokeWidth={1.4} />
          {/* Kind Dark Eye with White Catchlight */}
          <ellipse cx="6" cy="-7" rx="4" ry="3.2" fill="#0f172a" />
          <circle cx="5" cy="-8" r="1.2" fill="#ffffff" />
          {/* Soft Muzzle dipping into water */}
          <ellipse cx="28" cy="6" rx="3.5" ry="4" fill="#64748b" />
          {/* Ornate Golden Bridal Halter */}
          <path d="M-4 -9 L10 -3 L25 8" fill="none" stroke="#fbbf24" strokeWidth={2.0} />
          <path d="M10 -3 L6 12" fill="none" stroke="#fbbf24" strokeWidth={1.8} />
        </g>
      </g>

      {/* 4. CEREMONIAL EMBROIDERED SADDLECLOTH (LAPIS & GOLD TRIM) */}
      <g id="saddlecloth" transform={`translate(-45 ${-148 + breathe * 0.5})`}>
        <path
          d="M-48 8 C-28 -14 20 -14 44 8 L38 52 L-42 52 Z"
          fill={`url(#saddleClothGrad-${uid})`}
          stroke="#fbbf24"
          strokeWidth={2.6}
        />
        {/* Golden Embroidered Arabesque Medallion */}
        <circle cx="-2" cy="30" r="14" fill="none" stroke="#fbbf24" strokeWidth={1.8} strokeDasharray="3 2" />
        <circle cx="-2" cy="30" r="5" fill="#fbbf24" />
        {/* Gold Fringe Tassels swaying gently */}
        {[-38, -24, -10, 4, 18, 32].map((tx, idx) => {
          const sway = Math.sin(t * 2.5 + idx) * 2.5;
          return (
            <line
              key={idx}
              x1={tx}
              y1={52}
              x2={tx + sway}
              y2={63}
              stroke="#fbbf24"
              strokeWidth={2.0}
              strokeLinecap="round"
            />
          );
        })}
      </g>

      {/* 5. ANCIENT STONE WATER CISTERN (سُقْيَاهَا) */}
      {drinking && (
        <g id="stone-cistern" transform="translate(108 -24)">
          {/* Heavy Ancient Stone Trough Base */}
          <path
            d="M-10 0 L130 0 L120 46 L0 46 Z"
            fill={`url(#cisternBasin-${uid})`}
            stroke="#260e04"
            strokeWidth={3}
          />
          {/* Molded Stone Rim */}
          <rect x="-14" y="-8" width="148" height="14" rx="4" fill="#78350f" stroke="#260e04" strokeWidth={2} />

          {/* Crystal Oasis Water Surface */}
          <rect x="-6" y="-2" width="132" height="10" rx="3" fill={`url(#oasisWater-${uid})`} opacity={0.94} />

          {/* Concentric Water Drinking Ripples centered on Camel's Muzzle */}
          <ellipse cx="48" cy="2" rx={18 + Math.abs(waterRipple) * 3} ry={3.2 + Math.abs(waterRipple) * 0.5} fill="none" stroke="#e0f2fe" strokeWidth={1.5} opacity={0.8} />
          <ellipse cx="48" cy="2" rx={34 + Math.abs(waterRipple) * 4} ry={4.8 + Math.abs(waterRipple) * 0.7} fill="none" stroke="#67e8f9" strokeWidth={1.2} opacity={0.55} />

          {/* Polished Riverbed Stones resting around Cistern Base */}
          {[
            { cx: -5, cy: 43, r: 6 },
            { cx: 30, cy: 45, r: 7 },
            { cx: 75, cy: 44, r: 6.5 },
            { cx: 110, cy: 45, r: 7.5 },
          ].map((stn, sIdx) => (
            <circle key={sIdx} cx={stn.cx} cy={stn.cy} r={stn.r} fill="#451a03" stroke="#260e04" strokeWidth={1} />
          ))}
        </g>
      )}
    </g>
  );
};
