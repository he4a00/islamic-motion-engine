import React from "react";
import type { PropProps } from "./types";

/**
 * Temple of Babylonian Idols (معبد الأصنام البابلية وكبير الأصنام)
 * "فَجَعَلَهُمْ جُذَاذًا إِلَّا كَبِيرًا لَّهُمْ لَعَلَّهُمْ إِلَيْهِ يَرْجِعُونَ" (الأنبياء: 58)
 * "قَالَ بَلْ فَعَلَهُ كَبِيرُهُمْ هَذَا فَاسْأَلُوهُمْ إِن كَانُوا يَنطِقُونَ" (الأنبياء: 63)
 *
 * Visual Features:
 * 1. The Big Idol (كبير الأصنام):
 *    - Towering Mesopotamian stone statue on a multi-tiered carved cuneiform dais.
 *    - Tiered horned deity crown (symbol of pagan divine authority in ancient Babylon).
 *    - Geometric stone beard with gilded ring bands, folded arms over chest.
 *    - The Iron Axe (فأس إبراهيم): A heavy crescent-bladed iron axe hanging by a leather
 *      baldric strap prominently over its neck and shoulder.
 * 2. Smaller Idols (Standing & Shattered):
 *    - In Beat 1 (0s to ~3.2s): The smaller idols stand intact on their carved plinths.
 *    - At 3.2s - 4.8s: Dramatic dynamic shattering with impact shockwave, falling stone
 *      torsos, crumbling heads, toppled column drums, and dust plumes!
 *    - At 4.8s+ (and all later beats): Completely reduced to rubble and broken debris,
 *      leaving ONLY the Big Idol standing untouched with the axe.
 */
