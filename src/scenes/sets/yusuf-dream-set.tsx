import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";
import { ElevenPlanets } from "../props/elevenPlanets";

/**
 * Bespoke Scene Set for Surah Yusuf (12:1 - 12:6):
 * "رُؤْيَا يُوسُفَ عَلَيْهِ السَّلَام وَالْأَحَدَ عَشَرَ كَوْكَبًا"
 *
 * Visual Stages:
 * 1. "quran-revelation" (12:1):
 *    - Cosmic star-lattice floor with illuminated golden kufic borders.
 *    - Celestial sanctuary bathed in divine Noor light columns and hovering gold calligraphy particles.
 * 2. "arabic-scripture" (12:2):
 *    - Intricate Arabic geometric octagram tessellation floor with gold and turquoise filigree.
 *    - Glowing parchment ribbons and divine wisdom atmosphere.
 * 3. "ahsan-al-qasas" (12:3):
 *    - Gateway from timeless revelation to Canaan's desert night.
 *    - Translucent sapphire starlight crystalline sand floor with undulating golden dunes.
 * 4. "celestial-dream" (12:4):
 *    - Deep cosmic nebula backdrop with swirling stardust and aurora glow.
 *    - Astral nebula floor with concentric golden orbital rings and glowing stardust ripples.
 *    - High-detail ElevenPlanets prop: Sun (corona flares & solar prominences), Moon (craters & crescent halo),
 *      and 11 distinct jewel-toned planets bowing downward in synchronized prostration (sujud) as Yusuf narrates.
 * 5. "canaan-tent-warning" (12:5):
 *    - Pastoral nomadic tent interior with heavy draped wool cloths, cedar ridge poles, and leather cords.
 *    - Handwoven wool nomadic kilim runner with geometric lozenges on stamped clay earth.
 *    - Multiple hanging bronze oil lamps with flickering living flames and brass incense brazier with curling smoke.
 * 6. "prophetic-legacy" (12:6):
 *    - Golden dawn breaking over terraced limestone ridges of Canaan.
 *    - Ancient stone well, wooden winch, date palms, and gnarled ancient olive trees.
 *    - Terraced limestone flagstone floor with desert thyme and lavender tufts.
 *    - Descending prophetic light beam illuminating the patriarchal covenant.
 */
