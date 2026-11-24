import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Heavy, multi-layered torrential rain sheets & splash spray pouring from
 * parted storm-cloud floodgates (Al-Qamar 54:11).
 */
export const HeavenFloodgatesProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const pulse = 0.78 + 0.22 * Math.sin(t * 4.2);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`hfg-breach-${uid}`} cx="0.5" cy="0.25" r="0.6">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity={0.72 * pulse} />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity={0.25 * pulse} />
          <stop offset="100%" stopColor="#0c4a6e" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Atmospheric sky-breach glow */}
      <ellipse cx="0" cy="-240" rx="460" ry="185" fill={`url(#hfg-breach-${uid})`} />

      {/* Dense multi-layered torrential rain sheets (32 varied streaks across depth) */}
      {Array.from({ length: 32 }).map((_, idx) => {
        const laneX = -460 + (idx * 920) / 31 + Math.sin(idx * 3.7) * 14;
        const speed = 420 + (idx % 4) * 110;
        const len = 65 + (idx % 5) * 28;
        const ry = -380 + (((t * speed + idx * 97) % 660));
        return (
          <line
            key={idx}
            x1={laneX}
            y1={ry}
            x2={laneX - 18}
            y2={ry + len}
            stroke={idx % 3 === 0 ? "#f0f9ff" : "#7dd3fc"}
            strokeWidth={1.6 + (idx % 3) * 0.9}
            strokeLinecap="round"
            opacity={0.35 + (idx % 4) * 0.16}
          />
        );
      })}

      {/* Ground-impact rain splash rings & rising mist */}
      {[-340, -190, -45, 95, 240, 370].map((sx, idx) => {
        const sp = ((t * 2.6 + idx * 0.37) % 1);
        return (
          <ellipse
            key={idx}
            cx={sx}
            cy={210}
            rx={14 + sp * 34}
            ry={4 + sp * 7}
            fill="none"
            stroke="#bae6fd"
            strokeWidth={2 * (1 - sp)}
            opacity={0.75 * (1 - sp)}
          />
        );
      })}
    </g>
  );
};

/**
 * The entire earth fracturing and erupting with organic, foaming water geysers
 * and rising flood torrents across the whole plain (Al-Qamar 54:12a).
 */
export const EarthSpringGeyserProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const surge = 0.85 + 0.15 * Math.sin(t * 5.8);

  const geysers = [
    { gx: -380, h: 165, w: 34 },
    { gx: -220, h: 245, w: 48 },
    { gx: -75, h: 195, w: 38 },
    { gx: 85, h: 275, w: 54 },
    { gx: 245, h: 215, w: 42 },
    { gx: 390, h: 175, w: 36 },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`esg-water-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#0369a1" />
          <stop offset="55%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#f0f9ff" stopOpacity={0.9} />
        </linearGradient>
      </defs>

      {/* Continuous glowing ground fissure line across the whole earth */}
      <path
        d="M-520 6 L-360 -8 L-210 8 L-65 -10 L95 6 L245 -9 L400 7 L540 -6"
        fill="none"
        stroke="#7dd3fc"
        strokeWidth={5}
        opacity={0.85}
      />

      {/* Multiple organic erupting geysers of varying width and height */}
      {geysers.map((g, idx) => {
        const localSurge = surge + Math.sin(t * 6.5 + idx * 1.4) * 0.1;
        const topY = -g.h * localSurge;
        const sway = Math.sin(t * 4.2 + idx) * 14;
        return (
          <g key={idx} transform={`translate(${g.gx} 0)`}>
            {/* Jagged dark earth breach */}
            <path
              d={`M${-g.w * 1.2} 8 L${-g.w * 0.6} -12 L0 4 L${g.w * 0.6} -10 L${g.w * 1.2} 8 Z`}
              fill="#1c1917"
            />
            {/* Organic curved water plume */}
            <path
              d={`M${-g.w * 0.45} 2 C${-g.w * 0.35} ${topY * 0.45} ${-g.w * 0.8 + sway} ${topY * 0.85} ${-g.w * 1.15 + sway} ${topY} Q${sway} ${topY - 24} ${g.w * 1.15 + sway} ${topY} C${g.w * 0.8 + sway} ${topY * 0.85} ${g.w * 0.35} ${topY * 0.45} ${g.w * 0.45} 2 Z`}
              fill={`url(#esg-water-${uid})`}
              opacity={0.88}
            />
            {/* Flying foam droplets */}
            {[-1, 0, 1].map((side, j) => (
              <circle
                key={j}
                cx={side * g.w * 0.85 + sway}
                cy={topY - 12 - ((t * 95 + idx * 23 + j * 17) % 38)}
                r={3 + (j % 2) * 2}
                fill="#f0f9ff"
                opacity={0.85}
              />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/**
 * Sky-rain and earth-springs converging into a towering, mountainous ocean deluge (Al-Qamar 54:12b).
 */
export const CollidingDelugeProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const waveShift = Math.sin(t * 2.6) * 24;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Back towering ocean swell */}
      <path
        d={`M-780 -20 Q${-440 + waveShift} -95 -180 -18 T240 -22 T780 -16 L780 200 L-780 200 Z`}
        fill="#075985"
        stroke="#bae6fd"
        strokeWidth={3.5}
        opacity={0.92}
      />
      {/* Front crashing white-capped wave */}
      <path
        d={`M-780 22 Q${-380 - waveShift} -55 -80 22 T360 18 T780 24 L780 220 L-780 220 Z`}
        fill="#0c4a6e"
        stroke="#7dd3fc"
        strokeWidth={3}
        opacity={0.96}
      />
    </g>
  );
};
