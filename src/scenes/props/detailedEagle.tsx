import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Gen-2 DetailedEagle (الطير / العقاب) — Anatomically articulated soaring raptor
 * with layered plumage gradients, 6 curved primary flight feathers (remiges) per
 * wing, banded tail fan, hooked golden beak, and smooth continuous flight motion.
 */
export const DetailedEagle: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const phase = (x * 0.013 + y * 0.017) % (Math.PI * 2);
  const wingBeat = Math.sin(t * 7.5 + phase) * 14;
  const wingFlex = Math.cos(t * 7.5 + phase) * 6;
  const glideFloat = Math.sin(t * 2.1 + phase) * 4;

  return (
    <g
      transform={`translate(${x} ${y + glideFloat}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`de-wing-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="55%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1c0904" />
        </linearGradient>
        <linearGradient id={`de-chest-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="60%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id={`de-tail-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#451a03" />
          <stop offset="65%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#1c0904" />
        </linearGradient>
      </defs>

      {/* Fanned 5-Feather Banded Tail */}
      <g>
        {[-12, -6, 0, 6, 12].map((tx, idx) => (
          <path
            key={idx}
            d={`M ${tx * 0.3} 10 L ${tx - 4} 34 Q ${tx} 37 ${tx + 4} 34 Z`}
            fill={`url(#de-tail-${uid})`}
            stroke="#1c0904"
            strokeWidth={0.9}
          />
        ))}
      </g>

      {/* Left Wing + 6 Primary Flight Feathers (Remiges) */}
      <g>
        <path
          d={`M -8 -2 Q -38 ${-26 + wingBeat * 0.7} -72 ${-14 + wingBeat * 1.1} Q -46 ${4 + wingFlex * 0.5} -10 8 Z`}
          fill={`url(#de-wing-${uid})`}
          stroke="#1c0904"
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        {[70, 62, 54, 46, 38, 30].map((wx, fIdx) => (
          <path
            key={`lp-${fIdx}`}
            d={`M ${-wx} ${-11 + wingBeat * 1.05 + fIdx * 2.2} Q ${-wx - 15} ${-20 + wingBeat * 1.25 + fIdx * 1.8} ${-wx - 9} ${-6 + wingBeat * 1.05 + fIdx * 2.2} Z`}
            fill="#270e07"
            stroke="#0f0704"
            strokeWidth={0.8}
          />
        ))}
        {/* Secondary covert highlights */}
        <path
          d={`M -14 0 Q -36 ${-14 + wingBeat * 0.55} -56 ${-8 + wingBeat * 0.85}`}
          fill="none"
          stroke="#b45309"
          strokeWidth={1.5}
          strokeOpacity={0.6}
        />
      </g>

      {/* Right Wing + 6 Primary Flight Feathers (Remiges) */}
      <g>
        <path
          d={`M 8 -2 Q 38 ${-26 + wingBeat * 0.7} 72 ${-14 + wingBeat * 1.1} Q 46 ${4 + wingFlex * 0.5} 10 8 Z`}
          fill={`url(#de-wing-${uid})`}
          stroke="#1c0904"
          strokeWidth={1.3}
          strokeLinejoin="round"
        />
        {[70, 62, 54, 46, 38, 30].map((wx, fIdx) => (
          <path
            key={`rp-${fIdx}`}
            d={`M ${wx} ${-11 + wingBeat * 1.05 + fIdx * 2.2} Q ${wx + 15} ${-20 + wingBeat * 1.25 + fIdx * 1.8} ${wx + 9} ${-6 + wingBeat * 1.05 + fIdx * 2.2} Z`}
            fill="#270e07"
            stroke="#0f0704"
            strokeWidth={0.8}
          />
        ))}
        <path
          d={`M 14 0 Q 36 ${-14 + wingBeat * 0.55} 56 ${-8 + wingBeat * 0.85}`}
          fill="none"
          stroke="#b45309"
          strokeWidth={1.5}
          strokeOpacity={0.6}
        />
      </g>

      {/* Feathered Chest & Body */}
      <ellipse
        cx="0"
        cy="2"
        rx="11"
        ry="15"
        fill={`url(#de-chest-${uid})`}
        stroke="#1c0904"
        strokeWidth={1.4}
      />
      <path d="M -5 5 Q 0 11 5 5" fill="none" stroke="#fde68a" strokeWidth={1.1} strokeOpacity={0.5} />

      {/* Tucked Golden Talons */}
      <ellipse cx="-4" cy="14" rx="2.6" ry="1.8" fill="#f59e0b" stroke="#78350f" strokeWidth={0.7} />
      <ellipse cx="4" cy="14" rx="2.6" ry="1.8" fill="#f59e0b" stroke="#78350f" strokeWidth={0.7} />

      {/* Raptor Head, Golden Beak & Eye Glint */}
      <ellipse cx="0" cy="-12" rx="7.2" ry="6.5" fill="#fef3c7" stroke="#451a03" strokeWidth={1.3} />
      <path d="M -2.5 -14 L 0 -22 L 2.5 -14 Z" fill="#f59e0b" stroke="#78350f" strokeWidth={0.9} />
      <circle cx="-3" cy="-12.5" r="1.6" fill="#0f0704" />
      <circle cx="-3.4" cy="-13" r="0.6" fill="#ffffff" />
      <circle cx="3" cy="-12.5" r="1.6" fill="#0f0704" />
      <circle cx="2.6" cy="-13" r="0.6" fill="#ffffff" />
    </g>
  );
};
