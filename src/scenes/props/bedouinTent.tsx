import React from "react";
import type { PropProps } from "./types";

/**
 * Bedouin Goat-Hair Tent (بيت الشَّعَر / خيمة البادية) - Ancient desert dwelling with wooden poles and draped carpets.
 */
export const BedouinTent: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const sway = Math.sin(t * 1.4) * 2;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Shadow */}
      <polygon
        points="-140,15 140,15 120,40 -120,40"
        fill="#000000"
        opacity={0.4}
      />

      {/* Interior Dark Shadow & Fire Glow */}
      <polygon
        points="-90,10 -30,-65 40,-65 95,10"
        fill="#18181b"
      />
      {/* Warm Hearth / Lamp Glow Inside Tent */}
      <ellipse cx="0" cy="5" rx="35" ry="12" fill="#ea580c" opacity={0.35} filter="blur(6px)" />

      {/* Interior Rug & Floor Cushions */}
      <polygon
        points="-75,10 75,10 65,4 -65,4"
        fill="#7f1d1d"
        stroke="#d97706"
        strokeWidth={1.5}
      />

      {/* Main Tent Roof Drape (Black / Dark Brown Goat Hair with White Woven Stripes) */}
      <path
        d={`M -130 10
           L -70 ${-75 + sway * 0.4}
           Q 0 ${-82 + sway * 0.3} 70 ${-75 + sway * 0.4}
           L 130 10
           L 95 10
           L 40 -65
           L -30 -65
           L -90 10 Z`}
        fill="#27272a"
        stroke="#09090b"
        strokeWidth={3}
        strokeLinejoin="round"
      />

      {/* Traditional Woven White / Ochre Geometric Bands along the Roof */}
      <path
        d="M -115 -10 L -62 -73 L 62 -73 L 115 -10"
        stroke="#fef08a"
        strokeWidth={3.5}
        fill="none"
        strokeDasharray="14 6"
        opacity={0.85}
      />
      <path
        d="M -110 -5 L -58 -68 L 58 -68 L 110 -5"
        stroke="#b45309"
        strokeWidth={2}
        fill="none"
      />

      {/* Wooden Support Poles */}
      <g stroke="#451a03" strokeWidth={4.5} strokeLinecap="round">
        {/* Left Center Pole */}
        <line x1="-30" y1="-65" x2="-35" y2="12" />
        {/* Right Center Pole */}
        <line x1="40" y1="-65" x2="35" y2="12" />
        {/* Left Eaves Guy Pole */}
        <line x1="-70" y1="-75" x2="-75" y2="10" strokeWidth={3.5} />
        {/* Right Eaves Guy Pole */}
        <line x1="70" y1="-75" x2="75" y2="10" strokeWidth={3.5} />
      </g>

      {/* Guy Ropes & Ground Pegs (Tensioned Ropes) */}
      <g stroke="#78350f" strokeWidth={2} strokeLinecap="round">
        <line x1="-130" y1="10" x2="-155" y2="16" />
        <line x1="130" y1="10" x2="155" y2="16" />
        {/* Wooden Pegs */}
        <line x1="-155" y1="12" x2="-152" y2="22" stroke="#451a03" strokeWidth={3} />
        <line x1="155" y1="12" x2="158" y2="22" stroke="#451a03" strokeWidth={3} />
      </g>
    </g>
  );
};
