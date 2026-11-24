import React from "react";
import type { PropProps } from "./types";

/**
 * Cool & Peaceful Fire (نار إبراهيم برداً وسلاماً)
 * "قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ" (سورة الأنبياء: 69)
 * Miraculous fire transforming into cool emerald, jade, turquoise, and soothing golden warmth,
 * with gentle floating embers and serene blossoming floral petals rising upwards.
 */
export const CoolFire: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const breathe = Math.sin(t * 2.4) * 0.05 + 1;
  const sway = Math.sin(t * 1.8) * 8;

  // 12 Floating peaceful floral petals & cooling sparks
  const petals = Array.from({ length: 14 }).map((_, idx) => {
    const seed = idx * 47.3;
    const speed = 40 + (idx % 4) * 18;
    const py = -(((t * speed + seed) % 240));
    const px = Math.sin(t * 1.6 + idx * 0.9) * (35 + (idx % 3) * 18);
    const rot = (t * 80 + idx * 35) % 360;
    const pScale = 0.7 + (idx % 3) * 0.25;
    const pOp = Math.sin((-py / 240) * Math.PI) * 0.85;
    return { px, py, rot, pScale, pOp, isFlower: idx % 2 === 0 };
  });

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Cool Serene Radial Glow Aura */}
        <radialGradient id="cool-fire-glow" cx="50%" cy="65%" r="65%">
          <stop offset="0%" stopColor="#67e8f9" stopOpacity={0.65} />
          <stop offset="45%" stopColor="#10b981" stopOpacity={0.35} />
          <stop offset="80%" stopColor="#047857" stopOpacity={0.12} />
          <stop offset="100%" stopColor="#047857" stopOpacity={0} />
        </radialGradient>

        {/* Outer Emerald Flame Gradient */}
        <linearGradient id="cool-flame-outer" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="35%" stopColor="#059669" />
          <stop offset="70%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#67e8f9" />
        </linearGradient>

        {/* Inner Turquoise Core Gradient */}
        <linearGradient id="cool-flame-inner" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="50%" stopColor="#38bdf8" />
          <stop offset="90%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>

        {/* Charred Wood & Cool Hearth Base */}
        <linearGradient id="cool-wood-log" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1c1917" />
          <stop offset="50%" stopColor="#292524" />
          <stop offset="100%" stopColor="#0c0a09" />
        </linearGradient>
      </defs>

      {/* Ground Serene Aura */}
      <ellipse cx="0" cy="15" rx="140" ry="32" fill="url(#cool-fire-glow)" />

      {/* Charred Firewood Logs at Base */}
      <g>
        {/* Left crossing log */}
        <path
          d="M -75 14 L 35 2 C 40 2 45 8 40 14 L -70 26 Z"
          fill="url(#cool-wood-log)"
          stroke="#0c0a09"
          strokeWidth={2}
        />
        {/* Right crossing log */}
        <path
          d="M 75 14 L -35 2 C -40 2 -45 8 -40 14 L 70 26 Z"
          fill="url(#cool-wood-log)"
          stroke="#0c0a09"
          strokeWidth={2}
        />
        {/* Central log */}
        <path
          d="M -50 20 L 50 20 L 45 30 L -45 30 Z"
          fill="url(#cool-wood-log)"
          stroke="#0c0a09"
          strokeWidth={1.8}
        />
        {/* Glowing Turquoise Embers on Wood */}
        {[-38, -16, 5, 24, 42].map((ex, eIdx) => (
          <ellipse
            key={`ember-${eIdx}`}
            cx={ex}
            cy={18 + (eIdx % 3) * 3}
            rx={4.5}
            ry={2.5}
            fill="#67e8f9"
            opacity={0.85 + Math.sin(t * 3 + eIdx) * 0.15}
          />
        ))}
      </g>

      {/* Main Miraculous Cool Flames (Layered SVG Paths) */}
      <g transform={`scale(${breathe})`}>
        {/* Outer Broad Jade/Emerald Flame */}
        <path
          d={`M -55 10
             C -65 -40, -45 -90, ${-20 + sway * 0.4} -135
             C -10 -95, 15 -125, ${25 + sway * 0.5} -155
             C 45 -110, 60 -60, 55 10
             C 30 18, -30 18, -55 10 Z`}
          fill="url(#cool-flame-outer)"
          opacity={0.88}
        />

        {/* Left Secondary Flame Tongue */}
        <path
          d={`M -45 10
             C -60 -30, -55 -70, ${-38 + sway * 0.6} -105
             C -28 -70, -15 -50, -20 10 Z`}
          fill="#059669"
          opacity={0.75}
        />

        {/* Right Secondary Flame Tongue */}
        <path
          d={`M 20 10
             C 15 -50, 45 -80, ${38 + sway * 0.6} -118
             C 48 -70, 55 -30, 45 10 Z`}
          fill="#10b981"
          opacity={0.75}
        />

        {/* Inner Luminous Cyan Core */}
        <path
          d={`M -30 10
             C -35 -30, -20 -70, ${0 + sway * 0.3} -115
             C 20 -70, 35 -30, 30 10 Z`}
          fill="url(#cool-flame-inner)"
          opacity={0.92}
        />

        {/* White-Hot Peaceful Hearth Flame Heart */}
        <path
          d={`M -14 10 C -18 -15 -8 -45 0 -68 C 8 -45 18 -15 14 10 Z`}
          fill="#ffffff"
          opacity={0.95}
        />
      </g>

      {/* Peaceful Floating Petals & Golden Embers Rising to the Heavens */}
      {petals.map((p, pIdx) => {
        if (p.pOp <= 0.02) return null;
        return (
          <g
            key={`petal-${pIdx}`}
            transform={`translate(${p.px} ${p.py}) rotate(${p.rot}) scale(${p.pScale})`}
            opacity={p.pOp}
          >
            {p.isFlower ? (
              // 4-Petal Jasmine Flower Symbolizing "برداً وسلاماً" (Peace and Bloom)
              <g fill="#fef08a" stroke="#10b981" strokeWidth={0.6}>
                <ellipse cx="0" cy="-5" rx="2.5" ry="4" />
                <ellipse cx="0" cy="5" rx="2.5" ry="4" />
                <ellipse cx="-5" cy="0" rx="4" ry="2.5" />
                <ellipse cx="5" cy="0" rx="4" ry="2.5" />
                <circle cx="0" cy="0" r="1.8" fill="#ffffff" />
              </g>
            ) : (
              // Glowing Golden/Cyan Miracle Spark
              <circle cx="0" cy="0" r="2.2" fill="#67e8f9" stroke="#fef08a" strokeWidth={0.8} />
            )}
          </g>
        );
      })}
    </g>
  );
};
