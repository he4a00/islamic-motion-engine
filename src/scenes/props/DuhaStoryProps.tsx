import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Carved Hijazi clay and brass oil lantern with flickering multi-layered flame,
 * warm ambient light pool, and rising smoke wisp (Ad-Duha 93:2-3).
 */
export const DuhaOilLanternProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const flicker = 0.85 + 0.15 * Math.sin(t * 7.8) * Math.cos(t * 4.3);
  const sway = Math.sin(t * 3.6) * 2.2;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`duha-lantern-glow-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity={0.9 * flicker} />
          <stop offset="35%" stopColor="#fbbf24" stopOpacity={0.48 * flicker} />
          <stop offset="75%" stopColor="#d97706" stopOpacity={0.14 * flicker} />
          <stop offset="100%" stopColor="#92400e" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`duha-lantern-clay-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="45%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      {/* Ambient warm light pool */}
      <circle cx="0" cy="-26" r={115 * flicker} fill={`url(#duha-lantern-glow-${uid})`} />

      {/* Contact shadow */}
      <ellipse cx="0" cy="4" rx="28" ry="7" fill="#1c0f06" opacity={0.45} />

      {/* Carved clay lamp vessel */}
      <path
        d="M-24 0 C-26 -14 -18 -24 0 -24 C18 -24 26 -14 24 0 C18 6 -18 6 -24 0 Z"
        fill={`url(#duha-lantern-clay-${uid})`}
        stroke="#271206"
        strokeWidth={2}
      />
      {/* Spout & handle */}
      <path
        d="M20 -14 L38 -20 L34 -8 L18 -6 Z"
        fill={`url(#duha-lantern-clay-${uid})`}
        stroke="#271206"
        strokeWidth={1.8}
      />
      <path
        d="M-20 -12 C-34 -22 -30 -36 -14 -30"
        fill="none"
        stroke="#78350f"
        strokeWidth={4.5}
        strokeLinecap="round"
      />
      {/* Rim highlight */}
      <path
        d="M-16 -18 C-6 -22 6 -22 16 -18"
        fill="none"
        stroke="#fef3c7"
        strokeWidth={1.8}
        opacity={0.65}
        strokeLinecap="round"
      />

      {/* Multi-layered organic flame tongue */}
      <g transform={`translate(35 -22) scale(${flicker})`}>
        <path
          d={`M0 2 C-9 -8 -7 -24 ${sway} -36 C7 -24 9 -8 0 2 Z`}
          fill="#f97316"
          opacity={0.9}
        />
        <path
          d={`M0 0 C-5 -7 -4 -18 ${sway * 0.6} -26 C4 -18 5 -7 0 0 Z`}
          fill="#fde047"
        />
        <ellipse cx={sway * 0.3} cy="-9" rx="2.5" ry="5.5" fill="#ffffff" />
      </g>
    </g>
  );
};

/**
 * Woven Hijazi shelter canopy with lashed timber posts, patterned cloth folds,
 * and warm shaded refuge underneath (Ad-Duha 93:6).
 */
export const DuhaShelterCanopyProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 1.9) * 3.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`duha-canopy-cloth-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="55%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id={`duha-canopy-post-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      {/* Ground shadow beneath canopy */}
      <ellipse cx="0" cy="8" rx="165" ry="22" fill="#1c0d04" opacity={0.42} />

      {/* Timber posts */}
      <path d="M-136 4 L-126 -195 L-114 -195 L-122 4 Z" fill={`url(#duha-canopy-post-${uid})`} />
      <path d="M122 4 L114 -195 L126 -195 L136 4 Z" fill={`url(#duha-canopy-post-${uid})`} />

      {/* Canopy cloth drape with wind sag */}
      <path
        d={`M-158 -182 Q0 ${-218 + sway} 158 -182 L144 ${-132 + sway * 0.5} Q70 ${-144 + sway} 0 ${-132 + sway * 0.7} Q-70 ${-144 + sway} -144 ${-132 + sway * 0.5} Z`}
        fill={`url(#duha-canopy-cloth-${uid})`}
        stroke="#271206"
        strokeWidth={2.4}
      />
      {/* Woven stripe bands */}
      <path
        d={`M-138 -164 Q0 ${-192 + sway * 0.8} 138 -164`}
        fill="none"
        stroke="#fef3c7"
        strokeWidth={4}
        opacity={0.55}
        strokeDasharray="12 8"
      />
      <path
        d={`M-142 -148 Q0 ${-172 + sway * 0.6} 142 -148`}
        fill="none"
        stroke="#fbbf24"
        strokeWidth={2.5}
        opacity={0.7}
      />
    </g>
  );
};

/**
 * Carved wooden tray holding warm flatbread loaves, dates, and a clay water vessel
 * with specular highlights (Ad-Duha 93:8 & 93:10).
 */
export const DuhaBreadWaterProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`duha-tray-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="50%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <linearGradient id={`duha-jug-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e7c697" />
          <stop offset="55%" stopColor="#b46934" />
          <stop offset="100%" stopColor="#6b3410" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="6" rx="46" ry="9" fill="#1c0d04" opacity={0.32} />

      {/* Wooden tray */}
      <path
        d="M-44 -4 L44 -4 L36 6 L-36 6 Z"
        fill={`url(#duha-tray-${uid})`}
        stroke="#271206"
        strokeWidth={2}
      />

      {/* Warm flatbread loaves */}
      <ellipse cx="-14" cy="-9" rx="18" ry="7" fill="#d97706" stroke="#78350f" strokeWidth={1.6} />
      <ellipse cx="-12" cy="-14" rx="16" ry="6.5" fill="#f59e0b" stroke="#78350f" strokeWidth={1.5} />
      <path d="M-20 -15 Q-12 -18 -4 -15" fill="none" stroke="#fef3c7" strokeWidth={1.5} opacity={0.7} />

      {/* Clay water pitcher */}
      <path
        d="M14 -4 C8 -14 10 -28 18 -34 L16 -42 L26 -42 L24 -34 C32 -28 34 -14 28 -4 Z"
        fill={`url(#duha-jug-${uid})`}
        stroke="#451a03"
        strokeWidth={1.8}
      />
      <path
        d="M27 -30 C36 -28 36 -14 28 -12"
        fill="none"
        stroke="#78350f"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path
        d="M16 -26 C14 -20 14 -14 16 -9"
        fill="none"
        stroke="#fef9c3"
        strokeWidth={1.6}
        opacity={0.6}
        strokeLinecap="round"
      />
    </g>
  );
};

