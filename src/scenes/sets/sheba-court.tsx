import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";

export const ShebaCourtSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  const flamePulse = 0.88 + Math.sin(now * 3.6) * 0.12;
  const flameSway = Math.sin(now * 2.5) * 5;

  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Warm Yemeni Golden Sky */}
          <linearGradient id={`yemen-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="35%" stopColor="#854d0e" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="90%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          {/* South Arabian Sandstone Wall */}
          <linearGradient id={`sandstone-sheba-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="40%" stopColor="#78350f" />
            <stop offset="80%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#291104" />
          </linearGradient>

          {/* Colossal Jewel-Encrusted Throne Gold */}
          <linearGradient id={`sheba-gold-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="30%" stopColor="#fbbf24" />
            <stop offset="70%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>

          {/* Royal Crimson Velvet Cushion */}
          <linearGradient id={`sheba-velvet-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#991b1b" />
            <stop offset="100%" stopColor="#450a0a" />
          </linearGradient>
        </defs>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.15: Distant Ma'rib Terraces & Desert Mountains        */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.15)}>
          <rect x="-80" y="-120" width="1240" height="960" fill={`url(#yemen-sky-${uid})`} />

          {/* Majestic Jagged Yemeni Mountain Ridges */}
          <path
            d="M -80 610 Q 120 540 320 580 Q 520 510 740 570 Q 960 520 1160 590 L 1160 840 L -80 840 Z"
            fill="#572007"
            opacity={0.8}
          />
          <path
            d="M -80 650 Q 220 620 480 640 Q 760 610 1160 650 L 1160 840 L -80 840 Z"
            fill="#3f1604"
            opacity={0.9}
          />

          {/* Ancient Date Palm Groves of Ma'rib */}
          {[180, 240, 310, 480, 540, 680, 750, 890].map((px, pIdx) => (
            <g key={`sheba-palm-${pIdx}`} transform={`translate(${px}, 610) scale(0.65)`}>
              <path d="M 0 40 Q -2 20 0 0" stroke="#291104" strokeWidth={3.5} fill="none" />
              <path d="M 0 0 Q -15 -10 -25 -5 M 0 0 Q 15 -10 25 -5 M 0 0 Q -12 -22 -18 -26 M 0 0 Q 12 -22 18 -26" stroke="#166534" strokeWidth={2.2} fill="none" />
            </g>
          ))}
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.35: Sabaean Sandstone Palace Architecture & Musnad     */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.35)}>
          {/* Left Wall Pylon */}
          <rect x="-60" y="-80" width="280" height="910" fill={`url(#sandstone-sheba-${uid})`} />
          {/* Right Wall Pylon */}
          <rect x="720" y="-80" width="420" height="910" fill={`url(#sandstone-sheba-${uid})`} />

          {/* Grand Square-Headed Post-and-Lintel Sabaean Gateway */}
          <path
            d="M 220 830 L 220 250 L 720 250 L 720 830 L 760 830 L 760 210 L 180 210 L 180 830 Z"
            fill={`url(#sandstone-sheba-${uid})`}
            stroke="#1c0802"
            strokeWidth={3}
          />

          {/* Ancient South Arabian Musnad Inscription Frieze (𐩪𐩨𐩱 / Saba & Almaqah) */}
          <g transform="translate(0, 120)">
            <rect x="-60" y="0" width="1200" height="48" fill="#572007" stroke="#fbbf24" strokeWidth={2} />
            {Array.from({ length: 16 }).map((_, mIdx) => {
              const mx = -20 + mIdx * 76;
              return (
                <g key={`musnad-${mIdx}`} transform={`translate(${mx}, 24)`} stroke="#fbbf24" strokeWidth={2} fill="none">
                  {/* Stylized Musnad Glyphs: 𐩪 (Circle with cross) and 𐩨 (Fork) */}
                  <circle cx="-16" cy="0" r="10" />
                  <line x1="-16" y1="-10" x2="-16" y2="10" />
                  <line x1="-26" y1="0" x2="-6" y2="0" />
                  <path d="M 8 -10 L 8 10 M 8 0 L 18 0 M 18 -10 L 18 10" />
                </g>
              );
            })}
          </g>

          {/* Left Wall Terracotta Relief Panel */}
          <g transform="translate(35, 340)">
            <rect x="0" y="0" width="140" height="230" rx="6" fill="#3b1605" stroke="#fbbf24" strokeWidth={2} />
            <rect x="6" y="6" width="128" height="218" rx="3" fill="none" stroke="#d97706" strokeWidth={1.5} strokeDasharray="5 3" />
            {/* Sacred Sabaean Ibex (وعل) Motif */}
            <g transform="translate(70, 115) scale(0.65)">
              {/* Sweeping Arched Horns */}
              <path d="M -8 -20 C -25 -50 -45 -35 -55 -60" stroke="#fbbf24" strokeWidth={4.5} fill="none" strokeLinecap="round" />
              <path d="M 8 -20 C -5 -50 -20 -35 -30 -60" stroke="#fef08a" strokeWidth={3} fill="none" strokeLinecap="round" />
              {/* Head & Body */}
              <ellipse cx="0" cy="-10" rx="14" ry="18" fill="#fbbf24" />
              <path d="M -14 -5 L -20 50 L 15 50 L 10 -5 Z" fill="#d97706" />
            </g>
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.70: Alabaster Frankincense Censers                     */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.70)}>
          {/* Left Alabaster Censer */}
          <g transform="translate(200, 725)">
            <path d="M -16 80 L -5 10 M 16 80 L 5 10 M 0 80 L 0 10" stroke="#78350f" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx="0" cy="10" rx="26" ry="9" fill="#fefce8" stroke="#ca8a04" strokeWidth={2} />
            <ellipse cx="0" cy="8" rx="20" ry="6" fill="#ea580c" opacity={flamePulse} />
            <path d={`M -12 8 Q ${-4 + flameSway} -18 0 -35 Q ${8 - flameSway} -16 12 8 Z`} fill="#fbbf24" opacity={0.88} />
            {[
              { dy: -42, r: 7, dx: Math.sin(now * 2.2) * 5, o: 0.22 },
              { dy: -80, r: 12, dx: Math.cos(now * 1.8) * 8, o: 0.16 },
              { dy: -125, r: 18, dx: Math.sin(now * 1.4) * 12, o: 0.10 },
            ].map((p, pIdx) => (
              <circle key={`sheba-smoke-l-${pIdx}`} cx={p.dx} cy={p.dy} r={p.r} fill="#f1f5f9" opacity={p.o} />
            ))}
          </g>

          {/* Right Alabaster Censer */}
          <g transform="translate(710, 725)">
            <path d="M -16 80 L -5 10 M 16 80 L 5 10 M 0 80 L 0 10" stroke="#78350f" strokeWidth={4} strokeLinecap="round" />
            <ellipse cx="0" cy="10" rx="26" ry="9" fill="#fefce8" stroke="#ca8a04" strokeWidth={2} />
            <ellipse cx="0" cy="8" rx="20" ry="6" fill="#ea580c" opacity={flamePulse} />
            <path d={`M -12 8 Q ${-3 - flameSway} -18 0 -35 Q ${7 + flameSway} -16 12 8 Z`} fill="#fbbf24" opacity={0.88} />
            {[
              { dy: -42, r: 7, dx: Math.cos(now * 2.4) * 5, o: 0.22 },
              { dy: -80, r: 12, dx: Math.sin(now * 1.9) * 8, o: 0.16 },
              { dy: -125, r: 18, dx: Math.cos(now * 1.5) * 12, o: 0.10 },
            ].map((p, pIdx) => (
              <circle key={`sheba-smoke-r-${pIdx}`} cx={p.dx} cy={p.dy} r={p.r} fill="#f1f5f9" opacity={p.o} />
            ))}
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.85: The Colossal Jewel-Encrusted Throne (عَرْشٌ عَظِيمٌ)*/}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.85)}>
          {/* Raised Gilded Throne Dais Steps */}
          <g transform="translate(710, 680)">
            <polygon points="0,125 430,125 430,85 22,85" fill="#451a03" stroke="#291104" strokeWidth={2} />
            <line x1="22" y1="85" x2="430" y2="85" stroke="#fbbf24" strokeWidth={2.5} />
            <polygon points="38,85 430,85 430,45 60,45" fill="#572007" stroke="#291104" strokeWidth={2} />
            <line x1="60" y1="45" x2="430" y2="45" stroke="#fbbf24" strokeWidth={2.5} />
            <polygon points="76,45 430,45 430,5 98,5" fill="#78350f" stroke="#291104" strokeWidth={2} />
            <line x1="98" y1="5" x2="430" y2="5" stroke="#fbbf24" strokeWidth={3} />
          </g>

          {/* Bilqis's Colossal Jewel-Encrusted Throne — Firmly Grounded on Dais Platform */}
          <g transform="translate(880, 685)">
            {/* Monumental Towering Backrest with Golden Sunburst & Emerald Inlays */}
            <rect x="-72" y="-260" width="144" height="190" rx="16" fill={`url(#sheba-gold-${uid})`} stroke="#78350f" strokeWidth={3.5} />
            <rect x="-56" y="-245" width="112" height="160" rx="10" fill="#701a75" stroke="#fbbf24" strokeWidth={2} />

            {/* Sacred Sabaean Sun-Disk Medallion atop throne */}
            <circle cx="0" cy="-195" r="28" fill="#fbbf24" stroke="#78350f" strokeWidth={2.2} />
            <circle cx="0" cy="-195" r="12" fill="#dc2626" />
            {Array.from({ length: 12 }).map((_, rayIdx) => {
              const ang = (rayIdx * 30 * Math.PI) / 180;
              return (
                <line
                  key={`throne-gem-ray-${rayIdx}`}
                  x1={Math.cos(ang) * 14}
                  y1={-195 + Math.sin(ang) * 14}
                  x2={Math.cos(ang) * 26}
                  y2={-195 + Math.sin(ang) * 26}
                  stroke="#fbbf24"
                  strokeWidth={2}
                />
              );
            })}

            {/* Inlaid Precious Jewels (Rubies, Emeralds, Turquoise) */}
            {[-40, -20, 0, 20, 40].map((gx, gIdx) => (
              <React.Fragment key={`jewel-row-${gIdx}`}>
                <circle cx={gx} cy="-140" r="5" fill={gIdx % 2 === 0 ? "#059669" : "#dc2626"} stroke="#fbbf24" strokeWidth={1.5} />
                <circle cx={gx} cy="-105" r="4.5" fill={gIdx % 2 === 0 ? "#0284c7" : "#fbbf24"} stroke="#78350f" strokeWidth={1.2} />
              </React.Fragment>
            ))}

            {/* Heavy Carved Bronze/Gold Throne Legs & Sculpted Hooves resting on Dais Step */}
            <rect x="-56" y="-70" width="20" height="60" fill={`url(#sheba-gold-${uid})`} stroke="#78350f" strokeWidth={2} />
            <rect x="36" y="-70" width="20" height="60" fill={`url(#sheba-gold-${uid})`} stroke="#78350f" strokeWidth={2} />
            <rect x="-20" y="-65" width="40" height="55" fill="#451a03" stroke="#291104" strokeWidth={1.5} />
            {/* Bronze Hooves on Step */}
            <ellipse cx="-46" cy="-2" rx="14" ry="7" fill="#92400e" stroke="#451a03" strokeWidth={1.8} />
            <ellipse cx="46" cy="-2" rx="14" ry="7" fill="#92400e" stroke="#451a03" strokeWidth={1.8} />

            {/* Heavy Gilded Throne Seat Frame */}
            <rect x="-65" y="-76" width="130" height="15" fill={`url(#sheba-gold-${uid})`} stroke="#78350f" strokeWidth={2.5} />

            {/* Deep Crimson Royal Cushion */}
            <rect x="-60" y="-98" width="120" height="24" rx="6" fill={`url(#sheba-velvet-${uid})`} stroke="#fbbf24" strokeWidth={2} />

            {/* Sculpted Golden Ibex Horn Armrests */}
            <g transform="translate(-72, -115)">
              <circle cx="0" cy="0" r="15" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
              <path d="M 0 -8 C -18 -25 -25 -10 -25 -35" stroke="#fbbf24" strokeWidth={3.5} fill="none" strokeLinecap="round" />
              <rect x="-6" y="10" width="12" height="42" fill={`url(#sheba-gold-${uid})`} stroke="#78350f" strokeWidth={1.5} />
            </g>
            <g transform="translate(72, -115)">
              <circle cx="0" cy="0" r="15" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
              <path d="M 0 -8 C 18 -25 25 -10 25 -35" stroke="#fbbf24" strokeWidth={3.5} fill="none" strokeLinecap="round" />
              <rect x="-6" y="10" width="12" height="42" fill={`url(#sheba-gold-${uid})`} stroke="#78350f" strokeWidth={1.5} />
            </g>
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 1.00: Polished Palace Stone Floor (Planting Line at 805) */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(1.00)}>
          <rect x="-80" y="805" width="1240" height="350" fill="#291104" />
          <line x1="-80" y1="805" x2="1160" y2="805" stroke="#fbbf24" strokeWidth={3.5} />
          {[-40, 100, 240, 380, 520, 660, 800, 940, 1080].map((gx, gIdx) => (
            <line
              key={`sheba-grid-${gIdx}`}
              x1={gx}
              y1="805"
              x2={gx + (gx - 540) * 0.4}
              y2="1080"
              stroke="#140702"
              strokeWidth={2}
            />
          ))}
        </g>
      </>
    );
  }

  // Foreground Framing Pillars
  return (
    <g transform={layer(1.15)}>
      <g transform="translate(-40, 260)">
        <rect x="0" y="0" width="105" height="900" fill="#291104" stroke="#572007" strokeWidth={3} />
        <line x1="25" y1="0" x2="25" y2="900" stroke="#78350f" strokeWidth={3} />
        <line x1="55" y1="0" x2="55" y2="900" stroke="#78350f" strokeWidth={3} />
        <line x1="85" y1="0" x2="85" y2="900" stroke="#451a03" strokeWidth={3} />
      </g>
      <g transform="translate(1015, 260)">
        <rect x="0" y="0" width="105" height="900" fill="#291104" stroke="#572007" strokeWidth={3} />
        <line x1="20" y1="0" x2="20" y2="900" stroke="#451a03" strokeWidth={3} />
        <line x1="50" y1="0" x2="50" y2="900" stroke="#78350f" strokeWidth={3} />
        <line x1="80" y1="0" x2="80" y2="900" stroke="#78350f" strokeWidth={3} />
      </g>
    </g>
  );
};

ShebaCourtSet.displayName = "ShebaCourtSet";
(ShebaCourtSet as SceneSetComponent).hasForeground = true;
