import React from "react";
import type { PropProps } from "./types";

export const SkeletalTombs: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  t: _t = 0,
}) => {

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id="pedestal-stone-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78716c" />
          <stop offset="50%" stopColor="#57534e" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>

        <linearGradient id="bone-patina-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="60%" stopColor="#d6d3d1" />
          <stop offset="100%" stopColor="#a8a29e" />
        </linearGradient>
      </defs>

      {/* 1. Background Weathered Ancient Tomb Stelae */}
      {/* Left Tomb Marker */}
      <polygon
        points="-120,40 -115,-70 -85,-85 -75,40"
        fill="#44403c"
        stroke="#1c1917"
        strokeWidth={2}
      />
      {/* Weathering cracks */}
      <path d="M -102 -50 L -96 -35 L -105 -18" fill="none" stroke="#292524" strokeWidth={1.5} />

      {/* Right Broken Stela */}
      <polygon
        points="75,40 85,-45 105,-38 115,40"
        fill="#57534e"
        stroke="#1c1917"
        strokeWidth={2}
      />

      {/* 2. Raised Carved Stone Ossuary Pedestal */}
      {/* Base Plinth */}
      <polygon
        points="-90,40 90,40 105,62 -105,62"
        fill="#292524"
        stroke="#1c1917"
        strokeWidth={2}
      />
      {/* Pedestal Shaft */}
      <polygon
        points="-75,-25 75,-25 85,40 -85,40"
        fill="url(#pedestal-stone-grad)"
        stroke="#1c1917"
        strokeWidth={2.4}
      />
      {/* Stone Carved Basin Surface */}
      <polygon
        points="-80,-40 80,-40 75,-25 -75,-25"
        fill="#a8a29e"
        stroke="#44403c"
        strokeWidth={2}
      />

      {/* Engraved Fissures and Weathered Chisel Marks */}
      <line x1="-50" y1="-5" x2="35" y2="-5" stroke="#292524" strokeWidth={1.5} />
      <path d="M 15 -18 L 22 8 L 16 26" fill="none" stroke="#1c1917" strokeWidth={1.4} />

      {/* 3. The Skeletal Relics Resting on the Pedestal Basin */}
      {/* A. Weathered Ancient Skull (عظام الجمجمة البالية) */}
      <g transform="translate(-18, -50)">
        {/* Cranium */}
        <ellipse cx="0" cy="0" rx="16" ry="14" fill="url(#bone-patina-grad)" stroke="#44403c" strokeWidth={1.8} />
        {/* Maxilla / Jaw */}
        <polygon points="-8,8 8,8 6,18 -6,18" fill="url(#bone-patina-grad)" stroke="#44403c" strokeWidth={1.6} />
        {/* Eye Sockets */}
        <ellipse cx="-5" cy="0" rx="3.5" ry="4" fill="#1c1917" />
        <ellipse cx="5" cy="0" rx="3.5" ry="4" fill="#1c1917" />
        {/* Nasal Cavity */}
        <polygon points="0,2 -2,6 2,6" fill="#1c1917" />
        {/* Teeth marks */}
        <line x1="-5" y1="14" x2="5" y2="14" stroke="#44403c" strokeWidth={1.2} />
        <line x1="-3" y1="11" x2="-3" y2="16" stroke="#44403c" strokeWidth={1} />
        <line x1="0" y1="11" x2="0" y2="16" stroke="#44403c" strokeWidth={1} />
        <line x1="3" y1="11" x2="3" y2="16" stroke="#44403c" strokeWidth={1} />
        {/* Cranial hairline crack */}
        <path d="M -2 -14 L 3 -7 L -1 0" fill="none" stroke="#78716c" strokeWidth={1} />
      </g>

      {/* B. Dry Ribs & Long Bone Relics (العظام والرفات) */}
      {/* Femur / Long Bone resting diagonally */}
      <g transform="translate(18, -42) rotate(22)">
        {/* Shaft */}
        <rect x="-18" y="-3" width="36" height="6" rx="2" fill="url(#bone-patina-grad)" stroke="#44403c" strokeWidth={1.4} />
        {/* Left Condyle Joints */}
        <circle cx="-19" cy="-3" r="3.5" fill="url(#bone-patina-grad)" stroke="#44403c" strokeWidth={1.2} />
        <circle cx="-19" cy="3" r="3.5" fill="url(#bone-patina-grad)" stroke="#44403c" strokeWidth={1.2} />
        {/* Right Head */}
        <circle cx="19" cy="-2" r="3.8" fill="url(#bone-patina-grad)" stroke="#44403c" strokeWidth={1.2} />
        <circle cx="19" cy="3" r="3.5" fill="url(#bone-patina-grad)" stroke="#44403c" strokeWidth={1.2} />
      </g>

      {/* Curved Rib Bone Fragment */}
      <path
        d="M -32 -38 Q -24 -24 -6 -32"
        fill="none"
        stroke="url(#bone-patina-grad)"
        strokeWidth={3.8}
        strokeLinecap="round"
      />

      {/* Second Rib Fragment */}
      <path
        d="M 5 -36 Q 22 -26 36 -38"
        fill="none"
        stroke="url(#bone-patina-grad)"
        strokeWidth={3.2}
        strokeLinecap="round"
      />

      {/* 4. Fine Dust Drifts Settling over the Bones */}
      <ellipse cx="-5" cy="-30" rx="35" ry="6" fill="#a16207" opacity={0.35} />
      <path
        d="M -45 -28 Q 0 -22 45 -28 L 50 -24 Q 0 -18 -50 -24 Z"
        fill="#78350f"
        opacity={0.45}
      />

      {/* 5. Loose Gravel and Fallen Rocks Around Pedestal Base */}
      <circle cx="-95" cy="52" r="5" fill="#57534e" stroke="#1c1917" strokeWidth={1} />
      <circle cx="-75" cy="56" r="4" fill="#78716c" stroke="#1c1917" strokeWidth={0.8} />
      <circle cx="85" cy="54" r="6" fill="#44403c" stroke="#1c1917" strokeWidth={1} />
      <circle cx="102" cy="58" r="3.5" fill="#78716c" stroke="#1c1917" strokeWidth={0.8} />
    </g>
  );
};
