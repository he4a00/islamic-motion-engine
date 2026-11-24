import React, { useId } from "react";
import type { SceneSetProps } from "./types";

// Fixed celestial star field in the highest heaven
const HEAVENLY_STARS = [
  { x: 180, y: 140, r: 2.4, p: 0.1, glint: true },
  { x: 260, y: 220, r: 1.8, p: 1.2, glint: false },
  { x: 340, y: 110, r: 2.8, p: 2.4, glint: true },
  { x: 420, y: 190, r: 1.6, p: 0.8, glint: false },
  { x: 500, y: 130, r: 3.2, p: 1.9, glint: true },
  { x: 580, y: 210, r: 2.2, p: 2.7, glint: false },
  { x: 660, y: 120, r: 3.0, p: 0.5, glint: true },
  { x: 740, y: 180, r: 1.9, p: 1.6, glint: false },
  { x: 820, y: 100, r: 2.6, p: 2.1, glint: true },
  { x: 900, y: 230, r: 2.0, p: 0.9, glint: false },
  { x: 210, y: 310, r: 1.8, p: 1.4, glint: false },
  { x: 310, y: 270, r: 2.2, p: 2.0, glint: false },
  { x: 470, y: 290, r: 2.5, p: 0.3, glint: true },
  { x: 620, y: 260, r: 2.1, p: 1.7, glint: false },
  { x: 780, y: 320, r: 2.7, p: 2.8, glint: true },
  { x: 880, y: 280, r: 1.7, p: 0.7, glint: false },
  { x: 150, y: 440, r: 2.0, p: 1.1, glint: false },
  { x: 280, y: 400, r: 2.4, p: 2.3, glint: true },
  { x: 800, y: 420, r: 2.2, p: 1.5, glint: false },
  { x: 930, y: 390, r: 2.6, p: 0.4, glint: true },
  { x: 390, y: 370, r: 1.9, p: 1.8, glint: false },
  { x: 690, y: 380, r: 2.3, p: 2.2, glint: false },
];

