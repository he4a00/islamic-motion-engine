import React from "react";
import type { SceneSetProps } from "./types";

const STARS = [
  { x: 380, y: 220, r: 2.2, p: 0.2 },
  { x: 440, y: 160, r: 1.8, p: 1.1 },
  { x: 520, y: 210, r: 2.5, p: 2.3 },
  { x: 590, y: 140, r: 1.6, p: 0.8 },
  { x: 670, y: 190, r: 2.0, p: 1.9 },
  { x: 740, y: 150, r: 2.4, p: 2.8 },
  { x: 410, y: 290, r: 1.5, p: 0.5 },
  { x: 490, y: 320, r: 2.1, p: 1.7 },
  { x: 640, y: 280, r: 1.7, p: 2.1 },
  { x: 710, y: 310, r: 2.3, p: 0.9 },
  { x: 560, y: 250, r: 2.0, p: 1.4 },
];

const PAVERS = [
  { x: 120, y: 860, w: 90, h: 22 },
  { x: 230, y: 865, w: 110, h: 20 },
  { x: 360, y: 855, w: 95, h: 24 },
  { x: 475, y: 862, w: 120, h: 21 },
  { x: 615, y: 858, w: 100, h: 22 },
  { x: 735, y: 864, w: 115, h: 23 },
  { x: 870, y: 858, w: 105, h: 20 },
  { x: 170, y: 900, w: 120, h: 26 },
  { x: 310, y: 905, w: 130, h: 25 },
  { x: 460, y: 898, w: 140, h: 28 },
  { x: 620, y: 902, w: 125, h: 26 },
  { x: 765, y: 904, w: 135, h: 27 },
  { x: 920, y: 896, w: 110, h: 25 },
];

