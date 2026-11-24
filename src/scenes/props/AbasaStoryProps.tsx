import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Concentric sky-splitting shockwave rings and trembling ground fissures
 * for Al-Sakhkhah (The Deafening Blast, Abasa 80:33).
 */
export const SakhkhahShockwaveProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const wave = (t * 0.85) % 1;
  const pulse = 0.72 + 0.28 * Math.sin(t * 6);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`ss-core-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.95 * pulse} />
          <stop offset="45%" stopColor="#f59e0b" stopOpacity={0.45 * pulse} />
          <stop offset="100%" stopColor="#7c2d12" stopOpacity={0} />
        </radialGradient>
      </defs>

      <circle cx="0" cy="-210" r="155" fill={`url(#ss-core-${uid})`} />

      {[0, 0.33, 0.66].map((offset, idx) => {
        const p = (wave + offset) % 1;
        return (
          <circle
            key={idx}
            cx="0"
            cy="-210"
            r={35 + p * 220}
            fill="none"
            stroke="#fde68a"
            strokeWidth={3.5 * (1 - p)}
            opacity={0.75 * (1 - p)}
          />
        );
      })}

      {/* Ground seismic fracture lines */}
      <path
        d="M-190 0 L-115 -16 L-40 6 L25 -18 L110 4 L195 -12"
        fill="none"
        stroke="#ef4444"
        strokeWidth={3}
        strokeLinecap="round"
        opacity={0.85 * pulse}
      />
    </g>
  );
};

/**
 * Radiant golden Noor canopy with floating petals for joyful faces (Abasa 80:38-39).
 */
export const NoorGardenCanopyProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const pulse = 0.8 + 0.2 * Math.sin(t * 2.4);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`ngc-noor-${uid}`} cx="0.5" cy="0.3" r="0.6">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.85 * pulse} />
          <stop offset="55%" stopColor="#fbbf24" stopOpacity={0.3 * pulse} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
        </radialGradient>
      </defs>

      <circle cx="0" cy="-140" r="210" fill={`url(#ngc-noor-${uid})`} />

      {[
        [-110, -180],
        [-45, -220],
        [35, -195],
        [105, -165],
        [-70, -120],
        [75, -110],
      ].map(([px, py], idx) => {
        const dy = ((t * 24 + idx * 35) % 90) - 45;
        const dx = Math.sin(t * 2 + idx) * 10;
        return (
          <ellipse
            key={idx}
            cx={px + dx}
            cy={py + dy}
            rx="6"
            ry="3.5"
            fill={idx % 2 === 0 ? "#fde68a" : "#86efac"}
            transform={`rotate(${t * 30 + idx * 45} ${px + dx} ${py + dy})`}
            opacity={0.85}
          />
        );
      })}
    </g>
  );
};

/**
 * Swirling soot-ash dust and dark gloom veil for the wicked (Abasa 80:40-42).
 */
export const AshGloomShroudProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const drift = Math.sin(t * 1.8) * 18;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`ags-dark-${uid}`} cx="0.5" cy="0.5" r="0.55">
          <stop offset="0%" stopColor="#18181b" stopOpacity={0.72} />
          <stop offset="65%" stopColor="#27272a" stopOpacity={0.38} />
          <stop offset="100%" stopColor="#09090b" stopOpacity={0} />
        </radialGradient>
      </defs>

      <ellipse cx="0" cy="-120" rx="220" ry="135" fill={`url(#ags-dark-${uid})`} />

      {[-120, -40, 45, 130].map((ax, idx) => (
        <path
          key={idx}
          d={`M${ax + drift} -95 Q${ax + 35 - drift} -125 ${ax + 70 + drift} -100`}
          fill="none"
          stroke="#52525b"
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.55}
        />
      ))}
    </g>
  );
};
