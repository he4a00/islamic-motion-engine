import React from "react";
import type { SceneSetProps } from "./types";

/**
 * Dedicated Scene Set for Prophet Ibrahim & The Miraculous Cool Fire (Surah Al-Anbiya 21:58-70)
 *
 * Visual Stages:
 * 1. Babylonian Temple Sanctuary (Beats 1-9):
 *    - Stepped Babylonian Ziggurat in the deep horizon.
 *    - Lapis-lazuli glazed brick walls with crenellations, rosette bands, and city braziers.
 * 2. Colossal Raging Furnace ("بُنْيَانًا فِي الْجَحِيمِ" - Beats 10-11, now: 113.5s - 125.7s):
 *    - Gargantuan towering inferno soaring up beyond the top of the frame.
 *    - Massive cyclopean stone furnace pit rampart with glowing basalt mortar.
 *    - Roaring multi-tiered flame tongues (crimson, fiery orange, incandescent gold/white core).
 *    - Billowing black-and-ember smoke clouds, heat haze, and thousands of rising sparks.
 * 3. Miraculous Cool Fire Oasis ("بَرْدًا وَسَلَامًا" - Beat 12, now: 125.7s - 136.7s):
 *    - In the center around Prophet Ibrahim, the flames miraculously part and transform into
 *      serene jade-emerald, turquoise, and soothing Noor.
 *    - Heavenly light shaft descending from the sky; gentle floating flower petals.
 *    - Raging heat remains fierce on the outer edges, highlighting the divine protection.
 * 4. Golden Dawn of Monotheistic Triumph (Beat 13, now: 136.7s - 145.8s):
 *    - Radiant golden sun rising over the Babylonian horizon with palms and peaceful sky.
 */
