import React from "react";
import type { SceneSetProps } from "./types";
import { SoftenedIron } from "../props/softenedIron";
import { ChainmailArmor } from "../props/chainmailArmor";
import { MoltenCopperSpring } from "../props/moltenCopperSpring";
import { GuardianBlaze } from "../props/guardianBlaze";

/**
 * SabaMiraclesSet: Surah Saba (34:10–12) Set Component
 *
 * Cinematic Progression & Visual Splendor:
 * 1. Deeply detailed geological mountain massifs with authentic organic curves (انحنائات),
 *    multi-summit serrated ridgelines, stepped rock shelves, and desert sandstone strata.
 * 2. Visualizing (يَا جِبَالُ أَوِّبِي مَعَهُ):
 *    - Mountain rock faces vibrating with branching golden resonance veins (تأويب الجبال)
 *      and concentric acoustic soundwave rings radiating into the dawn sky.
 * 3. Visualizing (وَالطَّيْرَ):
 *    - Hero Soaring Falcon appearing during Beat 1c with articulated primary flight feathers,
 *      realistic wing flex, golden beak, expressive raptor eye, and celestial acoustic halos.
 * 4. Visualizing (وَأَلَنَّا لَهُ الْحَدِيدَ):
 *    - Smooth real-time transformation from a rigid cold raw iron ingot into glowing pliable
 *      metal that bends like warm dough without fire or hammer.
 * 5. High wind vortexes, billowing robes and banners, and molten copper fountain for Sulaiman.
 * 6. Authentic smokeless fire Jinn artisans and monumental temple masonry.
 */
