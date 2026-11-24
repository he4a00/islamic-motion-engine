import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Directional golden sight-light cone radiating from the believer's gaze
 * across the desert vista to illustrate the gift of vision (Al-Balad 90:8).
 */
export const EyesPerceptionProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const pulse = 0.78 + 0.22 * Math.sin(t * 2.6);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`ep-cone-${uid}`} x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.55 * pulse} />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity={0.22 * pulse} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`ep-eye-noor-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.9 * pulse} />
          <stop offset="50%" stopColor="#fde68a" stopOpacity={0.35 * pulse} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Soft luminous origin at the believer's gaze */}
      <circle cx="0" cy="0" r="34" fill={`url(#ep-eye-noor-${uid})`} />

      {/* Sweeping panoramic sight-cone illuminating creation */}
      <path d="M0 -8 L420 -135 L420 145 L0 8 Z" fill={`url(#ep-cone-${uid})`} />
      <path
        d="M12 -4 L390 -92 M12 0 L410 0 M12 4 L390 92"
        stroke="#fef3c7"
        strokeWidth={1.6}
        strokeDasharray="10 12"
        opacity={0.35 * pulse}
      />
    </g>
  );
};

/**
 * Forking mountain pass stone marker showing the radiant ascending trail
 * versus the shadowed downward ravine (Al-Balad 90:10-12).
 */
export const TwoPathsRidgeProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const glow = 0.72 + 0.28 * Math.sin(t * 2.4);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`tpr-stone-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d6b88d" />
          <stop offset="100%" stopColor="#6b4423" />
        </linearGradient>
        <radialGradient id={`tpr-noor-${uid}`} cx="0.65" cy="0.35" r="0.55">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.8 * glow} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
        </radialGradient>
      </defs>

      <circle cx="55" cy="-95" r="95" fill={`url(#tpr-noor-${uid})`} />

      {/* Base stone cairn */}
      <path
        d="M-36 0 L-24 -68 L24 -68 L36 0 Z"
        fill={`url(#tpr-stone-${uid})`}
        stroke="#3b1f04"
        strokeWidth={2.5}
      />
      <rect
        x="-7"
        y="-145"
        width="14"
        height="82"
        rx="3"
        fill="#5c3309"
        stroke="#291509"
        strokeWidth={2}
      />

      {/* Right ascending golden pointer */}
      <path
        d="M0 -132 L78 -148 L94 -132 L78 -116 L0 -122 Z"
        fill="#fbbf24"
        stroke="#78350f"
        strokeWidth={2}
      />
      {/* Left shadowed downward pointer */}
      <path
        d="M0 -106 L-72 -92 L-86 -104 L-72 -118 L0 -114 Z"
        fill="#475569"
        stroke="#1e293b"
        strokeWidth={2}
      />
    </g>
  );
};

/**
 * Heavy forged iron wrist shackles snapping apart into golden light (Al-Balad 90:13).
 */
export const BrokenShacklesProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const split = Math.min(1, (t % 4) * 0.45);
  const spark = 0.65 + 0.35 * Math.sin(t * 7);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`bs-spark-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.95 * spark} />
          <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.45 * spark} />
          <stop offset="100%" stopColor="#78350f" stopOpacity={0} />
        </radialGradient>
      </defs>

      <circle cx="0" cy="-42" r="78" fill={`url(#bs-spark-${uid})`} />

      {/* Left shackle cuff + broken link */}
      <g transform={`translate(${-24 - split * 14} -40) rotate(${-18 - split * 12})`}>
        <ellipse
          cx="-20"
          cy="0"
          rx="18"
          ry="12"
          fill="none"
          stroke="#475569"
          strokeWidth={7}
        />
        <ellipse
          cx="-20"
          cy="0"
          rx="18"
          ry="12"
          fill="none"
          stroke="#94a3b8"
          strokeWidth={2}
        />
        <path
          d="M-2 0 L14 -5"
          stroke="#64748b"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>

      {/* Right shackle cuff + broken link */}
      <g transform={`translate(${24 + split * 14} -40) rotate(${18 + split * 12})`}>
        <ellipse
          cx="20"
          cy="0"
          rx="18"
          ry="12"
          fill="none"
          stroke="#475569"
          strokeWidth={7}
        />
        <ellipse
          cx="20"
          cy="0"
          rx="18"
          ry="12"
          fill="none"
          stroke="#94a3b8"
          strokeWidth={2}
        />
        <path
          d="M2 0 L-14 5"
          stroke="#64748b"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </g>

      {/* Burst rays at center snap point */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, i) => (
        <line
          key={i}
          x1="0"
          y1="-40"
          x2={Math.cos((ang * Math.PI) / 180) * (22 + spark * 12)}
          y2={-40 + Math.sin((ang * Math.PI) / 180) * (22 + spark * 12)}
          stroke="#fde68a"
          strokeWidth={2.5}
          strokeLinecap="round"
          opacity={0.85}
        />
      ))}
    </g>
  );
};

/**
 * Woven palm-frond basket overflowing with warm flatbread and dates (Al-Balad 90:14-16).
 */
export const CharityBreadBasketProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const steam = Math.sin(t * 2.5) * 4;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`cbb-weave-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      {/* Warm flatbread loaves */}
      <ellipse
        cx="-14"
        cy="-34"
        rx="24"
        ry="12"
        fill="#fcd34d"
        stroke="#92400e"
        strokeWidth={2}
      />
      <ellipse
        cx="14"
        cy="-36"
        rx="22"
        ry="11"
        fill="#f59e0b"
        stroke="#78350f"
        strokeWidth={2}
      />
      {/* Dates cluster */}
      {[
        [-8, -42],
        [4, -44],
        [15, -40],
        [-2, -37],
      ].map(([dx, dy], idx) => (
        <ellipse
          key={idx}
          cx={dx}
          cy={dy}
          rx="5.5"
          ry="3.8"
          fill="#451a03"
        />
      ))}

      {/* Woven basket body */}
      <path
        d="M-38 -28 L38 -28 L28 0 L-28 0 Z"
        fill={`url(#cbb-weave-${uid})`}
        stroke="#451a03"
        strokeWidth={2.5}
      />
      <ellipse
        cx="0"
        cy="-28"
        rx="39"
        ry="7"
        fill="#b45309"
        stroke="#451a03"
        strokeWidth={2}
      />

      {/* Gentle warm steam wisps */}
      {[-12, 8].map((sx, idx) => (
        <path
          key={idx}
          d={`M${sx} -52 C${sx - 6 + steam} -64 ${sx + 6 - steam} -74 ${sx} -86`}
          fill="none"
          stroke="#fef3c7"
          strokeWidth={2.2}
          strokeLinecap="round"
          opacity={0.65}
        />
      ))}
    </g>
  );
};
