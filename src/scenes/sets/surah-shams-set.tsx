import React from "react";
import type { SceneSetProps } from "./types";
import { CosmicSun } from "../props/cosmicSun";
import { CosmicMoon } from "../props/cosmicMoon";
import { CosmicEarthLimb } from "../props/cosmicEarthLimb";
import { CelestialVaultArch } from "../props/celestialVaultArch";
import { HumanSoulDuality } from "../props/humanSoulDuality";
import { MiracleSheCamel } from "../props/miracleSheCamel";
import { ThamudRockCity } from "../props/thamudRockCity";

/**
 * SurahShamsSet: Complete visual environment for Surah Ash-Shams (91:1–15).
 *
 * Implements 11 seamless, creative visual beat transitions:
 * - Beat 1 (0.0s – 2.8s, V1): Cosmic Sun with coronal loops & prominence arches
 * - Beat 2 (2.8s – 5.8s, V2): Cosmic Moon with lunar maria plains & crater rims
 * - Beat 3 (5.8s – 8.8s, V3): Day Earth Limb viewed from orbit with sun glint & oceans
 * - Beat 4 (8.8s – 11.8s, V4): Night Terminator sweeping over Earth with city lights
 * - Beat 5 (11.8s – 15.2s, V5): Celestial Vault with cosmic arches & constellation rings
 * - Beat 6 (15.2s – 18.5s, V6): Expansive Earth panorama with rolling dunes & red canyons
 * - Beat 7 (18.5s – 22.0s, V7): The Proportioned Soul with sacred geometry & glowing heart
 * - Beat 8 (22.0s – 25.5s, V8): Moral Duality split (dark embers vs crystalline emerald)
 * - Beat 9 (25.5s – 32.0s, V9–10): Purification lotus bloom ascending vs corruption shadow
 * - Beat 10 (32.0s – 43.5s, V11–13): Thamud sandstone city, Prophet Saleh & Miracle She-Camel
 * - Beat 11 (43.5s – 53.17s, V14–15): Seismic cataclysm & serene aftermath under eternal stars
 */