export const SabaMiraclesSet: React.FC<SceneSetProps> = ({
  pal,
  world: _world,
  now,
  uid,
  base: _base,
  horizon: _horizon,
  layer,
  pass = "bg",
}) => {
  const isBeat1 = now < 16.0;
  const isBeat2 = now >= 16.0 && now < 28.5;
  const isBeat3 = now >= 28.5 && now < 40.0;
  const isBeat4 = now >= 40.0;

  // Falcon only appears during Beat 1c (Recitation: "وَالطَّيْرَ", 9.8s to 11.6s)
  const isFalconBeat = now >= 9.8 && now < 11.6;

  // Dynamic animation clocks
  const tasbihPulse = (Math.sin(now * 3.2) + 1) * 0.5;
  const tasbihWave = (Math.sin(now * 4.8) + 1) * 0.5;
  const torchPulse = 1 + Math.sin(now * 5.2) * 0.08;

  // Hero Falcon dynamic flight physics
  const wingBeat = Math.sin(now * 15) * 26;
  const wingFlex = Math.cos(now * 15) * 12;
  const falconBank = Math.sin(now * 2.2) * 8;
  const falconFloatY = Math.cos(now * 2.8) * 14;
  const falconFloatX = Math.sin(now * 1.6) * 18;

  // =========================================================================
  // BACKGROUND PASS
  // =========================================================================
  if (pass === "bg") {
    return (
      <g>
        <defs>
          {/* Dynamic Sky Gradients */}
          <linearGradient id={`saba-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            {isBeat1 && (
              <>
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="28%" stopColor="#3b0764" />
                <stop offset="55%" stopColor="#9d174d" />
                <stop offset="76%" stopColor="#ea580c" />
                <stop offset="90%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#fef08a" />
              </>
            )}
            {isBeat2 && (
              <>
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="35%" stopColor="#1e293b" />
                <stop offset="70%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#fef3c7" />
              </>
            )}
            {isBeat3 && (
              <>
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="25%" stopColor="#0ea5e9" />
                <stop offset="60%" stopColor="#38bdf8" />
                <stop offset="85%" stopColor="#7dd3fc" />
                <stop offset="100%" stopColor="#ffffff" />
              </>
            )}
            {isBeat4 && (
              <>
                <stop offset="0%" stopColor="#09090b" />
                <stop offset="35%" stopColor="#18181b" />
                <stop offset="70%" stopColor="#2e1065" />
                <stop offset="100%" stopColor="#4c1d95" />
              </>
            )}
          </linearGradient>

          {/* Authentic Mountain Rock Gradients (Desert Sandstone & Granite) */}
          <linearGradient id={`rock-base-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#442a18" />
            <stop offset="40%" stopColor="#331c0e" />
            <stop offset="100%" stopColor="#1a0d06" />
          </linearGradient>

          <linearGradient id={`rock-sun-high-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#f59e0b" />
            <stop offset="75%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>

          <linearGradient id={`rock-sun-mid-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="50%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          <linearGradient id={`rock-sun-low-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="60%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          <linearGradient id={`rock-shad-high-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4c1d95" />
            <stop offset="55%" stopColor="#2e1065" />
            <stop offset="100%" stopColor="#1e1b4b" />
          </linearGradient>

          <linearGradient id={`rock-shad-deep-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="60%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>

          {/* Distant Mountain Silhouette Gradient */}
          <linearGradient id={`mount-far-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#701a75" stopOpacity={0.75} />
            <stop offset="50%" stopColor="#4a044e" stopOpacity={0.88} />
            <stop offset="100%" stopColor="#1e1b4b" stopOpacity={0.96} />
          </linearGradient>

          {/* Golden Tasbih Resonance Glow Filter */}
          <filter id={`tasbih-glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          </filter>

          {/* Falcon Noor Halo Radial Gradient */}
          <radialGradient id={`falcon-halo-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.8} />
            <stop offset="40%" stopColor="#fef08a" stopOpacity={0.5} />
            <stop offset="75%" stopColor="#f59e0b" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
          </radialGradient>

          {/* Wind Vortex Ribbon Gradient */}
          <linearGradient id={`wind-vortex-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0} />
            <stop offset="20%" stopColor="#38bdf8" stopOpacity={0.75} />
            <stop offset="55%" stopColor="#ffffff" stopOpacity={0.95} />
            <stop offset="85%" stopColor="#fef08a" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* =========================================================================
            LAYER 0.05: Far Sky, Dawn Sun, & Broad Resonance Arcs
           ========================================================================= */}
        <g transform={layer(0.05)}>
          <rect x="0" y="0" width="1080" height="1920" fill={`url(#saba-sky-${uid})`} />

          {/* Beat 1: Rising Sun in Valley Saddle */}
          {isBeat1 && (
            <g>
              <circle cx="580" cy="400" r="100" fill="#fef08a" opacity={0.65} />
              <circle cx="580" cy="400" r="55" fill="#ffffff" opacity={0.92} />

              {/* Harmonic Soundwave Resonance Rings (أَوِّبِي مَعَهُ) */}
              {[140, 240, 360, 490, 640].map((rad, rIdx) => {
                const rOp = Math.max(0, 0.45 - rIdx * 0.08) * tasbihPulse;
                return (
                  <circle
                    key={`tasbih-ring-${rIdx}`}
                    cx="640"
                    cy="320"
                    r={rad * (1 + tasbihPulse * 0.12)}
                    fill="none"
                    stroke="#fef08a"
                    strokeWidth={3 - rIdx * 0.4}
                    strokeDasharray="16 22"
                    opacity={rOp}
                  />
                );
              })}
            </g>
          )}

          {/* Beat 3: High Wind Velocity Sky Strata */}
          {isBeat3 && (
            <g>
              {[-80, 110, 290, 470, 640].map((wy, wIdx) => {
                const wx = ((now * 480 + wIdx * 320) % 2200) - 500;
                return (
                  <path
                    key={`fast-wind-${wIdx}`}
                    d={`M ${wx} ${wy} Q ${wx + 400} ${wy - 25} ${wx + 850} ${wy + 15}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={3.5}
                    opacity={0.45}
                  />
                );
              })}
            </g>
          )}

          {/* Beat 4: Constellations */}
          {isBeat4 && (
            <g>
              {Array.from({ length: 55 }).map((_, sIdx) => {
                const sx = (sIdx * 147) % 1080;
                const sy = ((sIdx * 89) % 650) + 40;
                const sr = (sIdx % 3) + 1.2;
                const sTwinkle = 0.4 + 0.6 * Math.abs(Math.sin(now * 2.5 + sIdx * 0.7));
                return (
                  <circle
                    key={`star-${sIdx}`}
                    cx={sx}
                    cy={sy}
                    r={sr}
                    fill={sIdx % 3 === 0 ? "#fef08a" : "#ffffff"}
                    opacity={sTwinkle}
                  />
                );
              })}
            </g>
          )}
        </g>

        {/* =========================================================================
            LAYER 0.15: Distant Curved Mountain Silhouettes & Flocks in Parallax
           ========================================================================= */}
        <g transform={layer(0.15)}>
          {/* BEAT 1: DISTANT CURVED MOUNTAIN SILHOUETTE (With natural curves / انحنائات) */}
          {isBeat1 && (
            <g>
              {/* Rolling natural mountain ridges with organic curves */}
              <path
                d="M -60 740 C 40 610, 120 540, 210 520 C 300 500, 360 560, 440 480 C 510 410, 580 450, 660 390 C 740 330, 820 410, 900 360 C 980 320, 1050 400, 1120 450 C 1150 470, 1170 520, 1180 740 L 1180 880 L -60 880 Z"
                fill={`url(#mount-far-${uid})`}
                opacity={0.88}
              />
              {/* Misty valley saddle dustings */}
              <path
                d="M 380 500 Q 440 460 500 490 Q 440 530 380 500 Z"
                fill="#fdf4ff"
                opacity={0.45}
              />
              <path
                d="M 600 410 Q 660 370 720 405 Q 660 445 600 410 Z"
                fill="#fdf4ff"
                opacity={0.5}
              />

              {/* Distant Flocks Circling in the Far Sky */}
              {[
                { bx: 140, by: 320, scale: 0.65, ph: 0 },
                { bx: 200, by: 290, scale: 0.75, ph: 0.6 },
                { bx: 260, by: 330, scale: 0.68, ph: 1.2 },
                { bx: 840, by: 270, scale: 0.72, ph: 1.8 },
                { bx: 900, by: 240, scale: 0.8, ph: 2.4 },
                { bx: 960, by: 280, scale: 0.7, ph: 3.0 },
              ].map((db, dbIdx) => {
                const dbWing = Math.sin(now * 14 + db.ph) * 10;
                const dbFloatX = Math.sin(now * 1.5 + db.ph) * 20;
                return (
                  <g
                    key={`dist-bird-${dbIdx}`}
                    transform={`translate(${db.bx + dbFloatX}, ${db.by}) scale(${db.scale})`}
                  >
                    <ellipse cx="0" cy="0" rx="9" ry="3.2" fill="#f8fafc" stroke="#334155" strokeWidth={0.8} />
                    <path
                      d={`M -2 -1 Q -12 ${-10 + dbWing} -20 ${-6 + dbWing} Q -12 -3 -2 1 Z`}
                      fill="#f8fafc"
                    />
                    <path
                      d={`M 2 -1 Q 12 ${-10 + dbWing} 20 ${-6 + dbWing} Q 12 -3 2 1 Z`}
                      fill="#f8fafc"
                    />
                  </g>
                );
              })}
            </g>
          )}

          {/* BEAT 2: JUDEAN HILLS OVERLOOK */}
          {isBeat2 && (
            <g>
              <path
                d="M -50 720 Q 240 640 560 690 T 1130 680 L 1130 870 L -50 870 Z"
                fill="#451a03"
                opacity={0.65}
              />
              <path
                d="M -50 760 Q 320 680 720 730 T 1130 740 L 1130 890 L -50 890 Z"
                fill="#291202"
                opacity={0.85}
              />
              {[140, 280, 780, 920].map((ox, oIdx) => (
                <circle key={`olive-${oIdx}`} cx={ox} cy="695" r="18" fill="#1c1917" opacity={0.7} />
              ))}
            </g>
          )}

          {/* BEAT 3: SUBJUGATED WIND POWER & ROARING VORTEXES */}
          {isBeat3 && (
            <g>
              {/* Classical Fluted Ivory Pillars Lining Balcony Terrace */}
              {[110, 290, 780, 970].map((px, pIdx) => (
                <g key={`col-pillar-${pIdx}`} transform={`translate(${px}, 420)`}>
                  <rect x="-24" y="0" width="48" height="420" fill="#f8fafc" stroke="#cbd5e1" strokeWidth={1.5} />
                  <rect x="-30" y="-12" width="60" height="14" rx="2" fill="#e2e8f0" stroke="#94a3b8" strokeWidth={1.5} />
                  <rect x="-32" y="415" width="64" height="18" rx="2" fill="#cbd5e1" stroke="#64748b" strokeWidth={1.5} />
                  {[-14, -5, 5, 14].map((lx, lIdx) => (
                    <line key={`flute-${lIdx}`} x1={lx} y1="0" x2={lx} y2="415" stroke="#94a3b8" strokeWidth={1.2} />
                  ))}
                  {/* Silk Standards Whipping Violently in High Wind */}
                  <path
                    d={`M 24 20 Q ${70 + Math.sin(now * 8 + pIdx) * 25} ${35 + Math.cos(now * 6 + pIdx) * 15} ${125 + Math.sin(now * 7) * 20} 20 L 125 110 Q 70 145 24 105 Z`}
                    fill="#059669"
                    stroke="#ca8a04"
                    strokeWidth={1.8}
                    opacity={0.92}
                  />
                </g>
              ))}

              {/* Dynamic Powerful Swirling Wind Vortices Rushing Across Frame */}
              {[
                { y: 350, h: 55, spd: 1.4 },
                { y: 460, h: 80, spd: 1.8 },
                { y: 580, h: 65, spd: 1.5 },
                { y: 710, h: 90, spd: 2.1 },
              ].map((vortex, vIdx) => {
                const vx = ((now * 520 * vortex.spd) % 2400) - 600;
                return (
                  <g key={`vortex-group-${vIdx}`}>
                    <path
                      d={`M ${vx} ${vortex.y} C ${vx + 350} ${vortex.y - 65}, ${vx + 750} ${vortex.y + 65}, ${vx + 1150} ${vortex.y}`}
                      fill="none"
                      stroke={`url(#wind-vortex-${uid})`}
                      strokeWidth={vortex.h}
                      strokeLinecap="round"
                      opacity={0.85}
                    />
                  </g>
                );
              })}

              {/* Rushing Wind Debris: Floating Autumn Leaves & Golden Sparkles */}
              {Array.from({ length: 22 }).map((_, lIdx) => {
                const lx = ((now * 620 + lIdx * 115) % 1800) - 400;
                const ly = 320 + ((lIdx * 37 + Math.sin(now * 4 + lIdx) * 45) % 460);
                return (
                  <ellipse
                    key={`wind-leaf-${lIdx}`}
                    cx={lx}
                    cy={ly}
                    rx={6}
                    ry={3}
                    fill={lIdx % 2 === 0 ? "#f59e0b" : "#fef08a"}
                    transform={`rotate(${now * 180 + lIdx * 45} ${lx} ${ly})`}
                    opacity={0.8}
                  />
                );
              })}
            </g>
          )}

          {/* BEAT 4: MONUMENTAL TEMPLE SANCTUARIES (محاريب وتماثيل) */}
          {isBeat4 && (
            <g>
              {/* Grand Vaulted Sanctuary Niches (محاريب) in Temple Wall */}
              {[-60, 240, 560, 860].map((ax, aIdx) => (
                <g key={`mihrab-arch-${aIdx}`} transform={`translate(${ax}, 380)`}>
                  {/* Outer Arch Frame */}
                  <path
                    d="M 0 460 L 0 160 C 0 40, 110 0, 110 0 C 110 0, 220 40, 220 160 L 220 460 Z"
                    fill="#18181b"
                    stroke="#27272a"
                    strokeWidth={3}
                  />
                  {/* Inner Recessed Niche with Warm Divine Glow */}
                  <path
                    d="M 22 460 L 22 175 C 22 75, 110 40, 110 40 C 110 40, 198 75, 198 175 L 198 460 Z"
                    fill="#27272a"
                    stroke="#3f3f46"
                    strokeWidth={2}
                  />
                  {/* Geometric Lattice Tracery Screen (مقرنصات وشبك حجري) */}
                  {[120, 180, 240, 300, 360].map((gy, gIdx) => (
                    <line key={`lat-${gIdx}`} x1="30" y1={gy} x2="190" y2={gy} stroke="#52525b" strokeWidth={1.5} opacity={0.6} />
                  ))}
                  {[65, 110, 155].map((gx, gIdx) => (
                    <line key={`latv-${gIdx}`} x1={gx} y1="120" x2={gx} y2="440" stroke="#52525b" strokeWidth={1.5} opacity={0.6} />
                  ))}
                  {/* Gilded Keystone Peak */}
                  <polygon points="110,30 122,50 110,65 98,50" fill="#ca8a04" stroke="#fef08a" strokeWidth={1.2} />
                  {/* Niche Sanctuary Oil Lamp */}
                  <ellipse cx="110" cy="220" rx="14" ry="6" fill="#ca8a04" stroke="#78350f" strokeWidth={1} />
                  <circle cx="110" cy="214" r="5" fill="#fef08a" opacity={0.85 + torchPulse * 0.15} />
                </g>
              ))}

              {/* Wall Bas-Relief Carvings & Sculpted Pilasters (تماثيل) */}
              {[190, 510, 810].map((px, pIdx) => (
                <g key={`pilaster-${pIdx}`} transform={`translate(${px}, 440)`}>
                  <rect x="-14" y="0" width="28" height="400" fill="#27272a" stroke="#3f3f46" strokeWidth={1.5} />
                  {/* Sculpted Relief Pattern */}
                  {[60, 140, 220, 300].map((ry, rIdx) => (
                    <polygon
                      key={`relief-${rIdx}`}
                      points={`0,${ry - 16} 10,${ry} 0,${ry + 16} -10,${ry}`}
                      fill="#3f3f46"
                      stroke="#52525b"
                      strokeWidth={1.2}
                    />
                  ))}
                </g>
              ))}

              {/* Temple Wall Braziers */}
              {[140, 940].map((tx, tIdx) => (
                <g key={`brazier-${tIdx}`} transform={`translate(${tx}, 740)`}>
                  <rect x="-8" y="0" width="16" height="110" fill="#27272a" stroke="#09090b" strokeWidth={1.5} />
                  <ellipse cx="0" cy="0" rx="26" ry="10" fill="#3f3f46" stroke="#18181b" strokeWidth={1.5} />
                  <path
                    d={`M -18 0 C -22 -35, -8 -65, 0 ${-85 * torchPulse} C 8 -65, 22 -35, 18 0 Z`}
                    fill="#ea580c"
                  />
                  <path
                    d={`M -10 0 C -12 -25, -4 -45, 0 -60 C 4 -45, 12 -25, 10 0 Z`}
                    fill="#fef08a"
                  />
                </g>
              ))}
            </g>
          )}
        </g>

        {/* =========================================================================
            LAYER 1.0: PRIMARY HERO SUBJECTS, DETAILED MOUNTAINS, BIRDS & PROPS
            (Locked at Layer 1.0 so targeted camera zooms push right into them at 100% scale)
           ========================================================================= */}
        <g transform={layer(1)}>
          {/* =====================================================================
              BEAT 1: HIGHLY DETAILED GEOLOGICAL MOUNTAINS, HERO BIRD & SOFTENED IRON
             ===================================================================== */}
          {isBeat1 && (
            <g>
              {/* ---------------------------------------------------------------
                  1. MULTI-SUMMIT SERRATED CREST & OVERLAPPING GEOLOGICAL FACETS
                     Authentic organic curves (انحنائات), natural ridges, and sandstone strata.
                 --------------------------------------------------------------- */}

              {/* BACK SILHOUETTE BASE (Dark Desert Sandstone Foundation) */}
              <path
                d="M -60 840 L -60 620 C 40 560, 140 510, 240 480 C 320 460, 390 490, 460 430 C 490 395, 520 375, 550 360 C 580 350, 610 380, 640 320 C 680 330, 720 360, 760 380 C 800 400, 840 435, 875 440 C 920 410, 960 415, 990 420 C 1050 435, 1110 490, 1160 560 L 1160 840 Z"
                fill={`url(#rock-base-${uid})`}
              />

              {/* FACET A: CENTRAL SUNLIT MOUNTAIN FACE (East slope of Main Horn 640, 320) */}
              <path
                d="M 640 320 C 680 335, 720 355, 760 380 C 820 465, 880 550, 940 650 C 980 710, 1010 770, 1060 840 L 650 840 C 660 770, 645 680, 660 580 C 640 490, 655 410, 640 320 Z"
                fill={`url(#rock-sun-high-${uid})`}
                stroke="#b45309"
                strokeWidth={1.8}
              />

              {/* FACET B: CENTRAL SHADED COULOIR FACE (West slope descending into twilight ravine) */}
              <path
                d="M 640 320 C 655 410, 640 490, 660 580 C 645 680, 660 770, 650 840 L 300 840 C 360 710, 420 610, 480 510 C 515 465, 550 420, 640 320 Z"
                fill={`url(#rock-shad-deep-${uid})`}
                stroke="#0f172a"
                strokeWidth={2}
              />

              {/* FACET C: WEST SUMMIT SUNLIT TERRACE (West Horn 550, 360) */}
              <path
                d="M 550 360 C 580 375, 610 395, 640 320 C 550 420, 515 465, 480 510 C 420 610, 360 710, 300 840 L 180 840 C 240 730, 310 620, 380 520 C 430 460, 500 410, 550 360 Z"
                fill={`url(#rock-sun-mid-${uid})`}
                stroke="#78350f"
                strokeWidth={1.8}
              />

              {/* FACET D: FAR WEST SHADED CLIFF BUTTRESS (x: -60 to 300) */}
              <path
                d="M -60 620 C 40 560, 140 510, 240 480 C 300 460, 340 480, 380 520 C 310 620, 240 730, 180 840 L -60 840 Z"
                fill={`url(#rock-shad-high-${uid})`}
                stroke="#1e1b4b"
                strokeWidth={1.8}
              />

              {/* FACET E: EAST SUMMIT CLIFF BUTTRESS (x: 760 to 1160) */}
              <path
                d="M 760 380 C 800 400, 840 435, 875 440 C 920 410, 960 415, 990 420 C 1050 435, 1110 490, 1160 560 L 1160 840 L 1060 840 C 1010 770, 980 710, 940 650 C 880 550, 820 465, 760 380 Z"
                fill={`url(#rock-sun-low-${uid})`}
                stroke="#78350f"
                strokeWidth={2}
              />

              {/* ---------------------------------------------------------------
                  2. STRATIFIED ROCK LAYERS & SEDIMENT BANDS (انحنائات وتعرجات صخرية)
                     Follow the natural dip and strike of the desert mountains.
                 --------------------------------------------------------------- */}
              <path
                d="M 480 390 Q 560 410 640 430 Q 720 450 800 475"
                stroke="#fef08a"
                strokeWidth={2}
                fill="none"
                opacity={0.8}
              />
              <path
                d="M 380 470 Q 520 445 660 460 Q 800 475 920 520"
                stroke="#fef08a"
                strokeWidth={2.4}
                fill="none"
                opacity={0.75}
              />
              <path
                d="M 320 550 Q 480 525 640 540 Q 800 555 960 610"
                stroke="#f59e0b"
                strokeWidth={2.6}
                fill="none"
                opacity={0.8}
              />
              <path
                d="M 260 630 Q 450 605 640 620 Q 820 635 990 695"
                stroke="#d97706"
                strokeWidth={2.8}
                fill="none"
                opacity={0.82}
              />
              <path
                d="M 200 720 Q 420 690 640 705 Q 840 720 1030 780"
                stroke="#9a3412"
                strokeWidth={3}
                fill="none"
                opacity={0.85}
              />

              {/* Shadow Couloir Gully Fractures */}
              <path
                d="M 640 320 Q 610 420 570 510 Q 520 610 460 720"
                stroke="#0f172a"
                strokeWidth={4.5}
                fill="none"
                opacity={0.9}
              />
              <path
                d="M 550 420 Q 490 520 430 620 Q 370 730 310 840"
                stroke="#0f172a"
                strokeWidth={4}
                fill="none"
                opacity={0.85}
              />

              {/* ---------------------------------------------------------------
                  3. HARMONIC GOLDEN TASBIH VEINS (تأويب الجبال بالتسبيح)
                     Pulsing veins of divine light coursing through rock fissures.
                 --------------------------------------------------------------- */}
              <g opacity={0.75 + tasbihPulse * 0.25}>
                {/* Main Horn Spine Fissure */}
                <path
                  d="M 640 320 Q 655 410 640 490 T 660 580 T 645 680 T 660 770 T 650 840"
                  stroke="#fef08a"
                  strokeWidth={4.2 + tasbihPulse * 2.5}
                  fill="none"
                  strokeLinecap="round"
                  filter={`url(#tasbih-glow-${uid})`}
                />
                {/* Transverse Vein into Sunlit Face */}
                <path
                  d="M 640 490 Q 720 520 810 560 T 930 630"
                  stroke="#fef08a"
                  strokeWidth={3 + tasbihPulse * 1.6}
                  fill="none"
                  strokeLinecap="round"
                  filter={`url(#tasbih-glow-${uid})`}
                />
                {/* Transverse Vein into West Summit */}
                <path
                  d="M 640 430 Q 560 450 490 495 T 410 570"
                  stroke="#fde047"
                  strokeWidth={2.8 + tasbihPulse * 1.5}
                  fill="none"
                  strokeLinecap="round"
                  filter={`url(#tasbih-glow-${uid})`}
                />

                {/* Acoustic Soundwave Shockwave Rings Radiating from Main Horn 640, 320 */}
                {[90, 160, 245, 340].map((rad, aIdx) => {
                  const aOp = Math.max(0, 0.65 - aIdx * 0.12) * tasbihWave;
                  return (
                    <circle
                      key={`hero-wave-${aIdx}`}
                      cx="640"
                      cy="320"
                      r={rad * (1 + tasbihWave * 0.15)}
                      fill="none"
                      stroke="#fef08a"
                      strokeWidth={3.5 - aIdx * 0.5}
                      strokeDasharray="18 24"
                      opacity={aOp}
                      filter={`url(#tasbih-glow-${uid})`}
                    />
                  );
                })}
              </g>

              {/* ---------------------------------------------------------------
                  4. HERO SOARING FALCON (وَالطَّيْرَ)
                     Rendered ONLY during Beat 1c (Recitation: "وَالطَّيْرَ", 9.8s to 11.6s).
                     Camera zooms deep (3.4x) directly onto this bird.
                     Features articulated primary flight feathers, realistic wing flex,
                     hooked beak, raptor eye, and golden tasbih aura.
                 --------------------------------------------------------------- */}
              {isFalconBeat && (
                <g
                  transform={`translate(${540 + falconFloatX}, ${460 + falconFloatY}) rotate(${falconBank})`}
                  style={{
                    filter: "drop-shadow(0 6px 18px rgba(234, 179, 8, 0.5))",
                  }}
                >
                  {/* Divine Tasbih Radiance Bloom */}
                  <circle cx="0" cy="0" r="90" fill={`url(#falcon-halo-${uid})`} opacity={0.85} />

                  {/* Acoustic Praise Halo Ring Around Bird */}
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={78 * (1 + tasbihPulse * 0.1)}
                    ry={48 * (1 + tasbihPulse * 0.1)}
                    fill="none"
                    stroke="#fef08a"
                    strokeWidth={2.4}
                    strokeDasharray="8 12"
                    opacity={0.75 + tasbihPulse * 0.25}
                  />

                  {/* Bird Body Drop Shadow on Air */}
                  <ellipse cx="0" cy="4" rx="22" ry="7.5" fill="#0f172a" opacity={0.3} />

                  {/* Fanned Tail Feathers */}
                  <g transform="translate(0, 22)">
                    <polygon points="-8,0 -18,28 -12,30 -6,0" fill="#cbd5e1" stroke="#475569" strokeWidth={1} />
                    <polygon points="-4,0 -9,33 -3,34 -1,0" fill="#e2e8f0" stroke="#475569" strokeWidth={1} />
                    <polygon points="0,0 -3,35 3,35 0,0" fill="#f8fafc" stroke="#475569" strokeWidth={1} />
                    <polygon points="4,0 9,33 3,34 1,0" fill="#e2e8f0" stroke="#475569" strokeWidth={1} />
                    <polygon points="8,0 18,28 12,30 6,0" fill="#cbd5e1" stroke="#475569" strokeWidth={1} />
                    {/* Tail Terminal Dark Bar */}
                    <path d="M -16 24 Q 0 30 16 24" stroke="#1e293b" strokeWidth={2.5} fill="none" />
                  </g>

                  {/* LEFT WING (Deeply Articulated with 6 Separated Primary Flight Quills) */}
                  <g>
                    {/* Wing Base & Coverts */}
                    <path
                      d={`M -6 -2 Q -35 ${-25 + wingBeat} -75 ${-18 + wingBeat * 1.3 + wingFlex} Q -45 ${-5 + wingBeat * 0.7} -6 8 Z`}
                      fill="#f8fafc"
                      stroke="#475569"
                      strokeWidth={1.8}
                    />
                    {/* Primary Flight Feathers (Remiges) - individually flexed quills */}
                    {[-75, -68, -60, -52, -44, -36].map((fx, fIdx) => (
                      <path
                        key={`left-primary-${fIdx}`}
                        d={`M ${fx} ${-18 + wingBeat * 1.3 + wingFlex + fIdx * 3} Q ${fx - 14} ${-32 + wingBeat * 1.5 + fIdx * 2} ${fx - 8} ${-22 + wingBeat * 1.3}`}
                        fill="#e2e8f0"
                        stroke="#334155"
                        strokeWidth={1.2}
                      />
                    ))}
                    {/* Secondary Feather Ribs */}
                    <line x1="-18" y1="0" x2="-48" y2={-10 + wingBeat * 0.9} stroke="#cbd5e1" strokeWidth={1.4} />
                    <line x1="-14" y1="4" x2="-38" y2={-4 + wingBeat * 0.7} stroke="#cbd5e1" strokeWidth={1.4} />
                  </g>

                  {/* RIGHT WING (Deeply Articulated with 6 Separated Primary Flight Quills) */}
                  <g>
                    {/* Wing Base & Coverts */}
                    <path
                      d={`M 6 -2 Q 35 ${-25 + wingBeat} 75 ${-18 + wingBeat * 1.3 + wingFlex} Q 45 ${-5 + wingBeat * 0.7} 6 8 Z`}
                      fill="#f8fafc"
                      stroke="#475569"
                      strokeWidth={1.8}
                    />
                    {/* Primary Flight Feathers (Remiges) */}
                    {[75, 68, 60, 52, 44, 36].map((fx, fIdx) => (
                      <path
                        key={`right-primary-${fIdx}`}
                        d={`M ${fx} ${-18 + wingBeat * 1.3 + wingFlex + fIdx * 3} Q ${fx + 14} ${-32 + wingBeat * 1.5 + fIdx * 2} ${fx + 8} ${-22 + wingBeat * 1.3}`}
                        fill="#e2e8f0"
                        stroke="#334155"
                        strokeWidth={1.2}
                      />
                    ))}
                    {/* Secondary Feather Ribs */}
                    <line x1="18" y1="0" x2="48" y2={-10 + wingBeat * 0.9} stroke="#cbd5e1" strokeWidth={1.4} />
                    <line x1="14" y1="4" x2="38" y2={-4 + wingBeat * 0.7} stroke="#cbd5e1" strokeWidth={1.4} />
                  </g>

                  {/* Falcon Torso & Chest Plumage */}
                  <ellipse cx="0" cy="2" rx="14" ry="18" fill="#f8fafc" stroke="#334155" strokeWidth={1.8} />
                  <path d="M -8 8 Q 0 16 8 8" stroke="#cbd5e1" strokeWidth={1.5} fill="none" />
                  <path d="M -6 0 Q 0 8 6 0" stroke="#cbd5e1" strokeWidth={1.5} fill="none" />

                  {/* Tucked Golden Talons */}
                  <ellipse cx="-5" cy="18" rx="3.5" ry="2.2" fill="#f59e0b" stroke="#78350f" strokeWidth={0.8} />
                  <ellipse cx="5" cy="18" rx="3.5" ry="2.2" fill="#f59e0b" stroke="#78350f" strokeWidth={0.8} />

                  {/* Falcon Head & Face */}
                  <ellipse cx="0" cy="-14" rx="9" ry="8" fill="#f8fafc" stroke="#334155" strokeWidth={1.6} />
                  {/* Hooked Golden Beak */}
                  <path
                    d="M -3 -16 L 0 -24 L 3 -16 Z"
                    fill="#f59e0b"
                    stroke="#b45309"
                    strokeWidth={1}
                  />
                  <circle cx="0" cy="-18" r="1.5" fill="#78350f" />
                  {/* Expressive Raptor Eyes */}
                  <circle cx="-4" cy="-14" r="2.2" fill="#0f172a" />
                  <circle cx="-4" cy="-14" r="1.5" fill="#f59e0b" />
                  <circle cx="-4.5" cy="-14.5" r="0.7" fill="#ffffff" />
                  <circle cx="4" cy="-14" r="2.2" fill="#0f172a" />
                  <circle cx="4" cy="-14" r="1.5" fill="#f59e0b" />
                  <circle cx="3.5" cy="-14.5" r="0.7" fill="#ffffff" />
                </g>
              )}

              {/* ---------------------------------------------------------------
                  5. STAGE FLOOR: Terraced Granite Crags & Miraculous Softened Iron
                 --------------------------------------------------------------- */}
              <path
                d="M -50 830 L 220 820 L 460 835 L 720 820 L 980 835 L 1130 820 L 1130 960 L -50 960 Z"
                fill="#292524"
                stroke="#1c1917"
                strokeWidth={2.4}
              />
              <path
                d="M -50 865 Q 360 845 740 855 T 1130 860 L 1130 960 L -50 960 Z"
                fill="#1c1917"
              />
              {[60, 180, 340, 520, 680, 840, 990].map((mx, mIdx) => (
                <path
                  key={`moss-${mIdx}`}
                  d={`M ${mx} 826 Q ${mx + 18} 820 ${mx + 36} 826 Q ${mx + 18} 832 ${mx} 826`}
                  fill="#15803d"
                  opacity={0.75}
                />
              ))}
              <ellipse
                cx={540 + Math.sin(now * 1.5) * 45}
                cy="840"
                rx="580"
                ry="24"
                fill="#fef08a"
                opacity={0.22}
              />

              {/* Softened Iron on Carved Plinth (Transitions from solid ingot to soft dough) */}
              <SoftenedIron pal={pal} x={290} y={830} scale={1.08} t={now} />
            </g>
          )}

          {/* BEAT 2 FLOOR: Hewn Limestone Armory Platform & Chainmail Armor */}
          {isBeat2 && (
            <g>
              <rect x="-50" y="825" width="1180" height="140" fill="#292524" stroke="#44403c" strokeWidth={2} />
              {[-30, 140, 310, 480, 650, 820, 990].map((fx, fIdx) => (
                <g key={`paver-${fIdx}`}>
                  <line x1={fx} y1="825" x2={fx + 20} y2="960" stroke="#1c1917" strokeWidth={2.5} />
                  <circle cx={fx + 10} cy="860" r="2.2" fill="#ca8a04" opacity={0.85} />
                  <circle cx={fx + 15} cy="910" r="2.2" fill="#ca8a04" opacity={0.85} />
                </g>
              ))}
              <line x1="-50" y1="875" x2="1130" y2="875" stroke="#1c1917" strokeWidth={2.4} />
              <line x1="-50" y1="925" x2="1130" y2="925" stroke="#1c1917" strokeWidth={2.4} />
              <ChainmailArmor pal={pal} x={320} y={790} scale={1.08} t={now} />
            </g>
          )}

          {/* BEAT 3 FLOOR: Polished Marble Terrace, Subjugated Wind Jets & Molten Copper Spring */}
          {isBeat3 && (
            <g>
              <rect x="-50" y="825" width="1180" height="140" fill="#f8fafc" />
              {[120, 340, 560, 780, 1000].map((mx, mIdx) => (
                <g key={`marble-star-${mIdx}`} transform={`translate(${mx}, 875)`}>
                  <polygon points="0,-18 13,-13 18,0 13,13 0,18 -13,13 -18,0 -13,-13" fill="#0284c7" stroke="#ca8a04" strokeWidth={1.8} />
                  <circle cx="0" cy="0" r="6" fill="#fde047" />
                </g>
              ))}
              <line x1="-50" y1="825" x2="1130" y2="825" stroke="#ca8a04" strokeWidth={3} />
              <line x1="-50" y1="835" x2="1130" y2="835" stroke="#0284c7" strokeWidth={1.8} />

              {/* Dynamic Wind Streams Sweeping Low Across Terrace Floor */}
              {[818, 832, 850].map((wy, wIdx) => {
                const wx = ((now * 950 + wIdx * 450) % 2400) - 700;
                return (
                  <path
                    key={`floor-wind-${wIdx}`}
                    d={`M ${wx} ${wy} Q ${wx + 350} ${wy - 18} ${wx + 750} ${wy + 12}`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth={4.5 - wIdx}
                    strokeLinecap="round"
                    opacity={0.75}
                  />
                );
              })}

              {/* The Spring of Molten Copper (وَأَسَلْنَا لَهُ عَيْنَ الْقِطْرِ) */}
              <MoltenCopperSpring pal={pal} x={780} y={790} scale={1.12} t={now} />
            </g>
          )}

          {/* BEAT 4 FLOOR: Megalithic Masonry, Basins (جفان كالجواب), Anchored Cauldrons (قدور راسيات) & Guardian Blaze */}
          {isBeat4 && (
            <g>
              <rect x="-50" y="825" width="1180" height="140" fill="#18181b" stroke="#27272a" strokeWidth={2.5} />
              {[0, 240, 520, 780, 1020].map((bx, bIdx) => (
                <g key={`ashlar-${bIdx}`}>
                  <line x1={bx} y1="825" x2={bx} y2="960" stroke="#09090b" strokeWidth={3.5} />
                  <path d={`M ${bx + 35} 845 L ${bx + 45} 855 L ${bx + 55} 845`} fill="none" stroke="#71717a" strokeWidth={1.5} />
                </g>
              ))}
              {[160, 220, 280, 680, 740, 800].map((rx, rIdx) => (
                <ellipse key={`roller-${rIdx}`} cx={rx} cy="836" rx="22" ry="7" fill="#451a03" stroke="#1c1917" strokeWidth={1.8} />
              ))}

              {/* -------------------------------------------------------------
                  1. GIANT RESERVOIR BASIN (جِفَانٍ كَالْجَوَابِ)
                     Immense stone-carved cistern reservoir as wide as a pool.
                 ------------------------------------------------------------- */}
              <g transform="translate(100, 810)">
                <ellipse cx="0" cy="22" rx="75" ry="20" fill="#09090b" opacity={0.6} />
                {/* Stepped Carved Limestone Pedestal */}
                <path d="M -70 12 L 70 12 L 60 26 L -60 26 Z" fill="#27272a" stroke="#18181b" strokeWidth={2} />
                {/* Outer Cistern Basin Wall */}
                <path
                  d="M -68 -12 C -80 6, -75 16, 0 16 C 75 16, 80 6, 68 -12 Z"
                  fill="#3f3f46"
                  stroke="#18181b"
                  strokeWidth={2.2}
                />
                {/* Ornate Bronze Rim Lip */}
                <ellipse cx="0" cy="-12" rx="68" ry="18" fill="#ca8a04" stroke="#78350f" strokeWidth={1.8} />
                {/* Shimmering Water Reservoir Surface */}
                <ellipse cx="0" cy="-12" rx="62" ry="14" fill="#0284c7" />
                <ellipse cx={Math.sin(now * 2) * 8} cy="-13" rx="42" ry="8" fill="#38bdf8" opacity={0.7} />
                <ellipse cx={-Math.sin(now * 2) * 5} cy="-12" rx="20" ry="4" fill="#e0f2fe" opacity={0.8} />
              </g>

              {/* -------------------------------------------------------------
                  2. MONOLITHIC ASHLAR STONE BLOCK & JINN CHISEL SPARKS
                     Carved by JinnWorker1 and JinnWorker2.
                 ------------------------------------------------------------- */}
              <g transform="translate(605, 805)">
                {/* Shadow */}
                <ellipse cx="0" cy="25" rx="55" ry="14" fill="#000000" opacity={0.65} />
                {/* Monolithic Granite Block */}
                <polygon points="-46,8 0,-14 48,-6 48,18 0,26 -46,18" fill="#3f3f46" stroke="#18181b" strokeWidth={2.4} />
                <polygon points="0,-14 48,-6 48,18 0,26" fill="#27272a" stroke="#18181b" strokeWidth={1.8} />
                {/* Carved Masonry Grooves & Chisel Marks */}
                <line x1="-32" y1="12" x2="-6" y2="4" stroke="#71717a" strokeWidth={2} />
                <line x1="-30" y1="16" x2="-4" y2="8" stroke="#71717a" strokeWidth={2} />
                <line x1="12" y1="-2" x2="38" y2="4" stroke="#52525b" strokeWidth={2} />

                {/* Dynamic Chisel Impact Sparks (Bursting during Jinn strike) */}
                {Math.abs(Math.sin(now * 5.2)) > 0.45 && (
                  <g transform="translate(-25, 6)">
                    {[
                      { dx: -18, dy: -14 },
                      { dx: -12, dy: -26 },
                      { dx: 4, dy: -28 },
                      { dx: 16, dy: -18 },
                      { dx: 22, dy: -8 },
                    ].map((spk, spkIdx) => (
                      <line
                        key={`chisel-spk-${spkIdx}`}
                        x1="0"
                        y1="0"
                        x2={spk.dx}
                        y2={spk.dy}
                        stroke={spkIdx % 2 === 0 ? "#fef08a" : "#ea580c"}
                        strokeWidth={2}
                        strokeLinecap="round"
                      />
                    ))}
                    <circle cx="0" cy="0" r="4.5" fill="#ffffff" />
                  </g>
                )}
              </g>

              {/* -------------------------------------------------------------
                  3. ANCHORED MASSIVE CAULDRON (قُدُورٍ رَّاسِيَاتٍ)
                     Stationary immense bronze cauldron anchored into stone.
                 ------------------------------------------------------------- */}
              <g transform="translate(430, 808)">
                <ellipse cx="0" cy="22" rx="44" ry="12" fill="#000000" opacity={0.6} />
                {/* Heavy Carved Basalt Anchoring Legs */}
                <rect x="-32" y="10" width="12" height="16" rx="2" fill="#18181b" stroke="#09090b" strokeWidth={1.5} />
                <rect x="20" y="10" width="12" height="16" rx="2" fill="#18181b" stroke="#09090b" strokeWidth={1.5} />
                <rect x="-6" y="12" width="12" height="14" rx="2" fill="#18181b" stroke="#09090b" strokeWidth={1.5} />
                {/* Cauldron Belly */}
                <path
                  d="M -38 -8 C -44 14, -30 22, 0 22 C 30 22, 44 14, 38 -8 Z"
                  fill="#78350f"
                  stroke="#451a03"
                  strokeWidth={2.4}
                />
                {/* Heavy Rim Collar */}
                <ellipse cx="0" cy="-8" rx="38" ry="10" fill="#92400e" stroke="#451a03" strokeWidth={2} />
                <ellipse cx="0" cy="-8" rx="32" ry="7" fill="#451a03" />
                {/* Massive Forged Iron Side Ring-Handles */}
                <path d="M -38 -4 C -48 -4, -48 10, -38 10" fill="none" stroke="#292524" strokeWidth={3.5} strokeLinecap="round" />
                <path d="M 38 -4 C 48 -4, 48 10, 38 10" fill="none" stroke="#292524" strokeWidth={3.5} strokeLinecap="round" />
                {/* Simmering Wisps of Steam */}
                <path
                  d={`M -8 -14 Q -14 ${-28 + Math.sin(now * 3) * 5} -6 -42`}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  opacity={0.5}
                />
                <path
                  d={`M 8 -14 Q 14 ${-30 + Math.cos(now * 2.8) * 5} 6 -46`}
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  opacity={0.45}
                />
              </g>

              {/* Guardian Blaze (عذاب السعير) Presided over by Sulaiman */}
              <GuardianBlaze pal={pal} x={910} y={780} scale={1.12} t={now} />
            </g>
          )}
        </g>
      </g>
    );
  }

  // =========================================================================
  // FOREGROUND PASS (Rendered in front of actors for immersive 3D depth)
  // =========================================================================
  return (
    <g>
      {/* BEAT 3 FOREGROUND: Rushing Aerodynamic Wind Streams Across Screen */}
      {isBeat3 && (
        <g>
          {[
            { y: 440, spd: 1.6, w: 22, color: "#ffffff", op: 0.65 },
            { y: 580, spd: 2.1, w: 28, color: "#38bdf8", op: 0.7 },
            { y: 720, spd: 1.8, w: 32, color: "#ffffff", op: 0.8 },
            { y: 840, spd: 2.4, w: 24, color: "#fef08a", op: 0.65 },
          ].map((fgWind, fgIdx) => {
            const fx = ((now * 650 * fgWind.spd + fgIdx * 380) % 2600) - 700;
            return (
              <g key={`fg-wind-${fgIdx}`}>
                <path
                  d={`M ${fx} ${fgWind.y} C ${fx + 300} ${fgWind.y - 45}, ${fx + 700} ${fgWind.y + 35}, ${fx + 1100} ${fgWind.y}`}
                  fill="none"
                  stroke={fgWind.color}
                  strokeWidth={fgWind.w}
                  strokeLinecap="round"
                  opacity={fgWind.op}
                  style={{ filter: "drop-shadow(0 2px 8px rgba(56, 189, 248, 0.4))" }}
                />
              </g>
            );
          })}

          {/* High-speed flying desert leaves and golden sparkles whistling in foreground */}
          {Array.from({ length: 16 }).map((_, fIdx) => {
            const lx = ((now * 820 + fIdx * 140) % 1900) - 400;
            const ly = 380 + ((fIdx * 43 + Math.sin(now * 5 + fIdx) * 55) % 480);
            return (
              <ellipse
                key={`fg-leaf-${fIdx}`}
                cx={lx}
                cy={ly}
                rx={8}
                ry={3.5}
                fill={fIdx % 2 === 0 ? "#fde047" : "#38bdf8"}
                transform={`rotate(${now * 240 + fIdx * 60} ${lx} ${ly})`}
                opacity={0.85}
              />
            );
          })}
        </g>
      )}

      {/* BEAT 4 FOREGROUND: Ambient Sa'eer Firelight Glow and Rising Embers */}
      {isBeat4 && (
        <g>
          {/* Sa'eer Fireglow in Bottom Right */}
          <circle cx="910" cy="780" r="140" fill="#ea580c" opacity={0.18 + torchPulse * 0.08} />
          {/* Drifting Smokeless Fire Sparks */}
          {Array.from({ length: 12 }).map((_, eIdx) => {
            const ey = 820 - ((now * (50 + eIdx * 12) + eIdx * 45) % 280);
            const ex = 860 + Math.sin(now * 3 + eIdx) * 35;
            return (
              <circle
                key={`fg-emb-${eIdx}`}
                cx={ex}
                cy={ey}
                r={2 + (eIdx % 2)}
                fill={eIdx % 2 === 0 ? "#fef08a" : "#ea580c"}
                opacity={0.7}
              />
            );
          })}
        </g>
      )}

      {/* BEAT 2 FOREGROUND: Warm Armory Forge Dust & Sparks */}
      {isBeat2 && (
        <g>
          {Array.from({ length: 10 }).map((_, aIdx) => {
            const ay = 810 - ((now * 25 + aIdx * 35) % 180);
            const ax = 360 + Math.sin(now * 2 + aIdx) * 45;
            return (
              <circle
                key={`armory-dust-${aIdx}`}
                cx={ax}
                cy={ay}
                r={1.5}
                fill="#ca8a04"
                opacity={0.5}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};