/**
 * Flocking Makkan mountain doves with desynchronized wingbeats gliding across
 * depth planes (Ad-Duha 93:1, 93:5, 93:11).
 */
export const DuhaMountainDovesProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  opacity = 1,
  t,
}) => {
  const doves = [
    { dx: 0, dy: 0, s: 1.0, phase: 0.2, rate: 5.2 },
    { dx: 54, dy: -28, s: 0.82, phase: 1.4, rate: 5.8 },
    { dx: -48, dy: -22, s: 0.74, phase: 2.7, rate: 4.9 },
    { dx: 96, dy: 14, s: 0.65, phase: 0.9, rate: 6.1 },
  ];

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      {doves.map((d, idx) => {
        const flap = Math.sin(t * d.rate + d.phase) * 14;
        const glideX = Math.sin(t * 0.7 + d.phase) * 12;
        const glideY = Math.cos(t * 0.9 + d.phase) * 6;
        return (
          <g
            key={`duha-dove-${idx}`}
            transform={`translate(${d.dx + glideX} ${d.dy + glideY}) scale(${d.s})`}
          >
            <path
              d={`M-22 ${-flap} Q-10 ${-12 - flap * 0.4} 0 -2 Q10 ${-12 - flap * 0.4} 22 ${-flap} Q10 -4 0 2 Q-10 -4 -22 ${-flap} Z`}
              fill="#fef9c3"
              stroke="#d97706"
              strokeWidth={1.1}
              opacity={0.92}
            />
            <ellipse cx="0" cy="1" rx="7" ry="3" fill="#ffffff" opacity={0.9} />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Distant Hijazi camel caravan silhouettes with rhythmic walking sway (Ad-Duha 93:6-8).
 */
export const DuhaCaravanCamelsProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const stride = Math.sin(t * 2.8) * 3;
  const camels = [
    { cx: -65, cy: 0, s: 0.85, phase: 0 },
    { cx: 15, cy: 4, s: 0.95, phase: 1.2 },
    { cx: 95, cy: 2, s: 0.8, phase: 2.3 },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {camels.map((c, i) => {
        const bob = Math.sin(t * 2.8 + c.phase) * 1.8;
        return (
          <g
            key={`duha-camel-${i}`}
            transform={`translate(${c.cx} ${c.cy + bob}) scale(${c.s})`}
          >
            <path
              d={`M-24 -12 C-20 -26 -8 -36 0 -36 C8 -36 16 -24 22 -22 C28 -22 30 -34 36 -38 L42 -36 L38 -28 C34 -20 30 -12 24 -10 L22 8 L17 8 L17 -8 L4 -8 L2 8 L-3 8 L-3 -10 L-15 -10 L-17 8 L-22 8 Z`}
              fill="#451a03"
              opacity={0.78}
            />
            <line
              x1="-12"
              y1="-14"
              x2={-14 + stride * 0.4}
              y2="8"
              stroke="#451a03"
              strokeWidth={3}
              opacity={0.75}
            />
          </g>
        );
      })}
    </g>
  );
};

/**
 * Carved Hijazi limestone courtyard steps with mortar joints, erosion chips,
 * and cast shadow (Ad-Duha 93:9-11).
 */
export const DuhaCourtyardStepsProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`duha-step-top-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f5e6c8" />
          <stop offset="100%" stopColor="#d6b88d" />
        </linearGradient>
        <linearGradient id={`duha-step-face-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b0895a" />
          <stop offset="100%" stopColor="#6b4423" />
        </linearGradient>
      </defs>

      <ellipse cx="0" cy="8" rx="140" ry="16" fill="#271206" opacity={0.28} />

      {/* Lower step */}
      <path d="M-128 -16 L128 -16 L138 4 L-138 4 Z" fill={`url(#duha-step-face-${uid})`} stroke="#451a03" strokeWidth={2} />
      <path d="M-128 -16 L128 -16 L116 -28 L-116 -28 Z" fill={`url(#duha-step-top-${uid})`} stroke="#451a03" strokeWidth={1.6} />

      {/* Upper step */}
      <path d="M-104 -40 L104 -40 L114 -24 L-114 -24 Z" fill={`url(#duha-step-face-${uid})`} stroke="#451a03" strokeWidth={2} />
      <path d="M-104 -40 L104 -40 L92 -52 L-92 -52 Z" fill={`url(#duha-step-top-${uid})`} stroke="#451a03" strokeWidth={1.6} />

      {/* Mortar seams & wear chips */}
      <line x1="-42" y1="-16" x2="-45" y2="4" stroke="#451a03" strokeWidth={1.4} opacity={0.55} />
      <line x1="38" y1="-16" x2="41" y2="4" stroke="#451a03" strokeWidth={1.4} opacity={0.55} />
      <line x1="-10" y1="-40" x2="-12" y2="-24" stroke="#451a03" strokeWidth={1.4} opacity={0.55} />
    </g>
  );
};