export const YusufDreamSet: React.FC<SceneSetProps> = ({
  pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  // Dynamic scene detection from world or time
  // Scene timings based on Mishary Alafasy Surah 12 recitation:
  // Verse 1: 0 - 11.6s
  // Verse 2: 11.6 - 25.6s
  // Verse 3: 25.65 - 46.89s
  // Verse 4: 46.91 - 65.88s (Prostration starts ~60.7s at "رَأَيْتُهُمْ لِي سَاجِدِينَ")
  // Verse 5: 65.93 - 87.77s
  // Verse 6: 87.81 - 127.16s

  // Supports standalone audios/12.mpeg (31.35s) and multi-verse directions
  const isAudio12Standalone = now <= 35;
  const isVerse5Tent = isAudio12Standalone ? now < 9.2 : (now >= 65.93 && now < 87.81);
  const isVerse4Dream = isAudio12Standalone ? now >= 9.2 : (now >= 46.91 && now < 65.93);
  const isVerse6Dawn = !isAudio12Standalone && now >= 87.81;
  const isVerse2 = !isAudio12Standalone && now >= 11.6 && now < 25.65;
  const isVerse3 = !isAudio12Standalone && now >= 25.65 && now < 46.91;
  const isVerse1 = !isAudio12Standalone && now < 11.6;

  // Prostration progress ramps from 0 to 1 during second half of dream
  const prostrationProgress = isVerse4Dream
    ? isAudio12Standalone
      ? Math.max(0, Math.min(1, (now - 26.2) / 4.4))
      : Math.max(0, Math.min(1, (now - 59.8) / 4.8))
    : 0;

  // Dynamic animation clocks
  const flameFast = Math.sin(now * 8.5) * 8;
  const flameMid = Math.cos(now * 5.2) * 6;
  const noorBreathe = 0.85 + Math.sin(now * 1.6) * 0.15;
  const tentSway = Math.sin(now * 1.2) * 4;
  const dawnMist = Math.sin(now * 0.8) * 15;

  // =========================================================================
  // BACKGROUND PASS
  // =========================================================================
  if (pass === "bg") {
    return (
      <g>
        <defs>
          {/* Cosmic Nebula Sky Gradient */}
          <radialGradient id={`yd-nebula-sky-${uid}`} cx="50%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="45%" stopColor="#0f172a" />
            <stop offset="80%" stopColor="#020617" />
            <stop offset="100%" stopColor="#000000" />
          </radialGradient>

          {/* Golden Revelation Noor Shaft */}
          <linearGradient id={`yd-noor-shaft-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity={0.65} />
            <stop offset="40%" stopColor="#fde047" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
          </linearGradient>

          {/* Canaan Tent Interior Warm Glow */}
          <radialGradient id={`yd-tent-glow-${uid}`} cx="50%" cy="65%" r="65%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.35} />
            <stop offset="50%" stopColor="#d97706" stopOpacity={0.15} />
            <stop offset="100%" stopColor="#0c0a09" stopOpacity={0.95} />
          </radialGradient>

          {/* Canaan Dawn Sky Gradient */}
          <linearGradient id={`yd-dawn-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="35%" stopColor="#312e81" />
            <stop offset="65%" stopColor="#b45309" />
            <stop offset="85%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          {/* Limestone Hills Gradient */}
          <linearGradient id={`yd-limestone-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>

          {/* Geometric Tile Pattern for Scripture Scene */}
          <pattern id={`yd-geo-tile-${uid}`} width="60" height="60" patternUnits="userSpaceOnUse">
            <rect width="60" height="60" fill="#0f172a" />
            <polygon points="30,0 60,30 30,60 0,30" fill="none" stroke="#ca8a04" strokeWidth="1" opacity={0.6} />
            <circle cx="30" cy="30" r="12" fill="none" stroke="#38bdf8" strokeWidth="0.8" opacity={0.5} />
            <polygon points="30,12 48,30 30,48 12,30" fill="none" stroke="#f59e0b" strokeWidth="0.8" opacity={0.7} />
          </pattern>

          {/* Nomad Kilim Pattern for Tent Floor */}
          <pattern id={`yd-kilim-pat-${uid}`} width="80" height="40" patternUnits="userSpaceOnUse">
            <rect width="80" height="40" fill="#7f1d1d" />
            <polygon points="40,4 76,20 40,36 4,20" fill="#b45309" stroke="#fef08a" strokeWidth="1" />
            <polygon points="40,10 60,20 40,30 20,20" fill="#1e3a8a" stroke="#ca8a04" strokeWidth="0.8" />
            <line x1="0" y1="0" x2="80" y2="0" stroke="#fef08a" strokeWidth="1" />
            <line x1="0" y1="40" x2="80" y2="40" stroke="#fef08a" strokeWidth="1" />
          </pattern>
        </defs>

        {/* =========================================================================
            LAYER 0.1: Sky / Cosmic Vault / Tent Architecture
           ========================================================================= */}
        <g transform={layer(0.1)}>
          {isVerse5Tent ? (
            /* Pastoral Nomadic Tent Ceiling & Draped Camel-Hair Fabrics */
            <g>
              <rect x="0" y="0" width="1080" height="1920" fill="#1c1917" />
              {/* Radial warm lantern light pooling in tent center */}
              <rect x="0" y="0" width="1080" height="1920" fill={`url(#yd-tent-glow-${uid})`} />

              {/* Draped Tent Fabric Swags and Slanted Roofline */}
              <path
                d={`M -40 -20 Q 540 ${160 + tentSway} 1120 -20 L 1120 740 Q 540 ${820 + tentSway} -40 740 Z`}
                fill="#292524"
                stroke="#44403c"
                strokeWidth={3}
              />
              <path
                d={`M -20 120 Q 540 ${280 + tentSway} 1100 120`}
                fill="none"
                stroke="#78350f"
                strokeWidth={5}
                strokeDasharray="14 10"
              />

              {/* Heavy Timber Cedar Ridge Poles */}
              <polygon points="180,120 220,120 235,920 165,920" fill="#451a03" stroke="#292524" strokeWidth={2} />
              <polygon points="860,120 900,120 915,920 845,920" fill="#451a03" stroke="#292524" strokeWidth={2} />
              <line x1="160" y1="260" x2="920" y2="260" stroke="#78350f" strokeWidth={12} strokeLinecap="round" />

              {/* Tassels & Rope Ties Along the Beams */}
              {Array.from({ length: 15 }).map((_, idx) => (
                <g key={`tassel-${idx}`} transform={`translate(${220 + idx * 46}, 266)`}>
                  <line x1="0" y1="0" x2={Math.sin(now * 2 + idx) * 3} y2="28" stroke="#ca8a04" strokeWidth={2.5} />
                  <circle cx={Math.sin(now * 2 + idx) * 3} cy="30" r="4" fill="#ea580c" />
                </g>
              ))}
            </g>
          ) : isVerse6Dawn ? (
            /* Golden Dawn Over Canaanite Mountain Ridges */
            <g>
              <rect x="0" y="0" width="1080" height="1920" fill={`url(#yd-dawn-sky-${uid})`} />

              {/* Distant Dawn Sun rising in the center horizon */}
              <circle cx="540" cy="740" r="140" fill="#fef08a" opacity={0.85} />
              <circle cx="540" cy="740" r="280" fill="#f59e0b" opacity={0.35} />

              {/* Terraced Distant Limestone Ridges */}
              <path
                d="M -50 820 Q 240 680 540 730 T 1130 760 L 1130 920 L -50 920 Z"
                fill={`url(#yd-limestone-${uid})`}
                opacity={0.8}
              />
              <path
                d="M -50 850 Q 320 740 680 790 T 1130 810 L 1130 920 L -50 920 Z"
                fill="#292524"
              />

              {/* Silhouettes of Date Palms on Distant Ridge */}
              {[120, 260, 880, 990].map((px, pIdx) => (
                <g key={`palm-ridge-${pIdx}`} transform={`translate(${px}, 730) scale(0.65)`}>
                  <path d="M 0 0 Q 15 -60 10 -120" stroke="#1c1917" strokeWidth={6} fill="none" />
                  {[-45, -20, 0, 20, 45].map((ang, aIdx) => (
                    <path
                      key={`frond-${aIdx}`}
                      d={`M 10 -120 Q ${10 + Math.cos(ang) * 45} ${-120 + Math.sin(ang) * 35} ${10 + Math.cos(ang) * 70} ${-120 + Math.sin(ang) * 60}`}
                      stroke="#1c1917"
                      strokeWidth={3}
                      fill="none"
                    />
                  ))}
                </g>
              ))}

              {/* Dawn Mist rolling over the valleys */}
              <ellipse cx={540 + dawnMist} cy="810" rx="600" ry="40" fill="#fef08a" opacity={0.25} />
            </g>
          ) : (
            /* Cosmic Sanctuary / Night Sky for Verses 1, 2, 3, 4 */
            <g>
              <rect x="0" y="0" width="1080" height="1920" fill={`url(#yd-nebula-sky-${uid})`} />

              {/* Swirling Stardust and Constellations */}
              {Array.from({ length: 42 }).map((_, sIdx) => {
                const sx = (sIdx * 137) % 1080;
                const sy = ((sIdx * 97) % 680) + 40;
                const sr = (sIdx % 3) + 1.2;
                const sTwinkle = 0.4 + 0.6 * Math.abs(Math.sin(now * 2.5 + sIdx * 0.8));
                return (
                  <circle
                    key={`star-${sIdx}`}
                    cx={sx}
                    cy={sy}
                    r={sr}
                    fill={sIdx % 4 === 0 ? "#fef08a" : sIdx % 4 === 1 ? "#38bdf8" : "#ffffff"}
                    opacity={sTwinkle}
                  />
                );
              })}

              {/* Descending Column of Divine Noor (Active in Revelation and Celestial Scenes) */}
              <polygon
                points="460,0 620,0 720,860 360,860"
                fill={`url(#yd-noor-shaft-${uid})`}
                opacity={noorBreathe * (isVerse4Dream ? 0.9 : 0.65)}
              />

              {/* Sacred Arabic/Celestial Octagram Ring floating in the high firmament */}
              <g transform={`translate(540, 310) rotate(${now * 2.2})`} opacity={0.25}>
                <polygon points="0,-160 113,-113 160,0 113,113 0,160 -113,113 -160,0 -113,-113" fill="none" stroke="#fef08a" strokeWidth={2} />
                <polygon points="0,-160 113,-113 160,0 113,113 0,160 -113,113 -160,0 -113,-113" fill="none" stroke="#38bdf8" strokeWidth={1.5} transform="rotate(45)" />
                <circle cx="0" cy="0" r="175" fill="none" stroke="#f59e0b" strokeWidth={1} strokeDasharray="6 8" />
              </g>
            </g>
          )}
        </g>

        {/* =========================================================================
            LAYER 0.4: Midground Props, Tent Oil Lamps, Ancient Well, or Eleven Planets
           ========================================================================= */}
        <g transform={layer(0.4)}>
          {isVerse4Dream ? (
            /* The Magnificent 11 Planets, Sun, and Moon in Celestial Dream Scene */
            <ElevenPlanets
              pal={pal}
              x={540}
              y={550}
              scale={1.08}
              t={now}
              prostrationProgress={prostrationProgress}
              showRays={true}
            />
          ) : isVerse5Tent ? (
            /* Detailed Pastoral Tent Interior Props: Hanging Bronze Oil Lamps, Incense Brazier */
            <g>
              {/* Left Hanging Bronze Oil Lamp */}
              <g transform="translate(240, 260)">
                <line x1="0" y1="0" x2="0" y2="280" stroke="#b45309" strokeWidth={2.5} />
                <polygon points="-24,280 24,280 18,320 -18,320" fill="#78350f" stroke="#ca8a04" strokeWidth={2} />
                <ellipse cx="0" cy="280" rx="24" ry="7" fill="#451a03" stroke="#f59e0b" strokeWidth={1.5} />
                {/* Soft Amber Radial Light Cone */}
                <circle cx="0" cy="275" r="160" fill="#fef08a" opacity={0.18} />
                {/* Flickering Living Oil Lamp Flame */}
                <ellipse cx="0" cy={265 + flameFast * 0.25} rx={8} ry={16} fill="#ea580c" opacity={0.88} />
                <ellipse cx="0" cy={267 + flameFast * 0.2} rx={4.5} ry={10} fill="#fef08a" opacity={0.96} />
              </g>

              {/* Right Hanging Bronze Oil Lamp */}
              <g transform="translate(840, 260)">
                <line x1="0" y1="0" x2="0" y2="290" stroke="#b45309" strokeWidth={2.5} />
                <polygon points="-24,290 24,290 18,330 -18,330" fill="#78350f" stroke="#ca8a04" strokeWidth={2} />
                <ellipse cx="0" cy="290" rx="24" ry="7" fill="#451a03" stroke="#f59e0b" strokeWidth={1.5} />
                <circle cx="0" cy="285" r="160" fill="#fef08a" opacity={0.18} />
                <ellipse cx="0" cy={275 + flameMid * 0.25} rx={8} ry={16} fill="#ea580c" opacity={0.88} />
                <ellipse cx="0" cy={277 + flameMid * 0.2} rx={4.5} ry={10} fill="#fef08a" opacity={0.96} />
              </g>

              {/* Center Incense Brazier with Curling Frankincense Smoke */}
              <g transform="translate(540, 810)">
                <polygon points="-35,0 35,0 25,35 -25,35" fill="#78350f" stroke="#ca8a04" strokeWidth={2} />
                <line x1="-35" y1="35" x2="-25" y2="0" stroke="#ca8a04" strokeWidth={2} />
                <line x1="35" y1="35" x2="25" y2="0" stroke="#ca8a04" strokeWidth={2} />
                {/* Burning Amber Coals */}
                <ellipse cx="0" cy="0" rx="32" ry="8" fill="#ea580c" opacity={0.9} />
                <circle cx="-10" cy="-2" r="4" fill="#fef08a" opacity={0.8} />
                <circle cx="12" cy="-1" r="3" fill="#fef08a" opacity={0.85} />
                {/* Curling Smoke Trails */}
                {[-10, 0, 10].map((sx, smkIdx) => (
                  <path
                    key={`smoke-${smkIdx}`}
                    d={`M ${sx} -5 Q ${sx + Math.sin(now * 3 + smkIdx) * 16} -60 ${sx} -120 T ${sx + Math.sin(now * 2 + smkIdx) * 20} -200`}
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth={2}
                    opacity={0.35}
                  />
                ))}
              </g>

              {/* Terracotta Water Jars in the Left Background Corner */}
              <g transform="translate(140, 790)">
                <ellipse cx="0" cy="25" rx="28" ry="36" fill="#9a3412" stroke="#431407" strokeWidth={2} />
                <polygon points="-12,-10 12,-10 16,-18 -16,-18" fill="#7c2d12" stroke="#431407" strokeWidth={1.5} />
                <path d="M -24,10 C -34,15 -34,35 -24,40" fill="none" stroke="#7c2d12" strokeWidth={3} />
              </g>
            </g>
          ) : isVerse6Dawn ? (
            /* Ancient Stone Water Well & Olive Trees in Canaan Dawn Scene */
            <g>
              {/* Ancient Stone Well on Right Horizon */}
              <g transform="translate(860, 780)">
                {/* Circular Well Stone Wall */}
                <ellipse cx="0" cy="50" rx="75" ry="32" fill="#44403c" stroke="#1c1917" strokeWidth={3} />
                <polygon points="-75,50 75,50 72,90 -72,90" fill="#292524" stroke="#1c1917" strokeWidth={3} />
                {/* Well Opening */}
                <ellipse cx="0" cy="50" rx="60" ry="22" fill="#09090b" stroke="#78716c" strokeWidth={2} />
                {/* Timber Winch Uprights */}
                <line x1="-55" y1="50" x2="-55" y2="-40" stroke="#78350f" strokeWidth={6} strokeLinecap="round" />
                <line x1="55" y1="50" x2="55" y2="-40" stroke="#78350f" strokeWidth={6} strokeLinecap="round" />
                <line x1="-65" y1="-40" x2="65" y2="-40" stroke="#78350f" strokeWidth={7} strokeLinecap="round" />
                {/* Winch Drum & Hemp Rope */}
                <rect x="-25" y="-48" width="50" height="16" fill="#d97706" rx="4" />
                <line x1="0" y1="-32" x2="0" y2="40" stroke="#ca8a04" strokeWidth={3} strokeDasharray="3 3" />
                {/* Hanging Wooden Bucket */}
                <polygon points="-14,40 14,40 10,65 -10,65" fill="#78350f" stroke="#451a03" strokeWidth={1.5} />
              </g>

              {/* Gnarled Ancient Olive Tree on Left Horizon */}
              <g transform="translate(180, 770)">
                <path
                  d="M -15 80 C -30 20 -40 -30 -10 -90 C 10 -30 5 20 -15 80"
                  fill="#451a03"
                  stroke="#1c1917"
                  strokeWidth={2}
                />
                <circle cx="-30" cy="-100" r="42" fill="#365314" opacity={0.9} />
                <circle cx="5" cy="-115" r="48" fill="#4d7c0f" opacity={0.85} />
                <circle cx="35" cy="-95" r="38" fill="#365314" opacity={0.88} />
              </g>
            </g>
          ) : (
            /* Subtle Ambient Noor Glow for Verses 1, 2, 3 */
            <g transform="translate(540, 780)">
              <circle cx="0" cy="0" r="120" fill="#fef08a" opacity={0.12 * noorBreathe} />
            </g>
          )}
        </g>

        {/* =========================================================================
            LAYER 0.7: Bespoke Floors & Stages Designed for Each Specific Scene
           ========================================================================= */}
        <g transform={layer(0.7)}>
          {isVerse4Dream ? (
            /* 1. Celestial Dream Scene: Astral Nebula Floor with Concentric Golden Orbits */
            <g>
              {/* Deep midnight indigo base ground */}
              <polygon points="0,840 1080,840 1080,1920 0,1920" fill="#030712" />
              {/* Cosmic dust boundary line */}
              <line x1="0" y1="840" x2="1080" y2="840" stroke="#f59e0b" strokeWidth={3} />

              {/* Concentric Elliptical Golden Orbits on the Floor */}
              <ellipse cx="540" cy="1180" rx="500" ry="240" fill="none" stroke="#ca8a04" strokeWidth={2} strokeDasharray="8 10" opacity={0.6} />
              <ellipse cx="540" cy="1220" rx="380" ry="180" fill="none" stroke="#f59e0b" strokeWidth={1.6} strokeDasharray="6 8" opacity={0.7} />
              <ellipse cx="540" cy="1260" rx="260" ry="120" fill="none" stroke="#fde047" strokeWidth={1.4} strokeDasharray="4 6" opacity={0.8} />

              {/* Shimmering Stardust Pools on Ground */}
              {Array.from({ length: 24 }).map((_, gIdx) => {
                const gx = (gIdx * 179) % 1080;
                const gy = 860 + ((gIdx * 113) % 450);
                const gr = 1.5 + (gIdx % 3);
                return (
                  <circle
                    key={`dust-${gIdx}`}
                    cx={gx}
                    cy={gy}
                    r={gr}
                    fill="#38bdf8"
                    opacity={0.3 + 0.5 * Math.sin(now * 2 + gIdx)}
                  />
                );
              })}
            </g>
          ) : isVerse5Tent ? (
            /* 2. Pastoral Nomadic Tent: Handwoven Woven Kilim Runner on Packed Clay Earth */
            <g>
              {/* Rammed Earth Floor Foundation */}
              <polygon points="0,840 1080,840 1080,1920 0,1920" fill="#292524" />
              <line x1="0" y1="840" x2="1080" y2="840" stroke="#78350f" strokeWidth={3.5} />

              {/* Centered Large Nomadic Kilim Carpet Runner */}
              <polygon
                points="100,840 980,840 1040,1540 40,1540"
                fill={`url(#yd-kilim-pat-${uid})`}
                stroke="#fef08a"
                strokeWidth={3}
              />

              {/* Fringed Carpet Edges */}
              {Array.from({ length: 32 }).map((_, fIdx) => (
                <line
                  key={`fringe-${fIdx}`}
                  x1={100 + fIdx * 28}
                  y1={836}
                  x2={100 + fIdx * 28}
                  y2={840}
                  stroke="#fef08a"
                  strokeWidth={2}
                />
              ))}
            </g>
          ) : isVerse6Dawn ? (
            /* 3. Prophetic Legacy Scene: Terraced Ancient Canaanite Limestone Flagstones */
            <g>
              {/* Warm Sandstone Foundation */}
              <polygon points="0,840 1080,840 1080,1920 0,1920" fill="#451a03" />
              <line x1="0" y1="840" x2="1080" y2="840" stroke="#ca8a04" strokeWidth={4} />

              {/* Terraced Limestone Paving Slabs */}
              {Array.from({ length: 7 }).map((_, rowIdx) => {
                const py = 850 + rowIdx * 80;
                return (
                  <g key={`flag-row-${rowIdx}`}>
                    <line x1="0" y1={py} x2="1080" y2={py} stroke="#78350f" strokeWidth={2.5} />
                    {Array.from({ length: 8 }).map((_, colIdx) => {
                      const px = colIdx * 140 + ((rowIdx % 2) * 70);
                      return (
                        <line
                          key={`flag-joint-${rowIdx}-${colIdx}`}
                          x1={px}
                          y1={py}
                          x2={px}
                          y2={py + 80}
                          stroke="#78350f"
                          strokeWidth={2}
                        />
                      );
                    })}
                  </g>
                );
              })}

              {/* Wild Desert Lavender & Thyme growing between flagstones */}
              {[90, 220, 480, 720, 940].map((tx, tIdx) => (
                <g key={`shrub-${tIdx}`} transform={`translate(${tx}, 845)`}>
                  <path d="M 0 0 C -10 -15 -5 -25 0 -30 C 5 -25 10 -15 0 0" fill="#4d7c0f" />
                  <circle cx="0" cy="-32" r="3.5" fill="#a855f7" />
                  <circle cx="-5" cy="-24" r="2.5" fill="#c084fc" />
                </g>
              ))}
            </g>
          ) : isVerse2 ? (
            /* 4. Arabic Scripture Scene: Intricate Octagram Arabesque Mosaic Floor */
            <g>
              <polygon
                points="0,840 1080,840 1080,1920 0,1920"
                fill={`url(#yd-geo-tile-${uid})`}
                stroke="#ca8a04"
                strokeWidth={3}
              />
              <line x1="0" y1="840" x2="1080" y2="840" stroke="#f59e0b" strokeWidth={4} />
              {/* Inlaid Gold Filigree Border Ribbon */}
              <rect x="0" y="845" width="1080" height="22" fill="#0284c7" stroke="#fef08a" strokeWidth={1.5} opacity={0.8} />
              <line x1="0" y1="856" x2="1080" y2="856" stroke="#fef08a" strokeWidth={2} strokeDasharray="12 6" />
            </g>
          ) : isVerse3 ? (
            /* 5. Best of Stories (Verse 3): Translucent Sapphire Starlight Crystalline Sands */
            <g>
              <polygon points="0,840 1080,840 1080,1920 0,1920" fill="#0c1322" />
              <line x1="0" y1="840" x2="1080" y2="840" stroke="#ca8a04" strokeWidth={3} />
              {/* Undulating golden desert sand dune ridges in Canaan's starlit night */}
              <path
                d="M 0 960 Q 280 910 540 980 T 1080 940 L 1080 1920 L 0 1920 Z"
                fill="#1e293b"
                opacity={0.85}
              />
              <path
                d="M 0 1080 Q 360 1020 720 1100 T 1080 1050 L 1080 1920 L 0 1920 Z"
                fill="#0f172a"
              />
              <line x1="0" y1="960" x2="1080" y2="940" stroke="#f59e0b" strokeWidth={1.8} strokeDasharray="10 8" opacity={0.6} />
              <line x1="0" y1="1080" x2="1080" y2="1050" stroke="#38bdf8" strokeWidth={1.4} strokeDasharray="6 6" opacity={0.5} />
            </g>
          ) : (
            /* 6. Revelation (Verse 1: isVerse1): Cosmic Star-Lattice Carpet */
            <g>
              <polygon points="0,840 1080,840 1080,1920 0,1920" fill={isVerse1 ? "#0f172a" : "#0c1322"} />
              <line x1="0" y1="840" x2="1080" y2="840" stroke="#38bdf8" strokeWidth={3} />

              {/* Central Geometric Medallion */}
              <ellipse cx="540" cy="1150" rx="340" ry="160" fill="#1e1b4b" stroke="#f59e0b" strokeWidth={3} />
              <ellipse cx="540" cy="1150" rx="260" ry="110" fill="none" stroke="#38bdf8" strokeWidth={1.8} strokeDasharray="8 6" />
              <polygon
                points="540,1020 620,1150 540,1280 460,1150"
                fill="none"
                stroke="#fef08a"
                strokeWidth={2}
              />
            </g>
          )}
        </g>
      </g>
    );
  }

  // =========================================================================
  // FOREGROUND PASS: Atmospheric Stardust, Tent Curtains & Descending Noor
  // =========================================================================
  return (
    <g>
      {/* 1. Atmospheric Stardust Floating Across Dream Frame */}
      {isVerse4Dream && (
        <g>
          {Array.from({ length: 18 }).map((_, fIdx) => {
            const fx = (fIdx * 193 + now * 14) % 1080;
            const fy = (fIdx * 127 + Math.sin(now + fIdx) * 35) % 900;
            return (
              <circle
                key={`fg-dust-${fIdx}`}
                cx={fx}
                cy={fy}
                r={1.8}
                fill="#fde047"
                opacity={0.45 + 0.35 * Math.sin(now * 3 + fIdx)}
              />
            );
          })}
        </g>
      )}

      {/* 2. Tent Entrance Wool Curtains Framing Left & Right Borders */}
      {isVerse5Tent && (
        <g>
          {/* Left Curtain Swag */}
          <path
            d="M -30 0 L 140 0 C 110 320 80 640 40 920 L -30 920 Z"
            fill="#1c1917"
            stroke="#44403c"
            strokeWidth={3}
            opacity={0.88}
          />
          {/* Right Curtain Swag */}
          <path
            d="M 1110 0 L 940 0 C 970 320 1000 640 1040 920 L 1110 920 Z"
            fill="#1c1917"
            stroke="#44403c"
            strokeWidth={3}
            opacity={0.88}
          />
        </g>
      )}

      {/* 3. Prophetic Dawn Noor Light Shafts Touching the Earth */}
      {isVerse6Dawn && (
        <g opacity={0.35}>
          <polygon points="500,0 580,0 720,840 420,840" fill="#fef08a" />
        </g>
      )}

      {/* 4. Holy Qur'an Stand In Front of Young Yusuf during Revelation & Scripture scenes */}
      {(isVerse1 || isVerse2) && (
        <g transform="translate(540, 846) scale(0.95)">
          {/* Carved Walnut Mushaf Stand (Rihal) */}
          <polygon points="-36,36 0,0 36,36 26,40 0,10 -26,40" fill="#451a03" stroke="#ca8a04" strokeWidth={1.8} />
          <polygon points="-36,0 0,36 36,0 26,-4 0,24 -26,-4" fill="#5c2605" stroke="#ca8a04" strokeWidth={1.8} />
          {/* Glowing Open Pages of the Holy Qur'an facing upward toward Yusuf */}
          <polygon points="-44,-14 -2, -30 -2, 10 -44, 22" fill="#fef9c3" stroke="#b45309" strokeWidth={1.5} />
          <polygon points="44,-14 2, -30 2, 10 44, 22" fill="#fef9c3" stroke="#b45309" strokeWidth={1.5} />
          {/* Gold Ribbons & Text Lines */}
          <line x1="-36" y1="-8" x2="-10" y2="-18" stroke="#ca8a04" strokeWidth={1.5} strokeDasharray="3 3" />
          <line x1="-36" y1="2" x2="-10" y2="-8" stroke="#ca8a04" strokeWidth={1.5} strokeDasharray="3 3" />
          <line x1="10" y1="-18" x2="36" y2="-8" stroke="#ca8a04" strokeWidth={1.5} strokeDasharray="3 3" />
          <line x1="10" y1="-8" x2="36" y2="2" stroke="#ca8a04" strokeWidth={1.5} strokeDasharray="3 3" />
          {/* Green Silk Bookmark Ribbon trailing down */}
          <path d="M 0 -2 Q -3 20 6 35" fill="none" stroke="#059669" strokeWidth={2.5} />
          {/* Radiant Light Core */}
          <circle cx="0" cy="-6" r="38" fill="#fef08a" opacity={0.35 * noorBreathe} />
        </g>
      )}
    </g>
  );
};

(YusufDreamSet as SceneSetComponent).hasForeground = true;
