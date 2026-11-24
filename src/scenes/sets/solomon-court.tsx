import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";

export const SolomonCourtSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const flamePulse = 0.90 + Math.sin(now * 3.8) * 0.10;
  const flameSway = Math.sin(now * 2.8) * 4;

  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Jerusalem Sky Gradient */}
          <linearGradient id={`jerusalem-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="40%" stopColor="#3b82f6" />
            <stop offset="75%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>

          {/* White Limestone Pillar Gradient */}
          <linearGradient id={`limestone-col-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="35%" stopColor="#f8fafc" />
            <stop offset="75%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>

          {/* Cedar Wood Arch Beam */}
          <linearGradient id={`cedar-beam-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#291104" />
          </linearGradient>

          {/* Royal Ivory Throne Gradient */}
          <linearGradient id={`ivory-throne-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="45%" stopColor="#fefce8" />
            <stop offset="85%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#fde047" />
          </linearGradient>

          {/* Gilded Imperial Gold */}
          <linearGradient id={`solomon-gold-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="40%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
        </defs>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.15: Distant Jerusalem Hills & Olive Groves            */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.15)}>
          {/* Sky visible through the monumental open colonnade arch */}
          <rect x="-80" y="-120" width="1240" height="960" fill={`url(#jerusalem-sky-${uid})`} />

          {/* Rolling Olive Hills */}
          <path
            d="M -80 620 Q 180 570 420 600 Q 680 560 920 610 Q 1060 590 1160 620 L 1160 840 L -80 840 Z"
            fill="#4d7c0f"
            opacity={0.75}
          />
          <path
            d="M -80 660 Q 240 630 520 650 Q 820 620 1160 660 L 1160 840 L -80 840 Z"
            fill="#3f6212"
            opacity={0.88}
          />

          {/* Distant Olive Trees & Cypress Silhouettes */}
          {[160, 260, 360, 520, 640, 780, 880].map((tx, tIdx) => (
            <g key={`tree-dist-${tIdx}`} transform={`translate(${tx}, 590) scale(0.6)`}>
              <path d="M 0 35 L 0 0" stroke="#291104" strokeWidth={3} />
              <ellipse cx="0" cy="-10" rx="14" ry="22" fill="#365314" />
              <ellipse cx="0" cy="-14" rx="10" ry="16" fill="#4d7c0f" opacity={0.6} />
            </g>
          ))}
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.35: Grand Limestone Colonnade & Cedar Beams           */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.35)}>
          {/* Left Wall Pylon (x: -60 to 220) */}
          <rect x="-60" y="-80" width="280" height="910" fill={`url(#limestone-col-${uid})`} />
          {/* Right Wall Pylon (x: 720 to 1140) */}
          <rect x="720" y="-80" width="420" height="910" fill={`url(#limestone-col-${uid})`} />

          {/* Monumental Round Archway (Opening: 220 to 720) */}
          <path
            d="M 220 830 L 220 280 Q 470 60 720 280 L 720 830 L 760 830 L 760 260 Q 470 20 180 260 L 180 830 Z"
            fill={`url(#limestone-col-${uid})`}
            stroke="#94a3b8"
            strokeWidth={2}
          />

          {/* Cedar Ceiling Beams with Inlaid Golden Rosettes */}
          <g transform="translate(0, 110)">
            <rect x="-60" y="0" width="1200" height="46" fill={`url(#cedar-beam-${uid})`} stroke="#b45309" strokeWidth={2} />
            {Array.from({ length: 18 }).map((_, rIdx) => {
              const rx = -20 + rIdx * 68;
              return (
                <g key={`gold-rosette-${rIdx}`} transform={`translate(${rx}, 23)`}>
                  <circle cx="0" cy="0" r="14" fill="#fbbf24" stroke="#78350f" strokeWidth={1.5} />
                  <circle cx="0" cy="0" r="5" fill="#78350f" />
                  {[0, 60, 120, 180, 240, 300].map((ang, aIdx) => (
                    <line
                      key={`petal-${aIdx}`}
                      x1="0"
                      y1="0"
                      x2={Math.cos((ang * Math.PI) / 180) * 12}
                      y2={Math.sin((ang * Math.PI) / 180) * 12}
                      stroke="#92400e"
                      strokeWidth={1.5}
                    />
                  ))}
                </g>
              );
            })}
          </g>

          {/* Left Wall Bird Perches / Ranks of Birds */}
          <g transform="translate(40, 340)">
            {/* Gilded Palm Capital Pilaster */}
            <rect x="0" y="0" width="130" height="240" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth={2} />
            <rect x="8" y="8" width="114" height="224" rx="4" fill="none" stroke="#fbbf24" strokeWidth={1.5} strokeDasharray="6 4" />
            {/* Golden Menorah / Palm Motif */}
            <g transform="translate(65, 120) scale(0.65)">
              <path d="M 0 80 L 0 -40" stroke="#d97706" strokeWidth={5} strokeLinecap="round" />
              <path d="M -40 20 Q -40 60 0 60 Q 40 60 40 20" stroke="#d97706" strokeWidth={4} fill="none" />
              <path d="M -25 35 Q -25 60 0 60 Q 25 60 25 35" stroke="#d97706" strokeWidth={3.5} fill="none" />
              <circle cx="0" cy="-45" r="8" fill="#fbbf24" />
            </g>
          </g>

          {/* Right Wall Pilaster / Tapestry */}
          <g transform="translate(800, 340)">
            <rect x="0" y="0" width="130" height="240" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth={2} />
            <rect x="8" y="8" width="114" height="224" rx="4" fill="none" stroke="#fbbf24" strokeWidth={1.5} strokeDasharray="6 4" />
            <g transform="translate(65, 120) scale(0.65)">
              <path d="M 0 80 L 0 -40" stroke="#d97706" strokeWidth={5} strokeLinecap="round" />
              <path d="M -40 20 Q -40 60 0 60 Q 40 60 40 20" stroke="#d97706" strokeWidth={4} fill="none" />
              <path d="M -25 35 Q -25 60 0 60 Q 25 60 25 35" stroke="#d97706" strokeWidth={3.5} fill="none" />
              <circle cx="0" cy="-45" r="8" fill="#fbbf24" />
            </g>
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.70: Gilded Incense Censers                            */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.70)}>
          {/* Left Gilded Incense Censer */}
          <g transform="translate(200, 725)">
            <path d="M -18 80 L -6 10 M 18 80 L 6 10 M 0 80 L 0 10" stroke="#92400e" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx="0" cy="10" rx="26" ry="9" fill={`url(#solomon-gold-${uid})`} stroke="#78350f" strokeWidth={2} />
            <ellipse cx="0" cy="8" rx="20" ry="6" fill="#f97316" opacity={flamePulse} />
            <path d={`M -12 8 Q ${-4 + flameSway} -18 0 -35 Q ${8 - flameSway} -16 12 8 Z`} fill="#fde047" opacity={0.88} />
            {/* Soft Temple Incense Wisps */}
            {[
              { dy: -42, r: 7, dx: Math.sin(now * 2) * 5, o: 0.22 },
              { dy: -80, r: 12, dx: Math.cos(now * 1.6) * 8, o: 0.16 },
              { dy: -125, r: 18, dx: Math.sin(now * 1.2) * 12, o: 0.10 },
            ].map((p, pIdx) => (
              <circle key={`sol-smoke-l-${pIdx}`} cx={p.dx} cy={p.dy} r={p.r} fill="#e2e8f0" opacity={p.o} />
            ))}
          </g>

          {/* Right Gilded Incense Censer */}
          <g transform="translate(710, 725)">
            <path d="M -18 80 L -6 10 M 18 80 L 6 10 M 0 80 L 0 10" stroke="#92400e" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx="0" cy="10" rx="26" ry="9" fill={`url(#solomon-gold-${uid})`} stroke="#78350f" strokeWidth={2} />
            <ellipse cx="0" cy="8" rx="20" ry="6" fill="#f97316" opacity={flamePulse} />
            <path d={`M -12 8 Q ${-3 - flameSway} -18 0 -35 Q ${7 + flameSway} -16 12 8 Z`} fill="#fde047" opacity={0.88} />
            {[
              { dy: -42, r: 7, dx: Math.cos(now * 2.2) * 5, o: 0.22 },
              { dy: -80, r: 12, dx: Math.sin(now * 1.7) * 8, o: 0.16 },
              { dy: -125, r: 18, dx: Math.cos(now * 1.3) * 12, o: 0.10 },
            ].map((p, pIdx) => (
              <circle key={`sol-smoke-r-${pIdx}`} cx={p.dx} cy={p.dy} r={p.r} fill="#e2e8f0" opacity={p.o} />
            ))}
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.85: The Royal Ivory Throne Dais of Sulaiman           */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.85)}>
          {/* 3-Tiered Sandstone & Gold Steps (Right Side Dais) */}
          <g transform="translate(720, 680)">
            {/* Step 1 */}
            <polygon points="0,125 420,125 420,85 20,85" fill="#e2e8f0" stroke="#94a3b8" strokeWidth={2} />
            <line x1="20" y1="85" x2="420" y2="85" stroke="#fbbf24" strokeWidth={2.5} />
            {/* Step 2 */}
            <polygon points="35,85 420,85 420,45 55,45" fill="#f1f5f9" stroke="#94a3b8" strokeWidth={2} />
            <line x1="55" y1="45" x2="420" y2="45" stroke="#fbbf24" strokeWidth={2.5} />
            {/* Step 3 (Top Platform) */}
            <polygon points="70,45 420,45 420,5 90,5" fill="#ffffff" stroke="#94a3b8" strokeWidth={2} />
            <line x1="90" y1="5" x2="420" y2="5" stroke="#fbbf24" strokeWidth={3} />
          </g>

          {/* Sulaiman's Royal Ivory Throne — Firmly Grounded on Top Dais Platform */}
          <g transform="translate(880, 685)">
            {/* High Curved Ivory Backrest with Golden Palm-Frond Trim */}
            <path
              d="M -58 -245 C -58 -295 58 -295 58 -245 L 58 -70 L -58 -70 Z"
              fill={`url(#ivory-throne-${uid})`}
              stroke="#b45309"
              strokeWidth={3}
            />
            {/* Golden Palm Capital Arch at throne top */}
            <path d="M -48 -245 C -48 -275 48 -275 48 -245" fill="none" stroke="#fbbf24" strokeWidth={3} />
            <circle cx="0" cy="-265" r="12" fill="#fbbf24" stroke="#b45309" strokeWidth={2} />
            <circle cx="0" cy="-265" r="5" fill="#0284c7" />

            {/* Solid Ivory Throne Legs & Heavy Golden Lion Paw Feet resting on Step */}
            <rect x="-52" y="-70" width="18" height="60" fill={`url(#ivory-throne-${uid})`} stroke="#b45309" strokeWidth={2} />
            <rect x="34" y="-70" width="18" height="60" fill={`url(#ivory-throne-${uid})`} stroke="#b45309" strokeWidth={2} />
            <rect x="-18" y="-65" width="36" height="55" fill="#e2e8f0" stroke="#94a3b8" strokeWidth={1.5} opacity={0.7} />
            
            {/* Golden Lion Paws on Dais Step */}
            <g transform="translate(-43, -2)">
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#fbbf24" stroke="#78350f" strokeWidth={1.8} />
              <circle cx="-6" cy="1" r="2.5" fill="#d97706" />
              <circle cx="0" cy="1" r="2.5" fill="#d97706" />
              <circle cx="6" cy="1" r="2.5" fill="#d97706" />
            </g>
            <g transform="translate(43, -2)">
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#fbbf24" stroke="#78350f" strokeWidth={1.8} />
              <circle cx="-6" cy="1" r="2.5" fill="#d97706" />
              <circle cx="0" cy="1" r="2.5" fill="#d97706" />
              <circle cx="6" cy="1" r="2.5" fill="#d97706" />
            </g>

            {/* Heavy Gilded Cedar Seat Frame */}
            <rect x="-60" y="-76" width="120" height="14" fill={`url(#solomon-gold-${uid})`} stroke="#78350f" strokeWidth={2} />

            {/* Pure Silk Velvet Cushion (Royal Sapphire Blue) */}
            <rect x="-56" y="-98" width="112" height="24" rx="6" fill="#1e3a8a" stroke="#fbbf24" strokeWidth={2} />

            {/* Left Sculpted Golden Lion Armrest */}
            <g transform="translate(-62, -115)">
              <circle cx="0" cy="0" r="14" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
              <rect x="-6" y="12" width="12" height="42" fill={`url(#solomon-gold-${uid})`} stroke="#78350f" strokeWidth={1.5} />
              <circle cx="0" cy="54" r="8" fill="#fbbf24" stroke="#78350f" strokeWidth={1.5} />
            </g>

            {/* Right Sculpted Golden Lion Armrest */}
            <g transform="translate(62, -115)">
              <circle cx="0" cy="0" r="14" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
              <rect x="-6" y="12" width="12" height="42" fill={`url(#solomon-gold-${uid})`} stroke="#78350f" strokeWidth={1.5} />
              <circle cx="0" cy="54" r="8" fill="#fbbf24" stroke="#78350f" strokeWidth={1.5} />
            </g>
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 1.00: Polished Palace Stone Floor (Planting Line at 805) */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(1.00)}>
          <rect x="-80" y="805" width="1240" height="350" fill="#334155" />
          <line x1="-80" y1="805" x2="1160" y2="805" stroke="#fbbf24" strokeWidth={3.5} />

          {/* Perspective Floor Grid */}
          {[-40, 100, 240, 380, 520, 660, 800, 940, 1080].map((gx, gIdx) => (
            <line
              key={`sol-grid-${gIdx}`}
              x1={gx}
              y1="805"
              x2={gx + (gx - 540) * 0.4}
              y2="1080"
              stroke="#1e293b"
              strokeWidth={2}
            />
          ))}
        </g>
      </>
    );
  }

  // FOREGROUND PASS: Grand Fluted Columns framing the camera
  return (
    <g transform={layer(1.15)}>
      <g transform="translate(-40, 280)">
        <rect x="0" y="0" width="100" height="880" fill={`url(#limestone-col-${uid})`} stroke="#64748b" strokeWidth={2.5} />
        <line x1="25" y1="0" x2="25" y2="880" stroke="#f8fafc" strokeWidth={3} />
        <line x1="50" y1="0" x2="50" y2="880" stroke="#f8fafc" strokeWidth={3} />
        <line x1="75" y1="0" x2="75" y2="880" stroke="#94a3b8" strokeWidth={3} />
      </g>
      <g transform="translate(1020, 280)">
        <rect x="0" y="0" width="100" height="880" fill={`url(#limestone-col-${uid})`} stroke="#64748b" strokeWidth={2.5} />
        <line x1="25" y1="0" x2="25" y2="880" stroke="#f8fafc" strokeWidth={3} />
        <line x1="50" y1="0" x2="50" y2="880" stroke="#f8fafc" strokeWidth={3} />
        <line x1="75" y1="0" x2="75" y2="880" stroke="#94a3b8" strokeWidth={3} />
      </g>
    </g>
  );
};

SolomonCourtSet.displayName = "SolomonCourtSet";
(SolomonCourtSet as SceneSetComponent).hasForeground = true;
