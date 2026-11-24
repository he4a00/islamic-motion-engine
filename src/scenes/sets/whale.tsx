import React from "react";
import type { SceneSetProps } from "./types";

export const WhaleSet: React.FC<SceneSetProps> = ({
  pal,
  now,
  layer,
}) => {
  const breath = Math.sin(now * 1.4) * 6;
  const pulse = Math.sin(now * 2.2);

  return (
    <>
      <defs>
        {/* Pitch-black triple darkness abyss gradient */}
        <linearGradient id="whale-abyss" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#040810" />
          <stop offset="60%" stopColor="#08111e" />
          <stop offset="100%" stopColor="#020408" />
        </linearGradient>

        {/* Bioluminescent marine glow */}
        <radialGradient id="marine-bioglow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.4} />
          <stop offset="60%" stopColor="#0d9488" stopOpacity={0.12} />
          <stop offset="100%" stopColor="#040810" stopOpacity={0} />
        </radialGradient>

        {/* Sacred Tasbeeh golden light burst */}
        <radialGradient id="tasbeeh-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8db" stopOpacity={0.85} />
          <stop offset="35%" stopColor={pal.saffronLight} stopOpacity={0.45} />
          <stop offset="70%" stopColor={pal.sun} stopOpacity={0.18} />
          <stop offset="100%" stopColor={pal.sun} stopOpacity={0} />
        </radialGradient>

        {/* Whale rib bone gradient */}
        <linearGradient id="whale-rib" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="60%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Layer 0.2: Deep Ocean Abyss & Marine Bioluminescence */}
      <g transform={layer(0.2)}>
        {/* Darkness background */}
        <rect x={-80} y={-40} width={1240} height={1060} fill="url(#whale-abyss)" />

        {/* Floating bioluminescent deep sea ambient glows */}
        <circle cx={240} cy={480} r={180} fill="url(#marine-bioglow)" />
        <circle cx={840} cy={440} r={220} fill="url(#marine-bioglow)" />

        {/* Drifting plankton & bioluminescent deep-sea motes */}
        {Array.from({ length: 24 }, (_, i) => {
          const bx = 100 + (i * 47 + Math.sin(now * 1.2 + i) * 20) % 920;
          const by = 260 + ((now * 35 + i * 40) % 620);
          const r = 1.5 + (i % 3);
          return (
            <g key={i}>
              <circle
                cx={bx}
                cy={by}
                r={r * 2.5}
                fill="#2dd4bf"
                opacity={0.18 + 0.15 * Math.sin(now * 2 + i)}
              />
              <circle
                cx={bx}
                cy={by}
                r={r}
                fill="#a7f3d0"
                opacity={0.5 + 0.35 * Math.sin(now * 2 + i)}
              />
            </g>
          );
        })}
      </g>

      {/* Layer 0.45: The Interior of the Whale (Arching Rib Vault & Spine) */}
      <g transform={layer(0.45)}>
        {/* Massive curved spine ceiling */}
        <path
          d={`M -80 ${330 + breath * 0.5}
             Q 540 ${280 + breath} 1160 ${330 + breath * 0.5}`}
          fill="none"
          stroke="#0f172a"
          strokeWidth={48}
          strokeLinecap="round"
        />
        <path
          d={`M -80 ${330 + breath * 0.5}
             Q 540 ${280 + breath} 1160 ${330 + breath * 0.5}`}
          fill="none"
          stroke="#1e293b"
          strokeWidth={20}
          strokeLinecap="round"
        />

        {/* Vaulted Arching Whale Ribs (Left & Right Flanks) */}
        {[-380, -280, -180, -80, 80, 180, 280, 380].map((rx, idx) => {
          const side = rx < 0 ? -1 : 1;
          const absRx = Math.abs(rx);
          const topX = 540 + rx;
          const topY = 320 + breath * 0.6;
          const midX = 540 + rx + side * (35 + absRx * 0.08);
          const midY = 560;
          const botX = 540 + rx + side * 15;
          const botY = 880;

          return (
            <g key={idx}>
              {/* Outer bone arch */}
              <path
                d={`M ${topX} ${topY} Q ${midX} ${midY} ${botX} ${botY}`}
                fill="none"
                stroke="url(#whale-rib)"
                strokeWidth={14}
                strokeLinecap="round"
              />
              {/* Inner bone highlight */}
              <path
                d={`M ${topX} ${topY + 6} Q ${midX - side * 4} ${midY} ${botX} ${botY - 10}`}
                fill="none"
                stroke="#64748b"
                strokeWidth={2.4}
                opacity={0.4}
                strokeLinecap="round"
              />
            </g>
          );
        })}
      </g>

      {/* Layer 0.75: The Cosmic Tasbeeh Illumination (فنادى في الظلمات) */}
      <g transform={layer(0.75)}>
        {/* Floor of the whale's belly */}
        <path
          d={`M -80 890
             Q 540 ${910 + breath * 0.3} 1160 890
             L 1160 1020 L -80 1020 Z`}
          fill="#060d18"
          stroke="#0f1d30"
          strokeWidth={3}
        />

        {/* Concentric Divine Tasbeeh Light Waves Expanding from the Prophet's Sujood */}
        <g transform="translate(540 880)">
          {/* Central brilliant spiritual radiance */}
          <circle cx="0" cy="-30" r={260 * (1 + 0.08 * pulse)} fill="url(#tasbeeh-glow)" />

          {/* Expanding concentric ripple rings */}
          {[100, 160, 230, 310, 400].map((radius, ri) => {
            const dynamicR = radius + ((now * 45 + ri * 60) % 150);
            const fade = Math.max(0, 1 - dynamicR / 460);
            return (
              <circle
                key={ri}
                cx="0"
                cy="-30"
                r={dynamicR}
                fill="none"
                stroke={pal.saffronLight}
                strokeWidth={2.4 * fade}
                opacity={0.55 * fade}
              />
            );
          })}

          {/* 8-Pointed Geometric Rays of the Tasbeeh (لا إله إلا أنت سبحانك) */}
          <g
            stroke={pal.saffronLight}
            strokeWidth={2}
            opacity={0.4 + 0.25 * pulse}
            strokeLinecap="round"
          >
            {Array.from({ length: 8 }, (_, gi) => {
              const angle = (gi / 8) * Math.PI * 2 + now * 0.08;
              const innerR = 70;
              const outerR = 210 + (gi % 2 === 0 ? 50 : 15);
              return (
                <line
                  key={gi}
                  x1={Math.cos(angle) * innerR}
                  y1={-30 + Math.sin(angle) * innerR}
                  x2={Math.cos(angle) * outerR}
                  y2={-30 + Math.sin(angle) * outerR}
                />
              );
            })}
          </g>

          {/* Floating celestial light motes of Tasbeeh */}
          {Array.from({ length: 16 }, (_, mi) => {
            const ma = (mi / 16) * Math.PI * 2 + now * 0.3;
            const dist = 60 + ((now * 50 + mi * 30) % 200);
            return (
              <circle
                key={mi}
                cx={Math.cos(ma) * dist}
                cy={-30 + Math.sin(ma) * dist * 0.6}
                r={1.8 + (mi % 3)}
                fill={pal.cream}
                opacity={0.6 + 0.4 * Math.sin(now * 3 + mi)}
              />
            );
          })}
        </g>
      </g>
    </>
  );
};