export const IbrahimFireSet: React.FC<SceneSetProps> = ({
  pal,
  world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const isFurnaceTime = world.fire > 0.3;
  const isCoolFireTime = world.fire > 0.3 && (world.creation > 0.4 || world.glow > 0.7);
  const isDawnTriumph = world.rise > 0.4 || (world.glow > 0.8 && world.fire < 0.2);

  // Dynamic animation clocks
  const flameFast = Math.sin(now * 9.2) * 12;
  const flameMid = Math.cos(now * 6.5) * 16;
  const noorBreathe = 0.88 + Math.sin(now * 1.8) * 0.12;

  // Background Pass
  if (pass === "bg") {
    return (
      <g>
        <defs>
          {/* Stepped Babylonian Ziggurat Gradient */}
          <linearGradient id={`ib-ziggurat-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#451a03" />
            <stop offset="60%" stopColor="#292524" />
            <stop offset="100%" stopColor="#0c0a09" />
          </linearGradient>

          {/* Glazed Lapis-Lazuli Brickwork */}
          <linearGradient id={`ib-lapis-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="50%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>

          {/* Raging Furnace Apocalyptic Sky Gradient */}
          <radialGradient id={`ib-furnace-sky-${uid}`} cx="50%" cy="85%" r="85%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity={0.98} />
            <stop offset="18%" stopColor="#f97316" stopOpacity={0.95} />
            <stop offset="45%" stopColor="#dc2626" stopOpacity={0.92} />
            <stop offset="75%" stopColor="#7f1d1d" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#180b0b" stopOpacity={0.99} />
          </radialGradient>

          {/* Soaring Background Flame Tongue Gradient (Crimson to Yellow) */}
          <linearGradient id={`ib-flame-tall-${uid}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#7f1d1d" />
            <stop offset="25%" stopColor="#dc2626" />
            <stop offset="55%" stopColor="#f97316" />
            <stop offset="85%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          {/* Midground Flame Tongue (Amber-Gold Core) */}
          <linearGradient id={`ib-flame-core-${uid}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#c2410c" />
            <stop offset="40%" stopColor="#f97316" />
            <stop offset="75%" stopColor="#fde047" />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>

          {/* Miraculous Celestial Cool Fire Beam */}
          <linearGradient id={`ib-noor-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
            <stop offset="35%" stopColor="#67e8f9" stopOpacity={0.7} />
            <stop offset="70%" stopColor="#10b981" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#059669" stopOpacity={0} />
          </linearGradient>

          {/* Cool Fire Jade Aura */}
          <radialGradient id={`ib-cool-fire-glow-${uid}`} cx="50%" cy="70%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.95} />
            <stop offset="25%" stopColor="#a7f3d0" stopOpacity={0.85} />
            <stop offset="55%" stopColor="#34d399" stopOpacity={0.7} />
            <stop offset="80%" stopColor="#059669" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#064e3b" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* =========================================================================
            LAYER 0.1: Distant Sky / Colossal Inferno Fire Wall / Architecture
           ========================================================================= */}
        <g transform={layer(0.1)}>
          {isFurnaceTime ? (
            /* --- GARGANTUAN RAGING FURNACE SKY & TOWERING FLAME WALLS --- */
            <g>
              {/* Apocalyptic Red-Orange Furnace Sky Fill */}
              <rect x="-100" y="-200" width="1280" height="1350" fill={`url(#ib-furnace-sky-${uid})`} />

              {/* Massive Towering Flame Spires (Covering from y=850 up to y=50!) */}
              {[-60, 60, 180, 300, 420, 540, 660, 780, 900, 1020, 1140].map((fx, fIdx) => {
                const waveA = Math.sin(now * 7.8 + fIdx * 1.5) * 22;
                const waveB = Math.cos(now * 5.4 + fIdx * 2.1) * 18;
                const peakY = 80 + (fIdx % 3) * 60 + waveA;
                const widthSpire = 160 + (fIdx % 2) * 40;

                return (
                  <path
                    key={`tall-flame-${fIdx}`}
                    d={`M ${fx - widthSpire / 2} 850
                        C ${fx - widthSpire * 0.4} ${450 + waveB} ${fx - 30} ${peakY + 120} ${fx + waveA} ${peakY}
                        C ${fx + 30} ${peakY + 120} ${fx + widthSpire * 0.4} ${450 - waveB} ${fx + widthSpire / 2} 850 Z`}
                    fill={`url(#ib-flame-tall-${uid})`}
                    opacity={0.75}
                  />
                );
              })}

              {/* Secondary Blazing Amber Core Flames */}
              {[-20, 120, 260, 400, 540, 680, 820, 960, 1100].map((fx, fIdx) => {
                const waveCore = Math.sin(now * 10.5 + fIdx * 1.8) * 16;
                const peakY = 180 + (fIdx % 4) * 50 + waveCore;
                return (
                  <path
                    key={`core-flame-${fIdx}`}
                    d={`M ${fx - 70} 850
                        C ${fx - 50} 550 ${fx - 15} ${peakY + 80} ${fx + waveCore} ${peakY}
                        C ${fx + 15} ${peakY + 80} ${fx + 50} 550 ${fx + 70} 850 Z`}
                    fill={`url(#ib-flame-core-${uid})`}
                    opacity={0.88}
                  />
                );
              })}

              {/* Billowing Black Charcoal Smoke Clouds rolling at the top */}
              {Array.from({ length: 8 }).map((_, sIdx) => {
                const sx = (sIdx * 160 + now * 25) % 1200 - 60;
                const sy = 40 + Math.sin(now * 2 + sIdx) * 25;
                return (
                  <ellipse
                    key={`furnace-smoke-${sIdx}`}
                    cx={sx}
                    cy={sy}
                    rx={110}
                    ry={55}
                    fill="#180b0b"
                    opacity={0.55}
                  />
                );
              })}
            </g>
          ) : isDawnTriumph ? (
            /* --- GOLDEN DAWN TRIUMPH HORIZON --- */
            <g>
              <rect x="-100" y="-100" width="1280" height="1050" fill={`url(#ib-dawn-sky-${uid})`} />
              {/* Radiating Sunrise Beams */}
              <circle cx="540" cy="720" r="280" fill="#fef08a" opacity={0.35} />
            </g>
          ) : (
            /* --- BABYLONIAN TEMPLE & DISTANT HORIZON --- */
            <g>
              {/* Stepped Ziggurat Silhouetted on Left Horizon */}
              <g opacity={0.65}>
                <polygon points="-80,780 280,780 240,680 -40,680" fill={`url(#ib-ziggurat-${uid})`} />
                <polygon points="-20,680 220,680 190,600 10,600" fill={`url(#ib-ziggurat-${uid})`} />
                <polygon points="30,600 170,600 150,540 50,540" fill={`url(#ib-ziggurat-${uid})`} />
                <rect x="75" y="490" width="50" height="50" fill="#78350f" stroke="#292524" strokeWidth={2} />
              </g>

              {/* Distant Palms on Right Horizon */}
              <g opacity={0.5}>
                <line x1="880" y1="780" x2="890" y2="690" stroke="#451a03" strokeWidth={3.5} strokeLinecap="round" />
                <line x1="940" y1="780" x2="945" y2="705" stroke="#451a03" strokeWidth={3} strokeLinecap="round" />
                <line x1="1000" y1="780" x2="995" y2="680" stroke="#451a03" strokeWidth={4} strokeLinecap="round" />
              </g>
            </g>
          )}
        </g>

        {/* =========================================================================
            LAYER 0.35: Midground Architecture / Cyclopean Fire Rampart ("بنيانًا")
           ========================================================================= */}
        <g transform={layer(0.35)}>
          {isFurnaceTime ? (
            /* Cyclopean Giant Stone Fire Enclosure Wall */
            <g>
              {/* Dark Basalt Stone Wall Blocks */}
              <polygon
                points="-50,850 1130,850 1130,730 -50,730"
                fill="#18181b"
                stroke="#7f1d1d"
                strokeWidth={3}
              />
              {/* Fiery Red Glowing Mortar Seams */}
              <line x1="-50" y1="770" x2="1130" y2="770" stroke="#ef4444" strokeWidth={2.4} opacity={0.8} />
              <line x1="-50" y1="810" x2="1130" y2="810" stroke="#f97316" strokeWidth={2.4} opacity={0.8} />
              {/* Vertical Joint Mortar Cracks */}
              {Array.from({ length: 16 }).map((_, bIdx) => (
                <line
                  key={`stone-joint-${bIdx}`}
                  x1={bIdx * 75}
                  y1={730 + (bIdx % 2) * 40}
                  x2={bIdx * 75}
                  y2={770 + (bIdx % 2) * 40}
                  stroke="#ef4444"
                  strokeWidth={2}
                  opacity={0.75}
                />
              ))}

              {/* Massive Timber & Wood Pyre Base at Floor */}
              <g>
                {/* Glowing Red Coals Bed */}
                <ellipse cx="540" cy="845" rx="580" ry="22" fill="#ef4444" opacity={0.65} />
                {/* Burning Charcoal & Cedar Logs */}
                {Array.from({ length: 14 }).map((_, lIdx) => (
                  <line
                    key={`furnace-log-${lIdx}`}
                    x1={lIdx * 80 - 30}
                    y1={848 + (lIdx % 2) * 4}
                    x2={lIdx * 80 + 55}
                    y2={844 + (lIdx % 3) * 3}
                    stroke="#451a03"
                    strokeWidth={14}
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {/* In Beat 12: Miraculous Cool Fire Sanctuary opens in the center! */}
              {isCoolFireTime && (
                <g transform="translate(540, 830)">
                  {/* Outer Radiance Shield parting the fiery red flames */}
                  <ellipse cx="0" cy="-120" rx="240" ry="220" fill="url(#ib-cool-fire-glow-)" opacity={0.92} />
                  {/* Soothing Jade Flame Spires within Sanctuary */}
                  {[-90, -40, 0, 40, 90].map((cx, cIdx) => (
                    <path
                      key={`cool-spire-${cIdx}`}
                      d={`M ${cx - 45} 20
                          C ${cx - 30} -140 ${cx - 10} -260 ${cx} -310
                          C ${cx + 10} -260 ${cx + 30} -140 ${cx + 45} 20 Z`}
                      fill="#34d399"
                      opacity={0.45}
                    />
                  ))}
                  {/* Core Celestial White Noor Dome */}
                  <ellipse cx="0" cy="-90" rx="140" ry="170" fill="#ffffff" opacity={0.35} />
                </g>
              )}
            </g>
          ) : (
            /* Babylonian Glazed Brick City Wall */
            <g>
              <polygon
                points="0,820 1080,820 1080,760 0,760"
                fill={`url(#ib-lapis-${uid})`}
                stroke="#b45309"
                strokeWidth={2}
              />
              <line x1="0" y1="785" x2="1080" y2="785" stroke="#fbbf24" strokeWidth={2.4} strokeDasharray="16 8" />
              <line x1="0" y1="800" x2="1080" y2="800" stroke="#fbbf24" strokeWidth={1.8} strokeDasharray="6 4" />

              {/* Stepped Crenellations */}
              {Array.from({ length: 22 }).map((_, cIdx) => (
                <polygon
                  key={`wall-cren-${cIdx}`}
                  points={`${cIdx * 50},760 ${cIdx * 50 + 15},760 ${cIdx * 50 + 15},744 ${cIdx * 50 + 35},744 ${cIdx * 50 + 35},760 ${cIdx * 50 + 50},760`}
                  fill="#1e3a8a"
                  stroke="#b45309"
                  strokeWidth={1.5}
                />
              ))}

              {/* Torch Standards Mounted on Walls */}
              {[-80, 220, 540, 860, 1160].map((tx, tIdx) => (
                <g key={`city-torch-${tIdx}`} transform={`translate(${tx}, 740)`}>
                  <line x1="0" y1="0" x2="0" y2="45" stroke="#78350f" strokeWidth={4.5} strokeLinecap="round" />
                  <ellipse cx="0" cy="-4" rx="14" ry="7" fill="#292524" stroke="#d97706" strokeWidth={1.5} />
                  <ellipse
                    cx="0"
                    cy={-14 + flameFast * 0.2}
                    rx={8}
                    ry={15}
                    fill="#ea580c"
                    opacity={0.88}
                  />
                  <ellipse
                    cx="0"
                    cy={-12 + flameFast * 0.15}
                    rx={4.5}
                    ry={9}
                    fill="#fef08a"
                    opacity={0.95}
                  />
                </g>
              ))}
            </g>
          )}
        </g>

        {/* =========================================================================
            LAYER 0.7: Ground Terrace Paving
           ========================================================================= */}
        <g transform={layer(0.7)}>
          <polygon
            points="0,850 1080,850 1080,1920 0,1920"
            fill={isFurnaceTime ? "#1c1917" : pal.groundDeep}
            stroke="#292524"
            strokeWidth={2}
          />
          <line
            x1="0"
            y1="850"
            x2="1080"
            y2="850"
            stroke={isFurnaceTime ? "#ef4444" : "#b45309"}
            strokeWidth={3.5}
          />
        </g>
      </g>
    );
  }

  // =========================================================================
  // FOREGROUND PASS: Atmospheric Fire Curtains, Rising Sparks & Miraculous Noor
  // =========================================================================
  return (
    <g>
      {/* 1. Gargantuan Foreground Roaring Flame Tongues framing Left & Right Edges */}
      {isFurnaceTime && (
        <g>
          {/* Left Roaring Flame Curtain */}
          <path
            d={`M -50 880
                C 50 680 120 480 ${70 + flameFast} 320
                C 140 480 180 680 180 880 Z`}
            fill="#ea580c"
            opacity={0.85}
          />
          <path
            d={`M -20 880
                C 40 720 90 560 ${50 + flameMid} 420
                C 100 560 130 720 120 880 Z`}
            fill="#facc15"
            opacity={0.92}
          />

          {/* Right Roaring Flame Curtain */}
          <path
            d={`M 900 880
                C 920 680 960 480 ${1010 + flameMid} 310
                C 1040 480 1080 680 1130 880 Z`}
            fill="#ea580c"
            opacity={0.85}
          />
          <path
            d={`M 960 880
                C 980 720 1020 560 ${1030 + flameFast} 410
                C 1060 560 1090 720 1120 880 Z`}
            fill="#facc15"
            opacity={0.92}
          />

          {/* Thousands of Rising Fiery Sparks / Embers Swirling Upward */}
          {Array.from({ length: 32 }).map((_, sIdx) => {
            const seed = (sIdx * 97) % 1080;
            const sx = (seed + Math.sin(now * 3 + sIdx) * 35) % 1080;
            const sy = (850 - ((now * 220 + sIdx * 45) % 950));
            const sz = 2.2 + (sIdx % 3) * 1.5;
            return (
              <circle
                key={`fg-spark-${sIdx}`}
                cx={sx}
                cy={sy}
                r={sz}
                fill={sIdx % 2 === 0 ? "#fef08a" : "#f97316"}
                opacity={0.85}
              />
            );
          })}
        </g>
      )}

      {/* 2. Heavenly Noor Shaft Descending During Beat 12 ("بَرْدًا وَسَلَامًا") */}
      {isCoolFireTime && (
        <g opacity={noorBreathe}>
          {/* Broad Celestial Cone */}
          <polygon
            points="460,0 620,0 750,1180 330,1180"
            fill={`url(#ib-noor-beam-${uid})`}
            opacity={0.65}
          />
          {/* Core White Divine Beam */}
          <polygon
            points="510,0 570,0 660,1180 420,1180"
            fill="#ffffff"
            opacity={0.4}
          />
          {/* Radiant Halo at Ground Contact */}
          <ellipse cx="540" cy="1160" rx="180" ry="38" fill="#67e8f9" opacity={0.5} />
          <ellipse cx="540" cy="1160" rx="95" ry="20" fill="#ffffff" opacity={0.75} />

          {/* Floating White & Jade Flower Petals (بردًا وسلامًا) */}
          {Array.from({ length: 18 }).map((_, pIdx) => {
            const px = 420 + ((pIdx * 53 + Math.sin(now * 1.5 + pIdx) * 45) % 240);
            const py = 680 + ((pIdx * 37 + now * 40) % 220);
            const pr = (now * 60 + pIdx * 40) % 360;
            return (
              <ellipse
                key={`petal-${pIdx}`}
                cx={px}
                cy={py}
                rx={6.5}
                ry={3.5}
                fill={pIdx % 3 === 0 ? "#ffffff" : "#a7f3d0"}
                stroke="#059669"
                strokeWidth={0.8}
                transform={`rotate(${pr} ${px} ${py})`}
                opacity={0.85}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};