export const TempleRuins: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  // During Ayahs 51-57 (t < 78.5s), the idols stand intact while Ibrahim debates his people.
  // During Ayah 58 (t: 78.5s - 88.5s), dynamic strike and shattering occurs as reciter says "فجعلهم جذاذا".
  // After Ayah 58 (t > 88.5s), the smaller idols are shattered rubble and the Big Idol holds the axe.
  // (Also supports standalone test offsets where t < 12s).
  const isLongStory = t >= 78.5 || t > 15;
  const smashTime = isLongStory ? 81.8 : 3.2;
  const isSmashVerse = isLongStory ? (t >= 78.5 && t <= 88.5) : (t <= 10.5);
  const isBeforeSmash = isLongStory ? (t < 78.5) : (t < 3.2);

  const shatterProgress = isBeforeSmash
    ? 0
    : isSmashVerse
      ? Math.min(1, Math.max(0, (t - smashTime) / 1.5))
      : 1;

  // Impact flash at the moment of strike
  const strikeFlash = isSmashVerse
    ? Math.max(0, 1 - Math.abs(t - (smashTime + 0.25)) / 0.35)
    : 0;

  // Dust billow during shattering
  const dustAmount = isSmashVerse
    ? Math.sin(shatterProgress * Math.PI)
    : 0;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Stone Shadow Gradient */}
        <radialGradient id="tr-ground-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0c0a09" stopOpacity={0.6} />
          <stop offset="70%" stopColor="#1c1917" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>

        {/* Big Idol Basalt / Limestone Gradient */}
        <linearGradient id="tr-big-idol-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#78716c" />
          <stop offset="50%" stopColor="#57534e" />
          <stop offset="100%" stopColor="#292524" />
        </linearGradient>

        {/* Ancient Gold Horns & Rosettes */}
        <linearGradient id="tr-idol-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        {/* Iron Axe Blade Gradient */}
        <linearGradient id="tr-axe-iron" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="45%" stopColor="#94a3b8" />
          <stop offset="85%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Ground Contact Shadow */}
      <ellipse cx="0" cy="14" rx="220" ry="32" fill="url(#tr-ground-shadow)" />

      {/* =========================================================================
          THE BIG IDOL (كبير الأصنام) - ALWAYS STANDS INTACT ON RIGHT PLINTH (x: 110)
         ========================================================================= */}
      <g transform="translate(110, 0)">
        {/* Dais Shadow */}
        <ellipse cx="0" cy="10" rx="75" ry="16" fill="#000000" opacity={0.4} />

        {/* Monumental Tiered Stone Dais / Pedestal */}
        {/* Tier 1 Base Plinth */}
        <polygon
          points="-65,12 65,12 55,2 -55,2"
          fill="#44403c"
          stroke="#1c1917"
          strokeWidth={2.4}
        />
        <rect x="-55" y="-22" width="110" height="24" fill="#57534e" stroke="#1c1917" strokeWidth={2.2} />

        {/* Tier 2 Stepped Plinth */}
        <polygon
          points="-55,-22 55,-22 48,-32 -48,-32"
          fill="#44403c"
          stroke="#1c1917"
          strokeWidth={2}
        />
        <rect x="-48" y="-72" width="96" height="40" fill="#78716c" stroke="#1c1917" strokeWidth={2.2} />

        {/* Cuneiform Inscription Frieze on Plinth */}
        <line x1="-42" y1="-56" x2="42" y2="-56" stroke="#292524" strokeWidth={1.8} strokeDasharray="5 3 2 4" />
        <line x1="-42" y1="-48" x2="42" y2="-48" stroke="#292524" strokeWidth={1.8} strokeDasharray="3 5 4 2" />
        <line x1="-42" y1="-40" x2="42" y2="-40" stroke="#292524" strokeWidth={1.8} strokeDasharray="6 2 3 3" />

        {/* Rosette Relief Carvings */}
        {[-32, 0, 32].map((rx, rIdx) => (
          <circle key={`dais-rose-${rIdx}`} cx={rx} cy="-62" r="3.5" fill="#d97706" stroke="#292524" strokeWidth={1} />
        ))}

        {/* Plinth Cornice Molding */}
        <polygon
          points="-52,-72 52,-72 45,-80 -45,-80"
          fill="#a8a29e"
          stroke="#1c1917"
          strokeWidth={2}
        />

        {/* -----------------------------------------------------------------------
            THE BIG IDOL STATUE (كبيرهم) - Majestic Stone Mesopotamian Deity
           ----------------------------------------------------------------------- */}
        <g transform="translate(0, -80)">
          {/* Lower Stepped Stone Robe / Body */}
          <polygon
            points="-38,0 38,0 30,-90 -30,-90"
            fill="url(#tr-big-idol-stone)"
            stroke="#1c1917"
            strokeWidth={2.6}
          />
          {/* Tiered Fringed Flounces on Robe */}
          {[-20, -42, -64].map((fy, fIdx) => (
            <g key={`flounce-${fIdx}`}>
              <line x1={-35 + fIdx * 2} y1={fy} x2={35 - fIdx * 2} y2={fy} stroke="#1c1917" strokeWidth={2} />
              <line
                x1={-35 + fIdx * 2}
                y1={fy + 3}
                x2={35 - fIdx * 2}
                y2={fy + 3}
                stroke="#d97706"
                strokeWidth={1.5}
                strokeDasharray="4 2"
              />
            </g>
          ))}

          {/* Upper Chest / Shoulders */}
          <path
            d="M -36 -90 C -36 -120 36 -120 36 -90 Z"
            fill="#57534e"
            stroke="#1c1917"
            strokeWidth={2.4}
          />

          {/* Clasped Stone Arms / Hands over Chest */}
          <path
            d="M -30 -98 C -15 -88 15 -88 30 -98 L 22 -82 C 10 -76 -10 -76 -22 -82 Z"
            fill="#78716c"
            stroke="#1c1917"
            strokeWidth={2.2}
          />
          {/* Carved stone votive goblet in hands */}
          <rect x="-8" y="-92" width="16" height="14" rx="2" fill="#d97706" stroke="#1c1917" strokeWidth={1.4} />

          {/* Stone Neck & Jaw */}
          <rect x="-14" y="-126" width="28" height="14" fill="#57534e" stroke="#1c1917" strokeWidth={2} />

          {/* Stylized Ancient Mesopotamian Face */}
          <ellipse cx="0" cy="-140" rx="18" ry="22" fill="#78716c" stroke="#1c1917" strokeWidth={2.4} />
          {/* Eyebrow ridge */}
          <path d="M -13 -146 Q 0 -150 13 -146" fill="none" stroke="#1c1917" strokeWidth={2.6} strokeLinecap="round" />
          {/* Piercing almond stone eyes */}
          <ellipse cx="-7" cy="-143" rx="4" ry="2.2" fill="#1c1917" />
          <ellipse cx="7" cy="-143" rx="4" ry="2.2" fill="#1c1917" />
          <ellipse cx="-7" cy="-143" rx="1.5" ry="1.5" fill="#f8fafc" />
          <ellipse cx="7" cy="-143" rx="1.5" ry="1.5" fill="#f8fafc" />
          {/* Aquiline nose */}
          <polygon points="-2,-143 2,-143 0,-132" fill="#57534e" stroke="#1c1917" strokeWidth={1.2} />

          {/* Braided Long Stone Beard with Gold Bands */}
          <path
            d="M -15 -132 C -15 -105 -10 -95 0 -92 C 10 -95 15 -105 15 -132 Z"
            fill="#292524"
            stroke="#1c1917"
            strokeWidth={2}
          />
          {[-122, -112, -102].map((by, bIdx) => (
            <line key={`beard-ring-${bIdx}`} x1="-10" y1={by} x2="10" y2={by} stroke="#fbbf24" strokeWidth={2} />
          ))}

          {/* Horned Mesopotamian Deity Crown (تاج الألوهية البابلي المقرن) */}
          {/* Conical Headdress Base */}
          <polygon
            points="-22,-154 22,-154 16,-188 -16,-188"
            fill="#57534e"
            stroke="#1c1917"
            strokeWidth={2.2}
          />
          {/* Tier 1 Bull Horns curving upward */}
          <path
            d="M -22 -158 C -36 -165 -42 -176 -38 -186 C -34 -182 -28 -174 -18 -170"
            fill="url(#tr-idol-gold)"
            stroke="#1c1917"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <path
            d="M 22 -158 C 36 -165 42 -176 38 -186 C 34 -182 28 -174 18 -170"
            fill="url(#tr-idol-gold)"
            stroke="#1c1917"
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Tier 2 Bull Horns */}
          <path
            d="M -18 -172 C -30 -178 -34 -190 -30 -198 C -27 -194 -22 -186 -14 -182"
            fill="url(#tr-idol-gold)"
            stroke="#1c1917"
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <path
            d="M 18 -172 C 30 -178 34 -190 30 -198 C 27 -194 22 -186 14 -182"
            fill="url(#tr-idol-gold)"
            stroke="#1c1917"
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          {/* Crown Peak Rosette Finial */}
          <circle cx="0" cy="-192" r="5" fill="#fef08a" stroke="#1c1917" strokeWidth={1.6} />

          {/* -------------------------------------------------------------------
              THE IRON AXE (فأس إبراهيم عليه السلام)
              Hanging prominently across the Big Idol's neck and chest!
              Only appears after the strike (shatterProgress > 0.6) or in later beats.
             ------------------------------------------------------------------- */}
          {(shatterProgress > 0.6 || (!isSmashVerse && shatterProgress > 0)) && (
            <g
              transform="translate(-2, -112) rotate(-28)"
              opacity={isSmashVerse ? Math.min(1, (shatterProgress - 0.6) / 0.3) : 1}
            >
              {/* Leather Baldric Hanging Strap around Idol's Neck */}
              <path
                d="M -26 -16 C -18 -26 22 -22 32 -10"
                fill="none"
                stroke="#78350f"
                strokeWidth={4.5}
                strokeLinecap="round"
              />
              <path
                d="M -26 -16 C -18 -26 22 -22 32 -10"
                fill="none"
                stroke="#b45309"
                strokeWidth={2}
                strokeLinecap="round"
              />

              {/* Wooden Ash Axe Handle / Haft */}
              <line
                x1="0"
                y1="-48"
                x2="0"
                y2="72"
                stroke="#451a03"
                strokeWidth={7}
                strokeLinecap="round"
              />
              <line
                x1="0"
                y1="-48"
                x2="0"
                y2="72"
                stroke="#92400e"
                strokeWidth={3.8}
                strokeLinecap="round"
              />
              {/* Leather Hand Grip Wraps on Handle */}
              {[-10, -2, 6, 14, 22].map((wy, wIdx) => (
                <line
                  key={`axe-wrap-${wIdx}`}
                  x1="-3.5"
                  y1={wy}
                  x2="3.5"
                  y2={wy + 2}
                  stroke="#78350f"
                  strokeWidth={2.4}
                />
              ))}

              {/* Iron Axe Head Collar Socket */}
              <rect
                x="-7"
                y="-42"
                width="14"
                height="16"
                rx="2"
                fill="#1e293b"
                stroke="#0f172a"
                strokeWidth={2}
              />
              {/* Bronze Pin */}
              <circle cx="0" cy="-34" r="2.2" fill="#fbbf24" />

              {/* Heavy Crescent Iron Blade (النصل الحديدي العريض) */}
              <path
                d="M -7 -40 C -22 -46 -38 -54 -48 -44 C -45 -30 -42 -14 -46 2 C -36 8 -22 4 -7 -28 Z"
                fill="url(#tr-axe-iron)"
                stroke="#0f172a"
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
              {/* Gleaming Razor Blade Edge */}
              <path
                d="M -48 -44 C -45 -30 -42 -14 -46 2"
                fill="none"
                stroke="#ffffff"
                strokeWidth={2.6}
                strokeLinecap="round"
              />
              {/* Back Spike / Hammer Poll */}
              <polygon
                points="7,-40 22,-38 20,-30 7,-28"
                fill="#334155"
                stroke="#0f172a"
                strokeWidth={2}
              />
            </g>
          )}
        </g>
      </g>

      {/* =========================================================================
          SMALLER IDOL 1 (LEFT SOLAR DEITY, x: -140)
          Standing intact before strike; violently shatters & tumbles upon strike!
         ========================================================================= */}
      <g transform="translate(-140, 0)">
        {/* Intact Pedestal */}
        <polygon points="-36,10 36,10 30,2 -30,2" fill="#57534e" stroke="#1c1917" strokeWidth={2} />
        <rect x="-30" y="-35" width="60" height="37" fill="#78716c" stroke="#1c1917" strokeWidth={2} />
        <line x1="-24" y1="-18" x2="24" y2="-18" stroke="#292524" strokeWidth={1.5} strokeDasharray="3 3" />

        {/* --- STANDING / SMASHING ANIMATION --- */}
        {shatterProgress < 1 ? (
          <g
            transform={`translate(0, ${-35 + shatterProgress * 45}) rotate(${shatterProgress * 62})`}
            opacity={1 - shatterProgress * 0.4}
          >
            {/* Idol 1 Stone Body */}
            <polygon
              points="-20,0 20,0 15,-70 -15,-70"
              fill="#a8a29e"
              stroke="#1c1917"
              strokeWidth={2.2}
            />
            {/* Stone Head with Conical Cap */}
            <circle cx="0" cy="-84" r="14" fill="#a8a29e" stroke="#1c1917" strokeWidth={2} />
            <polygon points="-12,-94 12,-94 0,-115" fill="#78716c" stroke="#1c1917" strokeWidth={1.8} />

            {/* Held Solar Disk */}
            <circle cx="0" cy="-42" r="16" fill="url(#tr-idol-gold)" stroke="#1c1917" strokeWidth={2} />
            <circle cx="0" cy="-42" r="7" fill="#fef08a" />

            {/* Dynamic Fracture Cracks appearing as strike hits */}
            {shatterProgress > 0 && (
              <path
                d="M -16 -40 L -4 -48 L 8 -42 L 18 -52"
                fill="none"
                stroke="#1c1917"
                strokeWidth={3}
              />
            )}
          </g>
        ) : (
          /* Shattered Idol 1 Rubble on Floor */
          <g transform="translate(-10, 5)">
            {/* Split Lower Torso Chunk */}
            <polygon points="-28,4 12,4 6,-18 -20,-22" fill="#a8a29e" stroke="#1c1917" strokeWidth={2} />
            {/* Fractured Head lying on side */}
            <ellipse cx="28" cy="2" rx="13" ry="11" fill="#78716c" stroke="#1c1917" strokeWidth={2} />
            {/* Broken Gold Solar Disc Fragment */}
            <path d="M 18 -12 C 26 -24 38 -18 36 -6 Z" fill="#d97706" stroke="#1c1917" strokeWidth={1.6} />
            {/* Stone Chips */}
            <polygon points="-42,6 -35,2 -32,8 -38,10" fill="#78716c" />
            <polygon points="-2,8 6,5 8,11 1,12" fill="#57534e" />
          </g>
        )}
      </g>

      {/* =========================================================================
          SMALLER IDOL 2 (CENTER-LEFT CYLINDRICAL DEITY, x: -45)
          Standing intact before strike; toppled into broken column drum & chunks!
         ========================================================================= */}
      <g transform="translate(-45, 0)">
        {/* Intact Pedestal */}
        <polygon points="-30,10 30,10 25,2 -25,2" fill="#44403c" stroke="#1c1917" strokeWidth={2} />
        <rect x="-24" y="-28" width="48" height="30" fill="#57534e" stroke="#1c1917" strokeWidth={2} />

        {/* --- STANDING / SMASHING ANIMATION --- */}
        {shatterProgress < 1 ? (
          <g
            transform={`translate(0, ${-28 + shatterProgress * 35}) rotate(${shatterProgress * -48})`}
            opacity={1 - shatterProgress * 0.35}
          >
            {/* Fluted Column / Idol Body */}
            <rect x="-16" y="-65" width="32" height="65" fill="#a8a29e" stroke="#1c1917" strokeWidth={2} />
            {[-8, 0, 8].map((lx, lIdx) => (
              <line key={`id2-flute-${lIdx}`} x1={lx} y1="-65" x2={lx} y2="0" stroke="#57534e" strokeWidth={1.5} />
            ))}
            {/* Stylized Idol Head */}
            <circle cx="0" cy="-78" r="13" fill="#78716c" stroke="#1c1917" strokeWidth={2} />
            <ellipse cx="-4" cy="-79" rx="2" ry="2" fill="#1c1917" />
            <ellipse cx="4" cy="-79" rx="2" ry="2" fill="#1c1917" />
            {/* Horned Mitre Headdress */}
            <polygon points="-12,-86 12,-86 0,-102" fill="#d97706" stroke="#1c1917" strokeWidth={1.6} />

            {/* Fracture line */}
            {shatterProgress > 0 && (
              <path d="M -16 -32 L -2 -38 L 8 -28 L 16 -36" fill="none" stroke="#1c1917" strokeWidth={3} />
            )}
          </g>
        ) : (
          /* Toppled Column Drum & Broken Idol 2 Fragments */
          <g transform="translate(-8, -4) rotate(16)">
            {/* Fallen Cylindrical Stone Drum */}
            <rect x="-26" y="-12" width="52" height="24" rx="2" fill="#a8a29e" stroke="#1c1917" strokeWidth={2.2} />
            {[-6, 0, 6].map((ly, lIdx) => (
              <line key={`toppled-flute-${lIdx}`} x1="-26" y1={ly} x2="26" y2={ly} stroke="#57534e" strokeWidth={1.5} />
            ))}
            <ellipse cx="-26" cy="0" rx="4" ry="12" fill="#78716c" stroke="#1c1917" strokeWidth={2} />
            {/* Broken Crown fragment */}
            <polygon points="26,-10 38,-4 32,6 24,4" fill="#d97706" stroke="#1c1917" strokeWidth={1.5} />
            {/* Head shattered in dirt */}
            <ellipse cx="12" cy="14" rx="9" ry="7" fill="#78716c" stroke="#1c1917" strokeWidth={1.8} />
          </g>
        )}
      </g>

      {/* =========================================================================
          IMPACT FLASH & DUST PLUMES (Triggered during strike in Beat 1)
         ========================================================================= */}
      {strikeFlash > 0 && (
        <g transform="translate(-80, -40)" opacity={strikeFlash}>
          {/* Radial Impact Flash */}
          <circle cx="0" cy="0" r={45 * (1 + (1 - strikeFlash) * 0.8)} fill="#ffffff" opacity={0.8} />
          <circle cx="0" cy="0" r={75 * (1 + (1 - strikeFlash) * 0.6)} fill="#fef08a" opacity={0.5} />
          {/* Expanding Shockwave Ring */}
          <circle
            cx="0"
            cy="0"
            r={110 * (1 - strikeFlash)}
            fill="none"
            stroke="#ffffff"
            strokeWidth={4 * strikeFlash}
          />
          {/* Sparks Flying */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, aIdx) => {
            const rad = (ang * Math.PI) / 180;
            const dist = 65 * (1 - strikeFlash * 0.5);
            return (
              <circle
                key={`spark-${aIdx}`}
                cx={Math.cos(rad) * dist}
                cy={Math.sin(rad) * dist}
                r="3.5"
                fill="#fde047"
              />
            );
          })}
        </g>
      )}

      {/* Billowing Dust Plumes */}
      {dustAmount > 0 && (
        <g opacity={dustAmount * 0.75} fill="#d6d3d1">
          <ellipse cx="-135" cy="-10" rx={35 * (1 + dustAmount * 0.5)} ry={18 * (1 + dustAmount * 0.4)} />
          <ellipse cx="-60" cy="-5" rx={42 * (1 + dustAmount * 0.4)} ry={22 * (1 + dustAmount * 0.4)} />
          <ellipse cx="-100" cy="-24" rx={28 * (1 + dustAmount * 0.6)} ry={16 * (1 + dustAmount * 0.5)} fill="#e7e5e4" />
        </g>
      )}
    </g>
  );
};
