import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";
import { clamp01 } from "../../engine/theme";

export const CosmicSunriseSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  // Beat 5 spans from 35.93s to 49.99s (14 seconds of cosmic majesty)
  const cosmicProgress = clamp01((now - 35.93) / 12.0);
  const sunPulse = 0.94 + Math.sin(now * 3.8) * 0.06;
  const raySweep = (now * 6) % 360;

  // Rising sun position in the eastern sky
  const sunX = 780;
  const sunY = 220 - Math.sin(cosmicProgress * Math.PI * 0.5) * 30;
  const sunScale = 0.95 + cosmicProgress * 0.25;

  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Deep Space Black-to-Indigo Gradient */}
          <radialGradient id={`deep-space-${uid}`} cx="50%" cy="25%" r="80%">
            <stop offset="0%" stopColor="#0c1a3a" />
            <stop offset="40%" stopColor="#060c1d" />
            <stop offset="75%" stopColor="#03060f" />
            <stop offset="100%" stopColor="#000003" />
          </radialGradient>

          {/* Earth Atmosphere Blue Halo */}
          <linearGradient id={`atmo-glow-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.95" />
            <stop offset="25%" stopColor="#38bdf8" stopOpacity="0.75" />
            <stop offset="60%" stopColor="#0284c7" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#0c4a6e" stopOpacity="0" />
          </linearGradient>

          {/* Earth Ocean Body */}
          <radialGradient id={`earth-ocean-${uid}`} cx="65%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="45%" stopColor="#0369a1" />
            <stop offset="80%" stopColor="#075985" />
            <stop offset="100%" stopColor="#082f49" />
          </radialGradient>

          {/* Earth Sphere Clip to cleanly contain all continental textures */}
          <clipPath id={`earth-clip-${uid}`}>
            <circle cx="540" cy="1220" r="740" />
          </clipPath>

          {/* Golden Solar Core Gradient */}
          <radialGradient id={`solar-core-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="25%" stopColor="#fffbeb" />
            <stop offset="50%" stopColor="#fef08a" />
            <stop offset="80%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </radialGradient>

          {/* Giant Solar Corona Flaring */}
          <radialGradient id={`solar-corona-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#d97706" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#9a3412" stopOpacity="0" />
          </radialGradient>

          {/* Eastern Sunrise Planetary Glow Gradient */}
          <radialGradient id={`sunrise-glow-${uid}`} cx="85%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.45" />
            <stop offset="25%" stopColor="#fef08a" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>

          {/* Foreground Desert Mountain Crag Gradient */}
          <linearGradient id={`crag-stone-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="40%" stopColor="#291407" />
            <stop offset="100%" stopColor="#140702" />
          </linearGradient>
        </defs>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.10: Deep Cosmic Starfield & Constellations             */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.10)}>
          {/* Deep Space Background */}
          <rect x="-80" y="-120" width="1240" height="1180" fill={`url(#deep-space-${uid})`} />

          {/* Twinkling Cosmic Stars */}
          {Array.from({ length: 75 }).map((_, sIdx) => {
            const sx = (sIdx * 71 + 29) % 1160 - 40;
            const sy = (sIdx * 83 + 19) % 520 - 60;
            const starBlink = 0.35 + Math.sin(now * 3.2 + sIdx) * 0.45;
            const sr = sIdx % 6 === 0 ? 2.4 : 1.3;
            return (
              <circle
                key={`cosmic-star-${sIdx}`}
                cx={sx}
                cy={sy}
                r={sr}
                fill="#ffffff"
                opacity={starBlink}
              />
            );
          })}

          {/* Radiant Distant Nebular Clouds */}
          <circle cx="240" cy="110" r="90" fill="#1e1b4b" opacity={0.35} />
          <circle cx="890" cy="180" r="110" fill="#312e81" opacity={0.25} />
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.35: Celestial Orbital Trajectory & Direction Badges   */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.35)}>
          {/* East-to-West Cosmic Orbit Arc (سُنَّةُ اللَّهِ فِي الْأَفْلَاكِ) */}
          <path
            d="M 850 250 Q 520 80 180 340"
            stroke="#fbbf24"
            strokeWidth={3}
            strokeDasharray="9 7"
            fill="none"
            opacity={0.8}
          />

          {/* Eastern Rising Marker (المَشْرِقُ) */}
          <g transform="translate(850, 290)">
            <rect x="-46" y="-15" width="92" height="30" rx="7" fill="#0f172a" stroke="#fbbf24" strokeWidth={1.8} />
            <text x="0" y="5" fill="#fef08a" fontSize="16" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
              المَشْرِقُ
            </text>
          </g>

          {/* Western Setting Marker (المَغْرِبُ) */}
          <g transform="translate(180, 380)">
            <rect x="-46" y="-15" width="92" height="30" rx="7" fill="#0f172a" stroke="#fbbf24" strokeWidth={1.8} />
            <text x="0" y="5" fill="#fef08a" fontSize="16" fontFamily="sans-serif" fontWeight="bold" textAnchor="middle">
              المَغْرِبُ
            </text>
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.50: The Rising Majestic Sun from the East (المشرق)    */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.50)}>
          <g transform={`translate(${sunX}, ${sunY}) scale(${sunScale})`}>
            {/* Massive Volumetric Solar Corona Flare */}
            <circle cx="0" cy="0" r={210 * sunPulse} fill={`url(#solar-corona-${uid})`} />
            <circle cx="0" cy="0" r={120} fill={`url(#solar-corona-${uid})`} opacity={0.88} />

            {/* Blinding Golden Solar Core */}
            <circle cx="0" cy="0" r={48} fill={`url(#solar-core-${uid})`} />
            <circle cx="0" cy="0" r={22} fill="#ffffff" />

            {/* Crepuscular Sunbeams Radiating across space and earth */}
            {Array.from({ length: 18 }).map((_, rayIdx) => {
              const ang = (rayIdx * 20 + raySweep) * (Math.PI / 180);
              const rLen = 380 + Math.sin(now * 3.5 + rayIdx) * 50;
              return (
                <line
                  key={`solar-ray-${rayIdx}`}
                  x1={Math.cos(ang) * 52}
                  y1={Math.sin(ang) * 52}
                  x2={Math.cos(ang) * rLen}
                  y2={Math.sin(ang) * rLen}
                  stroke="#fef08a"
                  strokeWidth={rayIdx % 2 === 0 ? 3.5 : 1.8}
                  opacity={0.32 + Math.sin(now * 2.8 + rayIdx) * 0.15}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.70: Curvature of Planet Earth (Properly Clipped)       */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.70)}>
          {/* Luminous Atmospheric Rim glowing along the planetary limb */}
          <circle
            cx="540"
            cy="1220"
            r="746"
            fill="none"
            stroke="#38bdf8"
            strokeWidth={14}
            opacity={0.85}
          />
          <circle
            cx="540"
            cy="1220"
            r="741"
            fill="none"
            stroke="#bae6fd"
            strokeWidth={4.5}
            opacity={0.95}
          />

          {/* Clipped Earth Globe */}
          <g clipPath={`url(#earth-clip-${uid})`}>
            {/* Base Ocean Sphere */}
            <rect x="-300" y="470" width="1680" height="900" fill={`url(#earth-ocean-${uid})`} />

            {/* Realistic Continental Landmasses: Arabian Peninsula, Fertile Crescent, Nile */}
            <g opacity={0.92}>
              {/* Mediterranean Sea Northern Coast / Anatolia & Levant */}
              <path
                d="M 320 560 L 360 550 L 410 565 L 450 550 L 490 540 L 530 550 L 580 535 L 620 545 L 660 560 L 720 570 L 760 610 L 730 635 L 680 610 L 640 615 L 590 590 L 540 585 L 490 595 L 450 580 L 400 585 L 340 575 Z"
                fill="#166534"
                stroke="#14532d"
                strokeWidth={1.5}
              />

              {/* North Africa & Egyptian Nile Valley */}
              <path
                d="M 280 600 Q 330 590 380 595 Q 430 590 460 615 L 465 635 L 440 655 L 445 680 L 430 710 L 415 745 L 380 770 L 340 760 L 300 730 L 260 670 Z"
                fill="#b45309"
                stroke="#78350f"
                strokeWidth={1.5}
              />
              {/* Nile Delta & River (Blue Ribbon) */}
              <path d="M 445 615 L 440 645 L 435 690 L 420 740" stroke="#0284c7" strokeWidth={2.4} fill="none" />
              <polygon points="438,610 452,610 445,622" fill="#15803d" />

              {/* Sinai Peninsula & Red Sea Rift */}
              <polygon points="465,618 480,612 475,640" fill="#ca8a04" stroke="#78350f" strokeWidth={1} />

              {/* Arabian Peninsula: Red Sea Coast, Hijaz, Rub' al Khali, Persian Gulf */}
              <path
                d="M 485 615 L 530 610 L 580 615 L 625 610 L 660 635 L 680 660 L 710 690 L 730 720 L 700 755 L 650 780 L 600 790 L 560 780 L 535 740 L 510 690 L 490 650 Z"
                fill="#d97706"
                stroke="#92400e"
                strokeWidth={1.8}
              />
              {/* Desert Mountain Ranges & Dunes */}
              <path d="M 495 650 Q 515 700 535 745" stroke="#78350f" strokeWidth={2.5} fill="none" opacity={0.6} />
              <ellipse cx="615" cy="710" rx="50" ry="30" fill="#f59e0b" opacity={0.65} />
              <ellipse cx="640" cy="740" rx="35" ry="18" fill="#fbbf24" opacity={0.45} />

              {/* Mesopotamia Valley between Rivers */}
              <path d="M 530 555 Q 570 575 610 595 M 545 550 Q 585 570 625 590" stroke="#0284c7" strokeWidth={2} fill="none" />

              {/* Horn of Africa & Southern Lands */}
              <path
                d="M 450 755 Q 500 755 540 770 Q 560 810 530 840 Q 480 855 435 830 Z"
                fill="#15803d"
                stroke="#166534"
                strokeWidth={1.5}
                opacity={0.85}
              />
            </g>

            {/* Realistic Swirling Atmospheric Cloud Bands (Volumetric & Soft) */}
            <g opacity={0.72} fill="none" stroke="#ffffff" strokeLinecap="round">
              {/* High Latitude Cirrus Streamers */}
              <path d="M 220 540 Q 360 510 520 535 Q 680 560 840 530" strokeWidth={7} opacity={0.45} />
              <path d="M 260 550 Q 400 525 560 545 Q 720 570 870 540" strokeWidth={4} opacity={0.35} />

              {/* Mid-Latitude Cumulus Bands */}
              <path d="M 310 610 Q 440 580 580 600 Q 720 625 860 595" strokeWidth={8} opacity={0.5} />
              <path d="M 360 675 Q 490 640 630 655 Q 760 680 890 650" strokeWidth={6} opacity={0.4} />

              {/* Tropical Convergence Spiral */}
              <path d="M 680 730 A 40 40 0 0 1 730 760 A 25 25 0 0 1 705 780" strokeWidth={7} opacity={0.5} />
              <path d="M 700 720 A 55 55 0 0 1 755 755" strokeWidth={4} opacity={0.35} />
            </g>

            {/* Radiant Golden Sunrise Light washed across the Eastern Rim */}
            <rect
              x="-300"
              y="470"
              width="1680"
              height="900"
              fill={`url(#sunrise-glow-${uid})`}
            />
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.95: Majestic Foreground Mountain Ridge for Ibrahim     */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.95)}>
          {/* Rugged Ancient Sandstone Mountain Promontory (Organic Downward Slope) */}
          <path
            d="M -60 690 Q 80 670 190 710 Q 280 745 350 820 Q 410 890 440 1080 L -60 1080 Z"
            fill={`url(#crag-stone-${uid})`}
            stroke="#572007"
            strokeWidth={3}
          />
          {/* Golden Starlight / Sunrise Edge Rim on the Mountain Peak */}
          <path
            d="M -60 690 Q 80 670 190 710 Q 280 745 350 820 Q 410 890 440 1080"
            fill="none"
            stroke="#fbbf24"
            strokeWidth={3.5}
            opacity={0.85}
          />

          {/* Layered Crags & Weathered Rock Formations */}
          <path d="M 20 730 L 110 770 M 130 735 L 220 780 M 240 765 L 320 830" stroke="#78350f" strokeWidth={2.5} />
          <ellipse cx="90" cy="740" rx="18" ry="7" fill="#1c0a03" />
          <ellipse cx="210" cy="770" rx="22" ry="8" fill="#1c0a03" />
        </g>
      </>
    );
  }

  return null;
};

CosmicSunriseSet.displayName = "CosmicSunriseSet";
(CosmicSunriseSet as SceneSetComponent).hasForeground = false;
