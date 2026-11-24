import React, { useId } from "react";
import type { PropProps } from "./types";

export interface DesertVegetationProps extends PropProps {
  variant?: "pomegranate" | "cloverPatch" | "reeds";
}

export const DesertVegetation: React.FC<DesertVegetationProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  variant = "pomegranate",
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Pomegranate wood gradient */}
        <linearGradient id={`pomWood-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#593b22" />
          <stop offset="50%" stopColor="#875c36" />
          <stop offset="100%" stopColor="#452a14" />
        </linearGradient>

        {/* Pomegranate leaf gradient */}
        <linearGradient id={`pomLeaf-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5aa846" />
          <stop offset="100%" stopColor="#225e2e" />
        </linearGradient>

        {/* Pomegranate crimson flower/fruit gradient */}
        <radialGradient id={`pomFlower-${uid}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ff7a6b" />
          <stop offset="50%" stopColor="#e02b2b" />
          <stop offset="100%" stopColor="#7a0d16" />
        </radialGradient>

        {/* Wildflower petal white/gold gradient */}
        <radialGradient id={`petalGrad-${uid}`} cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#fff5cc" />
          <stop offset="100%" stopColor="#ffd866" />
        </radialGradient>
      </defs>

      {/* VARIANT A: FLOWERING POMEGRANATE SAPLING */}
      {variant === "pomegranate" && (
        <g id="pomegranate-sapling">
          {/* Base shadow */}
          <ellipse cx="0" cy="4" rx="35" ry="9" fill="#1b1208" opacity="0.25" />

          {/* Slender branching trunk */}
          <path
            d="M-4 0 C-6 -30 -14 -60 -25 -90 C-32 -110 -40 -125 -50 -145"
            fill="none"
            stroke={`url(#pomWood-${uid})`}
            strokeWidth={7}
            strokeLinecap="round"
          />
          {/* Main upright stem */}
          <path
            d="M-4 0 C-2 -40 2 -80 0 -120 C-2 -150 -6 -175 -10 -200"
            fill="none"
            stroke={`url(#pomWood-${uid})`}
            strokeWidth={6}
            strokeLinecap="round"
          />
          {/* Right branch */}
          <path
            d="M0 -70 C15 -95 32 -120 48 -140"
            fill="none"
            stroke={`url(#pomWood-${uid})`}
            strokeWidth={5}
            strokeLinecap="round"
          />

          {/* Clusters of glossy elliptic leaves */}
          {[
            { x: -50, y: -145, rot: -35 },
            { x: -35, y: -115, rot: -15 },
            { x: -20, y: -160, rot: -45 },
            { x: -10, y: -200, rot: 10 },
            { x: 5, y: -180, rot: 35 },
            { x: 0, y: -130, rot: -20 },
            { x: 25, y: -105, rot: 25 },
            { x: 48, y: -140, rot: 40 },
            { x: 35, y: -155, rot: 15 },
          ].map((leaf, lIdx) => {
            const flutter = Math.sin(t * 3 + lIdx * 0.7) * 4;
            return (
              <g key={lIdx} transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rot + flutter})`}>
                <ellipse cx="12" cy="0" rx="14" ry="6" fill={`url(#pomLeaf-${uid})`} />
                <line x1="0" y1="0" x2="22" y2="0" stroke="#7ad962" strokeWidth={1} />
              </g>
            );
          })}

          {/* Vivid crimson pomegranate blossoms & young fruits (جلنار) */}
          {[
            { x: -52, y: -140, r: 8.5 },
            { x: -8, y: -195, r: 9.5 },
            { x: 45, y: -135, r: 8.0 },
          ].map((flower, fIdx) => (
            <g key={fIdx} transform={`translate(${flower.x} ${flower.y})`}>
              <circle cx="0" cy="0" r={flower.r} fill={`url(#pomFlower-${uid})`} />
              {/* Star-shaped calyx crown on pomegranate */}
              <polygon
                points="-4,-9 0,-13 4,-9 7,-12 6,-7 0,-5"
                fill="#8f1118"
              />
              <circle cx="-2" cy="-2" r={flower.r * 0.28} fill="#ffffff" opacity={0.6} />
            </g>
          ))}
        </g>
      )}

      {/* VARIANT B: WILDFLOWER & DESERT CLOVER PATCH (نفل وزهور) */}
      {variant === "cloverPatch" && (
        <g id="clover-patch">
          {/* Clover clusters with three round leaflets */}
          {[-70, -40, -10, 20, 50, 75].map((cx, cIdx) => (
            <g key={cIdx} transform={`translate(${cx} ${-6 + (cIdx % 3) * 4})`}>
              {/* Three clover leaves */}
              <circle cx="-5" cy="-7" r="5" fill="#35783d" />
              <circle cx="5" cy="-7" r="5" fill="#438f4d" />
              <circle cx="0" cy="-12" r="5.2" fill="#58ab63" />
              {/* Slender stem */}
              <path d="M0 -4 Q2 4 0 8" fill="none" stroke="#2a5e30" strokeWidth={1.5} />
            </g>
          ))}

          {/* Tiny desert chamomile flowers */}
          {[-55, 5, 60].map((fx, fIdx) => (
            <g key={fIdx} transform={`translate(${fx} ${-14 + (fIdx % 2) * 4})`}>
              {/* White petals */}
              {Array.from({ length: 6 }, (_, pIdx) => {
                const angle = (pIdx * 60 * Math.PI) / 180;
                return (
                  <ellipse
                    key={pIdx}
                    cx={Math.cos(angle) * 5}
                    cy={Math.sin(angle) * 5}
                    rx="3"
                    ry="2"
                    fill={`url(#petalGrad-${uid})`}
                  />
                );
              })}
              {/* Golden flower center */}
              <circle cx="0" cy="0" r="3" fill="#e89e17" />
            </g>
          ))}
        </g>
      )}

      {/* VARIANT C: STREAM REEDS & TALL GRASSES (قصب الماء) */}
      {variant === "reeds" && (
        <g id="stream-reeds">
          {[-45, -30, -15, 0, 15, 30, 45].map((rx, rIdx) => {
            const sway = Math.sin(t * 2.5 + rIdx * 0.4) * 8;
            const h = 60 + (rIdx % 4) * 18;
            return (
              <g key={rIdx} transform={`translate(${rx} 0)`}>
                <path
                  d={`M0 0 Q${sway * 0.4} ${-h * 0.5} ${sway} ${-h}`}
                  fill="none"
                  stroke="#388046"
                  strokeWidth={2.4}
                  strokeLinecap="round"
                />
                {/* Reed plume tip */}
                <ellipse
                  cx={sway}
                  cy={-h - 4}
                  rx="2.5"
                  ry="7"
                  fill="#8c6d47"
                  opacity={0.85}
                />
              </g>
            );
          })}
        </g>
      )}
    </g>
  );
};
