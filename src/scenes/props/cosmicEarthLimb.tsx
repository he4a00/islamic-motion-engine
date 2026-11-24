import React, { useId } from "react";
import type { PropProps } from "./types";

export interface CosmicEarthLimbProps extends PropProps {
  daylightIntensity?: number;
  nightShadowProgress?: number; // 0 (full daylight) to 1 (engulfed in night)
}

/**
 * CosmicEarthLimb: Photorealistic Planetary Limb viewed from low Earth orbit
 * representing "وَالنَّهَارِ إِذَا جَلَّاهَا • وَاللَّيْلِ إِذَا يَغْشَاهَا"
 * Features Rayleigh-scattered sapphire atmospheric limb glow, vast deep oceans with
 * soft sun glitter, continental shelves with turquoise coral lagoons, sculpted alpine
 * mountain chains, soft feathered cloud spirals, multi-layered aurora curtains,
 * and dense organic golden metropolitan pinpoint clusters.
 */
export const CosmicEarthLimb: React.FC<CosmicEarthLimbProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  daylightIntensity = 1,
  nightShadowProgress = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const cloudDrift = (t * 6) % 1080;
  const auroraWave = Math.sin(t * 1.5) * 16;
  const glintPulse = Math.sin(t * 2.0) * 0.06 + 0.94;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Ocean Sapphire Depth Gradient with Spherical Curvature */}
        <radialGradient id={`oceanGrad-${uid}`} cx="50%" cy="130%" r="92%">
          <stop offset="0%" stopColor="#031326" />
          <stop offset="40%" stopColor="#072b4f" />
          <stop offset="70%" stopColor="#0f4773" />
          <stop offset="88%" stopColor="#186796" />
          <stop offset="97%" stopColor="#2588b8" />
          <stop offset="100%" stopColor="#4bb2d9" />
        </radialGradient>

        {/* Luminous Atmospheric Rayleigh Scattering Limb */}
        <linearGradient id={`atmoLimbGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0" />
          <stop offset="35%" stopColor="#38bdf8" stopOpacity="0.85" />
          <stop offset="70%" stopColor="#0284c7" stopOpacity="0.95" />
          <stop offset="95%" stopColor="#075985" stopOpacity="0.98" />
          <stop offset="100%" stopColor="#082f49" stopOpacity="1" />
        </linearGradient>

        {/* Natural Ocean Specular Sun Glitter */}
        <radialGradient id={`oceanGlitter-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="28%" stopColor="#e0f7fa" stopOpacity="0.72" />
          <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.32" />
          <stop offset="88%" stopColor="#0284c7" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#0369a1" stopOpacity="0" />
        </radialGradient>

        {/* Rich Continental Landmass Terrain */}
        <linearGradient id={`landmassGrad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a38258" />
          <stop offset="30%" stopColor="#7a623e" />
          <stop offset="60%" stopColor="#3e5c26" />
          <stop offset="85%" stopColor="#224214" />
          <stop offset="100%" stopColor="#142c0b" />
        </linearGradient>

        {/* Arid Sand Plateau & Desert Basin */}
        <linearGradient id={`desertPlateau-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cfa56d" />
          <stop offset="50%" stopColor="#ab8048" />
          <stop offset="100%" stopColor="#755225" />
        </linearGradient>

        {/* Shimmering Aurora Borealis Ribbon */}
        <linearGradient id={`auroraCurtain-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
          <stop offset="25%" stopColor="#10b981" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#06b6d4" stopOpacity="0.88" />
          <stop offset="80%" stopColor="#818cf8" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
        </linearGradient>

        {/* Night Terminator Shadow Gradient */}
        <linearGradient id={`nightTerminatorGrad-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#010204" stopOpacity="0.99" />
          <stop offset="45%" stopColor="#040912" stopOpacity="0.94" />
          <stop offset="75%" stopColor="#0c1828" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#16304f" stopOpacity="0" />
        </linearGradient>

        {/* Soft Feature Blur for Clouds & Glint */}
        <filter id={`cloudSoft-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>

        {/* Atmospheric Glow Filter */}
        <filter id={`earthBloom-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. CURVED PLANETARY LIMB BASE (OCEAN GLOBE ARC) */}
      <path
        d="M-750 240 Q0 -85 750 240 L750 850 L-750 850 Z"
        fill={`url(#oceanGrad-${uid})`}
      />

      {/* Shallow Coral Continental Shelves & Turquoise Coastal Lagoons */}
      <path
        d="M-600 320 C-520 180 -380 140 -270 175 C-190 205 -150 275 -120 365 C-95 440 -135 520 -230 550 C-360 590 -520 520 -580 430 Z"
        fill="#22d3ee"
        opacity={0.32}
        filter={`url(#cloudSoft-${uid})`}
      />
      <path
        d="M40 270 C140 145 280 115 430 155 C540 185 630 275 670 395 C700 485 610 565 480 595 C330 625 160 585 85 485 Z"
        fill="#22d3ee"
        opacity={0.32}
        filter={`url(#cloudSoft-${uid})`}
      />

      {/* 2. CONTINENT LANDMASSES WITH FRACTAL COASTLINES & SCULPTED MOUNTAIN RIDGES */}
      <g id="continents" opacity={0.94}>
        {/* Left Continental Landmass */}
        <path
          d={`M-580 315
             C-540 260 -470 205 -425 180
             C-380 155 -335 165 -295 190
             C-265 210 -235 225 -210 255
             C-185 290 -160 330 -140 375
             C-120 420 -135 460 -170 490
             C-210 520 -270 540 -330 545
             C-395 550 -470 525 -515 480
             C-555 440 -580 375 -580 315
             Z`}
          fill={`url(#landmassGrad-${uid})`}
        />
        {/* Inland Desert Savanna Basin on Left Continent */}
        <path
          d={`M-450 290
             C-415 240 -355 220 -315 250
             C-275 270 -265 320 -285 370
             C-315 420 -400 440 -440 395
             Z`}
          fill={`url(#desertPlateau-${uid})`}
          opacity={0.78}
        />
        {/* Sculpted Alpine Mountain Ridge on Left Continent */}
        <polygon
          points="-420,210 -385,195 -360,215 -325,205 -295,235 -260,230 -230,265 -200,260 -175,305 -215,310 -255,280 -305,260 -365,235"
          fill="#5c4022"
          opacity={0.85}
        />
        <polygon
          points="-385,195 -370,208 -360,215 -325,205 -310,220 -295,235 -260,230 -245,248 -280,245 -335,222"
          fill="#f1f5f9"
          opacity={0.75}
        />

        {/* Winding Blue River Delta on Left Continent */}
        <path
          d="M-340 250 Q-315 300 -275 330 Q-235 360 -215 410 L-180 435"
          fill="none"
          stroke="#38bdf8"
          strokeWidth={2.0}
          strokeLinecap="round"
          opacity={0.8}
        />

        {/* Right Continental Mass (Eurasia/Arabia Archetype) */}
        <path
          d={`M45 260
             C105 175 195 140 280 150
             C350 155 415 180 475 215
             C535 255 595 305 635 380
             C665 445 650 510 595 550
             C540 585 450 595 370 585
             C290 575 220 545 155 495
             C100 445 45 365 40 315
             C35 285 40 270 45 260
             Z`}
          fill={`url(#landmassGrad-${uid})`}
        />
        {/* Vast Golden Desert Plateau on Right Continent */}
        <path
          d={`M175 235
             C255 205 355 225 415 275
             C465 315 475 385 435 445
             C385 495 285 505 215 465
             C165 425 135 335 175 235
             Z`}
          fill={`url(#desertPlateau-${uid})`}
          opacity={0.82}
        />
        {/* Sculpted Jagged Mountain Range on Right Continent */}
        <polygon
          points="155,215 205,190 245,215 295,195 340,225 390,215 435,250 480,245 520,285 465,295 410,265 350,245 280,225 215,220"
          fill="#5c4022"
          opacity={0.85}
        />
        <polygon
          points="205,190 225,205 245,215 295,195 318,212 340,225 390,215 412,235 365,235 305,215 235,210"
          fill="#f1f5f9"
          opacity={0.75}
        />

        {/* Coastal Archipelago Islands */}
        {[
          { cx: -80, cy: 380, rx: 14, ry: 7, rot: -20 },
          { cx: -50, cy: 420, rx: 18, ry: 9, rot: -35 },
          { cx: -20, cy: 460, rx: 12, ry: 6, rot: -15 },
          { cx: 70, cy: 490, rx: 16, ry: 8, rot: 25 },
        ].map((isl, iIdx) => (
          <ellipse
            key={iIdx}
            cx={isl.cx}
            cy={isl.cy}
            rx={isl.rx}
            ry={isl.ry}
            transform={`rotate(${isl.rot} ${isl.cx} ${isl.cy})`}
            fill="#3e5c26"
            stroke="#22d3ee"
            strokeWidth={1.2}
          />
        ))}
      </g>

      {/* 3. BROAD NATURAL OCEAN SUN GLITTER (النهار إذا جلاها) */}
      <g opacity={daylightIntensity * glintPulse} filter={`url(#earthBloom-${uid})`}>
        <ellipse
          cx="0"
          cy="115"
          rx="270"
          ry="85"
          fill={`url(#oceanGlitter-${uid})`}
          style={{ mixBlendMode: "screen" }}
        />
        <ellipse
          cx="0"
          cy="105"
          rx="115"
          ry="34"
          fill={`url(#oceanGlitter-${uid})`}
          style={{ mixBlendMode: "screen" }}
        />
      </g>

      {/* 4. SOFT FEATHERED ATMOSPHERIC CLOUD BANDS & VORTEX */}
      <g id="cloud-bands" opacity={0.82} filter={`url(#cloudSoft-${uid})`}>
        {/* Soft Feathered Cloud Vortex Left (No artificial dark dot) */}
        <path
          d={`M${-430 + (cloudDrift * 0.4) % 160} 245
             C-360 195 -250 205 -165 255
             C-215 235 -310 225 -390 265 Z`}
          fill="#ffffff"
          opacity={0.85}
        />
        <path
          d={`M${-390 + (cloudDrift * 0.4) % 160} 275
             C-320 245 -220 255 -140 295
             C-195 280 -290 270 -360 295 Z`}
          fill="#ffffff"
          opacity={0.75}
        />
        {/* Trade Wind Cirrus Ribbons Across Planet Horizon */}
        <path
          d={`M${-680 + cloudDrift * 0.3} 150
             Q-220 45 180 95
             Q520 145 740 195
             L720 212
             Q500 162 160 112
             Q-240 62 -680 170
             Z`}
          fill="#ffffff"
          opacity={0.68}
        />
        <path
          d={`M${-550 + cloudDrift * 0.25} 290
             Q-180 205 220 255
             Q560 305 700 365
             L680 380
             Q540 320 200 270
             Q-200 220 -550 305
             Z`}
          fill="#ffffff"
          opacity={0.58}
        />
      </g>

      {/* 5. VIVID BLUE ATMOSPHERIC LIMB GLOW (MESOSPHERE & STRATOSPHERE) */}
      <path
        d="M-760 220 Q0 -110 760 220"
        fill="none"
        stroke={`url(#atmoLimbGrad-${uid})`}
        strokeWidth={36}
        strokeLinecap="round"
        filter={`url(#earthBloom-${uid})`}
      />
      <path
        d="M-750 225 Q0 -100 750 225"
        fill="none"
        stroke="#e0f7fa"
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.9}
      />

      {/* 6. NIGHT TERMINATOR SHADOW ENGULFING EARTH (والليل إذا يغشاها) */}
      {nightShadowProgress > 0.02 && (
        <g id="night-terminator">
          {/* Sweeping Terminator Shadow Mesh */}
          <rect
            x={-750 + (1 - nightShadowProgress) * 1500 - 750}
            y={-130}
            width={1600}
            height={980}
            fill={`url(#nightTerminatorGrad-${uid})`}
          />

          {/* Shimmering Multi-Layered Polar Aurora Ribbons (Soft, organic waves) */}
          <g filter={`url(#earthBloom-${uid})`} opacity={Math.min(0.88, nightShadowProgress * 1.3)}>
            <path
              d={`M${-540 + auroraWave} 15
                 Q-260 ${-55 + auroraWave * 0.6} 0 ${-35}
                 Q260 ${-15 + auroraWave * 0.6} ${500 - auroraWave} 35`}
              fill="none"
              stroke={`url(#auroraCurtain-${uid})`}
              strokeWidth={22}
              strokeLinecap="round"
            />
            <path
              d={`M${-460 - auroraWave * 0.7} -5
                 Q-180 ${-70 - auroraWave * 0.5} 80 ${-45}
                 Q310 ${-25 - auroraWave * 0.5} ${520 + auroraWave * 0.5} 15`}
              fill="none"
              stroke={`url(#auroraCurtain-${uid})`}
              strokeWidth={14}
              strokeLinecap="round"
              opacity={0.65}
            />
          </g>

          {/* Dense Organic Golden Metropolitan Pinpoint Clusters (No artificial stitched lines) */}
          <g opacity={Math.min(1, nightShadowProgress * 1.6)}>
            {/* Major Capital Metropolis Cluster */}
            <circle cx="280" cy="260" r="18" fill="#f59e0b" opacity={0.35} filter={`url(#earthBloom-${uid})`} />
            <circle cx="350" cy="310" r="15" fill="#f59e0b" opacity={0.3} filter={`url(#earthBloom-${uid})`} />
            <circle cx="-380" cy="280" r="14" fill="#f59e0b" opacity={0.3} filter={`url(#earthBloom-${uid})`} />
            <circle cx="-290" cy="330" r="16" fill="#f59e0b" opacity={0.35} filter={`url(#earthBloom-${uid})`} />

            {/* Sparkling City Lights along Coastlines and River Valleys */}
            {[
              // Right continent river & coastal chain
              { x: 280, y: 260, r: 4.0 }, { x: 272, y: 266, r: 2.2 }, { x: 289, y: 256, r: 2.0 },
              { x: 260, y: 274, r: 1.8 }, { x: 245, y: 282, r: 2.5 }, { x: 228, y: 292, r: 2.0 },
              { x: 210, y: 300, r: 3.2 }, { x: 195, y: 318, r: 1.8 }, { x: 182, y: 338, r: 2.2 },
              { x: 170, y: 360, r: 1.8 }, { x: 160, y: 380, r: 3.0 }, { x: 298, y: 272, r: 2.2 },
              { x: 315, y: 285, r: 2.5 }, { x: 332, y: 298, r: 2.0 }, { x: 350, y: 310, r: 3.6 },
              { x: 368, y: 322, r: 2.2 }, { x: 385, y: 335, r: 2.4 }, { x: 402, y: 348, r: 1.8 },
              { x: 420, y: 360, r: 3.4 }, { x: 440, y: 378, r: 2.0 }, { x: 460, y: 398, r: 2.2 },
              { x: 480, y: 420, r: 3.2 }, { x: 250, y: 340, r: 2.5 }, { x: 310, y: 390, r: 2.8 },
              // Left continent coastal chain
              { x: -380, y: 280, r: 3.5 }, { x: -368, y: 288, r: 2.0 }, { x: -355, y: 296, r: 2.4 },
              { x: -340, y: 304, r: 2.2 }, { x: -325, y: 312, r: 1.8 }, { x: -308, y: 322, r: 2.5 },
              { x: -290, y: 330, r: 3.8 }, { x: -275, y: 342, r: 2.2 }, { x: -258, y: 355, r: 2.0 },
              { x: -240, y: 368, r: 2.8 }, { x: -222, y: 385, r: 2.0 }, { x: -205, y: 405, r: 2.6 },
              { x: -410, y: 310, r: 2.4 }, { x: -435, y: 335, r: 2.0 },
            ].map((city, cIdx) => (
              <circle
                key={cIdx}
                cx={city.x}
                cy={city.y}
                r={city.r}
                fill={cIdx % 3 === 0 ? "#ffffff" : "#fef08a"}
                opacity={0.9}
              />
            ))}
          </g>
        </g>
      )}
    </g>
  );
};
