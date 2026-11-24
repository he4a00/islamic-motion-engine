import React from "react";
import type { PropProps } from "./types";

export const BanquetTable: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const candleFlicker = Math.sin(t * 5.2) * 0.15;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="banquet-wood-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="40%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1c1917" />
        </linearGradient>

        <linearGradient id="gold-metal-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>

        <radialGradient id="candle-bloom-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fde047" stopOpacity={0.9} />
          <stop offset="40%" stopColor="#f59e0b" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* 1. Luxurious Velvet Floor Cushions Flanking the Table */}
      {/* Left Cushion */}
      <path
        d="M -135 15 C -150 15 -155 35 -135 42 C -115 42 -110 38 -105 32 C -105 18 -120 15 -135 15 Z"
        fill="#7f1d1d"
        stroke="#450a0a"
        strokeWidth={1.8}
      />
      <circle cx="-125" cy="28" r="3" fill="#fbbf24" stroke="#78350f" strokeWidth={0.8} />

      {/* Right Cushion */}
      <path
        d="M 135 15 C 150 15 155 35 135 42 C 115 42 110 38 105 32 C 105 18 120 15 135 15 Z"
        fill="#065f46"
        stroke="#022c22"
        strokeWidth={1.8}
      />
      <circle cx="125" cy="28" r="3" fill="#fbbf24" stroke="#78350f" strokeWidth={0.8} />

      {/* 2. Low Carved Cedar Banquet Table Structure */}
      {/* Table Legs */}
      <polygon points="-90,0 -80,0 -78,35 -92,35" fill="#451a03" stroke="#1c1917" strokeWidth={1.6} />
      <polygon points="90,0 80,0 78,35 92,35" fill="#451a03" stroke="#1c1917" strokeWidth={1.6} />
      <polygon points="0,-2 8,-2 6,35 -6,35" fill="#292524" />

      {/* Table Top Surface (Perspective Elliptical Slab) */}
      <polygon
        points="-110,-14 110,-14 125,6 -125,6"
        fill="url(#banquet-wood-grad)"
        stroke="#1c1917"
        strokeWidth={2}
      />
      {/* Table Lip */}
      <polygon
        points="-125,6 125,6 120,14 -120,14"
        fill="#292524"
        stroke="#1c1917"
        strokeWidth={1.8}
      />

      {/* Table Runner Silk Cloth */}
      <polygon
        points="-45,-14 45,-14 52,14 -52,14"
        fill="#047857"
        stroke="#fbbf24"
        strokeWidth={1.4}
      />

      {/* 3. Golden Vessels & Luxury Tableware */}
      {/* A. Golden Wine Flagon / Pitcher */}
      <g transform="translate(-55, -25)">
        <polygon points="-8,18 8,18 12,0 -12,0" fill="url(#gold-metal-grad)" stroke="#78350f" strokeWidth={1.2} />
        <path d="M -12 0 C -12 -12 12 -12 12 0" fill="url(#gold-metal-grad)" stroke="#78350f" strokeWidth={1.2} />
        <rect x="-4" y="-18" width="8" height="10" fill="url(#gold-metal-grad)" stroke="#78350f" strokeWidth={1} />
        <ellipse cx="0" cy="-18" rx="6" ry="2.5" fill="#fef08a" stroke="#78350f" strokeWidth={1} />
        {/* Curled Handle */}
        <path d="M 8 -12 C 18 -10 18 10 8 14" fill="none" stroke="#ca8a04" strokeWidth={2.4} />
      </g>

      {/* B. Center Silver Fruit Platter */}
      <g transform="translate(0, -10)">
        <ellipse cx="0" cy="0" rx="36" ry="9" fill="#e2e8f0" stroke="#475569" strokeWidth={1.8} />
        {/* Pomegranates & Dates piled high */}
        <circle cx="-14" cy="-5" r="7" fill="#b91c1c" stroke="#450a0a" strokeWidth={1} />
        <circle cx="12" cy="-6" r="6.5" fill="#991b1b" stroke="#450a0a" strokeWidth={1} />
        <circle cx="0" cy="-9" r="8" fill="#dc2626" stroke="#450a0a" strokeWidth={1.2} />
        {/* Golden Grapes Cluster */}
        {[-8, -4, 2, 8, 16].map((gx, gIdx) => (
          <circle key={`grape-${gIdx}`} cx={gx} cy={-2 + (gIdx % 2) * 3} r={3.2} fill="#65a30d" stroke="#365314" strokeWidth={0.8} />
        ))}
      </g>

      {/* C. Tall Golden Chalice / Goblet */}
      <g transform="translate(52, -22)">
        <polygon points="-7,16 7,16 9,2 -9,2" fill="url(#gold-metal-grad)" stroke="#78350f" strokeWidth={1.2} />
        <polygon points="-9,2 9,2 12,-14 -12,-14" fill="url(#gold-metal-grad)" stroke="#78350f" strokeWidth={1.4} />
        <ellipse cx="0" cy="-14" rx="12" ry="3.5" fill="#fde047" stroke="#78350f" strokeWidth={1} />
        {/* Red Wine Surface */}
        <ellipse cx="0" cy="-13" rx="10" ry="2.5" fill="#881337" />
      </g>

      {/* 4. Warm Candle Lanterns casting Golden Dining Glow */}
      <g transform="translate(-95, -28)">
        <rect x="-5" y="-12" width="10" height="24" rx="2" fill="#d97706" stroke="#78350f" strokeWidth={1.2} />
        <ellipse cx="0" cy="-12" rx="5" ry="2" fill="#fbbf24" />
        {/* Candle Flame & Glow */}
        <circle cx="0" cy="-18" r={16 * (1 + candleFlicker)} fill="url(#candle-bloom-grad)" />
        <path d="M -2 -14 Q 0 -22 2 -14 Z" fill="#ffffff" />
      </g>

      <g transform="translate(95, -28)">
        <rect x="-5" y="-12" width="10" height="24" rx="2" fill="#d97706" stroke="#78350f" strokeWidth={1.2} />
        <ellipse cx="0" cy="-12" rx="5" ry="2" fill="#fbbf24" />
        {/* Candle Flame & Glow */}
        <circle cx="0" cy="-18" r={16 * (1 + candleFlicker)} fill="url(#candle-bloom-grad)" />
        <path d="M -2 -14 Q 0 -22 2 -14 Z" fill="#ffffff" />
      </g>
    </g>
  );
};
