import React from "react";
import type { SceneSetProps } from "./types";
import { GoodPalmTree } from "../props/goodPalmTree";
import { SubterraneanRoots } from "../props/subterraneanRoots";
import { DateFruitClusters } from "../props/dateFruitClusters";
import { DesertVegetation } from "../props/desertVegetation";

/**
 * IbrahimTreeSet: Surah Ibrahim (14:24–25)
 *
 * The Parable of the Good Word (الكلمة الطيبة) and the Good Tree (الشجرة الطيبة).
 *
 * Cinematic Beats (aligned with word boundaries):
 * - Beat 1 (0.0s – 10.2s): Dawn Oasis Panorama (zoom 1.10x) — "أَلَمْ تَرَ كَيْفَ ضَرَبَ اللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً"
 * - Beat 2 (10.2s – 14.1s): Establishing the Good Palm (zoom 1.95x, focusY: 620) — "كَشَجَرَةٍ طَيِّبَةٍ"
 * - Beat 3 (14.1s – 17.3s): Subterranean Firm Roots (zoom 2.85x, focusY: 920) — "أَصْلُهَا ثَابِتٌ"
 * - Beat 4 (17.3s – 20.8s): Crown Ascending into Heaven (zoom 2.85x, focusY: 280) — "وَفَرْعُهَا فِي السَّمَاءِ"
 * - Beat 5 (20.8s – 27.2s): Macro Date Clusters (zoom 3.40x, focusY: 480) — "تُؤْتِي أُكُلَهَا كُلَّ حِينٍ بِإِذْنِ رَبِّهَا"
 * - Beat 6 (27.2s – 35.1s): Contemplative Reflection (zoom 1.50x, focusY: 760) — "وَيَضْرِبُ اللَّهُ الْأَمْثَالَ لِلنَّاسِ لَعَلَّهُمْ يَتَذَكَّرُونَ"
 */
