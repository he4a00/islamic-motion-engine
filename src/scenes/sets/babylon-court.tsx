import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";
import { clamp01 } from "../../engine/theme";

export const BabylonCourtSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world: _world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  // Environmental & dynamic values
  const flamePulse = 0.88 + Math.sin(now * 4.2) * 0.12;
  const flameSway = Math.sin(now * 3.5) * 6;

  // Stunned defeat effect for Beat 6 & 7 (after 49.99s)
  const isStunned = now >= 49.99;
  const stunT = clamp01((now - 49.99) / 2.0);
  const defeatShadow = isStunned ? 0.35 + stunT * 0.45 : 0;

  // Prophetic divine light radiance expansion for Beat 7 (after 52.76s)
  const isVerdict = now >= 52.76;
  const verdictT = clamp01((now - 52.76) / 2.5);
  const divineExpansion = isVerdict ? 0.4 + verdictT * 0.6 : 0;

  // =========================================================================
  // BACKGROUND PASS: Stepped Ziggurat, Lapis Glazed Brickwork, Lion Throne Dais
  // =========================================================================
  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Distant Mesopotamian Sunset Horizon */}
          <linearGradient id={`meso-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a2744" />
            <stop offset="35%" stopColor="#3d4e6d" />
            <stop offset="65%" stopColor="#c26d2e" />
            <stop offset="90%" stopColor="#e09d43" />
            <stop offset="100%" stopColor="#f5d061" />
          </linearGradient>

          {/* Stepped Ziggurat of Ur / Babylon */}
          <linearGradient id={`ziggurat-stone-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#63452b" />
            <stop offset="45%" stopColor="#4a311b" />
            <stop offset="100%" stopColor="#2b1a0c" />
          </linearGradient>

          {/* Glazed Lapis-Lazuli Brick Wall Gradient */}
          <linearGradient id={`lapis-brick-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b3d6d" />
            <stop offset="40%" stopColor="#102a4e" />
            <stop offset="80%" stopColor="#0b1c36" />
            <stop offset="100%" stopColor="#061021" />
          </linearGradient>

          {/* Babylonian Antique Embossed Gold */}
          <linearGradient id={`babylon-gold-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="40%" stopColor="#d97706" />
            <stop offset="70%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          {/* Terracotta Decorative Moulding */}
          <linearGradient id={`terracotta-band-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a34b22" />
            <stop offset="50%" stopColor="#853612" />
            <stop offset="100%" stopColor="#572007" />
          </linearGradient>

          {/* Nimrod's Royal Lion Throne Dais */}
          <linearGradient id={`throne-gold-nimrod-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="35%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#78350f" />
          </linearGradient>

          {/* Throne Velvet Cushion */}
          <linearGradient id={`throne-velvet-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#881337" />
            <stop offset="100%" stopColor="#4c0519" />
          </linearGradient>

          {/* Bronze Fire Brazier */}
          <linearGradient id={`brazier-bronze-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="30%" stopColor="#b45309" />
            <stop offset="70%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>

          {/* Divine Light Bloom of Prophet Ibrahim */}
          <radialGradient id={`divine-light-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff8e1" stopOpacity="0.85" />
            <stop offset="40%" stopColor="#fef08a" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#f59e0b" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.12: Distant Mesopotamian Sky & The Great Stepped Ziggurat */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.12)}>
          {/* Distant Sunset Sky visible freely through the open archway */}
          <rect x="-80" y="-120" width="1240" height="980" fill={`url(#meso-sky-${uid})`} />

          {/* Distant Euphrates plains horizon */}
          <path d="M-80 620 L1160 620 L1160 860 L-80 860 Z" fill="#4d321d" opacity={0.8} />

          {/* The Great Stepped Ziggurat of Ur / Babylon in the center-left horizon */}
          <g transform="translate(420, 310)">
            {/* Base Tier 1 */}
            <polygon points="-110,300 -90,210 90,210 110,300" fill={`url(#ziggurat-stone-${uid})`} />
            <line x1="-110" y1="300" x2="110" y2="300" stroke="#1f1105" strokeWidth={2} />
            {/* Tier 2 */}
            <polygon points="-75,210 -60,140 60,140 75,210" fill="#523922" />
            {/* Tier 3 */}
            <polygon points="-50,140 -35,85 35,85 50,140" fill="#5d4027" />
            {/* High Temple Shrine at the summit */}
            <rect x="-20" y="55" width="40" height="30" fill="#1b3d6d" stroke="#d97706" strokeWidth={1.5} />
            <polygon points="-24,55 0,38 24,55" fill="#d97706" />

            {/* Monumental Central Stairs ascending the Ziggurat */}
            <polygon points="-12,300 -5,85 5,85 12,300" fill="#382313" stroke="#221307" strokeWidth={1} />
            {Array.from({ length: 12 }).map((_, stepIdx) => (
              <line
                key={`zig-step-${stepIdx}`}
                x1={-11 + stepIdx * 0.5}
                y1={290 - stepIdx * 17}
                x2={11 - stepIdx * 0.5}
                y2={290 - stepIdx * 17}
                stroke="#d97706"
                strokeWidth={1.2}
                opacity={0.65}
              />
            ))}
          </g>

          {/* Distant palm groves along the Euphrates riverbank */}
          {[270, 310, 350, 500, 540, 580, 620].map((px, pIdx) => (
            <g key={`distant-palm-${pIdx}`} transform={`translate(${px}, 590) scale(0.6)`}>
              <path d="M0 45 Q-2 20 0 0" stroke="#331e0f" strokeWidth={3} fill="none" />
              <path d="M0 0 Q-15 -10 -25 -5 M0 0 Q15 -10 25 -5 M0 0 Q-12 -20 -18 -26 M0 0 Q12 -20 18 -26" stroke="#2e381f" strokeWidth={2} fill="none" />
            </g>
          ))}
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.32: The Grand Babylonian Gateway & Glazed Lapis Walls  */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.32)}>
          {/* Left Glazed Pylon Wall (Width: -60 to 240) */}
          <rect x="-60" y="-80" width="300" height="920" fill={`url(#lapis-brick-${uid})`} />
          {/* Right Glazed Pylon Wall (Width: 690 to 1140) */}
          <rect x="690" y="-80" width="450" height="920" fill={`url(#lapis-brick-${uid})`} />

          {/* Massive Central Round Arch of Ishtar style */}
          <path
            d="M 240 840 L 240 280 Q 465 60 690 280 L 690 840 L 730 840 L 730 260 Q 465 20 200 260 L 200 840 Z"
            fill={`url(#lapis-brick-${uid})`}
            stroke="#0b172a"
            strokeWidth={3}
          />

          {/* Glazed Brick Courses - EXCLUSIVELY on left and right walls (NEVER across open arch!) */}
          {Array.from({ length: 28 }).map((_, bIdx) => {
            const by = -60 + bIdx * 32;
            return (
              <React.Fragment key={`brick-fragment-${bIdx}`}>
                {/* Left Wall Brick Line */}
                <line x1="-60" y1={by} x2="240" y2={by} stroke="#0a1628" strokeWidth={1.5} opacity={0.65} />
                {/* Right Wall Brick Line */}
                <line x1="690" y1={by} x2="1140" y2={by} stroke="#0a1628" strokeWidth={1.5} opacity={0.65} />
              </React.Fragment>
            );
          })}

          {/* Golden Rosette Frieze across the upper archway */}
          <g transform="translate(0, 110)">
            <rect x="-60" y="0" width="1200" height="42" fill={`url(#terracotta-band-${uid})`} stroke="#d97706" strokeWidth={2} />
            {Array.from({ length: 22 }).map((_, rIdx) => {
              const rx = -40 + rIdx * 56;
              return (
                <g key={`rosette-${rIdx}`} transform={`translate(${rx}, 21)`}>
                  <circle cx="0" cy="0" r="14" fill="#fbbf24" stroke="#78350f" strokeWidth={1.5} />
                  <circle cx="0" cy="0" r="6" fill="#78350f" />
                  <circle cx="0" cy="0" r="2.5" fill="#fef08a" />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, aIdx) => (
                    <line
                      key={`petal-${aIdx}`}
                      x1="0"
                      y1="0"
                      x2={Math.cos((angle * Math.PI) / 180) * 13}
                      y2={Math.sin((angle * Math.PI) / 180) * 13}
                      stroke="#92400e"
                      strokeWidth={1.5}
                    />
                  ))}
                </g>
              );
            })}
          </g>

          {/* Authentic Glazed-Brick Relief Panel on Left Wall (Babylonian Striding Dragon / Lion) */}
          <g transform="translate(25, 360)">
            {/* Terracotta Raised Relief Frame */}
            <rect x="0" y="0" width="170" height="220" rx="8" fill="#0f233f" stroke="#d97706" strokeWidth={3} />
            <rect x="8" y="8" width="154" height="204" rx="4" fill="none" stroke="#fbbf24" strokeWidth={1.5} strokeDasharray="6 4" />

            {/* Stylized Glazed Brick Striding Lion Relief */}
            <g transform="translate(10, 30) scale(0.46)">
              {/* Powerful Lion Body with Muscle Formations */}
              <path
                d="M 60 135 C 50 95 75 45 140 40 C 200 35 250 55 280 90 C 295 110 290 155 270 180 L 255 260 L 225 260 L 225 185 L 135 185 L 125 260 L 95 260 L 85 170 Z"
                fill={`url(#babylon-gold-${uid})`}
                stroke="#78350f"
                strokeWidth={3}
              />
              {/* Arched Tail */}
              <path d="M 65 120 C 30 110 10 50 20 10" stroke="#fbbf24" strokeWidth={6} fill="none" strokeLinecap="round" />
              <circle cx="20" cy="10" r="10" fill="#92400e" />
              {/* Lion Head & Snarl */}
              <circle cx="270" cy="75" r="28" fill="#fbbf24" stroke="#78350f" strokeWidth={2.5} />
              <path d="M 280 82 Q 295 90 285 100" stroke="#78350f" strokeWidth={3} fill="none" />
              {/* Mane Tufts */}
              {[45, 65, 85, 105].map((my, mIdx) => (
                <path key={`mane-l-${mIdx}`} d={`M 230 ${my} Q 255 ${my + 10} 240 ${my + 20}`} stroke="#78350f" strokeWidth={2.5} fill="none" />
              ))}
            </g>

            {/* Decorative Rosette Medallions at corners */}
            {[
              [14, 14],
              [156, 14],
              [14, 206],
              [156, 206],
            ].map(([cx, cy], cIdx) => (
              <circle key={`corner-ros-${cIdx}`} cx={cx} cy={cy} r="6" fill="#fbbf24" stroke="#78350f" strokeWidth={1.2} />
            ))}
          </g>

          {/* Authentic Glazed-Brick Frieze on Right Wall (Positioned cleanly ABOVE throne dais at y: 190) */}
          <g transform="translate(735, 185)">
            <rect x="0" y="0" width="310" height="135" rx="8" fill="#0f233f" stroke="#d97706" strokeWidth={3} />
            <rect x="8" y="8" width="294" height="119" rx="4" fill="none" stroke="#fbbf24" strokeWidth={1.5} strokeDasharray="6 4" />

            {/* Mesopotamian Sacred Bull / Mushkhushu Processional Motif */}
            <g transform="translate(18, 16) scale(0.38)">
              <path
                d="M 60 135 C 50 95 75 45 140 40 C 200 35 250 55 280 90 C 295 110 290 155 270 180 L 255 260 L 225 260 L 225 185 L 135 185 L 125 260 L 95 260 L 85 170 Z"
                fill={`url(#babylon-gold-${uid})`}
                stroke="#78350f"
                strokeWidth={3}
              />
              <path d="M 65 120 C 30 110 10 50 20 10" stroke="#fbbf24" strokeWidth={6} fill="none" strokeLinecap="round" />
              <circle cx="20" cy="10" r="10" fill="#92400e" />
              <circle cx="270" cy="75" r="28" fill="#fbbf24" stroke="#78350f" strokeWidth={2.5} />
            </g>
            <g transform="translate(155, 16) scale(0.38)">
              <path
                d="M 60 135 C 50 95 75 45 140 40 C 200 35 250 55 280 90 C 295 110 290 155 270 180 L 255 260 L 225 260 L 225 185 L 135 185 L 125 260 L 95 260 L 85 170 Z"
                fill={`url(#babylon-gold-${uid})`}
                stroke="#78350f"
                strokeWidth={3}
              />
              <path d="M 65 120 C 30 110 10 50 20 10" stroke="#fbbf24" strokeWidth={6} fill="none" strokeLinecap="round" />
              <circle cx="20" cy="10" r="10" fill="#92400e" />
              <circle cx="270" cy="75" r="28" fill="#fbbf24" stroke="#78350f" strokeWidth={2.5} />
            </g>

            {[
              [14, 14],
              [296, 14],
              [14, 121],
              [296, 121],
            ].map(([cx, cy], cIdx) => (
              <circle key={`corner-ros-r-${cIdx}`} cx={cx} cy={cy} r="5" fill="#fbbf24" stroke="#78350f" strokeWidth={1.2} />
            ))}
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.70: Bronze Fire Braziers & Incense Smoke Columns       */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.70)}>
          {/* Left Bronze Brazier (Stationed at Left Gate Column) */}
          <g transform="translate(190, 720)">
            <path d="M -22 85 L -8 10 M 22 85 L 8 10 M 0 85 L 0 10" stroke="#572007" strokeWidth={4.5} strokeLinecap="round" />
            <ellipse cx="0" cy="10" rx="30" ry="10" fill={`url(#brazier-bronze-${uid})`} stroke="#381504" strokeWidth={2.5} />
            <ellipse cx="0" cy="8" rx="24" ry="7" fill="#ea580c" opacity={flamePulse} />
            <path d={`M -15 8 Q ${-6 + flameSway} -20 0 -42 Q ${10 - flameSway} -18 15 8 Z`} fill="#fbbf24" opacity={0.88} />
            <path d={`M -7 8 Q ${flameSway * 0.7} -16 0 -30 Q ${-flameSway * 0.7} -14 7 8 Z`} fill="#fffbeb" opacity={0.92} />
            {/* Soft Temple Incense Wisps */}
            {[
              { dy: -42, r: 8, dx: Math.sin(now * 2.2) * 5, o: 0.22 },
              { dy: -80, r: 13, dx: Math.cos(now * 1.8) * 8, o: 0.17 },
              { dy: -125, r: 18, dx: Math.sin(now * 1.4) * 12, o: 0.11 },
              { dy: -170, r: 24, dx: Math.cos(now * 1.1) * 16, o: 0.06 },
            ].map((puff, pIdx) => (
              <circle
                key={`smoke-puff-l-${pIdx}`}
                cx={puff.dx}
                cy={puff.dy}
                r={puff.r}
                fill="#cbd5e1"
                opacity={puff.o}
              />
            ))}
          </g>

          {/* Right Bronze Brazier (Flanking the Dais) */}
          <g transform="translate(680, 720)">
            <path d="M -22 85 L -8 10 M 22 85 L 8 10 M 0 85 L 0 10" stroke="#572007" strokeWidth={4.5} strokeLinecap="round" />
            <ellipse cx="0" cy="10" rx="30" ry="10" fill={`url(#brazier-bronze-${uid})`} stroke="#381504" strokeWidth={2.5} />
            <ellipse cx="0" cy="8" rx="24" ry="7" fill="#ea580c" opacity={flamePulse} />
            <path d={`M -15 8 Q ${-5 - flameSway} -20 0 -42 Q ${8 + flameSway} -18 15 8 Z`} fill="#fbbf24" opacity={0.88} />
            <path d={`M -7 8 Q ${-flameSway * 0.7} -16 0 -30 Q ${flameSway * 0.7} -14 7 8 Z`} fill="#fffbeb" opacity={0.92} />
            {/* Soft Temple Incense Wisps */}
            {[
              { dy: -42, r: 8, dx: Math.cos(now * 2.4) * 5, o: 0.22 },
              { dy: -80, r: 13, dx: Math.sin(now * 1.9) * 8, o: 0.17 },
              { dy: -125, r: 18, dx: Math.cos(now * 1.5) * 12, o: 0.11 },
              { dy: -170, r: 24, dx: Math.sin(now * 1.2) * 16, o: 0.06 },
            ].map((puff, pIdx) => (
              <circle
                key={`smoke-puff-r-${pIdx}`}
                cx={puff.dx}
                cy={puff.dy}
                r={puff.r}
                fill="#cbd5e1"
                opacity={puff.o}
              />
            ))}
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 0.85: The Monumental Golden Lion Throne Dais of Nimrod  */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(0.85)}>
          {/* Three-Tiered Sandstone Dais Steps */}
          <g transform="translate(690, 680)">
            {/* Tier 1 (Step at y: 785) */}
            <polygon points="0,125 420,125 420,85 18,85" fill="#422216" stroke="#261009" strokeWidth={2} />
            <line x1="18" y1="85" x2="420" y2="85" stroke="#fbbf24" strokeWidth={2.5} />
            {/* Tier 2 (Step at y: 740) */}
            <polygon points="32,85 420,85 420,45 50,45" fill="#522b1c" stroke="#261009" strokeWidth={2} />
            <line x1="50" y1="45" x2="420" y2="45" stroke="#fbbf24" strokeWidth={2.5} />
            {/* Tier 3 Platform (y: 695) */}
            <polygon points="65,45 420,45 420,5 82,5" fill="#663623" stroke="#261009" strokeWidth={2} />
            <line x1="82" y1="5" x2="420" y2="5" stroke="#fbbf24" strokeWidth={3} />
          </g>

          {/* Nimrod's Royal Lion Throne */}
          <g transform="translate(870, 510)">
            {/* High Throne Backrest with Lapis Inlay & Solar Sunburst */}
            <rect x="-65" y="-120" width="130" height="170" rx="14" fill={`url(#throne-gold-nimrod-${uid})`} stroke="#78350f" strokeWidth={3.5} />
            <rect x="-50" y="-108" width="100" height="142" rx="8" fill="#1b3d6d" stroke="#d97706" strokeWidth={2} />
            {/* Solar Sunburst Rosette at head of throne */}
            <circle cx="0" cy="-60" r="24" fill="#fbbf24" stroke="#78350f" strokeWidth={2} />
            <circle cx="0" cy="-60" r="9" fill="#d97706" />
            {Array.from({ length: 12 }).map((_, rayIdx) => {
              const a = (rayIdx * 30 * Math.PI) / 180;
              return (
                <line
                  key={`throne-ray-${rayIdx}`}
                  x1={Math.cos(a) * 11}
                  y1={-60 + Math.sin(a) * 11}
                  x2={Math.cos(a) * 22}
                  y2={-60 + Math.sin(a) * 22}
                  stroke="#78350f"
                  strokeWidth={2}
                />
              );
            })}

            {/* Velvet Royal Seat Cushion */}
            <rect x="-60" y="32" width="120" height="32" rx="6" fill={`url(#throne-velvet-${uid})`} stroke="#3b0764" strokeWidth={2.5} />

            {/* Left Sculpted Golden Roaring Lion Armrest */}
            <g transform="translate(-70, 15)">
              <circle cx="0" cy="0" r="16" fill="#fbbf24" stroke="#78350f" strokeWidth={2.2} />
              <path d="M-5 -5 Q0 -12 5 -5" stroke="#78350f" strokeWidth={1.8} fill="none" />
              <path d="M-7 3 Q0 10 7 3" stroke="#78350f" strokeWidth={2} fill="#78350f" />
              <rect x="-7" y="14" width="14" height="48" fill={`url(#throne-gold-nimrod-${uid})`} stroke="#78350f" strokeWidth={1.8} />
              <circle cx="0" cy="65" r="10" fill="#fbbf24" stroke="#78350f" strokeWidth={1.8} />
            </g>

            {/* Right Sculpted Golden Roaring Lion Armrest */}
            <g transform="translate(70, 15)">
              <circle cx="0" cy="0" r="16" fill="#fbbf24" stroke="#78350f" strokeWidth={2.2} />
              <path d="M-5 -5 Q0 -12 5 -5" stroke="#78350f" strokeWidth={1.8} fill="none" />
              <path d="M-7 3 Q0 10 7 3" stroke="#78350f" strokeWidth={2} fill="#78350f" />
              <rect x="-7" y="14" width="14" height="48" fill={`url(#throne-gold-nimrod-${uid})`} stroke="#78350f" strokeWidth={1.8} />
              <circle cx="0" cy="65" r="10" fill="#fbbf24" stroke="#78350f" strokeWidth={1.8} />
            </g>

            {/* Defeat Shadow Overlay (When Nimrod is dumbfounded in Beat 6 & 7) */}
            {isStunned && (
              <rect
                x="-110"
                y="-135"
                width="220"
                height="260"
                rx="14"
                fill="#000000"
                opacity={defeatShadow}
              />
            )}
          </g>
        </g>

        {/* ------------------------------------------------------------- */}
        {/* Layer 1.00: Polished Palace Stone Floor (Planting Line at 805) */}
        {/* ------------------------------------------------------------- */}
        <g transform={layer(1.00)}>
          {/* Ground Court Floor */}
          <rect x="-80" y="805" width="1240" height="350" fill="#2d1c13" />
          <line x1="-80" y1="805" x2="1160" y2="805" stroke="#d97706" strokeWidth={3.5} />

          {/* Perspective Flagstone Grid Lines */}
          {[-40, 100, 240, 380, 520, 660, 800, 940, 1080].map((gx, gIdx) => (
            <line
              key={`floor-line-${gIdx}`}
              x1={gx}
              y1="805"
              x2={gx + (gx - 540) * 0.4}
              y2="1080"
              stroke="#1a100a"
              strokeWidth={2}
            />
          ))}

          {/* Divine Descending Beam upon Prophet Ibrahim (Left Stage: x: 270) */}
          {isVerdict && (
            <g transform="translate(270, 0)">
              <polygon
                points="-90,0 90,0 180,820 -180,820"
                fill={`url(#divine-light-${uid})`}
                opacity={0.5 * divineExpansion}
              />
              <polygon
                points="-40,0 40,0 100,820 -100,820"
                fill="#fef08a"
                opacity={0.3 * divineExpansion}
              />
            </g>
          )}

          {/* Divine Expanding Light Halo around Prophet Ibrahim (Left Stage: x: 270, y: 805) */}
          {isVerdict && (
            <g transform="translate(270, 790)">
              <circle
                cx="0"
                cy="0"
                r={220 + divineExpansion * 200}
                fill={`url(#divine-light-${uid})`}
                opacity={divineExpansion}
              />
            </g>
          )}
        </g>
      </>
    );
  }

  // =========================================================================
  // FOREGROUND PASS: Atmospheric haze, foreground pillars
  // =========================================================================
  return (
    <>
      <g transform={layer(1.15)}>
        {/* Left Monumental Foreground Fluted Column */}
        <g transform="translate(-40, 300)">
          <rect x="0" y="0" width="110" height="850" fill="#1b120c" stroke="#3d2618" strokeWidth={3} />
          <line x1="30" y1="0" x2="30" y2="850" stroke="#573622" strokeWidth={3} />
          <line x1="60" y1="0" x2="60" y2="850" stroke="#573622" strokeWidth={3} />
          <line x1="90" y1="0" x2="90" y2="850" stroke="#3d2618" strokeWidth={3} />
        </g>

        {/* Right Monumental Foreground Fluted Column */}
        <g transform="translate(1010, 300)">
          <rect x="0" y="0" width="110" height="850" fill="#1b120c" stroke="#3d2618" strokeWidth={3} />
          <line x1="20" y1="0" x2="20" y2="850" stroke="#3d2618" strokeWidth={3} />
          <line x1="50" y1="0" x2="50" y2="850" stroke="#573622" strokeWidth={3} />
          <line x1="80" y1="0" x2="80" y2="850" stroke="#573622" strokeWidth={3} />
        </g>
      </g>
    </>
  );
};

BabylonCourtSet.displayName = "BabylonCourtSet";
(BabylonCourtSet as SceneSetComponent).hasForeground = true;