export const SurahShamsSet: React.FC<SceneSetProps> = ({
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  // Beat boundaries
  const isBeat1 = now < 2.8;
  const isBeat2 = now >= 2.8 && now < 5.8;
  const isBeat3 = now >= 5.8 && now < 8.8;
  const isBeat4 = now >= 8.8 && now < 11.8;
  const isBeat5 = now >= 11.8 && now < 15.2;
  const isBeat6 = now >= 15.2 && now < 18.5;
  const isBeat7 = now >= 18.5 && now < 22.0;
  const isBeat8 = now >= 22.0 && now < 25.5;
  const isBeat9a = now >= 25.5 && now < 28.5;
  const isBeat9b = now >= 28.5 && now < 32.0;
  const isBeat10 = now >= 32.0 && now < 43.5;
  const isBeat11 = now >= 43.5;

  // Smooth opacity helper
  const fade = (start: number, end: number, t: number, dur = 0.35) => {
    if (t < start || t > end) return 0;
    const inAlpha = Math.min(1, Math.max(0, (t - start) / dur));
    const outAlpha = Math.min(1, Math.max(0, (end - t) / dur));
    return Math.min(inAlpha, outAlpha);
  };

  const sunOpacity = fade(-0.1, 3.1, now, 0.4);
  const moonOpacity = fade(2.6, 6.0, now, 0.4);
  const earthLimbOpacity = fade(5.6, 12.0, now, 0.4);
  const celestialVaultOpacity = fade(11.6, 15.4, now, 0.4);
  const expansiveEarthOpacity = fade(15.0, 18.7, now, 0.4);
  const soulOpacity = fade(18.3, 32.2, now, 0.4);
  const thamudOpacity = fade(31.8, 54.0, now, 0.5);

  // Night terminator transition (Beats 3 -> 4)
  const nightProgress = Math.min(1, Math.max(0, (now - 8.2) / 3.2));

  // Soul duality and purification progression
  let soulMode: "balanced" | "purified" | "corrupted" = "balanced";
  let dualityAmt = 0;
  if (isBeat7) {
    soulMode = "balanced";
    dualityAmt = 0;
  } else if (isBeat8) {
    soulMode = "balanced";
    dualityAmt = Math.min(1, (now - 22.0) / 0.8);
  } else if (isBeat9a) {
    soulMode = "purified";
    dualityAmt = 1;
  } else if (isBeat9b) {
    soulMode = "corrupted";
    dualityAmt = 1;
  }

  // Cataclysm destruction progress (Beat 11)
  const cataclysmProgress = Math.min(1, Math.max(0, (now - 43.5) / 3.5));
  const cataclysmShake =
    now >= 43.5 && now < 48.0 ? Math.sin(now * 38) * 8 * (1 - (now - 43.5) / 4.5) : 0;

  // =========================================================================
  // BACKGROUND PASS
  // =========================================================================
  if (pass === "bg") {
    return (
      <g>
        <defs>
          {/* Dynamic Sky Gradient for Cosmic and Terrestrial Acts */}
          <linearGradient id={`shamsSky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            {isBeat1 && (
              <>
                <stop offset="0%" stopColor="#080312" />
                <stop offset="30%" stopColor="#1a0b2e" />
                <stop offset="65%" stopColor="#451224" />
                <stop offset="85%" stopColor="#912818" />
                <stop offset="100%" stopColor="#e26d24" />
              </>
            )}
            {isBeat2 && (
              <>
                <stop offset="0%" stopColor="#02040a" />
                <stop offset="40%" stopColor="#070d1e" />
                <stop offset="75%" stopColor="#0e1a38" />
                <stop offset="100%" stopColor="#172b5c" />
              </>
            )}
            {isBeat3 && (
              <>
                <stop offset="0%" stopColor="#040b17" />
                <stop offset="35%" stopColor="#0b2347" />
                <stop offset="70%" stopColor="#13527a" />
                <stop offset="88%" stopColor="#3ca2c8" />
                <stop offset="100%" stopColor="#9de4f0" />
              </>
            )}
            {isBeat4 && (
              <>
                <stop offset="0%" stopColor="#010308" />
                <stop offset="45%" stopColor="#060d1f" />
                <stop offset="80%" stopColor="#121b36" />
                <stop offset="100%" stopColor="#1e1832" />
              </>
            )}
            {isBeat5 && (
              <>
                <stop offset="0%" stopColor="#03020c" />
                <stop offset="35%" stopColor="#0c0728" />
                <stop offset="70%" stopColor="#1b0e45" />
                <stop offset="100%" stopColor="#2e145e" />
              </>
            )}
            {isBeat6 && (
              <>
                <stop offset="0%" stopColor="#162e4a" />
                <stop offset="40%" stopColor="#3f5e78" />
                <stop offset="70%" stopColor="#a37e58" />
                <stop offset="90%" stopColor="#d99b61" />
                <stop offset="100%" stopColor="#f7d08a" />
              </>
            )}
            {(isBeat7 || isBeat8 || isBeat9a || isBeat9b) && (
              <>
                <stop offset="0%" stopColor="#060714" />
                <stop offset="40%" stopColor="#10142b" />
                <stop offset="70%" stopColor="#1e2243" />
                <stop offset="100%" stopColor="#121629" />
              </>
            )}
            {isBeat10 && (
              <>
                <stop offset="0%" stopColor="#182c42" />
                <stop offset="35%" stopColor="#3d586e" />
                <stop offset="68%" stopColor="#8d6849" />
                <stop offset="88%" stopColor="#cf8c52" />
                <stop offset="100%" stopColor="#f5b971" />
              </>
            )}
            {isBeat11 && (
              <>
                <stop offset="0%" stopColor="#07080f" />
                <stop offset="30%" stopColor="#19131c" />
                <stop offset="65%" stopColor="#3b1e22" />
                <stop offset="85%" stopColor="#63261f" />
                <stop offset="100%" stopColor="#2d1216" />
              </>
            )}
          </linearGradient>

          {/* Deep Space Starfield Radial */}
          <radialGradient id={`starCore-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#dce8ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#82a5ff" stopOpacity="0" />
          </radialGradient>

          {/* Desert Dune Gradient for Beat 6 */}
          <linearGradient id={`desertDuneGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d99343" />
            <stop offset="50%" stopColor="#b36e27" />
            <stop offset="100%" stopColor="#6b3a0e" />
          </linearGradient>

          {/* Divine Light Filter */}
          <filter id={`shamsDivineGlow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* 1. SKY CANVAS & AMBIENT STARFIELD (PARALLAX DEPTH 0.05) */}
        <g transform={layer(0.05)}>
          <rect x="-600" y="-500" width="2280" height="2000" fill={`url(#shamsSky-${uid})`} />

          {/* Persistent Cosmic Stars during celestial and night acts */}
          {!isBeat10 && (
            <g opacity={isBeat6 ? 0.2 : 0.85}>
              {[
                { x: 120, y: 80, r: 2.2 },
                { x: 260, y: 140, r: 1.5 },
                { x: 420, y: 95, r: 2.8 },
                { x: 680, y: 110, r: 1.8 },
                { x: 840, y: 70, r: 2.4 },
                { x: 990, y: 150, r: 1.6 },
                { x: 180, y: 280, r: 2.0 },
                { x: 330, y: 220, r: 1.4 },
                { x: 740, y: 250, r: 2.6 },
                { x: 910, y: 290, r: 1.7 },
                { x: 1040, y: 340, r: 2.3 },
                { x: 80, y: 410, r: 1.5 },
                { x: 540, y: 160, r: 3.0 },
                { x: 620, y: 380, r: 1.9 },
                { x: 880, y: 440, r: 2.5 },
              ].map((star, sIdx) => {
                const twinkle = Math.sin(now * 2.5 + sIdx * 1.5) * 0.35 + 0.65;
                return (
                  <circle
                    key={sIdx}
                    cx={star.x}
                    cy={star.y}
                    r={star.r * twinkle}
                    fill={`url(#starCore-${uid})`}
                    opacity={twinkle}
                  />
                );
              })}
            </g>
          )}
        </g>

        {/* ================================================================= */}
        {/* ACT I: COSMIC OATHS (SUN, MOON, EARTH LIMB, VAULT, EXPANSIVE EARTH) */}
        {/* ================================================================= */}

        {/* BEAT 1: THE SUN & FORENOON SPLENDOR (0.0s – 2.8s) */}
        {sunOpacity > 0.01 && (
          <g transform={layer(0.85)} opacity={sunOpacity}>
            <CosmicSun pal={pal} x={540} y={480} scale={1.45} t={now} prominenceIntensity={1.3} />
          </g>
        )}

        {/* BEAT 2: THE MOON IN SUCCESSION (2.8s – 5.8s) */}
        {moonOpacity > 0.01 && (
          <g transform={layer(0.85)} opacity={moonOpacity}>
            <CosmicMoon pal={pal} x={540} y={460} scale={1.35} t={now} glowIntensity={1.25} />
          </g>
        )}

        {/* BEATS 3 & 4: DAYLIGHT & NIGHT TERMINATOR ACROSS EARTH (5.8s – 11.8s) */}
        {earthLimbOpacity > 0.01 && (
          <g transform={layer(0.85)} opacity={earthLimbOpacity}>
            <CosmicEarthLimb
              pal={pal}
              x={540}
              y={300}
              scale={1.05}
              t={now}
              daylightIntensity={1.1}
              nightShadowProgress={nightProgress}
            />
          </g>
        )}

        {/* BEAT 5: THE CELESTIAL VAULT ARCHITECTURE (11.8s – 15.2s) */}
        {celestialVaultOpacity > 0.01 && (
          <g transform={layer(0.85)} opacity={celestialVaultOpacity}>
            <CelestialVaultArch pal={pal} x={540} y={500} scale={1.35} t={now} glowPulse={1.2} />
          </g>
        )}

        {/* BEAT 6: EXPANSIVE EARTH PANORAMA (15.2s – 18.5s) — والأرض وما طحاها */}
        {expansiveEarthOpacity > 0.01 && (
          <g transform={layer(0.85)} opacity={expansiveEarthOpacity}>
            {/* Distant Atmospheric Warm Horizon Glow */}
            <rect x="-500" y="240" width="2080" height="280" fill="#fcd34d" opacity={0.18} style={{ mixBlendMode: "screen" }} />

            {/* Layer 1: Far Sandstone Canyon Mesas & Plateau Cliffs */}
            <path
              d="M-500 290
                 L-260 270 L-220 245 L-140 245 L-110 275 L-40 265 L10 235 L120 235 L160 270
                 L340 255 L380 230 L480 230 L520 260 L680 250 L720 225 L840 225 L880 265
                 L1060 250 L1110 230 L1220 230 L1260 265 L1450 255 L1580 280 L1580 500 L-500 500 Z"
              fill="#854d24"
              opacity={0.75}
            />

            {/* Layer 2: Mid-distance Sculpted Sandstone Mountain Ridges */}
            <path
              d="M-500 330
                 Q-320 275 -180 305 Q-60 330 80 285 Q220 245 360 285 Q500 320 640 275
                 Q780 235 920 285 Q1060 330 1200 285 Q1380 245 1580 315 L1580 550 L-500 550 Z"
              fill="#a25f2d"
              opacity={0.88}
            />

            {/* Distant Bedouin Camel Caravan Traversing Plateau Ridge */}
            {[410, 470, 530, 590].map((cx, cIdx) => (
              <g key={cIdx} transform={`translate(${cx} 275) scale(0.20)`} opacity={0.78}>
                <line x1="-12" y1="20" x2="-14" y2="48" stroke="#3b1d11" strokeWidth={5} strokeLinecap="round" />
                <line x1="-4" y1="20" x2="-2" y2="48" stroke="#3b1d11" strokeWidth={5} strokeLinecap="round" />
                <line x1="10" y1="20" x2="8" y2="48" stroke="#3b1d11" strokeWidth={5} strokeLinecap="round" />
                <line x1="18" y1="20" x2="20" y2="48" stroke="#3b1d11" strokeWidth={5} strokeLinecap="round" />
                <ellipse cx="2" cy="12" rx="30" ry="18" fill="#3b1d11" />
                <ellipse cx="-2" cy="-6" rx="16" ry="14" fill="#3b1d11" />
                <path d="M20 16 C32 8 38 -10 44 -26 L49 -22 C44 -6 36 12 24 24 Z" fill="#3b1d11" />
                <circle cx="48" cy="-28" r="7" fill="#3b1d11" />
                <rect x="-8" y="2" width="22" height="15" rx="3" fill="#602d18" />
                {cIdx < 3 && <line x1="48" y1="-22" x2="320" y2="18" stroke="#3b1d11" strokeWidth={2} opacity={0.45} />}
              </g>
            ))}

            {/* Layer 3: Multi-Tiered Sweeping Barchan Sand Dunes (Sunlit Gold & Deep Terracotta Slipfaces) */}
            {/* Dune Tier A (Upper-Mid Ground) */}
            <path
              d="M-500 375
                 C-250 315 -50 385 220 335
                 C480 290 750 375 1020 325
                 C1250 290 1420 350 1580 330
                 L1580 650 L-500 650 Z"
              fill={`url(#desertDuneGrad-${uid})`}
            />
            <path
              d="M220 335 C480 290 750 375 1020 325 C750 430 480 385 220 335 Z"
              fill="#7c3a17"
              opacity={0.75}
            />

            {/* Dune Tier B (Mid Ground sweeping left-to-right) */}
            <path
              d="M-500 430
                 C-220 370 80 460 390 400
                 C690 340 960 445 1280 390
                 L1580 410 L1580 700 L-500 700 Z"
              fill="#d98a3c"
            />
            {/* Sunlit & Shadow Slipface on Dune Tier B (Tapered S-curve without vertical seams) */}
            <path
              d="M-500 430 C-220 370 80 460 390 400 C140 505 -180 465 -500 495 Z"
              fill="#8a4219"
              opacity={0.85}
            />
            <path
              d="M390 400 C690 340 960 445 1280 390 C980 495 680 445 390 400 Z"
              fill="#f5b056"
              opacity={0.55}
            />

            {/* Layer 4: Lush Desert Oasis Lagoon in the Valley (يرمز لتمهيد الأرض لمعايش الخلق) */}
            <g transform="translate(540 485)">
              {/* Verdant Grassy Oasis Bank */}
              <ellipse cx="0" cy="5" rx="220" ry="38" fill="#3f6212" opacity={0.85} />
              <ellipse cx="0" cy="3" rx="195" ry="30" fill="#4d7c0f" opacity={0.9} />
              {/* Shimmering Turquoise Oasis Spring Pool */}
              <ellipse cx="0" cy="6" rx="165" ry="22" fill="#0891b2" stroke="#fcd34d" strokeWidth={1.5} />
              <ellipse cx="-15" cy="4" rx="125" ry="14" fill="#22d3ee" opacity={0.75} />
              <ellipse cx="-30" cy="2" rx="65" ry="6" fill="#cffafe" opacity={0.85} />
              {/* Oasis Boulders & Reeds */}
              <ellipse cx="-155" cy="12" rx="18" ry="9" fill="#57534e" />
              <ellipse cx="145" cy="10" rx="22" ry="11" fill="#44403c" />
              <ellipse cx="125" cy="16" rx="14" ry="7" fill="#78716c" />
            </g>

            {/* Dune Tier C (Foreground Sculpted S-Curve Ridges filling bottom of viewport) */}
            <path
              d="M-500 535
                 C-180 475 140 565 480 510
                 C820 455 1140 555 1580 490
                 L1580 850 L-500 850 Z"
              fill="#b86b23"
            />
            {/* Foreground Dune Sunlit & Shadow Facets (Continuous sweeping curves without vertical seams) */}
            <path
              d="M-500 535 C-180 475 140 565 480 510 C220 595 -140 580 -500 610 Z"
              fill="#e09648"
              opacity={0.65}
            />
            <path
              d="M480 510 C820 455 1140 555 1580 490 L1580 650 C1140 615 800 565 480 510 Z"
              fill="#783912"
              opacity={0.85}
            />

            {/* Layer 5: Intricately Detailed Desert Flora (Acacias & Date Palms) */}
            {/* Left Majestic Flat-Topped Umbrella Acacia (Acacia tortilis) */}
            <g transform="translate(185 455) scale(0.52)">
              <path
                d="M0 0 C-4 -30 -12 -70 -20 -110 C-30 -140 -50 -160 -85 -180 L-80 -190 C-40 -170 -20 -145 -10 -115 C-5 -80 2 -30 6 0 Z"
                fill="#381a0e"
              />
              <path
                d="M-10 -115 C5 -145 35 -170 75 -190 L80 -180 C45 -160 18 -140 2 -115 Z"
                fill="#381a0e"
              />
              <path
                d="M-45 -155 C-55 -180 -80 -205 -115 -215 L-110 -225 C-70 -210 -45 -185 -35 -160 Z"
                fill="#381a0e"
              />
              <path
                d="M40 -155 C55 -180 85 -205 125 -215 L120 -225 C75 -210 50 -185 30 -160 Z"
                fill="#381a0e"
              />
              <ellipse cx="-110" cy="-225" rx="55" ry="16" fill="#2d4218" />
              <ellipse cx="-110" cy="-228" rx="46" ry="12" fill="#425f24" />
              <ellipse cx="-75" cy="-195" rx="58" ry="18" fill="#2d4218" />
              <ellipse cx="-75" cy="-198" rx="50" ry="14" fill="#425f24" />
              <ellipse cx="0" cy="-215" rx="72" ry="20" fill="#243714" />
              <ellipse cx="0" cy="-219" rx="64" ry="16" fill="#425f24" />
              <ellipse cx="0" cy="-222" rx="48" ry="10" fill="#608432" />
              <ellipse cx="75" cy="-195" rx="58" ry="18" fill="#2d4218" />
              <ellipse cx="75" cy="-198" rx="50" ry="14" fill="#425f24" />
              <ellipse cx="120" cy="-225" rx="55" ry="16" fill="#2d4218" />
              <ellipse cx="120" cy="-228" rx="46" ry="12" fill="#425f24" />
              <ellipse cx="0" cy="-225" rx="35" ry="6" fill="#84cc16" opacity={0.65} />
            </g>

            {/* Oasis Date Palm Grove (Left & Right of Lagoon) */}
            {[
              { x: 365, y: 485, s: 0.38, flip: false },
              { x: 715, y: 480, s: 0.44, flip: true },
              { x: 885, y: 450, s: 0.50, flip: false },
            ].map((palm, pIdx) => (
              <g key={`oasis-palm-${pIdx}`} transform={`translate(${palm.x} ${palm.y}) scale(${palm.flip ? -palm.s : palm.s} ${palm.s})`}>
                <path
                  d="M0 0 C-10 -45 -22 -100 -24 -155 C-26 -200 -18 -250 -4 -300 L6 -300 C-8 -250 -15 -200 -14 -155 C-12 -100 0 -45 10 0 Z"
                  fill="#4a2815"
                />
                {[-30, -60, -90, -120, -150, -180, -210, -240, -270].map((py, rIdx) => (
                  <line key={rIdx} x1="-18" y1={py} x2="8" y2={py - 3} stroke="#2d170b" strokeWidth={3} />
                ))}
                <ellipse cx="-16" cy="-285" rx="14" ry="20" fill="#d97706" />
                <ellipse cx="14" cy="-285" rx="14" ry="20" fill="#b45309" />
                {[
                  { d: "M0 -300 Q-50 -360 -120 -350 Q-150 -340 -170 -310", c: "#3b5c1c" },
                  { d: "M0 -300 Q-35 -385 -95 -405 Q-140 -410 -160 -370", c: "#4d7524" },
                  { d: "M0 -300 Q-15 -410 -45 -445 Q-70 -460 -95 -440", c: "#5c8a2b" },
                  { d: "M0 -300 Q15 -415 50 -445 Q80 -455 105 -435", c: "#5c8a2b" },
                  { d: "M0 -300 Q40 -385 105 -405 Q150 -405 170 -365", c: "#4d7524" },
                  { d: "M0 -300 Q55 -360 130 -345 Q160 -335 180 -305", c: "#3b5c1c" },
                  { d: "M0 -300 Q-70 -330 -130 -300 Q-160 -280 -170 -250", c: "#2d4715" },
                  { d: "M0 -300 Q75 -330 140 -295 Q170 -275 180 -245", c: "#2d4715" },
                ].map((frond, fIdx) => (
                  <path key={fIdx} d={frond.d} fill="none" stroke={frond.c} strokeWidth={13} strokeLinecap="round" />
                ))}
              </g>
            ))}
          </g>
        )}

        {/* ================================================================= */}
        {/* ACT II: THE SOUL & MORAL DUALITY (18.5s – 32.0s) */}
        {/* ================================================================= */}
        {soulOpacity > 0.01 && (
          <g transform={layer(1.0)} opacity={soulOpacity}>
            <HumanSoulDuality
              pal={pal}
              x={540}
              y={560}
              scale={1.22}
              t={now}
              mode={soulMode}
              dualityStrength={dualityAmt}
            />
          </g>
        )}

        {/* ================================================================= */}
        {/* ACT III: THAMUD, PROPHET SALEH & MIRACLE SHE-CAMEL (32.0s – 53.17s) */}
        {/* ================================================================= */}
        {thamudOpacity > 0.01 && (
          <g transform={layer(1.0)} opacity={thamudOpacity}>
            {/* Desert Floor before rock facade */}
            <path
              d="M-500 760 Q200 740 540 750 Q880 760 1580 745 L1580 1200 L-500 1200 Z"
              fill="#522b15"
            />

            {/* Thamud Nabataean Rock City Facade */}
            <ThamudRockCity
              pal={pal}
              x={540}
              y={640}
              scale={1.05}
              t={now}
              cataclysmProgress={cataclysmProgress}
              shakeOffset={cataclysmShake}
            />

            {/* Beat 11b: Quiet desert sand dunes covering leveled ruins under eternal night stars (ولا يخاف عقباها) */}
            {now >= 49.0 && (
              <g opacity={Math.min(1, (now - 49.0) / 1.2)}>
                <path
                  d="M-500 510 Q100 470 540 500 Q980 530 1580 480 L1580 800 L-500 800 Z"
                  fill="#1f1519"
                  opacity={0.88}
                />
                <path
                  d="M-500 550 Q240 510 640 540 Q1040 570 1580 520 L1580 800 L-500 800 Z"
                  fill="#150e12"
                  opacity={0.96}
                />
              </g>
            )}

            {/* Miracle She-Camel drinking at the oasis cistern (Beat 10) */}
            {now < 43.5 && (
              <MiracleSheCamel
                pal={pal}
                x={650}
                y={770}
                scale={1.05}
                t={now}
                drinking={true}
                glowIntensity={1.3}
              />
            )}
          </g>
        )}
      </g>
    );
  }

  // =========================================================================
  // FOREGROUND PASS
  // =========================================================================
  return (
    <g transform={layer(1.0)}>
      {/* Dynamic ambient color wash depending on the act */}
      {isBeat1 && (
        <rect
          x="-500"
          y="-300"
          width="2080"
          height="1800"
          fill="#f39c12"
          opacity={0.06}
          style={{ mixBlendMode: "overlay", pointerEvents: "none" }}
        />
      )}

      {isBeat2 && (
        <rect
          x="-500"
          y="-300"
          width="2080"
          height="1800"
          fill="#3b82f6"
          opacity={0.05}
          style={{ mixBlendMode: "screen", pointerEvents: "none" }}
        />
      )}

      {isBeat11 && (
        <rect
          x="-500"
          y="-300"
          width="2080"
          height="1800"
          fill="#c0392b"
          opacity={Math.min(0.12, cataclysmProgress * 0.12)}
          style={{ mixBlendMode: "overlay", pointerEvents: "none" }}
        />
      )}

      {/* Floating subtle atmospheric particles */}
      {Array.from({ length: 16 }, (_, dIdx) => {
        const dx = 80 + (dIdx * 75 + Math.sin(now * 0.9 + dIdx) * 30) % 940;
        const dy = 160 + (dIdx * 60 + Math.cos(now * 0.8 + dIdx) * 25) % 760;
        const dopacity = 0.2 + Math.sin(now * 1.6 + dIdx) * 0.18;
        return (
          <circle
            key={dIdx}
            cx={dx}
            cy={dy}
            r={1.8}
            fill={isBeat11 ? "#ffb088" : "#ffffff"}
            opacity={dopacity}
          />
        );
      })}
    </g>
  );
};