export const SanctuarySet: React.FC<SceneSetProps> = ({
  pal,
  world,
  now,
  layer,
}) => {
  const isOutdoor = world.walls < 0.3;
  const isNight = world.stars > 0.3 || world.mood === "night";
  const fire = Math.min(1, Math.max(0, world.fire));
  const rise = Math.min(1, Math.max(0, world.rise));
  const glow = Math.min(1, Math.max(0, world.glow));
  const lampFlicker = 0.92 + Math.sin(now * 7.5) * 0.08 + Math.cos(now * 13.2) * 0.04;

  return (
    <>
      <defs>
        <radialGradient id="sanctuary-lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffea79" stopOpacity={(0.45 + 0.2 * glow) * lampFlicker} />
          <stop offset="45%" stopColor={pal.saffron} stopOpacity={0.18 * lampFlicker} />
          <stop offset="100%" stopColor={pal.groundDeep} stopOpacity={0} />
        </radialGradient>

        <linearGradient id="sanctuary-arch-sky" x1="0" y1="0" x2="0" y2="1">
          {isNight ? (
            <>
              <stop offset="0%" stopColor="#0b132b" />
              <stop offset="60%" stopColor="#1c2541" />
              <stop offset="100%" stopColor="#3a506b" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#87ceeb" />
              <stop offset="65%" stopColor="#bde0fe" />
              <stop offset="100%" stopColor="#fefae0" />
            </>
          )}
        </linearGradient>

        <radialGradient id="hellfire-glow" cx="50%" cy="90%" r="70%">
          <stop offset="0%" stopColor="#e63946" stopOpacity={0.65 * fire} />
          <stop offset="40%" stopColor="#d90429" stopOpacity={0.45 * fire} />
          <stop offset="75%" stopColor="#f77f00" stopOpacity={0.25 * fire} />
          <stop offset="100%" stopColor="#0b132b" stopOpacity={0} />
        </radialGradient>

        <linearGradient id="dawn-mercy-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.55 * rise} />
          <stop offset="50%" stopColor="#fde047" stopOpacity={0.25 * rise} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>

        <pattern id="mashrabiya-pat" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M12 0 L24 12 L12 24 L0 12 Z"
            fill="none"
            stroke={pal.ink}
            strokeWidth={1.2}
            opacity={0.35}
          />
          <circle cx="12" cy="12" r="3.5" fill="none" stroke={pal.ink} strokeWidth={1} opacity={0.3} />
        </pattern>

        {/* Celestial Sanctuary Sacred Marble & Gold Floor Definitions */}
        <linearGradient id="marble-upper-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdfbf7" />
          <stop offset="50%" stopColor="#f5efe6" />
          <stop offset="100%" stopColor="#e8dfd1" />
        </linearGradient>

        <linearGradient id="marble-lower-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fcf9f2" />
          <stop offset="40%" stopColor="#eee4d3" />
          <stop offset="100%" stopColor="#ddcfba" />
        </linearGradient>

        <linearGradient id="gold-frieze-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="25%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fef08a" />
          <stop offset="75%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>

        <radialGradient id="lapis-medallion-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="60%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#082f49" />
        </radialGradient>

        <linearGradient id="divine-floor-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.45 * glow} />
          <stop offset="45%" stopColor="#fde047" stopOpacity={0.2 * glow} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Far Background: Sky through open arch / terrace */}
      <g transform={layer(0.3)}>
        {!isOutdoor && (
          <g>
            {/* The grand open pointed arch frame */}
            <path
              d="M340 780 L340 430 Q340 210 540 100 Q740 210 740 430 L740 780 Z"
              fill="url(#sanctuary-arch-sky)"
              stroke={pal.ink}
              strokeWidth={4}
            />

            {/* Hellfire dramatic reflection on horizon */}
            {fire > 0.05 && (
              <path
                d="M340 780 L340 430 Q340 210 540 100 Q740 210 740 430 L740 780 Z"
                fill="url(#hellfire-glow)"
              />
            )}

            {/* Rising dawn of mercy */}
            {rise > 0.05 && (
              <path
                d="M340 780 L340 430 Q340 210 540 100 Q740 210 740 430 L740 780 Z"
                fill="url(#dawn-mercy-beam)"
              />
            )}

            {/* Stars visible through arch at night */}
            {isNight && (
              <g opacity={Math.max(0.3, world.stars - fire * 0.4)}>
                {STARS.map((s, i) => {
                  const twinkle = 0.75 + Math.sin(now * 4 + s.p * 6) * 0.25;
                  return (
                    <circle
                      key={i}
                      cx={s.x}
                      cy={s.y}
                      r={s.r * twinkle}
                      fill="#ffffff"
                      opacity={0.85 * twinkle}
                    />
                  );
                })}

                {/* Crescent Moon */}
                <g transform="translate(680 180) scale(0.85)">
                  <circle cx="0" cy="0" r="28" fill="#fef08a" opacity={0.9} />
                  <circle cx="9" cy="-7" r="24" fill="#0b132b" />
                  <circle
                    cx="0"
                    cy="0"
                    r="34"
                    fill="none"
                    stroke="#fde047"
                    strokeWidth={2}
                    opacity={0.25}
                  />
                </g>
              </g>
            )}

            {/* Mashrabiya lattice in upper arch lunette */}
            <path
              d="M346 360 Q346 220 540 112 Q734 220 734 360 Z"
              fill="url(#mashrabiya-pat)"
              opacity={0.45}
            />
            <path
              d="M344 362 L736 362"
              stroke={pal.ink}
              strokeWidth={3}
              opacity={0.5}
            />
          </g>
        )}
      </g>

      {/* Midground: Sandstone Architecture & Walls */}
      <g transform={layer(0.55)}>
        {isOutdoor ? (
          /* Outdoor Street Scene (Verse 63) */
          <g>
            {/* Ancient city stone wall */}
            <path
              d="M-40 820 L-40 320 L1120 320 L1120 820 Z"
              fill={pal.groundDeep}
              stroke={pal.ink}
              strokeWidth={3}
            />
            {/* Colonnade / Arches */}
            <path
              d="M40 820 L40 480 Q40 380 160 380 Q280 380 280 480 L280 820 Z"
              fill={pal.paper}
              stroke={pal.ink}
              strokeWidth={3.5}
            />
            <path
              d="M800 820 L800 480 Q800 380 920 380 Q1040 380 1040 480 L1040 820 Z"
              fill={pal.paper}
              stroke={pal.ink}
              strokeWidth={3.5}
            />
            {/* Horizontal stone cornices */}
            <rect x={-40} y={305} width={1160} height={25} fill={pal.terracotta} stroke={pal.ink} strokeWidth={2.5} />
            <rect x={-40} y={350} width={1160} height={18} fill={pal.wood} stroke={pal.ink} strokeWidth={2} />
            
            {/* Hanging Market Lantern */}
            <line x1={260} y1={368} x2={260} y2={430} stroke={pal.ink} strokeWidth={2.5} />
            <polygon points="250,430 270,430 265,465 255,465" fill={pal.saffron} stroke={pal.ink} strokeWidth={2} />
            
            {/* Potted Palm / Date Plant on the side */}
            <g transform="translate(70 820) scale(0.9)">
              <polygon points="-25,0 25,0 18,-45 -18,-45" fill={pal.terracotta} stroke={pal.ink} strokeWidth={2.5} />
              <path d="M0 -45 Q-30 -110 -75 -130" stroke={pal.olive} strokeWidth={5} fill="none" strokeLinecap="round" />
              <path d="M0 -45 Q-15 -125 -35 -155" stroke={pal.olive} strokeWidth={5} fill="none" strokeLinecap="round" />
              <path d="M0 -45 Q15 -130 45 -150" stroke={pal.olive} strokeWidth={5} fill="none" strokeLinecap="round" />
              <path d="M0 -45 Q35 -115 80 -125" stroke={pal.olive} strokeWidth={5} fill="none" strokeLinecap="round" />
            </g>
          </g>
        ) : (
          /* Indoor Sanctuary Chamber (Verses 64 & 65) */
          <g>
            {/* Left and Right Sandstone Chamber Walls */}
            <path
              d="M-50 820 L-50 180 L340 180 L340 780 L-50 780 Z"
              fill={pal.groundDeep}
              stroke={pal.ink}
              strokeWidth={3.5}
            />
            <path
              d="M740 780 L740 180 L1130 180 L1130 820 L740 820 Z"
              fill={pal.groundDeep}
              stroke={pal.ink}
              strokeWidth={3.5}
            />

            {/* Left Arch Colonnade Pilaster */}
            <rect x={300} y={340} width={42} height={440} fill={pal.terracotta} stroke={pal.ink} strokeWidth={3} />
            <rect x={290} y={325} width={62} height={22} fill={pal.saffron} stroke={pal.ink} strokeWidth={2.5} />
            <rect x={290} y={770} width={62} height={20} fill={pal.wood} stroke={pal.ink} strokeWidth={2.5} />

            {/* Right Arch Colonnade Pilaster */}
            <rect x={738} y={340} width={42} height={440} fill={pal.terracotta} stroke={pal.ink} strokeWidth={3} />
            <rect x={728} y={325} width={62} height={22} fill={pal.saffron} stroke={pal.ink} strokeWidth={2.5} />
            <rect x={728} y={770} width={62} height={20} fill={pal.wood} stroke={pal.ink} strokeWidth={2.5} />

            {/* Grand Arch Rim Trim */}
            <path
              d="M300 430 Q300 180 540 60 Q780 180 780 430 L740 430 Q740 210 540 100 Q340 210 340 430 Z"
              fill={pal.saffronLight}
              stroke={pal.ink}
              strokeWidth={3}
            />

            {/* Carved stone niche (Mihrab alcove) on left wall */}
            <g transform="translate(140 460)">
              <path
                d="M-50 180 L-50 40 Q-50 -40 0 -70 Q50 -40 50 40 L50 180 Z"
                fill={pal.paper}
                stroke={pal.ink}
                strokeWidth={3}
              />
              <path
                d="M-40 180 L-40 45 Q-40 -30 0 -58 Q40 -30 40 45 L40 180 Z"
                fill="none"
                stroke={pal.saffron}
                strokeWidth={1.5}
                opacity={0.6}
              />
            </g>

            {/* Brass Oil Lamp on carved wooden stand (right side) */}
            <g transform="translate(860 690)">
              {/* Lamp Light Glow Halo */}
              <circle cx="0" cy="-60" r="140" fill="url(#sanctuary-lamp-glow)" />

              {/* Wooden stand */}
              <polygon points="-24,90 24,90 16,30 -16,30" fill={pal.wood} stroke={pal.ink} strokeWidth={2.5} />
              <rect x={-32} y={20} width={64} height={12} fill={pal.terracotta} stroke={pal.ink} strokeWidth={2} />
              <rect x={-28} y={88} width={56} height={10} fill={pal.wood} stroke={pal.ink} strokeWidth={2} />

              {/* Brass Lamp body */}
              <g transform="translate(0 15)">
                <ellipse cx="0" cy="-10" rx="22" ry="10" fill={pal.saffron} stroke={pal.ink} strokeWidth={2.5} />
                <path d="M-20 -10 Q-32 -25 -26 -35 Q-14 -40 0 -40 Q14 -40 26 -35 Q32 -25 20 -10 Z" fill={pal.saffronLight} stroke={pal.ink} strokeWidth={2} />
                {/* Spout and handle */}
                <path d="M-22 -20 Q-38 -30 -42 -22 Q-36 -14 -20 -14 Z" fill={pal.saffron} stroke={pal.ink} strokeWidth={2} />
                <path d="M20 -15 Q34 -25 32 -38 Q18 -36 16 -24" fill="none" stroke={pal.ink} strokeWidth={2.5} />
                {/* Flame */}
                <ellipse cx="-40" cy="-28" rx={4 + Math.sin(now * 15) * 1.2} ry={9 + Math.cos(now * 11) * 1.5} fill="#ffdd00" />
                <ellipse cx="-40" cy="-28" rx={2} ry={5} fill="#ffffff" />
              </g>
            </g>
          </g>
        )}
      </g>

      {/* Foreground / Ground Floor (layer 0.8) */}
      <g transform={layer(0.8)}>
        {!isOutdoor && (world.crowd ?? 0) > 0.1 ? (
          /* =========================================================================
             Grand Celestial Sanctuary Floor (أرضية المحراب النوراني المرصع بالذهب واللازورد)
             ========================================================================= */
          <g>
            {/* 1. Upper Stepped Plinth / Terrace (y: 818 to 865) */}
            <rect x={-50} y={818} width={1180} height={47} fill="url(#marble-upper-grad)" stroke={pal.ink} strokeWidth={2.4} />

            {/* Upper Gold Inlaid Frieze along top edge (y: 818 to 828) */}
            <rect x={-50} y={818} width={1180} height={10} fill="url(#gold-frieze-grad)" stroke="#78350f" strokeWidth={1.4} />
            {/* Repeating Islamic 8-point gold star emblems across the upper frieze */}
            {Array.from({ length: 26 }, (_, idx) => {
              const sx = -20 + idx * 46;
              return (
                <g key={idx} transform={`translate(${sx} 823) scale(0.6)`}>
                  <rect x="-4" y="-4" width="8" height="8" fill="#fef08a" transform="rotate(45)" />
                  <rect x="-4" y="-4" width="8" height="8" fill="#f59e0b" />
                  <circle cx="0" cy="0" r="1.5" fill="#78350f" />
                </g>
              );
            })}

            {/* Geometric diamond marble pavers on the upper plinth */}
            {Array.from({ length: 15 }, (_, idx) => {
              const px = -20 + idx * 80;
              return (
                <polygon
                  key={idx}
                  points={`${px},845 ${px + 40},832 ${px + 80},845 ${px + 40},858`}
                  fill="none"
                  stroke="#eab308"
                  strokeWidth={1.2}
                  opacity={0.45}
                />
              );
            })}

            {/* Back Row Celestial Prayer Runner (Under back row of angels at y: 855) */}
            <g transform="translate(0 842)">
              {/* Runner Base */}
              <rect x={-50} y={0} width={1180} height={20} fill="#0f2937" opacity={0.92} />
              {/* Gold borders */}
              <line x1={-50} y1={0} x2={1130} y2={0} stroke="#f59e0b" strokeWidth={2} />
              <line x1={-50} y1={20} x2={1130} y2={20} stroke="#f59e0b" strokeWidth={2} />
              <line x1={-50} y1={2} x2={1130} y2={2} stroke="#fef08a" strokeWidth={1} strokeDasharray="3 3" />
              <line x1={-50} y1={18} x2={1130} y2={18} stroke="#fef08a" strokeWidth={1} strokeDasharray="3 3" />
              {/* Back row angel prayer stations with golden Mihrab markers */}
              {[110, 250, 690].map((ax) => (
                <g key={ax} transform={`translate(${ax} 10)`}>
                  <ellipse cx="0" cy="0" rx="35" ry="8" fill="#164e63" stroke="#fde047" strokeWidth={1.2} opacity={0.8} />
                  <circle cx="0" cy="0" r="3" fill="#fef08a" />
                </g>
              ))}
            </g>

            {/* 3D Marble Plinth Step Edge Shadow & Golden Rim (y: 865) */}
            <rect x={-50} y={865} width={1180} height={8} fill="#271a0c" opacity={0.35} />
            <line x1={-50} y1={865} x2={1130} y2={865} stroke="#fef08a" strokeWidth={2.6} />

            {/* 2. Lower Celestial Pavement / Nave (y: 873 to 1020) */}
            <rect x={-50} y={873} width={1180} height={147} fill="url(#marble-lower-grad)" stroke={pal.ink} strokeWidth={2.4} />

            {/* Inlaid perspective marble slabs */}
            {[895, 930, 970].map((py) => (
              <line key={py} x1={-50} y1={py} x2={1130} y2={py} stroke="#d4af37" strokeWidth={1.4} opacity={0.4} />
            ))}
            {[-10, 150, 310, 470, 630, 790, 950, 1110].map((lx) => (
              <line key={lx} x1={lx - 35} y1={873} x2={lx + 35} y2={1020} stroke="#d4af37" strokeWidth={1.4} opacity={0.35} />
            ))}

            {/* Front Row Celestial Royal Runner (Under front row of angels at y: 915) */}
            <g transform="translate(0 902)">
              {/* Runner Base: Deep Celestial Midnight Blue */}
              <rect x={-50} y={0} width={1180} height={36} fill="#0c2331" opacity={0.95} stroke="#000000" strokeWidth={1.5} />
              {/* Rich Gold Trim Borders */}
              <line x1={-50} y1={0} x2={1130} y2={0} stroke="#f59e0b" strokeWidth={3} />
              <line x1={-50} y1={36} x2={1130} y2={36} stroke="#f59e0b" strokeWidth={3} />
              <line x1={-50} y1={3} x2={1130} y2={3} stroke="#fef08a" strokeWidth={1.5} strokeDasharray="5 3" />
              <line x1={-50} y1={33} x2={1130} y2={33} stroke="#fef08a" strokeWidth={1.5} strokeDasharray="5 3" />

              {/* Gold Fringes along front edge */}
              {Array.from({ length: 70 }, (_, fi) => {
                const fx = -45 + fi * 17;
                return (
                  <line
                    key={fi}
                    x1={fx}
                    y1={36}
                    x2={fx + (fi % 2 === 0 ? 3 : -3)}
                    y2={42}
                    stroke="#fde047"
                    strokeWidth={1.5}
                    opacity={0.8}
                  />
                );
              })}

              {/* Front row angel prayer stations with golden Mihrab arch inlays */}
              {[175, 320, 630].map((ax) => (
                <g key={ax} transform={`translate(${ax} 18)`}>
                  <path
                    d="M -54 14 L -54 -4 Q 0 -22 54 -4 L 54 14 Z"
                    fill="#155e75"
                    stroke="#fde047"
                    strokeWidth={2}
                    opacity={0.85}
                  />
                  <path
                    d="M -42 14 L -42 0 Q 0 -14 42 0 L 42 14 Z"
                    fill="none"
                    stroke="#fef08a"
                    strokeWidth={1.2}
                    strokeDasharray="3 3"
                    opacity={0.7}
                  />
                  <circle cx="0" cy="-2" r="3.5" fill="#fef08a" />
                </g>
              ))}
            </g>

            {/* 3. The Grand Imperial Islamic Star Medallion beneath Adam (x: 480, y: 890) */}
            <g transform="translate(480 892)">
              {/* Outer Golden Circumference Ring */}
              <circle r={64} fill="none" stroke="url(#gold-frieze-grad)" strokeWidth={3.5} />
              <circle r={56} fill="none" stroke="#eab308" strokeWidth={1.5} strokeDasharray="4 3" opacity={0.8} />

              {/* Inlaid Radiant Star Geometry: Two overlapping squares rotated 45 deg */}
              <g stroke="#d97706" strokeWidth={2}>
                <rect x="-38" y="-38" width="76" height="76" fill="#facc15" opacity={0.85} />
                <rect x="-38" y="-38" width="76" height="76" fill="#f59e0b" opacity={0.85} transform="rotate(45)" />
              </g>

              {/* Deep Lapis Lazuli Core */}
              <circle r={32} fill="url(#lapis-medallion-grad)" stroke="#fef08a" strokeWidth={2.4} />

              {/* Inner 8-point ivory star */}
              <g fill="#fefae0" stroke="#b45309" strokeWidth={1.2}>
                <polygon points="0,-24 7,-7 24,0 7,7 0,24 -7,7 -24,0 -7,-7" />
                <polygon points="0,-24 7,-7 24,0 7,7 0,24 -7,7 -24,0 -7,-7" transform="rotate(45)" fill="#ffffff" />
              </g>

              {/* Golden Central Boss */}
              <circle r={7} fill="#f59e0b" stroke="#78350f" strokeWidth={1.4} />
              <circle r={3.5} fill="#ffffff" />

              {/* Radiating Inlaid Gold Strapwork spreading outwards horizontally */}
              <line x1={-64} y1={0} x2={-160} y2={0} stroke="#eab308" strokeWidth={2.5} opacity={0.7} />
              <line x1={64} y1={0} x2={160} y2={0} stroke="#eab308" strokeWidth={2.5} opacity={0.7} />
              <circle cx={-160} cy={0} r={5} fill="#fef08a" stroke="#d97706" strokeWidth={1.5} />
              <circle cx={160} cy={0} r={5} fill="#fef08a" stroke="#d97706" strokeWidth={1.5} />
            </g>

            {/* 4. Divine Golden Light Reflection Sheen cascading down onto the marble floor */}
            <polygon
              points="240,818 720,818 960,1020 0,1020"
              fill="url(#divine-floor-sheen)"
              pointerEvents="none"
              opacity={0.65}
            />
          </g>
        ) : (
          /* Default Traditional Sanctuary Floor (for Zakariya & single prayer scenes) */
          <>
            <rect x={-50} y={820} width={1180} height={180} fill={pal.groundDeep} stroke={pal.ink} strokeWidth={3} />
            <line x1={-50} y1={820} x2={1130} y2={820} stroke={pal.ink} strokeWidth={3.5} />

            {/* Stone Pavers */}
            {PAVERS.map((p, i) => (
              <rect
                key={i}
                x={p.x}
                y={p.y}
                width={p.w}
                height={p.h}
                rx={4}
                fill={pal.paper}
                stroke={pal.ink}
                strokeWidth={1.8}
                opacity={0.35}
              />
            ))}

            {!isOutdoor && (
              <g transform="translate(540 855)">
                <path
                  d="M-220 15 L-190 -35 L190 -35 L220 15 L190 65 L-190 65 Z"
                  fill={pal.teal}
                  stroke={pal.ink}
                  strokeWidth={3}
                  strokeLinejoin="round"
                />
                <path
                  d="M-170 12 L-150 -25 L150 -25 L170 12 L150 50 L-150 50 Z"
                  fill={pal.terracotta}
                  stroke={pal.saffronLight}
                  strokeWidth={2.2}
                />
                <path
                  d="M-110 35 L-110 5 Q-110 -20 0 -24 Q110 -20 110 5 L110 35 Z"
                  fill="none"
                  stroke={pal.saffron}
                  strokeWidth={2.5}
                />
                <circle cx="0" cy="8" r="10" fill={pal.saffronLight} stroke={pal.ink} strokeWidth={1.5} opacity={0.8} />
                {[-180, -140, -100, -60, -20, 20, 60, 100, 140, 180].map((fx) => (
                  <line
                    key={fx}
                    x1={fx}
                    y1={65}
                    x2={fx + (fx > 0 ? 6 : -6)}
                    y2={73}
                    stroke={pal.saffronLight}
                    strokeWidth={2}
                    opacity={0.85}
                  />
                ))}
              </g>
            )}
          </>
        )}
      </g>
    </>
  );
};