export const IbrahimTreeSet: React.FC<SceneSetProps> = ({
  pal,
  world: _world,
  now,
  uid,
  base: _base,
  horizon: _horizon,
  layer,
  pass = "bg",
}) => {
  const isBeat1 = now < 10.2;
  const isBeat2 = now >= 10.2 && now < 14.1;
  const isBeat3 = now >= 14.1 && now < 17.3;
  const isBeat4 = now >= 17.3 && now < 20.8;
  const isBeat5 = now >= 20.8 && now < 27.2;
  const isBeat6 = now >= 27.2;

  // Root cutaway opacity transition into Beat 3
  const rootOpacity = isBeat3
    ? Math.min(1, (now - 14.1) / 0.35) * Math.min(1, (17.3 - now) / 0.35)
    : 0;

  // Macro date cluster opacity transition into Beat 5
  const macroDateOpacity = isBeat5
    ? Math.min(1, (now - 20.8) / 0.45) * Math.min(1, (27.2 - now) / 0.45)
    : 0;

  // Natural dynamics
  const sunPulse = Math.sin(now * 1.8) * 0.08 + 0.92;
  const streamWave = Math.sin(now * 3.0) * 8;

  // =========================================================================
  // BACKGROUND PASS
  // =========================================================================
  if (pass === "bg") {
    return (
      <g>
        <defs>
          {/* Dynamic Sky Gradient for each beat */}
          <linearGradient id={`skyGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
            {isBeat1 && (
              <>
                <stop offset="0%" stopColor="#1e2238" />
                <stop offset="35%" stopColor="#4a3b5c" />
                <stop offset="65%" stopColor="#c76d54" />
                <stop offset="85%" stopColor="#f5aa67" />
                <stop offset="100%" stopColor="#fae2a0" />
              </>
            )}
            {(isBeat2 || isBeat4) && (
              <>
                <stop offset="0%" stopColor="#134e6f" />
                <stop offset="35%" stopColor="#2980b9" />
                <stop offset="65%" stopColor="#6dd5fa" />
                <stop offset="88%" stopColor="#e8f5e9" />
                <stop offset="100%" stopColor="#fff8e1" />
              </>
            )}
            {isBeat3 && (
              <>
                <stop offset="0%" stopColor="#0a0a14" />
                <stop offset="40%" stopColor="#191724" />
                <stop offset="75%" stopColor="#2c2220" />
                <stop offset="100%" stopColor="#3d2a1c" />
              </>
            )}
            {isBeat5 && (
              <>
                <stop offset="0%" stopColor="#1f2d3d" />
                <stop offset="40%" stopColor="#3d5a80" />
                <stop offset="70%" stopColor="#98c1d9" />
                <stop offset="90%" stopColor="#f9df9b" />
                <stop offset="100%" stopColor="#fff1c5" />
              </>
            )}
            {isBeat6 && (
              <>
                <stop offset="0%" stopColor="#1c2833" />
                <stop offset="40%" stopColor="#5d4037" />
                <stop offset="70%" stopColor="#d35400" />
                <stop offset="88%" stopColor="#f39c12" />
                <stop offset="100%" stopColor="#fef9e7" />
              </>
            )}
          </linearGradient>

          {/* Radiant Sunburst Glow */}
          <radialGradient id={`sunGrad-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#fff5b8" />
            <stop offset="65%" stopColor="#ffb84d" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff9400" stopOpacity="0" />
          </radialGradient>

          {/* Oasis Grass Floor Gradient */}
          <linearGradient id={`oasisFloor-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3d6935" />
            <stop offset="35%" stopColor="#2b5025" />
            <stop offset="75%" stopColor="#1e3d19" />
            <stop offset="100%" stopColor="#142b10" />
          </linearGradient>

          {/* Crystal Water Falaj Channel Gradient */}
          <linearGradient id={`streamGrad-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#104e57" />
            <stop offset="25%" stopColor="#1a858f" />
            <stop offset="50%" stopColor="#48d3db" />
            <stop offset="75%" stopColor="#1a858f" />
            <stop offset="100%" stopColor="#104e57" />
          </linearGradient>

          {/* Soft Dunes Gradient */}
          <linearGradient id={`duneGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d49b5d" />
            <stop offset="50%" stopColor="#a86e36" />
            <stop offset="100%" stopColor="#693e15" />
          </linearGradient>

          {/* Divine Light Filter */}
          <filter id={`divineBlur-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. SKY CANVAS & SUNBEAMS (PARALLAX DEPTH 0.05) */}
        <g transform={layer(0.05)}>
          <rect x="-600" y="-500" width="2280" height="2000" fill={`url(#skyGrad-${uid})`} />

          {!isBeat3 && (
            <g filter={`url(#divineBlur-${uid})`} opacity={0.68}>
              {/* Morning Sun Disc */}
              <circle
                cx="540"
                cy="280"
                r={120 * sunPulse}
                fill={`url(#sunGrad-${uid})`}
              />
              {/* Radiating Sun Beams */}
              {[
                "M540 280 L-100 0 L-60 0 Z",
                "M540 280 L180 0 L240 0 Z",
                "M540 280 L480 0 L540 0 Z",
                "M540 280 L840 0 L900 0 Z",
                "M540 280 L1180 0 L1240 0 Z",
                "M540 280 L1200 450 L1200 520 Z",
                "M540 280 L-120 450 L-120 520 Z",
              ].map((beamD, bIdx) => (
                <path
                  key={bIdx}
                  d={beamD}
                  fill="#fff6cc"
                  opacity={0.18 + Math.sin(now * 1.5 + bIdx) * 0.05}
                />
              ))}
            </g>
          )}
        </g>

        {/* 2. DISTANT DUNES & PALM GROVES (PARALLAX DEPTH 0.25) */}
        {!isBeat3 && (
          <g transform={layer(0.25)}>
            {/* Far Dunes */}
            <path
              d="M-500 620 Q220 530 540 590 Q860 650 1580 560 L1580 880 L-500 880 Z"
              fill={`url(#duneGrad-${uid})`}
              opacity={0.6}
            />
            {/* Distant Palm Grove Silhouettes */}
            {[140, 210, 260, 820, 880, 950].map((px, pIdx) => (
              <g key={pIdx} transform={`translate(${px} 580) scale(0.28)`} opacity={0.45}>
                <line x1="0" y1="0" x2={pIdx % 2 ? 6 : -6} y2="-120" stroke="#3b2612" strokeWidth={10} />
                <ellipse cx={pIdx % 2 ? 6 : -6} cy="-125" rx="55" ry="35" fill="#2d4221" />
              </g>
            ))}
            {/* Near Dune Ridge */}
            <path
              d="M-500 670 Q300 600 640 660 Q980 710 1580 640 L1580 920 L-500 920 Z"
              fill={`url(#duneGrad-${uid})`}
              opacity={0.85}
            />
          </g>
        )}

        {/* 3. VERDANT OASIS FLOOR, STREAM, AND PLANTS (PARALLAX DEPTH 1.0) */}
        <g transform={layer(1.0)}>
          {/* Lush Green Meadow */}
          <path
            d="M-500 690 Q280 670 540 690 Q800 710 1580 680 L1580 1200 L-500 1200 Z"
            fill={`url(#oasisFloor-${uid})`}
          />

          {/* MEANDERING CRYSTAL FALAJ STREAM */}
          <g id="falaj-stream">
            {/* Riverbed Stone Rim */}
            <path
              d={`M-500 820
                 Q280 770 540 815
                 Q800 860 1580 805
                 L1580 890
                 Q800 940 540 895
                 Q280 850 -500 900
                 Z`}
              fill="#2b2014"
            />
            {/* Polished River Pebbles lining bank */}
            {[
              { x: 80, y: 818, rx: 14, ry: 7 },
              { x: 190, y: 810, rx: 18, ry: 9 },
              { x: 380, y: 805, rx: 15, ry: 8 },
              { x: 680, y: 840, rx: 16, ry: 8 },
              { x: 860, y: 835, rx: 20, ry: 9 },
              { x: 1010, y: 815, rx: 14, ry: 7 },
            ].map((peb, pIdx) => (
              <ellipse
                key={pIdx}
                cx={peb.x}
                cy={peb.y}
                rx={peb.rx}
                ry={peb.ry}
                fill="#4a3725"
              />
            ))}
            {/* Flowing Water Ribbon */}
            <path
              d={`M-500 830
                 Q280 780 540 825
                 Q800 870 1580 815
                 L1580 875
                 Q800 925 540 880
                 Q280 835 -500 885
                 Z`}
              fill={`url(#streamGrad-${uid})`}
              opacity={0.92}
            />
            {/* Shimmering Surface Caustic Ripples */}
            {[120, 280, 480, 680, 880, 1020].map((cx, idx) => (
              <ellipse
                key={idx}
                cx={cx + streamWave}
                cy={850 + (idx % 2 ? 8 : -8)}
                rx={45 + (idx % 3) * 12}
                ry={5}
                fill="#bbf7f5"
                opacity={0.55 + Math.sin(now * 3 + idx) * 0.25}
              />
            ))}
          </g>

          {/* COMPANION FLORA: WATER REEDS ALONG BANK */}
          <DesertVegetation
            pal={pal}
            x={160}
            y={815}
            scale={0.9}
            t={now}
            variant="reeds"
          />
          <DesertVegetation
            pal={pal}
            x={880}
            y={830}
            scale={0.95}
            flip
            t={now}
            variant="reeds"
          />

          {/* COMPANION FLORA: WILD CLOVER & CHAMOMILE PATCHES */}
          <DesertVegetation
            pal={pal}
            x={340}
            y={740}
            scale={1.1}
            t={now}
            variant="cloverPatch"
          />
          <DesertVegetation
            pal={pal}
            x={760}
            y={755}
            scale={1.05}
            t={now}
            variant="cloverPatch"
          />

          {/* COMPANION FLORA: FLOWERING POMEGRANATE SAPLING */}
          <DesertVegetation
            pal={pal}
            x={240}
            y={735}
            scale={0.92}
            t={now}
            variant="pomegranate"
          />

          {/* 4. HERO GOOD PALM TREE (ALWAYS PRESENT ON STAGE) */}
          <GoodPalmTree
            pal={pal}
            x={540}
            y={730}
            scale={1.22}
            t={now}
            showFruit={true}
            glowIntensity={isBeat1 ? 0.9 : isBeat4 ? 1.15 : 0.75}
            trunkHeight={430}
          />

          {/* 5. BEAT 3: SUBTERRANEAN ROOTS CUTAWAY OVERLAY (أصلها ثابت) */}
          {rootOpacity > 0.01 && (
            <g opacity={rootOpacity}>
              <SubterraneanRoots
                pal={pal}
                x={540}
                y={730}
                scale={1.22}
                t={now}
                glowPulse={1.3}
                width={1200}
                depth={420}
              />
            </g>
          )}

          {/* 6. BEAT 5: EXTREME MACRO DATE FRUIT CLUSTERS (تؤتي أكلها كل حين) */}
          {macroDateOpacity > 0.01 && (
            <g opacity={macroDateOpacity}>
              {/* Soft macro background foliage blur */}
              <ellipse cx="540" cy="460" rx="460" ry="400" fill="#1b3826" opacity={0.92} />
              <ellipse cx="540" cy="420" rx="360" ry="300" fill="#295435" opacity={0.7} />
              {/* Background frond stalks out of focus */}
              {[-180, -90, 80, 190].map((fx, idx) => (
                <path
                  key={idx}
                  d={`M${540 + fx} 240 Q${540 + fx * 1.3} 420 ${540 + fx * 1.5} 620`}
                  fill="none"
                  stroke="#498f5b"
                  strokeWidth={20}
                  strokeLinecap="round"
                  opacity={0.4}
                />
              ))}
              {/* Macro Date Cluster Hero Asset */}
              <DateFruitClusters
                pal={pal}
                x={540}
                y={460}
                scale={2.2}
                t={now}
                glowPulse={1.3}
              />
            </g>
          )}

          {/* 7. ASCENDING SPIRITUAL PARTICLES (الكلم الطيب والعمل الصالح) */}
          <g filter={`url(#divineBlur-${uid})`}>
            {Array.from({ length: 20 }, (_, pIdx) => {
              const speed = 0.6 + (pIdx % 4) * 0.3;
              const cycle = ((now * speed + pIdx * 1.2) % 6) / 6;
              const py = 760 - cycle * 680;
              const px = 540 + Math.sin(now * 1.8 + pIdx) * (70 + pIdx * 12);
              const pOpacity = Math.sin(cycle * Math.PI) * 0.85;

              return (
                <circle
                  key={pIdx}
                  cx={px}
                  cy={py}
                  r={3 + (pIdx % 3) * 1.5}
                  fill="#fff9d6"
                  opacity={pOpacity}
                />
              );
            })}
          </g>
        </g>
      </g>
    );
  }

  // =========================================================================
  // FOREGROUND PASS
  // =========================================================================
  return (
    <g transform={layer(1.0)}>
      {/* Golden dawn atmospheric warmth vignette */}
      <rect
        x="-500"
        y="-300"
        width="2080"
        height="1800"
        fill="#f39c12"
        opacity={isBeat6 ? 0.08 : 0.04}
        style={{ mixBlendMode: "overlay", pointerEvents: "none" }}
      />

      {/* Floating subtle morning dust motes */}
      {Array.from({ length: 14 }, (_, dIdx) => {
        const dx = 100 + (dIdx * 80 + Math.sin(now * 0.8 + dIdx) * 35) % 900;
        const dy = 200 + (dIdx * 65 + Math.cos(now * 0.9 + dIdx) * 30) % 700;
        const dopacity = 0.25 + Math.sin(now * 1.5 + dIdx) * 0.2;
        return (
          <circle
            key={dIdx}
            cx={dx}
            cy={dy}
            r={1.8}
            fill="#ffffff"
            opacity={dopacity}
          />
        );
      })}
    </g>
  );
};
