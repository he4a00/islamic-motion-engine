import React from "react";
import type { SceneSetProps } from "./types";
import { clamp01 } from "../../engine/theme";

export const PharaohCourtSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  // Environmental & miraculous dynamics
  const flamePulse = 0.88 + Math.sin(now * 4.2) * 0.12;
  const flameSway = Math.sin(now * 3.5) * 6;
  const smokeDrift = (now * 14) % 400;

  // Miracle 1: The Great Serpent (Beat 10 — 26:32: فَأَلْقَىٰ عَصَاهُ فَإِذَا هِيَ ثُعْبَانٌ مُّبِينٌ)
  // Verse 26:32 is from 60.6s to 66.0s
  const serpentActive = now >= 60.6 && now < 66.8;
  const serpentProgress = clamp01((now - 60.6) / 1.2);
  const serpentSway1 = Math.sin(now * 5.2) * 16;
  const serpentSway2 = Math.cos(now * 4.8) * 14;
  const serpentSway3 = Math.sin(now * 6.0 + 1.2) * 12;

  // Miracle 2: The Radiant Luminous Hand (Beat 11 — 26:33: وَنَزَعَ يَدَهُ فَإِذَا هِيَ بَيْضَاءُ لِلنَّاظِرِينَ)
  // Verse 26:33 is from 66.0s to 71.8s
  const handActive = now >= 66.0 && now < 72.4;
  const handProgress = clamp01((now - 66.0) / 0.9);
  const handPulse = 0.9 + Math.sin(now * 6.5) * 0.1;

  // =========================================================================
  // BACKGROUND PASS: Pylon, Celestial Ceiling, Hypostyle Pillars, Throne Dais
  // =========================================================================
  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Deep Astronomical Star Ceiling */}
          <linearGradient id={`ceiling-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#080c16" />
            <stop offset="45%" stopColor="#0f192b" />
            <stop offset="85%" stopColor="#1a273e" />
            <stop offset="100%" stopColor="#253550" />
          </linearGradient>

          {/* Distant Nile Desert Sunlit Horizon through Pylon */}
          <linearGradient id={`desert-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="35%" stopColor="#4a6b82" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          {/* Egyptian Polished Sandstone Wall Masonry */}
          <linearGradient id={`masonry-wall-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5c3e28" />
            <stop offset="40%" stopColor="#432a18" />
            <stop offset="80%" stopColor="#2c1a0e" />
            <stop offset="100%" stopColor="#190d06" />
          </linearGradient>

          {/* Colossal Papyrus-Bundle Column Gradient */}
          <linearGradient id={`column-stone-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6b4a31" />
            <stop offset="25%" stopColor="#9a6e49" />
            <stop offset="55%" stopColor="#7a5539" />
            <stop offset="85%" stopColor="#462e1d" />
            <stop offset="100%" stopColor="#291a0e" />
          </linearGradient>

          {/* Royal Lotus Capital Polychrome Rings */}
          <linearGradient id={`capital-gold-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          <linearGradient id={`capital-turquoise-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0c4a6e" />
          </linearGradient>

          {/* Gilded Imperial Dais & Lion Throne */}
          <linearGradient id={`throne-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          {/* Polished Granite Dais Steps */}
          <linearGradient id={`dais-granite-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a251b" />
            <stop offset="50%" stopColor="#361a12" />
            <stop offset="100%" stopColor="#1e0c07" />
          </linearGradient>

          {/* Bronze Fire Brazier Glow */}
          <radialGradient id={`brazier-fire-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="40%" stopColor="#f97316" />
            <stop offset="80%" stopColor="#dc2626" />
            <stop offset="100%" stopColor="#7f1d1d" stopOpacity={0} />
          </radialGradient>

          <radialGradient id={`brazier-ambient-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
            <stop offset="50%" stopColor="#ea580c" stopOpacity={0.18} />
            <stop offset="100%" stopColor="#ea580c" stopOpacity={0} />
          </radialGradient>

          {/* Polished Limestone Palace Floor */}
          <linearGradient id={`court-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#543c2b" />
            <stop offset="25%" stopColor="#432e20" />
            <stop offset="65%" stopColor="#2c1d13" />
            <stop offset="100%" stopColor="#150c07" />
          </linearGradient>

          {/* Soft Blur Filter for Fire Glow */}
          <filter id={`fire-glow-filter-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        {/* ===================================================================== */}
        {/* Layer 0.08: DEEP ASTRONOMICAL CEILING & REAR PYLON HORIZON            */}
        {/* ===================================================================== */}
        <g transform={layer(0.08)}>
          {/* Deep Temple Wall & Celestial Astronomical Ceiling */}
          <rect x={-120} y={-80} width={1320} height={1120} fill={`url(#masonry-wall-${uid})`} />

          {/* Astronomical Starry Ceiling (Top band y: -80 to 220) */}
          <path
            d="M -120 -80 L 1200 -80 L 1200 240 C 900 250 180 250 -120 240 Z"
            fill={`url(#ceiling-sky-${uid})`}
          />

          {/* Golden 5-Pointed Egyptian Stars scattered on ceiling */}
          {[
            { sx: 60, sy: 20 }, { sx: 180, sy: 65 }, { sx: 310, sy: 35 },
            { sx: 460, sy: 75 }, { sx: 620, sy: 40 }, { sx: 780, sy: 80 },
            { sx: 920, sy: 30 }, { sx: 1040, sy: 70 }, { sx: 140, sy: 130 },
            { sx: 280, sy: 165 }, { sx: 520, sy: 145 }, { sx: 710, sy: 160 },
            { sx: 870, sy: 135 }, { sx: 1010, sy: 170 },
          ].map((st, sIdx) => (
            <polygon
              key={`star-${sIdx}`}
              points={`${st.sx},${st.sy - 5} ${st.sx + 1.5},${st.sy - 1.5} ${st.sx + 5},${st.sy - 1.5} ${st.sx + 2.5},${st.sy + 1.5} ${st.sx + 3.5},${st.sy + 5} ${st.sx},${st.sy + 2.5} ${st.sx - 3.5},${st.sy + 5} ${st.sx - 2.5},${st.sy + 1.5} ${st.sx - 5},${st.sy - 1.5} ${st.sx - 1.5},${st.sy - 1.5}`}
              fill="#fef08a"
              opacity={0.75 + Math.sin(now * 2 + sIdx) * 0.2}
            />
          ))}

          {/* Golden Winged Solar Disc of Horus centered above portal */}
          <g transform="translate(540, 240)">
            {/* Sun Disc */}
            <circle cx="0" cy="0" r="16" fill="#fbbf24" stroke="#d97706" strokeWidth={2} />
            {/* Left Outstretched Falcon Wing */}
            <path
              d="M -16 -4 C -60 -18 -120 -15 -180 -2 C -140 10 -80 14 -16 6 Z"
              fill="#d97706"
              stroke="#92400e"
              strokeWidth={1.5}
            />
            {/* Right Outstretched Falcon Wing */}
            <path
              d="M 16 -4 C 60 -18 120 -15 180 -2 C 140 10 80 14 16 6 Z"
              fill="#d97706"
              stroke="#92400e"
              strokeWidth={1.5}
            />
            {/* Uraeus Cobras coiled beside disc */}
            <path d="M -12 6 C -18 14 -8 24 -14 30" stroke="#fbbf24" strokeWidth={2} fill="none" />
            <path d="M 12 6 C 18 14 8 24 14 30" stroke="#fbbf24" strokeWidth={2} fill="none" />
          </g>

          {/* Monumental Rear Pylon Archway (x: 370 to 710, y: 260 to 700) */}
          <g>
            {/* Distant Nile Desert Sky View through Portal */}
            <rect x="375" y="260" width="330" height="440" fill={`url(#desert-sky-${uid})`} />

            {/* Distant Golden Desert Dunes and Nile Oasis visible through archway */}
            <path
              d="M 375 580 C 440 550 510 570 590 545 C 640 530 680 540 705 550 L 705 700 L 375 700 Z"
              fill="#c28540"
              opacity={0.88}
            />
            <path
              d="M 375 615 C 460 590 540 620 620 595 C 670 580 705 590 705 600 L 705 700 L 375 700 Z"
              fill="#9a6225"
            />

            {/* Distant Palm Silhouettes along the Nile bank */}
            {[420, 480, 630, 670].map((px, pIdx) => (
              <g key={`dpalm-${pIdx}`} transform={`translate(${px}, 555)`}>
                <line x1="0" y1="0" x2="1" y2="28" stroke="#3d210c" strokeWidth={2} />
                <path d="M 0 0 Q -10 -6 -16 -2" stroke="#2a1607" strokeWidth={1.5} fill="none" />
                <path d="M 0 0 Q 10 -6 16 -2" stroke="#2a1607" strokeWidth={1.5} fill="none" />
                <path d="M 0 0 Q 0 -10 -4 -14" stroke="#2a1607" strokeWidth={1.5} fill="none" />
                <path d="M 0 0 Q 6 -10 10 -12" stroke="#2a1607" strokeWidth={1.5} fill="none" />
              </g>
            ))}

            {/* Pylon Stone Jambs and Heavy Torus Molding */}
            {/* Left Jamb */}
            <polygon
              points="340,240 375,260 375,700 325,700"
              fill="#3a2213"
              stroke="#1b0e06"
              strokeWidth={2.5}
            />
            {/* Right Jamb */}
            <polygon
              points="740,240 705,260 705,700 755,700"
              fill="#3a2213"
              stroke="#1b0e06"
              strokeWidth={2.5}
            />
            {/* Pylon Lintel Beam */}
            <polygon
              points="320,225 760,225 745,260 335,260"
              fill="#52321c"
              stroke="#1b0e06"
              strokeWidth={2.8}
            />
          </g>
        </g>

        {/* ===================================================================== */}
        {/* Layer 0.25: COLOSSAL PAPYRUS & LOTUS HYPOSTYLE COLUMNS & HIEROGLYPHS   */}
        {/* Receding in steep one-point perspective to establish majestic depth   */}
        {/* ===================================================================== */}
        <g transform={layer(0.25)}>
          {/* Faint Carved Relief Hieroglyphic Registers on Rear Masonry Walls */}
          {[310, 390, 470, 550, 630].map((hy, hIdx) => (
            <g key={`hregister-${hIdx}`} stroke="#1a0e06" strokeWidth={1.4} opacity={0.35} fill="none">
              {/* Register baseline */}
              <line x1="-120" y1={hy} x2="330" y2={hy} />
              <line x1="750" y1={hy} x2="1200" y2={hy} />

              {/* Stylized hieroglyphic symbols: Ankhs, cartouches, eyes, lotus */}
              {[-60, 40, 140, 240, 810, 910, 1010, 1110].map((hx, sIdx) => (
                <g key={`hglyph-${sIdx}`} transform={`translate(${hx}, ${hy - 25}) scale(0.65)`}>
                  {sIdx % 3 === 0 && (
                    /* Ankh symbol */
                    <>
                      <circle cx="0" cy="10" r="8" />
                      <line x1="0" y1="18" x2="0" y2="36" />
                      <line x1="-10" y1="22" x2="10" y2="22" />
                    </>
                  )}
                  {sIdx % 3 === 1 && (
                    /* Eye of Horus */
                    <>
                      <path d="M -14 16 Q 0 8 14 16 Q 0 24 -14 16 Z" />
                      <circle cx="0" cy="16" r="3.5" fill="#1a0e06" />
                      <path d="M 0 24 L 0 32" />
                      <path d="M 6 22 Q 12 28 8 36" />
                    </>
                  )}
                  {sIdx % 3 === 2 && (
                    /* Royal Cartouche oval */
                    <>
                      <rect x="-12" y="4" width="24" height="32" rx="10" />
                      <line x1="-14" y1="38" x2="14" y2="38" strokeWidth={2} />
                      <circle cx="0" cy="14" r="3" />
                      <line x1="-6" y1="24" x2="6" y2="24" />
                    </>
                  )}
                </g>
              ))}
            </g>
          ))}

          {/* --- Colossal Left Hypostyle Columns (Receding from x: 260 to x: 60) --- */}
          {/* Column Far-Left 1 (Deepest) */}
          <g transform="translate(250, 160)">
            {/* Column Shaft */}
            <rect x="-24" y="80" width="48" height="480" fill={`url(#column-stone-${uid})`} stroke="#140803" strokeWidth={2} />
            {/* Lotus Bud Capital */}
            <path d="M -32 80 C -36 50 36 50 32 80 Z" fill={`url(#capital-gold-${uid})`} stroke="#140803" strokeWidth={2} />
            {/* Polychrome Rings */}
            <rect x="-26" y="82" width="52" height="12" fill={`url(#capital-turquoise-${uid})`} />
            <rect x="-26" y="96" width="52" height="8" fill={`url(#capital-gold-${uid})`} />
            {/* Base Plinth */}
            <rect x="-30" y="555" width="60" height="18" fill="#382012" stroke="#140803" strokeWidth={2} />
          </g>

          {/* Column Far-Left 2 (Foreground Anchor) */}
          <g transform="translate(90, 110)">
            {/* Column Shaft */}
            <rect x="-38" y="100" width="76" height="545" fill={`url(#column-stone-${uid})`} stroke="#140803" strokeWidth={2.8} />
            {/* Flared Papyrus Capital */}
            <path d="M -54 100 C -60 45 60 45 54 100 Z" fill={`url(#capital-gold-${uid})`} stroke="#140803" strokeWidth={2.4} />
            {/* Polychrome Rings */}
            <rect x="-42" y="103" width="84" height="16" fill={`url(#capital-turquoise-${uid})`} />
            <rect x="-42" y="122" width="84" height="12" fill={`url(#capital-gold-${uid})`} />
            {/* Fluted Vertical Plant Grooves */}
            <line x1="-16" y1="134" x2="-16" y2="640" stroke="#1b0e06" strokeWidth={1.8} opacity={0.6} />
            <line x1="16" y1="134" x2="16" y2="640" stroke="#1b0e06" strokeWidth={1.8} opacity={0.6} />
            {/* Base Plinth */}
            <rect x="-48" y="640" width="96" height="24" fill="#382012" stroke="#140803" strokeWidth={2.5} />
          </g>

          {/* --- Colossal Right Hypostyle Columns (Receding from x: 820 to x: 1020) --- */}
          {/* Column Far-Right 1 (Deepest) */}
          <g transform="translate(830, 160)">
            <rect x="-24" y="80" width="48" height="480" fill={`url(#column-stone-${uid})`} stroke="#140803" strokeWidth={2} />
            <path d="M -32 80 C -36 50 36 50 32 80 Z" fill={`url(#capital-gold-${uid})`} stroke="#140803" strokeWidth={2} />
            <rect x="-26" y="82" width="52" height="12" fill={`url(#capital-turquoise-${uid})`} />
            <rect x="-26" y="96" width="52" height="8" fill={`url(#capital-gold-${uid})`} />
            <rect x="-30" y="555" width="60" height="18" fill="#382012" stroke="#140803" strokeWidth={2} />
          </g>

          {/* Column Far-Right 2 (Foreground Anchor) */}
          <g transform="translate(990, 110)">
            <rect x="-38" y="100" width="76" height="545" fill={`url(#column-stone-${uid})`} stroke="#140803" strokeWidth={2.8} />
            <path d="M -54 100 C -60 45 60 45 54 100 Z" fill={`url(#capital-gold-${uid})`} stroke="#140803" strokeWidth={2.4} />
            <rect x="-42" y="103" width="84" height="16" fill={`url(#capital-turquoise-${uid})`} />
            <rect x="-42" y="122" width="84" height="12" fill={`url(#capital-gold-${uid})`} />
            <line x1="-16" y1="134" x2="-16" y2="640" stroke="#1b0e06" strokeWidth={1.8} opacity={0.6} />
            <line x1="16" y1="134" x2="16" y2="640" stroke="#1b0e06" strokeWidth={1.8} opacity={0.6} />
            <rect x="-48" y="640" width="96" height="24" fill="#382012" stroke="#140803" strokeWidth={2.5} />
          </g>
        </g>

        {/* ===================================================================== */}
        {/* Layer 0.45: BRONZE FIRE BRAZIERS & DANCING TEMPLE TORCHES            */}
        {/* ===================================================================== */}
        <g transform={layer(0.45)}>
          {/* Left Bronze Brazier (x: 210, y: 640) */}
          <g transform="translate(200, 605)">
            {/* Ambient Warm Torch Halo */}
            <circle cx="0" cy="-25" r="140" fill={`url(#brazier-ambient-${uid})`} filter={`url(#fire-glow-filter-${uid})`} />
            {/* Pedestal Stand */}
            <polygon points="-8,70 8,70 4,20 -4,20" fill="#241309" stroke="#0a0502" strokeWidth={2} />
            <polygon points="-24,75 24,75 16,68 -16,68" fill="#3b2010" stroke="#0a0502" strokeWidth={1.8} />
            {/* Bronze Bowl */}
            <path d="M -30 20 C -26 40 26 40 30 20 Z" fill="#78350f" stroke="#0a0502" strokeWidth={2.2} />
            {/* Glowing Embers in Bowl */}
            <ellipse cx="0" cy="20" rx="26" ry="7" fill="#f97316" />
            {/* Flickering Tongues of Fire */}
            <path
              d={`M -20 20 C ${-15 + flameSway} 0 ${-5 - flameSway} -30 0 ${-48 * flamePulse} C ${8 + flameSway} -25 ${16 - flameSway} 5 20 20 Z`}
              fill={`url(#brazier-fire-${uid})`}
              opacity={0.92}
            />
            {/* Rising Temple Incense Smoke */}
            <path
              d={`M 0 -48 C ${-12 + flameSway} -90 ${16 - flameSway} -140 ${smokeDrift * 0.1} -190`}
              fill="none"
              stroke="#9a6e49"
              strokeWidth={2}
              opacity={0.32}
            />
          </g>

          {/* Right Bronze Brazier (x: 740, y: 605) */}
          <g transform="translate(735, 605)">
            <circle cx="0" cy="-25" r="140" fill={`url(#brazier-ambient-${uid})`} filter={`url(#fire-glow-filter-${uid})`} />
            <polygon points="-8,70 8,70 4,20 -4,20" fill="#241309" stroke="#0a0502" strokeWidth={2} />
            <polygon points="-24,75 24,75 16,68 -16,68" fill="#3b2010" stroke="#0a0502" strokeWidth={1.8} />
            <path d="M -30 20 C -26 40 26 40 30 20 Z" fill="#78350f" stroke="#0a0502" strokeWidth={2.2} />
            <ellipse cx="0" cy="20" rx="26" ry="7" fill="#f97316" />
            <path
              d={`M -20 20 C ${-15 - flameSway} 0 ${-5 + flameSway} -30 0 ${-46 * flamePulse} C ${8 - flameSway} -25 ${16 + flameSway} 5 20 20 Z`}
              fill={`url(#brazier-fire-${uid})`}
              opacity={0.92}
            />
            <path
              d={`M 0 -46 C ${14 - flameSway} -85 ${-10 + flameSway} -135 ${-smokeDrift * 0.1} -185`}
              fill="none"
              stroke="#9a6e49"
              strokeWidth={2}
              opacity={0.32}
            />
          </g>
        </g>

        {/* ===================================================================== */}
        {/* Layer 0.75: THE ELEVATED ROYAL DAIS & GILDED LION THRONE (كُرْسِيُّ الْمُلْكِ) */}
        {/* ===================================================================== */}
        <g transform={layer(0.75)}>
          {/* The Tiered Red Granite Dais Platform (Right side x: 740 to 1120) */}
          <g>
            {/* Step 3 (Bottom step y: 690 to 715) */}
            <polygon
              points="730,715 1130,715 1130,685 750,685"
              fill={`url(#dais-granite-${uid})`}
              stroke="#0f0603"
              strokeWidth={2.4}
            />
            {/* Step 2 (Middle step y: 660 to 685) */}
            <polygon
              points="755,685 1130,685 1130,655 780,655"
              fill="#3a1b12"
              stroke="#0f0603"
              strokeWidth={2.2}
            />
            {/* Step 1 (Top Dais Landing y: 625 to 655 where throne rests) */}
            <polygon
              points="785,655 1130,655 1130,620 815,620"
              fill="#52271a"
              stroke="#0f0603"
              strokeWidth={2.4}
            />

            {/* Gold Leaf Trim along Dais Step Edges */}
            <line x1="750" y1="685" x2="1130" y2="685" stroke="#fbbf24" strokeWidth={2.2} opacity={0.85} />
            <line x1="780" y1="655" x2="1130" y2="655" stroke="#fbbf24" strokeWidth={2.2} opacity={0.85} />
            <line x1="815" y1="620" x2="1130" y2="620" stroke="#f59e0b" strokeWidth={2.6} opacity={0.9} />
          </g>

          {/* Ceremonial Flanking Ostrich-Feather Fans (Standards of the Pharaoh) */}
          {/* Left Dais Standard Fan */}
          <g transform="translate(770, 420)">
            <line x1="0" y1="0" x2="0" y2="230" stroke="#fbbf24" strokeWidth={3.8} strokeLinecap="round" />
            <path
              d="M 0 0 C -40 -30 -30 -85 0 -105 C 30 -85 40 -30 0 0 Z"
              fill="#fef9c3"
              stroke="#d97706"
              strokeWidth={1.8}
            />
            {[-22, -11, 0, 11, 22].map((ang, aIdx) => (
              <line key={`lquill-${aIdx}`} x1="0" y1="-8" x2={ang * 1.1} y2="-90" stroke="#ca8a04" strokeWidth={1.3} />
            ))}
          </g>

          {/* Right Dais Standard Fan */}
          <g transform="translate(1015, 410)">
            <line x1="0" y1="0" x2="0" y2="240" stroke="#fbbf24" strokeWidth={4} strokeLinecap="round" />
            <path
              d="M 0 0 C -45 -35 -35 -90 0 -110 C 35 -90 45 -35 0 0 Z"
              fill="#fef9c3"
              stroke="#d97706"
              strokeWidth={2}
            />
            {[-25, -12, 0, 12, 25].map((ang, aIdx) => (
              <line key={`rquill-${aIdx}`} x1="0" y1="-10" x2={ang * 1.2} y2="-95" stroke="#ca8a04" strokeWidth={1.4} />
            ))}
          </g>

          {/* =================================================================== */}
          {/* MONUMENTAL GOLDEN IMPERIAL LION THRONE OF PHARAOH (كُرْسِيُّ الْمُلْكِ) */}
          {/* Masterpiece of ancient Egyptian royal furniture (Tutankhamun style) */}
          {/* =================================================================== */}
          <g transform="translate(880, 500)">
            {/* Monumental Cavetto Cornice surmounting the throne backrest (y: -125 to -90) */}
            <g transform="translate(0, -95)">
              {/* Fluted Cavetto Cornice Arch */}
              <polygon
                points="-78,0 78,0 68,24 -68,24"
                fill="#52271a"
                stroke="#78350f"
                strokeWidth={2.4}
              />
              <polygon
                points="-75,2 75,2 66,22 -66,22"
                fill={`url(#throne-gold-${uid})`}
              />
              {/* Frieze of 9 Gilded Uraei (Sacred Cobras crowned with solar discs) */}
              {[-60, -45, -30, -15, 0, 15, 30, 45, 60].map((ux, uIdx) => (
                <g key={`throne-uraeus-${uIdx}`} transform={`translate(${ux}, -4)`}>
                  {/* Solar disc on cobra head */}
                  <circle cx="0" cy="-10" r="3.2" fill="#ef4444" stroke="#fbbf24" strokeWidth={1} />
                  {/* Coiled cobra rearing */}
                  <path d="M -1 0 C -3 -4 3 -6 0 -9" stroke="#fbbf24" strokeWidth={2} fill="none" />
                </g>
              ))}

              {/* Winged Solar Disc of Horus spanning across upper cornice */}
              <g transform="translate(0, 12)">
                <circle cx="0" cy="0" r="10" fill="#fbbf24" stroke="#d97706" strokeWidth={1.8} />
                <circle cx="0" cy="0" r="6" fill="#f59e0b" />
                {/* Outspread Falcon Wings in Turquoise and Gold */}
                <path
                  d="M -10 -2 C -35 -10 -55 -6 -64 4 C -45 6 -28 4 -10 2 Z"
                  fill="#0284c7"
                  stroke="#78350f"
                  strokeWidth={1.4}
                />
                <path
                  d="M 10 -2 C 35 -10 55 -6 64 4 C 45 6 28 4 10 2 Z"
                  fill="#0284c7"
                  stroke="#78350f"
                  strokeWidth={1.4}
                />
                <path
                  d="M -10 2 C -30 2 -50 8 -58 14 C -40 12 -25 8 -10 4 Z"
                  fill="#fbbf24"
                  stroke="#78350f"
                  strokeWidth={1.2}
                />
                <path
                  d="M 10 2 C 30 2 50 8 58 14 C 40 12 25 8 10 4 Z"
                  fill="#fbbf24"
                  stroke="#78350f"
                  strokeWidth={1.2}
                />
              </g>
            </g>

            {/* High Gilded Backrest Structure (y: -75 to 45, width: 136px) */}
            <path
              d="M -66 45 L -66 -72 C -66 -85 66 -85 66 -72 L 66 45 Z"
              fill={`url(#throne-gold-${uid})`}
              stroke="#78350f"
              strokeWidth={3.5}
            />

            {/* Inlaid Framing Borders: Lapis Lazuli, Turquoise, Carnelian */}
            <path
              d="M -56 42 L -56 -62 C -56 -74 56 -74 56 -62 L 56 42"
              fill="none"
              stroke="#0284c7"
              strokeWidth={7}
            />
            <path
              d="M -48 42 L -48 -56 C -48 -66 48 -66 48 -56 L 48 42"
              fill="none"
              stroke="#dc2626"
              strokeWidth={4.5}
            />
            <path
              d="M -42 42 L -42 -50 C -42 -58 42 -58 42 -50 L 42 42"
              fill="none"
              stroke="#fbbf24"
              strokeWidth={2.5}
            />

            {/* Embossed Royal Backrest Relief Panel (Central Scene) */}
            <g transform="translate(0, -18)">
              {/* Inner gold relief background */}
              <rect x="-38" y="-30" width="76" height="58" rx="4" fill="#f59e0b" opacity={0.6} />

              {/* Royal Cartouche of Pharaoh */}
              <rect x="-14" y="-24" width="28" height="42" rx="12" fill="#fef08a" stroke="#78350f" strokeWidth={1.8} />
              <line x1="-16" y1="20" x2="16" y2="20" stroke="#78350f" strokeWidth={2.4} />
              {/* Hieroglyphic characters inside cartouche */}
              <circle cx="0" cy="-14" r="4.5" fill="#d97706" />
              <line x1="-7" y1="-3" x2="7" y2="-3" stroke="#78350f" strokeWidth={2} />
              <polygon points="0,4 -6,14 6,14" fill="#0284c7" />

              {/* Flanking Was (Power) and Ankh (Life) Scepters */}
              {/* Left Was Scepter */}
              <path d="M -26 -18 C -28 -24 -24 -26 -22 -22 L -24 16 M -26 16 L -22 16" stroke="#b45309" strokeWidth={1.8} fill="none" />
              {/* Right Ankh of Life */}
              <circle cx="25" cy="-14" r="4" fill="none" stroke="#b45309" strokeWidth={1.8} />
              <line x1="25" y1="-10" x2="25" y2="12" stroke="#b45309" strokeWidth={1.8} />
              <line x1="20" y1="-6" x2="30" y2="-6" stroke="#b45309" strokeWidth={1.8} />
            </g>

            {/* Protective Winged Cobra Arm Panels */}
            {/* Left Armrest Panel */}
            <g transform="translate(-62, 12)">
              <rect x="0" y="0" width="16" height="46" rx="3" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
              {/* Winged plumage */}
              {[8, 18, 28, 38].map((py, pIdx) => (
                <line key={`lplum-${pIdx}`} x1="2" y1={py} x2="14" y2={py} stroke="#0284c7" strokeWidth={2.5} />
              ))}
            </g>
            {/* Right Armrest Panel */}
            <g transform="translate(46, 12)">
              <rect x="0" y="0" width="16" height="46" rx="3" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
              {[8, 18, 28, 38].map((py, pIdx) => (
                <line key={`rplum-${pIdx}`} x1="2" y1={py} x2="14" y2={py} stroke="#0284c7" strokeWidth={2.5} />
              ))}
            </g>

            {/* Sumptuous Royal Velvet Cushion (Deep Crimson with Gold Border & Fringe) */}
            <g transform="translate(0, 42)">
              {/* Main Cushion */}
              <rect x="-56" y="0" width="112" height="28" rx="7" fill="#881337" stroke="#78350f" strokeWidth={2.5} />
              {/* Gold Embroidered Border */}
              <rect x="-52" y="3" width="104" height="22" rx="5" fill="none" stroke="#fbbf24" strokeWidth={1.8} />
              {/* Gold Bullion Fringe Tassels */}
              {[-48, -36, -24, -12, 0, 12, 24, 36, 48].map((fx, fIdx) => (
                <g key={`fringe-${fIdx}`} transform={`translate(${fx}, 28)`}>
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#fbbf24" strokeWidth={2} strokeLinecap="round" />
                  <circle cx="0" cy="8" r="1.5" fill="#f59e0b" />
                </g>
              ))}
            </g>

            {/* Carved Sculptural Golden Lion Forequarters (Projecting Armrest Terminals & Legs) */}
            {/* Left Lion Forequarter */}
            <g transform="translate(-64, 15)">
              {/* Powerful Muscular Foreleg Column */}
              <rect x="-4" y="24" width="18" height="68" fill={`url(#throne-gold-${uid})`} stroke="#78350f" strokeWidth={2.2} />
              {/* Muscular Lion Paw on Basalt Block */}
              <ellipse cx="5" cy="94" rx="14" ry="8" fill="#fbbf24" stroke="#78350f" strokeWidth={2.2} />
              {/* 3 Curved Claws */}
              <circle cx="0" cy="98" r="2.2" fill="#451a03" />
              <circle cx="5" cy="100" r="2.2" fill="#451a03" />
              <circle cx="10" cy="98" r="2.2" fill="#451a03" />
              {/* Polished Black Basalt Plinth Block under paw */}
              <rect x="-12" y="100" width="34" height="12" fill="#18181b" stroke="#09090b" strokeWidth={1.8} />

              {/* Sculptural Roaring Lion Head at front of armrest */}
              <g transform="translate(5, 4)">
                {/* Flared Gilded Lion Mane */}
                <circle cx="0" cy="0" r="16" fill="#f59e0b" stroke="#78350f" strokeWidth={2} />
                {[-10, -5, 0, 5, 10].map((mx, mIdx) => (
                  <path key={`lmane-${mIdx}`} d={`M ${mx} -14 L ${mx * 1.3} -8`} stroke="#78350f" strokeWidth={1.8} />
                ))}
                {/* Lion Muzzle & Snarl */}
                <ellipse cx="2" cy="3" rx="10" ry="8" fill="#fbbf24" stroke="#78350f" strokeWidth={1.8} />
                {/* Inlaid Glowing Ruby Eye */}
                <circle cx="2" cy="-3" r="3" fill="#ef4444" stroke="#78350f" strokeWidth={1.2} />
                <circle cx="2.6" cy="-3.6" r="0.8" fill="#ffffff" />
                {/* Black Nose */}
                <polygon points="2,1 5,4 -1,4" fill="#1c1917" />
                {/* Lion Ear */}
                <ellipse cx="-8" cy="-8" rx="4" ry="6" fill="#fbbf24" stroke="#78350f" strokeWidth={1.4} />
              </g>
            </g>

            {/* Right Lion Forequarter */}
            <g transform="translate(54, 15)">
              <rect x="-4" y="24" width="18" height="68" fill={`url(#throne-gold-${uid})`} stroke="#78350f" strokeWidth={2.2} />
              <ellipse cx="5" cy="94" rx="14" ry="8" fill="#fbbf24" stroke="#78350f" strokeWidth={2.2} />
              <circle cx="0" cy="98" r="2.2" fill="#451a03" />
              <circle cx="5" cy="100" r="2.2" fill="#451a03" />
              <circle cx="10" cy="98" r="2.2" fill="#451a03" />
              <rect x="-12" y="100" width="34" height="12" fill="#18181b" stroke="#09090b" strokeWidth={1.8} />

              <g transform="translate(5, 4)">
                <circle cx="0" cy="0" r="16" fill="#f59e0b" stroke="#78350f" strokeWidth={2} />
                {[-10, -5, 0, 5, 10].map((mx, mIdx) => (
                  <path key={`rmane-${mIdx}`} d={`M ${mx} -14 L ${mx * 1.3} -8`} stroke="#78350f" strokeWidth={1.8} />
                ))}
                <ellipse cx="-2" cy="3" rx="10" ry="8" fill="#fbbf24" stroke="#78350f" strokeWidth={1.8} />
                <circle cx="-2" cy="-3" r="3" fill="#ef4444" stroke="#78350f" strokeWidth={1.2} />
                <circle cx="-1.4" cy="-3.6" r="0.8" fill="#ffffff" />
                <polygon points="-2,1 1,4 -5,4" fill="#1c1917" />
                <ellipse cx="8" cy="-8" rx="4" ry="6" fill="#fbbf24" stroke="#78350f" strokeWidth={1.4} />
              </g>
            </g>

            {/* Throne Base Box with Sacred Sema-Tawy Openwork Relief (y: 68 to 108) */}
            <g transform="translate(0, 70)">
              {/* Gilded Box Framework */}
              <rect x="-48" y="0" width="96" height="38" fill="#3a1b12" stroke="#78350f" strokeWidth={2.4} />
              {/* Sema-Tawy Symbol of Unified Egypt */}
              {/* Central Trachea / Union Symbol */}
              <line x1="0" y1="4" x2="0" y2="34" stroke="#fbbf24" strokeWidth={4} strokeLinecap="round" />
              <circle cx="0" cy="4" r="5" fill="#f59e0b" stroke="#78350f" strokeWidth={1.5} />
              <line x1="-8" y1="12" x2="8" y2="12" stroke="#fbbf24" strokeWidth={3} />
              {/* Entwined Lotus of Upper Egypt on Left */}
              <path
                d="M 0 20 C -16 16 -24 10 -30 6 C -28 16 -18 26 0 30"
                fill="none"
                stroke="#0284c7"
                strokeWidth={2.4}
              />
              <circle cx="-30" cy="6" r="3.5" fill="#38bdf8" />
              {/* Entwined Papyrus of Lower Egypt on Right */}
              <path
                d="M 0 20 C 16 16 24 10 30 6 C 28 16 18 26 0 30"
                fill="none"
                stroke="#15803d"
                strokeWidth={2.4}
              />
              <circle cx="30" cy="6" r="3.5" fill="#22c55e" />
            </g>

            {/* Monumental Royal Golden Footstool (Suppedaneum of Pharaoh) */}
            <g transform="translate(0, 108)">
              {/* Gold Footstool Platform */}
              <polygon
                points="-46,14 46,14 40,0 -40,0"
                fill={`url(#throne-gold-${uid})`}
                stroke="#78350f"
                strokeWidth={2.4}
              />
              {/* Nine Bows Inlay Line */}
              <line x1="-34" y1="7" x2="34" y2="7" stroke="#b45309" strokeWidth={1.8} />
              {/* Golden Corner Bosses */}
              <circle cx="-38" cy="7" r="3" fill="#fef08a" stroke="#78350f" strokeWidth={1.2} />
              <circle cx="38" cy="7" r="3" fill="#fef08a" stroke="#78350f" strokeWidth={1.2} />
            </g>
          </g>
        </g>

        {/* ===================================================================== */}
        {/* Layer 1.00: THE POLISHED LIMESTONE PALACE FLOOR                       */}
        {/* Solid ground locking the feet of Prophet Musa and the Court assembly  */}
        {/* ===================================================================== */}
        <g transform={layer(1.00)}>
          {/* Main Polished Floor Slab (y: 695 to 980) */}
          <path
            d="M -120 705 L 1200 705 L 1200 980 L -120 980 Z"
            fill={`url(#court-floor-${uid})`}
            stroke="#120904"
            strokeWidth={3.5}
          />

          {/* Floor Tile Grid Joint Lines in Perspective */}
          <g stroke="#26160d" strokeWidth={1.8} opacity={0.65}>
            {/* Horizontal Tile Seams */}
            <line x1="-120" y1="740" x2="1200" y2="740" />
            <line x1="-120" y1="785" x2="1200" y2="785" />
            <line x1="-120" y1="840" x2="1200" y2="840" />
            <line x1="-120" y1="910" x2="1200" y2="910" />

            {/* Receding Perspective Tile Lines */}
            {[-80, 80, 240, 400, 560, 720, 880, 1040].map((tx, tIdx) => (
              <line
                key={`tline-${tIdx}`}
                x1={tx + (tx - 540) * 0.15}
                y1="705"
                x2={tx + (tx - 540) * 0.45}
                y2="980"
              />
            ))}
          </g>

          {/* Polished Surface Reflection Sheen across the palace floor */}
          <rect
            x={-120}
            y={705}
            width={1320}
            height={275}
            fill="none"
            stroke="none"
            opacity={0.12}
          />

          {/* Soft Shadow Cast Beneath Musa's Station (x: 240, y: 708) */}
          <ellipse cx="260" cy="710" rx="60" ry="14" fill="#080402" opacity={0.6} />
          {/* Soft Shadow Cast Beneath Harun's Station (x: 170, y: 718) */}
          <ellipse cx="170" cy="720" rx="50" ry="12" fill="#080402" opacity={0.55} />
        </g>
      </>
    );
  }

  // =========================================================================
  // FOREGROUND PASS: MIRACLES (The Staff Serpent & The Radiant Hand)
  // =========================================================================
  return (
    <>
      <defs>
        {/* Desert Bronze Cobra Scales Gradient */}
        <linearGradient id={`serpent-body-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9a5b28" />
          <stop offset="35%" stopColor="#78350f" />
          <stop offset="70%" stopColor="#542b10" />
          <stop offset="100%" stopColor="#291404" />
        </linearGradient>

        <linearGradient id={`serpent-belly-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="60%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>

        {/* Radiant White Hand Celestial Glare */}
        <radialGradient id={`hand-radiance-core-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="25%" stopColor="#fffdf0" stopOpacity={0.95} />
          <stop offset="55%" stopColor="#fef08a" stopOpacity={0.75} />
          <stop offset="85%" stopColor="#f59e0b" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
        </radialGradient>

        {/* Full-Hall Celestial Wash Filter */}
        <filter id={`celestial-wash-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {/* Musa's staff is held dynamically via Puppet prop ("staff") */}
      {/* At 60.6s the staff transforms into Miracle 1: The Great Serpent */}


      {/* ===================================================================== */}
      {/* MIRACLE 1: THE LIVING SERPENT (فَإِذَا هِيَ ثُعْبَانٌ مُّبِينٌ)         */}
      {/* Authentic, sleek Egyptian desert cobra undulating on the palace floor */}
      {/* ===================================================================== */}
      {serpentActive && (
        <g transform={layer(1.08)} opacity={serpentProgress}>
          {/* Subtle Ground Impact Ripple where the staff hit the stone floor */}
          <g transform="translate(315, 712)">
            <ellipse
              cx="0"
              cy="0"
              rx={22 + ((now * 50) % 40)}
              ry={7 + ((now * 15) % 12)}
              fill="none"
              stroke="#fbbf24"
              strokeWidth={1.8}
              opacity={1 - ((now * 50) % 40) / 40}
            />
          </g>

          <g>
            {/* Soft Cast Shadow on Limestone Floor */}
            <path
              d={`M 305 715
                  Q ${340 + serpentSway1 * 0.3} 720 ${375 - serpentSway2 * 0.3} 714
                  Q ${415 + serpentSway1 * 0.3} 718 ${450 - serpentSway3 * 0.3} 715
                  Q ${475} 718 ${485} 715`}
              stroke="#0a0502"
              strokeWidth={11}
              strokeLinecap="round"
              fill="none"
              opacity={0.55}
            />

            {/* Sinuous Muscular Cobra Body (Natural ~11px thickness, S-curving on floor) */}
            <path
              d={`M 305 711
                  Q ${340 + serpentSway1 * 0.4} ${716 + serpentSway2 * 0.2} ${375 - serpentSway2 * 0.4} ${710 - serpentSway1 * 0.2}
                  Q ${415 + serpentSway1 * 0.4} ${714 + serpentSway3 * 0.2} ${450 - serpentSway3 * 0.3} 706
                  Q ${472 + serpentSway1 * 0.2} 680 ${482 + serpentSway1 * 0.3} ${646 + serpentSway2 * 0.2}`}
              stroke={`url(#serpent-body-${uid})`}
              strokeWidth={11}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />

            {/* Pale Ventral Belly Scales along the under-curve */}
            <path
              d={`M 320 712
                  Q ${345 + serpentSway1 * 0.3} ${717 + serpentSway2 * 0.2} ${375 - serpentSway2 * 0.3} ${711 - serpentSway1 * 0.2}
                  Q ${415 + serpentSway1 * 0.3} ${715 + serpentSway3 * 0.2} ${450 - serpentSway3 * 0.2} 708
                  Q ${470 + serpentSway1 * 0.2} 684 ${480 + serpentSway1 * 0.25} ${652 + serpentSway2 * 0.2}`}
              stroke={`url(#serpent-belly-${uid})`}
              strokeWidth={3.8}
              strokeLinecap="round"
              fill="none"
              opacity={0.9}
            />

            {/* Subtle Diamond Scale Highlights along spine */}
            {[
              { sx: 340, sy: 714 },
              { sx: 375, sy: 709 },
              { sx: 412, sy: 712 },
              { sx: 445, sy: 707 },
              { sx: 468, sy: 686 },
            ].map((sc, scIdx) => (
              <polygon
                key={`scale-diamond-${scIdx}`}
                points={`${sc.sx},${sc.sy - 2} ${sc.sx + 2.5},${sc.sy} ${sc.sx},${sc.sy + 2} ${sc.sx - 2.5},${sc.sy}`}
                fill="#fde68a"
                opacity={0.5}
              />
            ))}

            {/* Authentic Flared Cobra Hood & Head (Rearing naturally at x: 482, y: 646) */}
            <g
              transform={`translate(${482 + serpentSway1 * 0.3}, ${646 + serpentSway2 * 0.2}) rotate(${
                Math.sin(now * 4.5) * 6
              })`}
            >
              {/* Natural Flared Cobra Hood (Width: 20px, Height: 24px) */}
              <path
                d="M -9 12 C -15 4 -12 -8 0 -13 C 12 -8 15 4 9 12 Z"
                fill={`url(#serpent-body-${uid})`}
                stroke="#381403"
                strokeWidth={1.8}
              />

              {/* Dorsal Hood Spectacle / Chevron Marking */}
              <path
                d="M -5 0 Q 0 -6 5 0 Q 0 4 -5 0 Z"
                fill="none"
                stroke="#fde68a"
                strokeWidth={1.4}
                opacity={0.85}
              />
              <circle cx="0" cy="-1" r="1.5" fill="#291404" />

              {/* Sleek Triangular Serpent Head */}
              <polygon
                points="0,-20 -6,-11 6,-11"
                fill="#78350f"
                stroke="#381403"
                strokeWidth={1.6}
              />

              {/* Watchful Serpent Eye with Amber Ring looking toward the dais */}
              <circle cx="3.5" cy="-14" r="2" fill="#1c1917" stroke="#fbbf24" strokeWidth={0.8} />
              <circle cx="3.8" cy="-14.3" r="0.6" fill="#ffffff" />

              {/* Rapidly Darting Forked Red Tongue */}
              <g transform="translate(0, -20)">
                <path
                  d={`M 0 0 L 5 -8 L ${9 + Math.sin(now * 22) * 3} -12 M 5 -8 L ${5 + Math.cos(now * 22) * 2.5} -14`}
                  stroke="#dc2626"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            </g>
          </g>
        </g>
      )}

      {/* ===================================================================== */}
      {/* MIRACLE 2: THE RADIANT SNOW-WHITE HAND (بَيْضَاءُ لِلنَّاظِرِينَ)        */}
      {/* Blinding celestial snow-white solar glare radiating from Musa's palm  */}
      {/* ===================================================================== */}
      {handActive && (
        <g transform={layer(1.10)} opacity={handProgress}>
          {/* Global Ambient Celestial Illumination Wash over the entire scene */}
          <rect
            x={-120}
            y={-80}
            width={1320}
            height={1120}
            fill="#ffffff"
            opacity={0.18 * handPulse}
          />

          {/* Epic Solar Celestial Flare centered on Musa's raised hand (x: 280, y: 640) */}
          <g transform="translate(280, 640)">
            {/* Massive Outer Radiant Bloom */}
            <circle cx="0" cy="0" r={320 * handPulse} fill={`url(#hand-radiance-core-${uid})`} filter={`url(#celestial-wash-${uid})`} opacity={0.65} />

            {/* Mid Corona Golden/White Burst */}
            <circle cx="0" cy="0" r={160 * handPulse} fill={`url(#hand-radiance-core-${uid})`} opacity={0.9} />

            {/* Blinding Snow-White Core Beacon */}
            <circle cx="0" cy="0" r={55 * handPulse} fill="#ffffff" />
            <circle cx="0" cy="0" r={25} fill="#ffffff" />

            {/* Dazzling Piercing Light Beams radiating across the hall */}
            {Array.from({ length: 16 }, (_, bIdx) => {
              const ang = (bIdx * Math.PI) / 8 + now * 0.4;
              const len = 350 + Math.sin(now * 8 + bIdx) * 80;
              const bx = Math.cos(ang) * len;
              const by = Math.sin(ang) * len;
              return (
                <line
                  key={`hbeam-${bIdx}`}
                  x1="0"
                  y1="0"
                  x2={bx}
                  y2={by}
                  stroke={bIdx % 2 === 0 ? "#ffffff" : "#fef08a"}
                  strokeWidth={bIdx % 2 === 0 ? 3.5 : 2}
                  opacity={0.75 + Math.sin(now * 10 + bIdx) * 0.25}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Floating Celestial Sparkles */}
            {Array.from({ length: 24 }, (_, sIdx) => {
              const sDist = ((sIdx * 37 + now * 90) % 240);
              const sAngle = sIdx * 1.35;
              const sx = Math.cos(sAngle) * sDist;
              const sy = Math.sin(sAngle) * sDist;
              return (
                <circle
                  key={`hsparkle-${sIdx}`}
                  cx={sx}
                  cy={sy}
                  r={1.5 + (sIdx % 3)}
                  fill="#ffffff"
                  opacity={1 - sDist / 240}
                />
              );
            })}
          </g>
        </g>
      )}
    </>
  );
};

// Declare foreground pass for Stage.tsx
(PharaohCourtSet as unknown as { hasForeground: boolean }).hasForeground = true;
