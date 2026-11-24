import React, { useId } from "react";
import type { PropProps } from "./types";

export interface HumanSoulDualityProps extends PropProps {
  mode?: "balanced" | "purified" | "corrupted";
  dualityStrength?: number;
}

/**
 * HumanSoulDuality: Spiritual Contemplation of the Human Soul
 * representing "وَنَفْسٍ وَمَا سَوَّاهَا • فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا • قَدْ أَفْلَحَ مَن زَكَّاهَا • وَقَدْ خَابَ مَن دَسَّاهَا"
 * Features a unified, gracefully sculpted spiritual human silhouette with sloping shoulders,
 * folded prayer arms, a radiant star-heart core, Metatron sacred geometry balance wheels,
 * moral duality energy wings, ascending wings of light & halo crown for Tazkiya,
 * and organic smoky shadow tendrils & dark shards for Dassaha.
 */
export const HumanSoulDuality: React.FC<HumanSoulDualityProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  mode = "balanced",
  dualityStrength = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const pulse = Math.sin(t * 2.8) * 0.1 + 0.9;
  const emberFlicker = Math.sin(t * 7.5) * 0.25 + 0.75;
  const ascentFloat = Math.sin(t * 2.2) * 6;
  const corruptSink = Math.sin(t * 1.8) * 6;
  const rotationSlow = (t * 10) % 360;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Divine Soul Essence Radiant Aura Gradient */}
        <radialGradient id={`soulAuraGrad-${uid}`} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="25%" stopColor="#fef08a" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#67e8f9" stopOpacity="0.4" />
          <stop offset="85%" stopColor="#0284c7" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#082f49" stopOpacity="0" />
        </radialGradient>

        {/* Sculpted Spiritual Body Gradient */}
        <linearGradient id={`soulBodyGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="45%" stopColor="#f0f9ff" stopOpacity="0.92" />
          <stop offset="80%" stopColor="#bae6fd" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
        </linearGradient>

        {/* Dimmed Corrupted Body Gradient */}
        <linearGradient id={`corruptBodyGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#475569" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0.1" />
        </linearGradient>

        {/* Righteousness & Piety Emerald Gradient (تقواها) */}
        <linearGradient id={`taqwaEmerald-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ecfdf5" />
          <stop offset="30%" stopColor="#6ee7b7" />
          <stop offset="65%" stopColor="#10b981" />
          <stop offset="90%" stopColor="#047857" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>

        {/* Wickedness & Deviation Crimson Gradient (فجورها) */}
        <linearGradient id={`fujoorCrimson-${uid}`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef2f2" />
          <stop offset="30%" stopColor="#f87171" />
          <stop offset="65%" stopColor="#dc2626" />
          <stop offset="90%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#450a0a" />
        </linearGradient>

        {/* Radiant Heart Star Core Gradient */}
        <radialGradient id={`heartCoreGrad-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="30%" stopColor="#fef08a" stopOpacity="0.9" />
          <stop offset="65%" stopColor="#fbbf24" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>

        {/* Corruption Dark Shadow Miasma Gradient (دساها) */}
        <radialGradient id={`dassahaDark-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#1f0404" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#140202" stopOpacity="0.82" />
          <stop offset="80%" stopColor="#090101" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        {/* Divine Bloom Filter */}
        <filter id={`soulBloomFilter-${uid}`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. BROAD CELESTIAL RADIANCE AURA SPHERE */}
      <ellipse
        cx="0"
        cy="-90"
        rx="240"
        ry="300"
        fill={`url(#soulAuraGrad-${uid})`}
        opacity={mode === "corrupted" ? 0.2 : 0.72 * pulse}
        style={{ mixBlendMode: "screen" }}
      />

      {/* 2. SACRED GEOMETRY METATRON ASTRAL WHEEL (وَنَفْسٍ وَمَا سَوَّاهَا) */}
      <g id="sacred-geometry" opacity={mode === "corrupted" ? 0.16 : 0.65}>
        <circle cx="0" cy="-90" r="155" fill="none" stroke="#bae6fd" strokeWidth={1.2} strokeDasharray="4 4" />
        <circle cx="0" cy="-90" r="205" fill="none" stroke="#e0f2fe" strokeWidth={0.9} strokeDasharray="8 6" />
        <circle cx="0" cy="-90" r="105" fill="none" stroke="#fef08a" strokeWidth={1} opacity={0.5} />

        {/* Concentric Celestial Rings of Innate Proportion */}
        <g transform={`translate(0 -90) rotate(${rotationSlow})`}>
          <circle r="126" fill="none" stroke="#7dd3fc" strokeWidth={1} strokeDasharray="6 6" opacity={0.45} />
        </g>

        {/* Golden Ratio Rays */}
        {Array.from({ length: 8 }, (_, rIdx) => {
          const ang = (rIdx * 45 * Math.PI) / 180;
          return (
            <line
              key={rIdx}
              x1={0}
              y1={-90}
              x2={Math.cos(ang) * 155}
              y2={-90 + Math.sin(ang) * 155}
              stroke="#bae6fd"
              strokeWidth={0.8}
              strokeDasharray="3 3"
              opacity={0.4}
            />
          );
        })}
      </g>

      {/* 3. MORAL DUALITY WINGS: FUJOOR (LEFT) VS TAQWA (RIGHT) */}
      <g opacity={dualityStrength}>
        {/* LEFT WING: WICKEDNESS & DEVIATION (فَأَلْهَمَهَا فُجُورَهَا) */}
        <g id="fujoor-stream">
          <path
            d={`M0 -150
               C-70 -200 -170 -185 -215 -115
               C-245 -45 -210 45 -145 110
               C-80 170 -30 205 0 235
               L0 -150 Z`}
            fill={`url(#fujoorCrimson-${uid})`}
            opacity={mode === "purified" ? 0.1 : 0.8}
          />
          {[-110, -155, -85, -135, -175, -65].map((ex, eIdx) => (
            <g key={eIdx} transform={`translate(${ex + Math.sin(t * 3.5 + eIdx) * 10} ${-50 + eIdx * 42})`}>
              <circle cx="0" cy="0" r={3.5 + (eIdx % 3)} fill="#ef4444" opacity={0.88 * emberFlicker} />
              <circle cx="0" cy="0" r={1.5} fill="#fef08a" />
            </g>
          ))}
        </g>

        {/* RIGHT WING: RIGHTEOUSNESS & PIETY (وَتَقْوَاهَا) */}
        <g id="taqwa-stream">
          <path
            d={`M0 -150
               C70 -200 170 -185 215 -115
               C245 -45 210 45 145 110
               C80 170 30 205 0 235
               L0 -150 Z`}
            fill={`url(#taqwaEmerald-${uid})`}
            opacity={mode === "corrupted" ? 0.1 : 0.88}
          />
          {[110, 155, 85, 135, 175, 65].map((tx, tIdx) => (
            <g key={tIdx} transform={`translate(${tx} ${-50 + tIdx * 42})`}>
              <circle cx="0" cy="0" r={4} fill="#ffffff" />
              <circle cx="0" cy="0" r={9} fill="#34d399" opacity={0.55} filter={`url(#soulBloomFilter-${uid})`} />
            </g>
          ))}
        </g>
      </g>

      {/* 4. MODE: PURIFIED ASCENDING CELESTIAL LIGHT RAYS & CROWN HALO (قَدْ أَفْلَحَ مَن زَكَّاهَا) */}
      {/* Placed behind/around the soul so the noble face and silhouette remain clear */}
      {mode === "purified" && (
        <g id="purified-ascension" transform={`translate(0 ${ascentFloat})`}>
          {/* Concentric Emerald-Gold Radiance Rings & Ascending Beams of Noor */}
          <circle
            cx="0"
            cy="-95"
            r="175"
            fill={`url(#taqwaEmerald-${uid})`}
            opacity={0.45}
            filter={`url(#soulBloomFilter-${uid})`}
          />
          <circle
            cx="0"
            cy="-95"
            r="135"
            fill="none"
            stroke="#34d399"
            strokeWidth={1.8}
            opacity={0.75}
          />
          <circle
            cx="0"
            cy="-95"
            r="105"
            fill="none"
            stroke="#fef08a"
            strokeWidth={2.0}
            opacity={0.85}
          />

          {/* Ascending Tapered Beams of Divine Noor (نور الطاعة والتزكية) */}
          {[-68, -42, -20, 0, 20, 42, 68].map((deg, bIdx) => (
            <polygon
              key={`noor-beam-${bIdx}`}
              points="-3,-75 3,-75 24,-295 -24,-295"
              transform={`translate(0 -95) rotate(${deg})`}
              fill={`url(#taqwaEmerald-${uid})`}
              opacity={0.52}
            />
          ))}

          {/* Radiant Celestial Crown Halo above the Head (Not covering the head) */}
          <circle cx="0" cy="-165" r="52" fill="none" stroke="#fef08a" strokeWidth={2.2} opacity={0.9} />
          <circle cx="0" cy="-165" r="62" fill="none" stroke="#6ee7b7" strokeWidth={1.2} strokeDasharray="6 4" opacity={0.75} />

          {/* Ascending Divine Noor Sparks of Righteous Deeds */}
          {[
            { x: -45, y: -215, r: 4.5 },
            { x: 0, y: -245, r: 5.5 },
            { x: 45, y: -215, r: 4.5 },
            { x: -25, y: -265, r: 3.5 },
            { x: 25, y: -270, r: 4.0 },
            { x: -75, y: -195, r: 4.0 },
            { x: 75, y: -195, r: 4.0 },
          ].map((spk, sIdx) => (
            <g key={sIdx} transform={`translate(${spk.x} ${spk.y + Math.sin(t * 3.2 + sIdx) * 8})`}>
              <circle cx="0" cy="0" r={spk.r} fill="#ffffff" filter={`url(#soulBloomFilter-${uid})`} />
              <line x1={-spk.r * 2.2} y1="0" x2={spk.r * 2.2} y2="0" stroke="#fef08a" strokeWidth={1.3} />
              <line x1="0" y1={-spk.r * 2.2} x2="0" y2={spk.r * 2.2} stroke="#fef08a" strokeWidth={1.3} />
            </g>
          ))}
        </g>
      )}

      {/* 5. UNIFIED SCULPTED HUMAN SOUL SILHOUETTE (PROPORTIONED ESSENCE) */}
      <g id="sculpted-soul" transform={`translate(0 ${mode === "purified" ? ascentFloat : 0})`}>
        {/* Soft Luminous Head Halo */}
        <circle cx="0" cy="-165" r="42" fill={`url(#soulAuraGrad-${uid})`} opacity={mode === "corrupted" ? 0.25 : 0.88} />

        {/* Noble Proportional Head Silhouette */}
        <path
          d="M0 -192
             C14 -192 22 -180 22 -164
             C22 -148 14 -136 6 -133
             L7 -122
             C24 -118 42 -106 48 -86
             C54 -66 48 -42 32 -32
             C26 -28 22 -20 20 10
             L14 95
             L-14 95
             L-20 10
             C-22 -20 -26 -28 -32 -32
             C-48 -42 -54 -66 -48 -86
             C-42 -106 -24 -118 -7 -122
             L-6 -133
             C-14 -136 -22 -148 -22 -164
             C-22 -180 -14 -192 0 -192 Z"
          fill={mode === "corrupted" ? `url(#corruptBodyGrad-${uid})` : `url(#soulBodyGrad-${uid})`}
          stroke={mode === "corrupted" ? "#64748b" : "#ffffff"}
          strokeWidth={1.5}
        />

        {/* Delicate Folded Forearms in Humility/Prayer across the Chest */}
        <path
          d="M-42 -68 Q-24 -52 -4 -62"
          fill="none"
          stroke={mode === "corrupted" ? "#94a3b8" : "#ffffff"}
          strokeWidth={5.5}
          strokeLinecap="round"
          opacity={0.85}
        />
        <path
          d="M42 -68 Q24 -52 4 -62"
          fill="none"
          stroke={mode === "corrupted" ? "#94a3b8" : "#ffffff"}
          strokeWidth={5.5}
          strokeLinecap="round"
          opacity={0.85}
        />

        {/* 6. RADIANT SPIRITUAL HEART STAR-CORE (مَحَلُّ التَّقْوَى وَالإِيمَان) */}
        <g transform="translate(0 -68)">
          <circle
            cx="0"
            cy="0"
            r={34 * pulse}
            fill={mode === "corrupted" ? "#334155" : `url(#heartCoreGrad-${uid})`}
            opacity={mode === "corrupted" ? 0.35 : 0.95}
          />
          {mode !== "corrupted" && (
            <>
              <line x1="-22" y1="0" x2="22" y2="0" stroke="#ffffff" strokeWidth={1.8} opacity={0.85} />
              <line x1="0" y1="-22" x2="0" y2="22" stroke="#ffffff" strokeWidth={1.8} opacity={0.85} />
              <line x1="-14" y1="-14" x2="14" y2="14" stroke="#fef08a" strokeWidth={1.2} opacity={0.7} />
              <line x1="-14" y1="14" x2="14" y2="-14" stroke="#fef08a" strokeWidth={1.2} opacity={0.7} />
              <circle cx="0" cy="0" r="7" fill="#ffffff" />
            </>
          )}
        </g>
      </g>

      {/* 7. MODE: CORRUPTED SUFFOCATING SHADOW SHARDS & MIASMA (وَقَدْ خَابَ مَن دَسَّاهَا) */}
      {mode === "corrupted" && (
        <g id="corrupted-shadow" transform={`translate(0 ${corruptSink})`}>
          {/* Dense dark miasma cloud suffocating the soul */}
          <ellipse cx="0" cy="-80" rx="145" ry="185" fill={`url(#dassahaDark-${uid})`} />

          {/* Soft Smoky Dark Veils Enveloping the Dimmed Soul (Feathered radial & wave clouds, no rigid ribbons) */}
          <ellipse cx="-35" cy="-55" rx="75" ry="95" fill={`url(#dassahaDark-${uid})`} opacity={0.85} />
          <ellipse cx="35" cy="-45" rx="75" ry="95" fill={`url(#dassahaDark-${uid})`} opacity={0.85} />
          <path
            d="M-95 45 Q-45 -15 0 15 Q45 45 95 -15 Q55 65 0 55 Q-55 45 -95 45 Z"
            fill="#1f0303"
            opacity={0.75}
            filter={`url(#soulBloomFilter-${uid})`}
          />
          <path
            d="M-75 -35 Q-25 -85 25 -55 Q75 -25 85 -85 Q35 -15 -15 -35 Q-55 -55 -75 -35 Z"
            fill="#2b0505"
            opacity={0.7}
            filter={`url(#soulBloomFilter-${uid})`}
          />

          {/* Fractured Dark Obsidian Shards & Sinking Ash Embers */}
          {[
            { x: -55, y: -25, rot: 25 },
            { x: 48, y: -55, rot: -35 },
            { x: -35, y: -110, rot: 50 },
            { x: 38, y: -120, rot: -40 },
            { x: -45, y: 35, rot: 15 },
            { x: 52, y: 25, rot: -20 },
          ].map((sh, sIdx) => (
            <polygon
              key={sIdx}
              points={`${sh.x},${sh.y - 9} ${sh.x - 4},${sh.y + 2} ${sh.x + 1},${sh.y + 9} ${sh.x + 5},${sh.y - 1}`}
              transform={`rotate(${sh.rot} ${sh.x} ${sh.y})`}
              fill="#450a0a"
              opacity={0.85}
            />
          ))}

          {/* Sinking Dark Ash Particles */}
          {[-60, -30, 0, 30, 60].map((ax, aIdx) => (
            <circle
              key={aIdx}
              cx={ax}
              cy={30 + ((t * 30 + aIdx * 25) % 90)}
              r={3.0}
              fill="#ef4444"
              opacity={0.65}
            />
          ))}
        </g>
      )}
    </g>
  );
};