export const CelestialSet: React.FC<SceneSetProps> = ({
  world,
  now,
  layer,
}) => {
  const uid = useId().replace(/:/g, "");
  const glow = Math.min(1, Math.max(0, world.glow));
  const lightPulse = 0.94 + Math.sin(now * 2.2) * 0.06;
  const cloudSway = Math.sin(now * 0.8) * 12;

  return (
    <>
      <defs>
        {/* Infinite Cosmic Heaven Gradient */}
        <linearGradient id={`cosmos-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020617" />
          <stop offset="30%" stopColor="#0b132b" />
          <stop offset="65%" stopColor="#1e1b4b" />
          <stop offset="85%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#4338ca" />
        </linearGradient>

        {/* Sublime Divine Golden Downward Beams (نور السموات والأرض) */}
        <linearGradient id={`celestial-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.75 * glow} />
          <stop offset="40%" stopColor="#fde047" stopOpacity={0.35 * glow} />
          <stop offset="80%" stopColor="#eab308" stopOpacity={0.15 * glow} />
          <stop offset="100%" stopColor="#ca8a04" stopOpacity={0} />
        </linearGradient>

        {/* Luminous Pearl & Gold Arch Frame Gradient */}
        <linearGradient id={`pearl-arch-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#fefce8" />
          <stop offset="80%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#d4af37" />
        </linearGradient>

        {/* Pure Gold Molding / Frieze Gradient */}
        <linearGradient id={`celestial-gold-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="25%" stopColor="#f59e0b" />
          <stop offset="50%" stopColor="#fef08a" />
          <stop offset="75%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>

        {/* Upper Plinth Translucent Pearl-Alabaster Marble */}
        <linearGradient id={`pearl-plinth-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#fefdf7" />
          <stop offset="100%" stopColor="#f5efe6" />
        </linearGradient>

        {/* Lower Terrace Polished Crystal Marble */}
        <linearGradient id={`crystal-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf9f4" />
          <stop offset="40%" stopColor="#f3ebe0" />
          <stop offset="100%" stopColor="#e5d9c7" />
        </linearGradient>

        {/* Lapis Lazuli Gem Gradient for the Central Star Medallion */}
        <radialGradient id={`lapis-gem-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="85%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#082f49" />
        </radialGradient>

        {/* Light Sheen Reflection on Floor */}
        <linearGradient id={`floor-sheen-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.55 * glow} />
          <stop offset="35%" stopColor="#fde047" stopOpacity={0.25 * glow} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0.05} />
        </linearGradient>

        {/* Floating Heavenly Cloud Gradient */}
        <linearGradient id={`heaven-cloud-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#312e81" stopOpacity="0.4" />
          <stop offset="40%" stopColor="#e0e7ff" stopOpacity="0.8" />
          <stop offset="80%" stopColor="#fef9c3" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
        </linearGradient>

        {/* Soft Starburst Filter */}
        <filter id={`star-glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" />
        </filter>
      </defs>

      {/* =========================================================================
          Layer 0.15: Deep Cosmic Heavens & Divine Light Cascades
          ========================================================================= */}
      <g transform={layer(0.15)}>
        {/* Infinite Sky Canvas */}
        <rect x="-100" y="-100" width="1280" height="1050" fill={`url(#cosmos-sky-${uid})`} />

        {/* Distant Radiant Cosmic Nebulae / Glow of the Highest Heaven */}
        <ellipse cx="540" cy="180" rx="420" ry="240" fill="#4338ca" opacity={0.35 + 0.15 * glow} />
        <ellipse cx="540" cy="120" rx="300" ry="160" fill="#fde047" opacity={0.22 * glow * lightPulse} />
        <ellipse cx="540" cy="80" rx="180" ry="90" fill="#ffffff" opacity={0.3 * glow * lightPulse} />

        {/* Golden Downward Beams of Divine Radiance */}
        <polygon points="460,-80 620,-80 840,840 240,840" fill={`url(#celestial-beam-${uid})`} opacity={0.75} />
        <polygon points="500,-80 580,-80 720,840 360,840" fill={`url(#celestial-beam-${uid})`} opacity={0.9} />
        <polygon points="340,-80 420,-80 560,840 120,840" fill={`url(#celestial-beam-${uid})`} opacity={0.4} />
        <polygon points="660,-80 740,-80 960,840 520,840" fill={`url(#celestial-beam-${uid})`} opacity={0.4} />

        {/* Heavenly Stars Field & Golden Cross Glints */}
        {HEAVENLY_STARS.map((st, i) => {
          const twinkle = 0.75 + Math.sin(now * 3.5 + st.p * 6) * 0.25;
          return (
            <g key={i} transform={`translate(${st.x} ${st.y}) scale(${twinkle})`}>
              <circle r={st.r} fill="#ffffff" opacity={0.9} />
              {st.glint && (
                <g stroke="#fef08a" strokeWidth={1.2} opacity={0.85}>
                  <line x1={-st.r * 3.5} y1={0} x2={st.r * 3.5} y2={0} />
                  <line x1={0} y1={-st.r * 3.5} x2={0} y2={st.r * 3.5} />
                </g>
              )}
            </g>
          );
        })}

        {/* Celestial Crescent of Light in the Upper Expanse */}
        <g transform="translate(760 170) scale(0.9)">
          <circle cx="0" cy="0" r="32" fill="#fef08a" filter={`url(#star-glow-${uid})`} opacity={0.95} />
          <circle cx="10" cy="-8" r="28" fill="#0b132b" />
          <circle cx="0" cy="0" r="38" fill="none" stroke="#fde047" strokeWidth={1.5} opacity={0.4} />
        </g>
      </g>

      {/* =========================================================================
          Layer 0.45: Celestial Architecture of Jannah (Pearl Columns & Light Arches)
          ========================================================================= */}
      <g transform={layer(0.45)}>
        {/* Soft, illuminated clouds drifting beneath the arch */}
        <g transform={`translate(${cloudSway} 0)`} opacity={0.85}>
          {/* Billowing cloud bank along the heavenly horizon */}
          <path
            d={`M -60 760
               Q 60 700 180 740
               Q 300 680 440 720
               Q 540 670 660 710
               Q 800 680 920 730
               Q 1040 690 1140 760
               L 1140 850 L -60 850 Z`}
            fill={`url(#heaven-cloud-${uid})`}
          />
          {/* Secondary higher cloud puffs with golden rims */}
          <ellipse cx="280" cy="710" rx="90" ry="45" fill="#fef9c3" opacity={0.4} />
          <ellipse cx="540" cy="690" rx="110" ry="50" fill="#ffffff" opacity={0.5} />
          <ellipse cx="800" cy="710" rx="95" ry="46" fill="#fef9c3" opacity={0.4} />
        </g>

        {/* Grand Celestial Pointed Arch of Translucent Pearl & Gold Tracery */}
        <g>
          {/* Main Vault Outline opening to the Cosmos */}
          <path
            d="M 280 820 L 280 440 Q 280 180 540 70 Q 800 180 800 440 L 800 820"
            fill="none"
            stroke={`url(#pearl-arch-${uid})`}
            strokeWidth={18}
            strokeLinecap="round"
          />
          {/* Pure Gold Inner Rim */}
          <path
            d="M 292 820 L 292 440 Q 292 195 540 90 Q 788 195 788 440 L 788 820"
            fill="none"
            stroke={`url(#celestial-gold-${uid})`}
            strokeWidth={4.5}
          />
          {/* Outer Filigree Ring */}
          <path
            d="M 268 820 L 268 440 Q 268 165 540 50 Q 812 165 812 440 L 812 820"
            fill="none"
            stroke="#fde047"
            strokeWidth={2}
            strokeDasharray="6 6"
            opacity={0.65}
          />

          {/* Golden Islamic 8-Point Star Apex Keystone at the Top of the Arch */}
          <g transform="translate(540 68) scale(1.1)">
            <circle r={22} fill={`url(#celestial-gold-${uid})`} stroke="#ffffff" strokeWidth={2} />
            <rect x="-10" y="-10" width="20" height="20" fill="#ffffff" transform="rotate(45)" />
            <rect x="-10" y="-10" width="20" height="20" fill={`url(#celestial-gold-${uid})`} />
            <circle r={4} fill="#ffffff" />
          </g>

          {/* Left Celestial Crystalline Pillar (x: 140) */}
          <g transform="translate(140 0)">
            {/* Pillar Shaft: Fluted Pearl & Gold */}
            <rect x="-18" y="320" width="36" height="500" fill="#ffffff" stroke="#d4af37" strokeWidth={2} />
            <line x1="-8" y1="320" x2="-8" y2="820" stroke="#fef08a" strokeWidth={2} />
            <line x1="8" y1="320" x2="8" y2="820" stroke="#fef08a" strokeWidth={2} />
            {/* Ornate Golden Capital (تاج العمود السماوي) */}
            <path
              d="M -28 320 L 28 320 L 36 280 L -36 280 Z"
              fill={`url(#celestial-gold-${uid})`}
              stroke="#78350f"
              strokeWidth={2}
            />
            <rect x="-38" y="270" width="76" height="12" fill="#ffffff" stroke="#d4af37" strokeWidth={2} />
            {/* Pillar Base */}
            <rect x="-26" y="800" width="52" height="20" fill={`url(#celestial-gold-${uid})`} stroke="#78350f" strokeWidth={2} />
          </g>

          {/* Right Celestial Crystalline Pillar (x: 940) */}
          <g transform="translate(940 0)">
            <rect x="-18" y="320" width="36" height="500" fill="#ffffff" stroke="#d4af37" strokeWidth={2} />
            <line x1="-8" y1="320" x2="-8" y2="820" stroke="#fef08a" strokeWidth={2} />
            <line x1="8" y1="320" x2="8" y2="820" stroke="#fef08a" strokeWidth={2} />
            <path
              d="M -28 320 L 28 320 L 36 280 L -36 280 Z"
              fill={`url(#celestial-gold-${uid})`}
              stroke="#78350f"
              strokeWidth={2}
            />
            <rect x="-38" y="270" width="76" height="12" fill="#ffffff" stroke="#d4af37" strokeWidth={2} />
            <rect x="-26" y="800" width="52" height="20" fill={`url(#celestial-gold-${uid})`} stroke="#78350f" strokeWidth={2} />
          </g>
        </g>
      </g>

      {/* =========================================================================
          Layer 0.8: The Grand Heavenly Terrace (شرفة الملأ الأعلى المرصعة بالذهب واللؤلؤ)
          ========================================================================= */}
      <g transform={layer(0.8)}>
        {/* Billowing Heavenly Clouds flowing underneath the floating terrace */}
        <g opacity={0.92}>
          <path
            d={`M -50 820
               Q 80 800 220 818
               Q 360 802 500 816
               Q 640 800 780 816
               Q 920 802 1060 818
               Q 1120 810 1150 822
               L 1150 850 L -50 850 Z`}
            fill="#ffffff"
            filter={`url(#star-glow-${uid})`}
          />
        </g>

        {/* 1. Upper Stepped Plinth (y: 818 to 865) - Polished Alabaster Pearl */}
        <rect x={-50} y={818} width={1180} height={47} fill={`url(#pearl-plinth-${uid})`} stroke="#d4af37" strokeWidth={2} />

        {/* Upper Carved Gold Frieze along top edge (y: 818 to 828) */}
        <rect x={-50} y={818} width={1180} height={11} fill={`url(#celestial-gold-${uid})`} stroke="#78350f" strokeWidth={1.5} />
        {/* Repeating Islamic 8-point gold star medallions across the plinth frieze */}
        {Array.from({ length: 27 }, (_, idx) => {
          const sx = -22 + idx * 45;
          return (
            <g key={idx} transform={`translate(${sx} 823.5) scale(0.65)`}>
              <rect x="-4" y="-4" width="8" height="8" fill="#fef08a" transform="rotate(45)" />
              <rect x="-4" y="-4" width="8" height="8" fill="#f59e0b" />
              <circle cx="0" cy="0" r="1.5" fill="#ffffff" />
            </g>
          );
        })}

        {/* Delicate Diamond Inlay on the Upper Terrace */}
        {Array.from({ length: 15 }, (_, idx) => {
          const px = -20 + idx * 80;
          return (
            <polygon
              key={idx}
              points={`${px},845 ${px + 40},832 ${px + 80},845 ${px + 40},858`}
              fill="none"
              stroke="#eab308"
              strokeWidth={1.2}
              opacity={0.5}
            />
          );
        })}

        {/* Back Row Celestial Prayer Runner (Under back row of angels at y: 855) */}
        <g transform="translate(0 842)">
          {/* Deep Celestial Midnight Lapis Runner */}
          <rect x={-50} y={0} width={1180} height={21} fill="#0f2937" opacity={0.94} />
          {/* Pure Gold Trim Borders */}
          <line x1={-50} y1={0} x2={1130} y2={0} stroke="#f59e0b" strokeWidth={2.4} />
          <line x1={-50} y1={21} x2={1130} y2={21} stroke="#f59e0b" strokeWidth={2.4} />
          <line x1={-50} y1={2.5} x2={1130} y2={2.5} stroke="#fef08a" strokeWidth={1} strokeDasharray="4 3" />
          <line x1={-50} y1={18.5} x2={1130} y2={18.5} stroke="#fef08a" strokeWidth={1} strokeDasharray="4 3" />
          {/* Back row angel stations with golden Mihrab rosettes */}
          {[110, 250, 690].map((ax) => (
            <g key={ax} transform={`translate(${ax} 10.5)`}>
              <ellipse cx="0" cy="0" rx="38" ry="8.5" fill="#164e63" stroke="#fde047" strokeWidth={1.4} opacity={0.85} />
              <circle cx="0" cy="0" r="3.2" fill="#fef08a" />
            </g>
          ))}
        </g>

        {/* 3D Beveled Terrace Plinth Step & Gleaming Gold Bullnose Rim (y: 865) */}
        <rect x={-50} y={865} width={1180} height={9} fill="#1e1b4b" opacity={0.35} />
        <line x1={-50} y1={865} x2={1130} y2={865} stroke="#fef08a" strokeWidth={3} />

        {/* 2. Lower Terrace Crystal Pavement / Nave (y: 874 to 1020) */}
        <rect x={-50} y={874} width={1180} height={150} fill={`url(#crystal-floor-${uid})`} stroke="#d4af37" strokeWidth={2} />

        {/* Polished Marble Flagstone Perspective Inlay */}
        {[898, 934, 974].map((py) => (
          <line key={py} x1={-50} y1={py} x2={1130} y2={py} stroke="#d4af37" strokeWidth={1.4} opacity={0.45} />
        ))}
        {[-15, 145, 305, 465, 625, 785, 945, 1105].map((lx) => (
          <line key={lx} x1={lx - 35} y1={874} x2={lx + 35} y2={1020} stroke="#d4af37" strokeWidth={1.4} opacity={0.38} />
        ))}

        {/* Front Row Celestial Royal Runner (Under front row of angels at y: 915) */}
        <g transform="translate(0 902)">
          {/* Base: Deep Royal Midnight Lapis */}
          <rect x={-50} y={0} width={1180} height={38} fill="#0c2331" opacity={0.96} stroke="#000000" strokeWidth={1.6} />
          {/* Rich Gold Trim Borders */}
          <line x1={-50} y1={0} x2={1130} y2={0} stroke="#f59e0b" strokeWidth={3.5} />
          <line x1={-50} y1={38} x2={1130} y2={38} stroke="#f59e0b" strokeWidth={3.5} />
          <line x1={-50} y1={3.5} x2={1130} y2={3.5} stroke="#fef08a" strokeWidth={1.5} strokeDasharray="5 3" />
          <line x1={-50} y1={34.5} x2={1130} y2={34.5} stroke="#fef08a" strokeWidth={1.5} strokeDasharray="5 3" />

          {/* Pure Gold Fringes along front edge */}
          {Array.from({ length: 72 }, (_, fi) => {
            const fx = -46 + fi * 16.5;
            return (
              <line
                key={fi}
                x1={fx}
                y1={38}
                x2={fx + (fi % 2 === 0 ? 3 : -3)}
                y2={44}
                stroke="#fde047"
                strokeWidth={1.6}
                opacity={0.85}
              />
            );
          })}

          {/* Front row angel prayer stations with golden Mihrab arch inlays */}
          {[175, 320, 630].map((ax) => (
            <g key={ax} transform={`translate(${ax} 19)`}>
              <path
                d="M -56 15 L -56 -4 Q 0 -24 56 -4 L 56 15 Z"
                fill="#155e75"
                stroke="#fde047"
                strokeWidth={2.2}
                opacity={0.9}
              />
              <path
                d="M -44 15 L -44 0 Q 0 -15 44 0 L 44 15 Z"
                fill="none"
                stroke="#fef08a"
                strokeWidth={1.3}
                strokeDasharray="3 3"
                opacity={0.75}
              />
              <circle cx="0" cy="-3" r="3.8" fill="#fef08a" />
            </g>
          ))}
        </g>

        {/* 3. The Grand Imperial Islamic Star Medallion beneath Adam (x: 480, y: 892) */}
        <g transform="translate(480 892)">
          {/* Outer Golden Circumference Ring */}
          <circle r={66} fill="none" stroke={`url(#celestial-gold-${uid})`} strokeWidth={3.8} />
          <circle r={58} fill="none" stroke="#eab308" strokeWidth={1.6} strokeDasharray="4 3" opacity={0.85} />

          {/* Inlaid Radiant Star Geometry: Overlapping gold squares rotated 45 deg */}
          <g stroke="#d97706" strokeWidth={2}>
            <rect x="-40" y="-40" width="80" height="80" fill="#facc15" opacity={0.9} />
            <rect x="-40" y="-40" width="80" height="80" fill="#f59e0b" opacity={0.9} transform="rotate(45)" />
          </g>

          {/* Deep Lapis Lazuli Sapphire Core */}
          <circle r={34} fill={`url(#lapis-gem-${uid})`} stroke="#fef08a" strokeWidth={2.6} />

          {/* Inner 8-point ivory pearl star */}
          <g fill="#fefae0" stroke="#b45309" strokeWidth={1.3}>
            <polygon points="0,-25 7,-7 25,0 7,7 0,25 -7,7 -25,0 -7,-7" />
            <polygon points="0,-25 7,-7 25,0 7,7 0,25 -7,7 -25,0 -7,-7" transform="rotate(45)" fill="#ffffff" />
          </g>

          {/* Golden Central Boss with White Diamond Core */}
          <circle r={7.5} fill="#f59e0b" stroke="#78350f" strokeWidth={1.5} />
          <circle r={3.8} fill="#ffffff" />

          {/* Radiating Inlaid Gold Strapwork spreading outwards horizontally under angel rows */}
          <line x1={-66} y1={0} x2={-170} y2={0} stroke="#eab308" strokeWidth={2.6} opacity={0.75} />
          <line x1={66} y1={0} x2={170} y2={0} stroke="#eab308" strokeWidth={2.6} opacity={0.75} />
          <circle cx={-170} cy={0} r={5.5} fill="#fef08a" stroke="#d97706" strokeWidth={1.6} />
          <circle cx={170} cy={0} r={5.5} fill="#fef08a" stroke="#d97706" strokeWidth={1.6} />
        </g>

        {/* 4. Divine Golden Light Reflection Sheen cascading down onto the crystal floor */}
        <polygon
          points="220,818 740,818 980,1020 -20,1020"
          fill={`url(#floor-sheen-${uid})`}
          pointerEvents="none"
          opacity={0.7}
        />
      </g>
    </>
  );
};
