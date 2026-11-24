import React, { useId } from "react";

export type JinnPose = "reach" | "bow" | "flee" | "prostrate";

export type JinnVariant = "leader" | "scout";

interface Props {
  x: number;
  y: number;
  scale?: number;
  pose?: JinnPose;
  now: number;
  variant?: JinnVariant;
}

/**
 * JinnEntity represents a creation of smokeless fire (مارج من نار) as described in
 * the Noble Quran (Surah Ar-Rahman 55:15) and classical Islamic accounts.
 *
 * Modeled closely after the Iblis / demonic puppet design:
 * - Palette: Red and Black ("devil colors") - Obsidian black, charcoal dark, magma red & orange
 * - Sweeping curved obsidian horns with molten glowing tips
 * - Spiked obsidian shoulder pauldrons
 * - Glowing magma fissures across the torso
 * - Piercing glowing yellow/red fiery eyes
 * - Clawed hands with sharp talons
 * - Dark smokeless fire aura with rising magma embers
 * - Dignified postures including true humble Sujood (prostration) before Allah
 */
export const JinnEntity: React.FC<Props> = ({
  x,
  y,
  scale = 1,
  pose = "reach",
  now,
  variant = "leader",
}) => {
  const rawUid = useId();
  const uid = `${variant}-${rawUid.replace(/[^a-zA-Z0-9]/g, "")}`;

  const isLeader = variant === "leader";

  // Natural flame and body oscillations
  const flicker = Math.sin(now * 7) * 3;
  const flamePulse = (Math.sin(now * 4.5 + (isLeader ? 0 : 1.5)) + 1) * 0.5;
  const breathe = Math.sin(now * 2.5 + (isLeader ? 0 : 1.2)) * 0.02;
  const floatHover = pose === "prostrate" ? 0 : Math.sin(now * 2.2 + (isLeader ? 0 : 1.5)) * 4;

  // Red and black devil palette (matching Iblis design):
  const obsidianBlack = "#090a0f";
  const charcoalDark = "#141721";
  const magmaRed = isLeader ? "#dc2626" : "#b91c1c";
  const magmaOrange = "#ea580c";
  const magmaYellow = "#facc15";
  const auraColor = "rgba(185, 28, 28, 0.4)";

  return (
    <g
      transform={`translate(${x}, ${y + floatHover}) scale(${scale})`}
      style={{ pointerEvents: "none" }}
    >
      <defs>
        {/* Molten Magma Radial Gradient */}
        <radialGradient id={`jinnMagma-${uid}`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={magmaYellow} stopOpacity={0.95} />
          <stop offset="45%" stopColor={magmaOrange} stopOpacity={0.85} />
          <stop offset="75%" stopColor={magmaRed} stopOpacity={0.7} />
          <stop offset="100%" stopColor={obsidianBlack} stopOpacity={0.98} />
        </radialGradient>

        {/* Curved Horn Gradient: Obsidian Base -> Blood Red -> Molten Tip */}
        <linearGradient id={`jinnHorn-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={obsidianBlack} />
          <stop offset="40%" stopColor="#2a0808" />
          <stop offset="75%" stopColor={magmaRed} />
          <stop offset="100%" stopColor={magmaOrange} />
        </linearGradient>

        {/* Obsidian Robe Gradient */}
        <linearGradient id={`jinnRobe-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#222733" />
          <stop offset="45%" stopColor={charcoalDark} />
          <stop offset="100%" stopColor={obsidianBlack} />
        </linearGradient>

        {/* Dark Red Smokeless Fire Aura */}
        <radialGradient id={`jinnAura-${uid}`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor={auraColor} />
          <stop offset="50%" stopColor={auraColor} stopOpacity={0.25} />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>

      {/* 1. Dark Smokeless Fire Aura (مِن مَّارِجٍ مِّن نَّارٍ) */}
      <ellipse
        cx="0"
        cy={pose === "prostrate" ? "-30" : "-90"}
        rx={pose === "prostrate" ? "95" : "80"}
        ry={pose === "prostrate" ? "55" : "120"}
        fill={`url(#jinnAura-${uid})`}
        opacity={0.85 + 0.15 * Math.sin(now * 3.5)}
      />

      {/* 2. Rising Magma Embers & Sparks */}
      {[-35, -18, 12, 28, 42].map((ox, i) => {
        const sparkBaseY = pose === "prostrate" ? -40 : -140;
        const sY = sparkBaseY - ((now * 45 + i * 28) % 65);
        const sOp = 1 - (sparkBaseY - sY) / 65;
        const sX = ox + Math.sin(now * 4 + i * 2) * 8;
        return (
          <circle
            key={i}
            cx={sX}
            cy={sY}
            r={1.8 + (i % 2) * 0.9}
            fill={i % 2 === 0 ? magmaYellow : magmaOrange}
            opacity={Math.max(0, sOp * (0.75 + flamePulse * 0.25))}
            filter="drop-shadow(0 0 4px rgba(234, 88, 12, 0.8))"
          />
        );
      })}

      {/* ===================================================================== */}
      {/* POSE 1: REACH (Beat 1 - Challenging the Celestial Horizons)           */}
      {/* Imposing red & black figure standing tall, claw raised reaching sky   */}
      {/* ===================================================================== */}
      {pose === "reach" && (
        <g transform={`scale(1 ${1 + breathe})`}>
          {/* Ground Contact Shadow */}
          <ellipse cx="0" cy="12" rx="65" ry="15" fill="#000000" opacity="0.45" />

          {/* Clawed Demonic Feet */}
          <g fill={obsidianBlack} stroke="#000000" strokeWidth={2.4}>
            <path d="M -28 4 L -38 14 L -24 14 L -15 8 L -18 4 Z" />
            <path d="M 28 4 L 38 14 L 24 14 L 15 8 L 18 4 Z" />
            <path d="M -38 14 L -42 18 L -34 16 Z" fill="#000000" />
            <path d="M 38 14 L 42 18 L 34 16 Z" fill="#000000" />
          </g>

          {/* Imposing Ragged Robe of Smokeless Dark Fire */}
          <path
            d="M -38 -125
               C -48 -80 -58 -18 -66 10
               C -54 16 -42 7 -32 14
               C -18 5 -5 16 7 9
               C 19 16 32 5 46 14
               C 56 7 65 16 68 10
               C 60 -18 48 -80 38 -125
               C 24 -132 -24 -132 -38 -125 Z"
            fill={`url(#jinnRobe-${uid})`}
            stroke="#000000"
            strokeWidth={3.4}
            strokeLinejoin="round"
          />

          {/* Layered Ragged Flame Hem along bottom */}
          <path
            d="M -62 8
               L -54 -10 L -46 12 L -38 -5 L -28 14 L -18 -8 L -6 12
               L 6 -7 L 18 14 L 30 -5 L 40 12 L 50 -8 L 62 8
               C 42 16 -42 16 -62 8 Z"
            fill="#161820"
            stroke="#000000"
            strokeWidth={2.2}
          />

          {/* Glowing Magma Fissures Across Torso */}
          <g stroke={magmaOrange} strokeWidth={2.2} fill="none" opacity={0.85}>
            <path d="M 0 -115 L -7 -92 L -18 -72 L -12 -50 L -20 -24" />
            <path d="M -7 -92 L 8 -80 L 14 -60 L 7 -36 L 14 -10" />
            <path d="M 8 -80 L 22 -70 L 28 -46" />
          </g>

          {/* Molten Crimson Sash */}
          <path
            d="M -32 -64 C -12 -60 12 -60 32 -64 C 28 -54 10 -52 -28 -54 Z"
            fill="#991b1b"
            stroke="#000000"
            strokeWidth={2.6}
          />

          {/* Spiked Obsidian Pauldrons (Shoulder Guards) */}
          <g fill="#161922" stroke="#000000" strokeWidth={2.6} strokeLinejoin="round">
            {/* Left Pauldron */}
            <path d="M -36 -128 L -58 -112 L -48 -106 L -64 -88 L -42 -92 L -52 -68 L -32 -76 L -28 -124 Z" />
            {/* Right Pauldron */}
            <path d="M 36 -128 L 58 -112 L 48 -106 L 64 -88 L 42 -92 L 52 -68 L 32 -76 L 28 -124 Z" />
          </g>

          {/* Left Arm Extending Wide */}
          <g transform={`translate(-32, -120) rotate(-45)`}>
            <path
              d="M -6 0 L -14 36 L 4 34 L 6 0 Z"
              fill={`url(#jinnRobe-${uid})`}
              stroke="#000000"
              strokeWidth={2.8}
            />
            {/* Left Claw with Sharp Talons */}
            <g transform="translate(-5, 38)">
              <ellipse cx="0" cy="4" rx="7" ry="5" fill={charcoalDark} stroke="#000000" strokeWidth={2} />
              <path d="M -5 5 L -10 16 L -3 12" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
              <path d="M -1 7 L -2 19 L 3 14" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
              <path d="M 3 7 L 6 19 L 8 14" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
            </g>
          </g>

          {/* Right Arm Reaching High Toward the Astronomical Spheres */}
          <g transform={`translate(32, -120) rotate(${115 + flicker})`}>
            <path
              d="M 6 0 L 14 38 L -4 36 L -6 0 Z"
              fill={`url(#jinnRobe-${uid})`}
              stroke="#000000"
              strokeWidth={2.8}
            />
            {/* Pointing Index Claw reaching for heaven */}
            <g transform="translate(5, 40)">
              <ellipse cx="0" cy="4" rx="7" ry="5" fill={charcoalDark} stroke="#000000" strokeWidth={2} />
              <path d="M 4 2 L 26 8 L 8 14 Z" stroke="#000000" strokeWidth={2.2} fill={obsidianBlack} />
              <path d="M -2 5 L -5 13 L 0 11" stroke="#000000" strokeWidth={1.8} fill={obsidianBlack} />
              <path d="M 1 5 L 2 14 L 5 11" stroke="#000000" strokeWidth={1.8} fill={obsidianBlack} />
            </g>
          </g>

          {/* Head & Sweeping Obsidian Demon Horns */}
          <g transform="translate(0, -135)">
            {/* Neck */}
            <polygon points="-10,-8 10,-8 14,12 -14,12" fill={obsidianBlack} stroke="#000000" strokeWidth={2.4} />

            {/* Left Curved Demon Horn */}
            <path
              d="M -12 -18
                 C -28 -20 -48 -30 -58 -56
                 C -66 -74 -62 -100 -48 -120
                 C -42 -130 -32 -132 -26 -122
                 C -22 -114 -28 -100 -34 -86
                 C -40 -72 -38 -54 -22 -38
                 C -16 -30 -10 -24 -6 -20 Z"
              fill={`url(#jinnHorn-${uid})`}
              stroke="#000000"
              strokeWidth={2.6}
              strokeLinejoin="round"
            />
            {/* Molten Glowing Horn Tip */}
            <circle cx="-32" cy="-124" r="4.5" fill={magmaYellow} filter="drop-shadow(0 0 5px rgba(250, 204, 21, 0.9))" />

            {/* Right Curved Demon Horn */}
            <g transform="scale(-1 1)">
              <path
                d="M -12 -18
                   C -28 -20 -48 -30 -58 -56
                   C -66 -74 -62 -100 -48 -120
                   C -42 -130 -32 -132 -26 -122
                   C -22 -114 -28 -100 -34 -86
                   C -40 -72 -38 -54 -22 -38
                   C -16 -30 -10 -24 -6 -20 Z"
                fill={`url(#jinnHorn-${uid})`}
                stroke="#000000"
                strokeWidth={2.6}
                strokeLinejoin="round"
              />
              <circle cx="-32" cy="-124" r="4.5" fill={magmaYellow} filter="drop-shadow(0 0 5px rgba(250, 204, 21, 0.9))" />
            </g>

            {/* Head Face Oval */}
            <ellipse cx="0" cy="-22" rx="15" ry="17" fill={charcoalDark} stroke="#000000" strokeWidth={2.8} />

            {/* Piercing Glowing Fiery Eyes (Gazing up in ambition) */}
            <ellipse
              cx="-6"
              cy="-24"
              rx="4.2"
              ry="2.4"
              fill={magmaYellow}
              transform="rotate(-15 -6 -24)"
              filter="drop-shadow(0 0 4px #ef4444)"
            />
            <ellipse
              cx="6"
              cy="-24"
              rx="4.2"
              ry="2.4"
              fill={magmaYellow}
              transform="rotate(15 6 -24)"
              filter="drop-shadow(0 0 4px #ef4444)"
            />
            <circle cx="-6" cy="-24" r="1.4" fill="#000000" />
            <circle cx="6" cy="-24" r="1.4" fill="#000000" />
          </g>
        </g>
      )}

      {/* ===================================================================== */}
      {/* POSE 2: BOW (Beat 2 - Contemplation of Favors: فبأي آلاء ربكما تكذبان)  */}
      {/* Body bowed 35 deg, claws brought together, horns sloping forward      */}
      {/* ===================================================================== */}
      {pose === "bow" && (
        <g transform="rotate(32 0 0)">
          {/* Ground Contact Shadow */}
          <ellipse cx="10" cy="12" rx="65" ry="15" fill="#000000" opacity="0.45" />

          {/* Robe in Reverent Bow */}
          <path
            d="M -34 -115
               C -42 -75 -52 -18 -60 10
               C -48 16 -38 7 -28 14
               C -16 5 -4 16 6 9
               C 18 16 30 5 42 14
               C 52 7 60 16 64 10
               C 56 -18 45 -75 35 -115 Z"
            fill={`url(#jinnRobe-${uid})`}
            stroke="#000000"
            strokeWidth={3.4}
            strokeLinejoin="round"
          />

          {/* Magma Fissures */}
          <g stroke={magmaOrange} strokeWidth={2} fill="none" opacity={0.8}>
            <path d="M 0 -105 L -6 -84 L -16 -66 L -10 -46 L -18 -22" />
            <path d="M -6 -84 L 6 -72 L 12 -54 L 6 -32" />
          </g>

          {/* Spiked Pauldrons */}
          <g fill="#161922" stroke="#000000" strokeWidth={2.4} strokeLinejoin="round">
            <path d="M -32 -118 L -52 -104 L -42 -98 L -58 -82 L -38 -86 L -26 -114 Z" />
            <path d="M 32 -118 L 52 -104 L 42 -98 L 58 -82 L 38 -86 L 26 -114 Z" />
          </g>

          {/* Claws Folded in Humility */}
          <path
            d="M -24 -110 C -34 -85 -28 -55 -12 -35 C -4 -50 -10 -85 0 -105 Z"
            fill={`url(#jinnRobe-${uid})`}
            stroke="#000000"
            strokeWidth={2.6}
          />
          <path
            d="M 24 -110 C 34 -85 28 -55 12 -35 C 4 -50 10 -85 0 -105 Z"
            fill={`url(#jinnRobe-${uid})`}
            stroke="#000000"
            strokeWidth={2.6}
          />
          {/* Claw hands meeting */}
          <ellipse cx="0" cy="-35" rx="10" ry="7" fill={charcoalDark} stroke="#000000" strokeWidth={2} />

          {/* Head Bowed Downward */}
          <g transform="translate(8, -125)">
            {/* Horns Sloping Forward */}
            <path
              d="M -10 -16 C -24 -18 -42 -26 -50 -48 C -56 -64 -52 -86 -40 -102 C -35 -110 -26 -112 -22 -104 C -18 -98 -24 -86 -28 -74 C -34 -62 -32 -46 -18 -32 Z"
              fill={`url(#jinnHorn-${uid})`}
              stroke="#000000"
              strokeWidth={2.4}
            />
            <circle cx="-26" cy="-106" r="4" fill={magmaYellow} filter="drop-shadow(0 0 5px rgba(250, 204, 21, 0.9))" />

            <ellipse cx="0" cy="-18" rx="14" ry="15" fill={charcoalDark} stroke="#000000" strokeWidth={2.6} />
            {/* Eyes looking down in reverence */}
            <ellipse cx="-4" cy="-16" rx="3.5" ry="1.8" fill={magmaYellow} transform="rotate(20 -4 -16)" />
            <ellipse cx="6" cy="-16" rx="3.5" ry="1.8" fill={magmaYellow} transform="rotate(20 6 -16)" />
          </g>
        </g>
      )}

      {/* ===================================================================== */}
      {/* POSE 3: FLEE (Beat 3 - Celestial Fire & Molten Copper: فلا تنتصران)   */}
      {/* Recoiling backwards, claws raised shielding against falling fireballs */}
      {/* ===================================================================== */}
      {pose === "flee" && (
        <g transform="rotate(-22 0 0)">
          {/* Ground Contact Shadow */}
          <ellipse cx="-15" cy="12" rx="65" ry="15" fill="#000000" opacity="0.45" />

          {/* Robe Whipping in the Cosmic Fire Gale */}
          <path
            d="M -34 -115
               C -46 -75 -64 -18 -75 10
               C -60 16 -48 7 -36 14
               C -22 5 -10 16 2 9
               C 14 16 26 5 38 14
               C 48 7 56 16 60 10
               C 50 -18 42 -75 32 -115 Z"
            fill={`url(#jinnRobe-${uid})`}
            stroke="#000000"
            strokeWidth={3.4}
            strokeLinejoin="round"
          />

          {/* Magma Fissures */}
          <g stroke={magmaOrange} strokeWidth={2.2} fill="none" opacity={0.9}>
            <path d="M 0 -105 L -8 -84 L -20 -66 L -14 -46 L -22 -22" />
            <path d="M -8 -84 L 6 -72 L 12 -54 L 6 -32" />
          </g>

          {/* Claws Raised Overhead Shielding Face Against Shuwadh */}
          <g transform="translate(-24, -115) rotate(-65)">
            <path d="M -6 0 L -14 36 L 4 34 L 6 0 Z" fill={`url(#jinnRobe-${uid})`} stroke="#000000" strokeWidth={2.8} />
            <g transform="translate(-5, 38)">
              <ellipse cx="0" cy="4" rx="7" ry="5" fill={charcoalDark} stroke="#000000" strokeWidth={2} />
              <path d="M -5 5 L -10 16 L -3 12" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
              <path d="M -1 7 L -2 19 L 3 14" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
              <path d="M 3 7 L 6 19 L 8 14" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
            </g>
          </g>
          <g transform="translate(24, -115) rotate(-95)">
            <path d="M 6 0 L 14 38 L -4 36 L -6 0 Z" fill={`url(#jinnRobe-${uid})`} stroke="#000000" strokeWidth={2.8} />
            <g transform="translate(5, 40)">
              <ellipse cx="0" cy="4" rx="7" ry="5" fill={charcoalDark} stroke="#000000" strokeWidth={2} />
              <path d="M -5 5 L -10 16 L -3 12" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
              <path d="M -1 7 L -2 19 L 3 14" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
              <path d="M 3 7 L 6 19 L 8 14" stroke="#000000" strokeWidth={2} fill={obsidianBlack} />
            </g>
          </g>

          {/* Head & Horns Recoiling in Terror */}
          <g transform="translate(-6, -125)">
            <path
              d="M -10 -16 C -24 -18 -42 -26 -50 -48 C -56 -64 -52 -86 -40 -102 C -35 -110 -26 -112 -22 -104 C -18 -98 -24 -86 -28 -74 C -34 -62 -32 -46 -18 -32 Z"
              fill={`url(#jinnHorn-${uid})`}
              stroke="#000000"
              strokeWidth={2.4}
            />
            <circle cx="-26" cy="-106" r="4" fill={magmaYellow} filter="drop-shadow(0 0 5px rgba(250, 204, 21, 0.9))" />
            <g transform="scale(-1 1)">
              <path
                d="M -10 -16 C -24 -18 -42 -26 -50 -48 C -56 -64 -52 -86 -40 -102 C -35 -110 -26 -112 -22 -104 C -18 -98 -24 -86 -28 -74 C -34 -62 -32 -46 -18 -32 Z"
                fill={`url(#jinnHorn-${uid})`}
                stroke="#000000"
                strokeWidth={2.4}
              />
              <circle cx="-26" cy="-106" r="4" fill={magmaYellow} filter="drop-shadow(0 0 5px rgba(250, 204, 21, 0.9))" />
            </g>
            <ellipse cx="0" cy="-20" rx="14" ry="16" fill={charcoalDark} stroke="#000000" strokeWidth={2.6} />
            {/* Eyes wide in shock and terror */}
            <ellipse cx="-5" cy="-22" rx="4.5" ry="3.2" fill={magmaYellow} />
            <ellipse cx="5" cy="-22" rx="4.5" ry="3.2" fill={magmaYellow} />
            <circle cx="-5" cy="-22" r="1.6" fill="#000000" />
            <circle cx="5" cy="-22" r="1.6" fill="#000000" />
          </g>
        </g>
      )}

      {/* ===================================================================== */}
      {/* POSE 4: PROSTRATE (Beat 4 - Sujood / Humble Prostration before Allah)  */}
      {/* AUTHENTIC SUJOOD: Even the terrifying red-and-black Jinn bows down    */}
      {/* with arched back, horns swept back, forehead and claws on earth!      */}
      {/* ===================================================================== */}
      {pose === "prostrate" && (
        <g transform="translate(0, 0)">
          {/* Ground Contact Shadow */}
          <ellipse cx="0" cy="4" rx="75" ry="14" fill="#000000" opacity="0.55" />
          <ellipse cx="0" cy="2" rx="60" ry="10" fill={auraColor} opacity="0.35" />

          {/* Folded Lower Body / Knees on the Ground */}
          <g fill={obsidianBlack} stroke="#000000" strokeWidth={2.4}>
            {/* Feet resting back under hips */}
            <path d="M -48 -2 C -42 -16 -32 -20 -20 -14 L -18 2 C -28 4 -42 6 -48 -2 Z" />
          </g>

          {/* Arched Obsidian Robe in Real Islamic Sujood */}
          <path
            d="M -35 -10
               C -28 -42 4 -50 32 -30
               C 44 -20 46 -6 34 0
               C 12 -6 -12 -5 -35 -10 Z"
            fill={`url(#jinnRobe-${uid})`}
            stroke="#000000"
            strokeWidth={3.6}
            strokeLinejoin="round"
          />

          {/* Glowing Magma Fissures Along the Arched Spine */}
          <g stroke={magmaOrange} strokeWidth={2.2} fill="none" opacity={0.85}>
            <path d="M -24 -12 C -18 -32 6 -36 24 -22" />
            <path d="M -10 -26 L -2 -34 L 8 -28" />
          </g>

          {/* Spiked Obsidian Pauldrons Resting Along Back */}
          <g fill="#161922" stroke="#000000" strokeWidth={2.4} strokeLinejoin="round">
            <path d="M 4 -32 L -14 -42 L -6 -48 L -24 -56 L -10 -58 L -4 -32 Z" />
          </g>

          {/* Sweeping Obsidian Demon Horns Draped Gracefully Backwards */}
          <g transform="translate(26, -18) rotate(48)">
            <path
              d="M -10 -14 C -22 -16 -38 -22 -46 -42 C -52 -56 -48 -75 -36 -88 C -32 -94 -24 -96 -20 -90 C -16 -84 -22 -74 -26 -64 C -30 -54 -28 -40 -16 -28 Z"
              fill={`url(#jinnHorn-${uid})`}
              stroke="#000000"
              strokeWidth={2.4}
            />
            <circle cx="-24" cy="-92" r="3.5" fill={magmaYellow} filter="drop-shadow(0 0 4px rgba(250, 204, 21, 0.9))" />
          </g>
          <g transform="translate(32, -14) rotate(58)">
            <path
              d="M -10 -14 C -22 -16 -38 -22 -46 -42 C -52 -56 -48 -75 -36 -88 C -32 -94 -24 -96 -20 -90 C -16 -84 -22 -74 -26 -64 C -30 -54 -28 -40 -16 -28 Z"
              fill={`url(#jinnHorn-${uid})`}
              stroke="#000000"
              strokeWidth={2.4}
            />
            <circle cx="-24" cy="-92" r="3.5" fill={magmaYellow} filter="drop-shadow(0 0 4px rgba(250, 204, 21, 0.9))" />
          </g>

          {/* Clawed Arms Extended Forward with Talons Flat on the Earth */}
          {/* Left Arm & Claw */}
          <path
            d="M 22 -22 C 34 -16 46 -8 56 -2 C 48 4 36 2 18 -12 Z"
            fill={`url(#jinnRobe-${uid})`}
            stroke="#000000"
            strokeWidth={2.6}
          />
          {/* Left Talons Flat on Earth */}
          <g transform="translate(54, 0)">
            <ellipse cx="0" cy="0" rx="8" ry="4" fill={charcoalDark} stroke="#000000" strokeWidth={1.8} />
            <path d="M 2 -2 L 10 0 L 2 2" stroke="#000000" strokeWidth={1.8} fill={obsidianBlack} />
            <path d="M 4 -3 L 13 -1 L 4 0" stroke="#000000" strokeWidth={1.8} fill={obsidianBlack} />
          </g>

          {/* Right Arm & Claw beside Head */}
          <path
            d="M 26 -16 C 38 -12 50 -4 60 0 C 52 5 40 3 22 -8 Z"
            fill={`url(#jinnRobe-${uid})`}
            stroke="#000000"
            strokeWidth={2.8}
          />
          {/* Right Talons Flat on Earth */}
          <g transform="translate(60, 1)">
            <ellipse cx="0" cy="0" rx="8" ry="4" fill={charcoalDark} stroke="#000000" strokeWidth={1.8} />
            <path d="M 2 -2 L 10 0 L 2 2" stroke="#000000" strokeWidth={1.8} fill={obsidianBlack} />
            <path d="M 4 -3 L 13 -1 L 4 0" stroke="#000000" strokeWidth={1.8} fill={obsidianBlack} />
          </g>

          {/* Head Lowered with Brow Touching the Sacred Earth (السجود الخاشع) */}
          <ellipse cx="40" cy="-6" rx="14" ry="13" fill={charcoalDark} stroke="#000000" strokeWidth={2.8} />

          {/* Eyes Closed in Peaceful Defeat and Submission */}
          <line x1="38" y1="-5" x2="45" y2="-5" stroke={magmaYellow} strokeWidth={2} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
