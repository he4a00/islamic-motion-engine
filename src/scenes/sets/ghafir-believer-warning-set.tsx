import { random } from "remotion";
import type { SceneSetComponent } from "./types";

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/**
 * Scene 1: The Believer's Warning in the Court of Pharaoh (40:30)
 * Towering Egyptian sandstone hall with papyrus-capital columns, chiseled hieroglyphs,
 * flaking lapis-lazuli & ochre pigments, diagonal clerestory sun shafts, 26+ detailed
 * dimensional Egyptian courtiers, polished black granite floor, and foreground bronze brazier.
 */
export const GhafirPharaohCourtSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const glow = clamp01(world.glow ?? 0.85);
  const smoke = clamp01(world.shadow ?? 0.5);
  const wind = clamp01(world.wind ?? 0.35);

  if (pass === "fg") {
    const emberPulse = 0.75 + Math.sin(now * 6.5) * 0.22;
    return (
      <g transform={layer(1.28)}>
        <defs>
          <radialGradient id={`${uid}-g1-ember`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffedd5" stopOpacity={0.95} />
            <stop offset="40%" stopColor="#e76f51" stopOpacity={0.85} />
            <stop offset="100%" stopColor="#7c2d12" stopOpacity={0} />
          </radialGradient>
          <linearGradient id={`${uid}-g1-bronze`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a16207" />
            <stop offset="45%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c0d04" />
          </linearGradient>
          <linearGradient id={`${uid}-g1-smoke`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity={0.38 + smoke * 0.28} />
            <stop offset="60%" stopColor="#64748b" stopOpacity={0.2 + smoke * 0.22} />
            <stop offset="100%" stopColor="#1e293b" stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* Right foreground framing column edge */}
        <rect x={990} y={-200} width={320} height={1550} fill="#090d16" opacity={0.88} />
        <rect x={988} y={-200} width={5} height={1550} fill="#f4a261" opacity={0.22 * glow} />

        {/* Hammered-bronze brazier positioned clearly above reels-safe torn paper */}
        <g transform="translate(108, 765)">
          <path d="M -38 30 L -56 140 L -45 140 L -26 36 Z" fill="#1c0d04" />
          <path d="M 38 30 L 56 140 L 45 140 L 26 36 Z" fill="#1c0d04" />
          <path d="M -6 35 L -9 145 L 7 145 L 6 35 Z" fill="#291206" />
          <path
            d="M -68 -8 C -62 36 -34 50 0 50 C 34 50 62 36 68 -8 Z"
            fill={`url(#${uid}-g1-bronze)`}
            stroke="#d97706"
            strokeWidth={1.6}
            strokeOpacity={0.5}
          />
          <ellipse cx={0} cy={-8} rx={68} ry={12} fill="#291206" stroke="#d97706" strokeOpacity={0.4} />
          <ellipse cx={0} cy={-9} rx={56} ry={9} fill={`url(#${uid}-g1-ember)`} opacity={emberPulse} />
          {Array.from({ length: 8 }).map((_, i) => {
            const ex = -38 + i * 11 + Math.sin(now * 2 + i) * 2;
            const ey = -10 + (i % 3) * 2;
            return (
              <circle
                key={`g1-coal-${i}`}
                cx={ex}
                cy={ey}
                r={2.8 + (i % 2) * 1.6}
                fill={i % 2 === 0 ? "#fb923c" : "#ea580c"}
                opacity={0.75 + Math.sin(now * 5 + i) * 0.25}
              />
            );
          })}
          {[0, 1, 2].map((sIdx) => {
            const drift = Math.sin(now * (1.1 + sIdx * 0.25) + sIdx * 2.1) * (24 + wind * 26);
            const sx = -16 + sIdx * 16;
            return (
              <path
                key={`g1-smoke-${sIdx}`}
                d={`M ${sx} -14 C ${sx + drift * 0.6} -130 ${sx - drift} -280 ${sx + drift * 1.4} -470 C ${sx + drift * 2} -640 ${sx - drift * 0.8} -780 ${sx + drift} -940`}
                fill="none"
                stroke={`url(#${uid}-g1-smoke)`}
                strokeWidth={16 + sIdx * 9 + smoke * 22}
                strokeLinecap="round"
                opacity={0.44 + smoke * 0.36}
              />
            );
          })}
        </g>

        {Array.from({ length: 14 }).map((_, i) => {
          const cycle = (now * 0.38 + random(`g1-sp-t-${i}`)) % 1;
          const sx = 78 + random(`g1-sp-x-${i}`) * 65 + Math.sin(now * 3 + i) * 16;
          const sy = 750 - cycle * 380;
          return (
            <circle
              key={`g1-spark-${i}`}
              cx={sx}
              cy={sy}
              r={1.4 + random(`g1-sp-r-${i}`) * 1.8}
              fill="#fdba74"
              opacity={(1 - cycle) * 0.8}
            />
          );
        })}
      </g>
    );
  }

  const shaftOpacity = 0.38 * glow;

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-g1-hall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070b14" />
          <stop offset="45%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={`${uid}-g1-granite`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14161a" />
          <stop offset="35%" stopColor="#1a1b1e" />
          <stop offset="100%" stopColor="#0c0d10" />
        </linearGradient>
        <linearGradient id={`${uid}-g1-col`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#292018" />
          <stop offset="42%" stopColor="#5c4734" />
          <stop offset="75%" stopColor="#7c5e42" />
          <stop offset="100%" stopColor="#1f1711" />
        </linearGradient>
        <linearGradient id={`${uid}-g1-shaft`} x1="0.8" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#fde68a" stopOpacity={0.92} />
          <stop offset="45%" stopColor="#f4a261" stopOpacity={0.48} />
          <stop offset="100%" stopColor="#f4a261" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-g1-kilt`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="55%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* Sky / Clerestory Void */}
      <g transform={layer(0.12)}>
        <rect x={-900} y={-350} width={2900} height={1750} fill={`url(#${uid}-g1-hall)`} />
        {[-120, 180, 480, 780].map((wx, idx) => (
          <g key={`g1-win-${idx}`} transform={`translate(${wx}, 55)`}>
            <rect x={0} y={0} width={110} height={165} fill="#f4a261" opacity={0.22 + glow * 0.58} />
            <rect x={34} y={0} width={8} height={165} fill="#0f172a" />
            <rect x={70} y={0} width={8} height={165} fill="#0f172a" />
            <rect x={0} y={55} width={110} height={8} fill="#0f172a" />
          </g>
        ))}
      </g>

      {/* Far background wall & receding hall */}
      <g transform={layer(0.24)}>
        <rect x={-700} y={240} width={2500} height={600} fill="#0b1120" opacity={0.85} />
        <path d="M 450 430 L 630 430 L 645 760 L 435 760 Z" fill="#050811" />
        <rect x={415} y={405} width={250} height={28} fill="#1e293b" />
        <ellipse cx={540} cy={419} rx={18} ry={8} fill="#d97706" opacity={0.45} />
        <path d="M 455 419 L 520 415 L 520 423 Z M 625 419 L 560 415 L 560 423 Z" fill="#d97706" opacity={0.35} />
      </g>

      {/* Mid-far colossal sandstone papyrus-capital columns & dimensional Egyptian courtiers */}
      <g transform={layer(0.45)}>
        {[
          { x: -160, w: 128, yTop: -80, yBot: 820, scale: 1.0 },
          { x: 120, w: 104, yTop: 20, yBot: 790, scale: 0.86 },
          { x: 340, w: 82, yTop: 110, yBot: 765, scale: 0.72 },
          { x: 700, w: 82, yTop: 110, yBot: 765, scale: 0.72 },
          { x: 890, w: 104, yTop: 20, yBot: 790, scale: 0.86 },
          { x: 1140, w: 128, yTop: -80, yBot: 820, scale: 1.0 },
        ].map((col, idx) => (
          <g key={`g1-col-${idx}`}>
            <rect x={col.x} y={col.yTop} width={col.w} height={col.yBot - col.yTop} fill={`url(#${uid}-g1-col)`} />
            <path
              d={`M ${col.x - col.w * 0.16} ${col.yTop + 40} L ${col.x + col.w * 1.16} ${col.yTop + 40} L ${col.x + col.w} ${col.yTop + 120} L ${col.x} ${col.yTop + 120} Z`}
              fill="#4a3726"
            />
            <rect x={col.x} y={col.yTop + 150} width={col.w} height={18} fill="#1d3557" opacity={0.78} />
            <rect x={col.x} y={col.yTop + 174} width={col.w} height={10} fill="#d97706" opacity={0.58} />
            {[0, 1, 2, 3, 4].map((row) => (
              <g key={`g1-hiero-${idx}-${row}`} opacity={0.42}>
                <rect x={col.x + col.w * 0.22} y={col.yTop + 230 + row * 85} width={col.w * 0.56} height={4} fill="#1f1711" />
                <circle cx={col.x + col.w * 0.38} cy={col.yTop + 258 + row * 85} r={5 * col.scale} fill="none" stroke="#1f1711" strokeWidth={1.6} />
                <path d={`M ${col.x + col.w * 0.55} ${col.yTop + 245 + row * 85} L ${col.x + col.w * 0.7} ${col.yTop + 272 + row * 85}`} stroke="#1f1711" strokeWidth={1.5} />
              </g>
            ))}
            <rect x={col.x - 10} y={col.yBot - 22} width={col.w + 20} height={26} fill="#292018" />
          </g>
        ))}

        {/* 26 dimensional Egyptian nobles & courtiers with pleated kilts, gold/lapis usekh collars, arms & rim light */}
        {Array.from({ length: 26 }).map((_, i) => {
          const isLeft = i < 13;
          const row = i % 13;
          const depth = row / 12;
          const cx = isLeft
            ? -25 + depth * 395 + random(`g1-ct-x-${i}`) * 20
            : 1085 - depth * 395 + random(`g1-ct-x-${i}`) * 20;
          const cy = 795 - depth * 65;
          const sc = 0.76 - depth * 0.3;
          const breathe = Math.sin(now * 1.4 + i * 0.9) * 1.2;
          return (
            <g key={`g1-courtier-${i}`} transform={`translate(${cx}, ${cy + breathe}) scale(${sc})`} opacity={0.94 - depth * 0.22}>
              {/* Contact & cast shadow */}
              <ellipse cx={isLeft ? -10 : 10} cy={2} rx={32} ry={8} fill="#03060c" opacity={0.75} />
              {/* Lower legs */}
              <rect x={-12} y={-22} width={8} height={24} rx={3} fill="#7c5338" />
              <rect x={4} y={-22} width={8} height={24} rx={3} fill="#5c3d28" />
              {/* Pleated white/linen kilt with center apron fold & shadow */}
              <path d="M -20 -82 L 20 -82 L 26 -14 L -26 -14 Z" fill={`url(#${uid}-g1-kilt)`} />
              <path d="M -6 -82 L 6 -82 L 9 -14 L -9 -14 Z" fill="#e2e8f0" opacity={0.45} />
              <line x1={-12} y1={-80} x2={-15} y2={-16} stroke="#475569" strokeWidth={1.3} opacity={0.55} />
              <line x1={12} y1={-80} x2={15} y2={-16} stroke="#475569" strokeWidth={1.3} opacity={0.55} />
              {/* Gold waist belt */}
              <rect x={-20} y={-86} width={40} height={7} rx={2} fill="#d97706" />
              {/* Torso & shoulders */}
              <path d="M -23 -150 L 23 -150 L 19 -85 L -19 -85 Z" fill="#4a3222" />
              {/* Arms at sides */}
              <path d="M -23 -148 L -30 -92 L -21 -90 L -16 -138 Z" fill="#6b4730" />
              <path d="M 23 -148 L 30 -92 L 21 -90 L 16 -138 Z" fill="#3f281a" />
              {/* Ornate gold & lapis ceremonial broad collar (usekh) */}
              <path d="M -21 -150 Q 0 -128 21 -150 L 15 -134 Q 0 -116 -15 -134 Z" fill="#f59e0b" />
              <path d="M -17 -148 Q 0 -132 17 -148" fill="none" stroke="#1d3557" strokeWidth={3} />
              {/* Faceless head & Egyptian nemes/ceremonial wig with warm rim light */}
              <path
                d="M -14 -188 C -17 -168 -17 -150 -21 -144 L 21 -144 C 17 -150 17 -168 14 -188 C 9 -198 -9 -198 -14 -188 Z"
                fill="#0f172a"
                stroke="#f4a261"
                strokeOpacity={0.38 * glow}
                strokeWidth={1.4}
              />
            </g>
          );
        })}
      </g>

      {/* Stage Floor: Polished dark-veined black granite floor tiles (#1A1B1E) */}
      <g transform={layer(0.85)}>
        <rect x={-900} y={760} width={2900} height={650} fill={`url(#${uid}-g1-granite)`} />
        {Array.from({ length: 14 }).map((_, i) => {
          const offset = (i - 6.5) * 145;
          return (
            <line
              key={`g1-grid-${i}`}
              x1={540 + offset * 0.32}
              y1={760}
              x2={540 + offset * 2.1}
              y2={1350}
              stroke="#334155"
              strokeWidth={1.3}
              opacity={0.35}
            />
          );
        })}
        {[790, 835, 895, 975, 1080].map((gy, idx) => (
          <line key={`g1-hgrid-${idx}`} x1={-800} y1={gy} x2={1900} y2={gy} stroke="#334155" strokeWidth={1.2} opacity={0.3} />
        ))}
        <ellipse cx={480} cy={880} rx={240} ry={48} fill="#f4a261" opacity={0.18 * glow} />
        {Array.from({ length: 34 }).map((_, i) => (
          <circle
            key={`g1-sand-${i}`}
            cx={-200 + random(`g1-sx-${i}`) * 1500}
            cy={775 + random(`g1-sy-${i}`) * 260}
            r={1 + random(`g1-sr-${i}`) * 1.6}
            fill="#d6b88d"
            opacity={0.28 + random(`g1-so-${i}`) * 0.25}
          />
        ))}
      </g>

      {/* Volumetric Diagonal Afternoon Sunlight Shafts & Swirling Dust Motes */}
      <g transform={layer(1.05)} pointerEvents="none">
        {[
          { x1: 680, x2: 120, w: 180 },
          { x1: 880, x2: 340, w: 160 },
          { x1: 480, x2: -60, w: 140 },
        ].map((beam, idx) => (
          <polygon
            key={`g1-beam-${idx}`}
            points={`${beam.x1},40 ${beam.x1 + beam.w},40 ${beam.x2 + beam.w * 1.4},960 ${beam.x2},960`}
            fill={`url(#${uid}-g1-shaft)`}
            opacity={shaftOpacity}
          />
        ))}
        {Array.from({ length: 36 }).map((_, i) => {
          const bx = 60 + random(`g1-mx-${i}`) * 960 + Math.sin(now * 1.6 + i) * 24;
          const by = 180 + random(`g1-my-${i}`) * 680 + Math.cos(now * 1.2 + i * 0.7) * 16;
          return (
            <circle
              key={`g1-mote-${i}`}
              cx={bx}
              cy={by}
              r={1.3 + random(`g1-mr-${i}`) * 2.1}
              fill="#fde68a"
              opacity={(0.28 + random(`g1-mo-${i}`) * 0.55) * glow}
            />
          );
        })}
      </g>
    </g>
  );
};

/**
 * Scene 2A: The People of Nuh (40:31a)
 * Multi-layered 40m dark ocean walls with curling foam tendrils, emerald subsurface
 * translucency, lightning-lit storm clouds, detailed multi-decked wooden Ark on the
 * upper-right horizon, and stinging horizontal rain.
 */
export const GhafirNuhFloodSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const storm = clamp01(world.rain ?? 0.85);
  const rise = clamp01(world.waves ?? 0.45);

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        {/* Stinging horizontal sheets of rain */}
        {Array.from({ length: 68 }).map((_, i) => {
          const rx = ((random(`g2a-rx-${i}`) * 1400 - now * 960) % 1400 + 1400) % 1400 - 150;
          const ry = ((random(`g2a-ry-${i}`) * 1200 + now * 1150) % 1200);
          return (
            <line
              key={`g2a-rain-${i}`}
              x1={rx}
              y1={ry}
              x2={rx - 38}
              y2={ry + 56}
              stroke="#e2e8f0"
              strokeWidth={1.6}
              opacity={0.32 + storm * 0.3}
            />
          );
        })}
        {/* Foreground crashing wave wall with churning whitewater */}
        <path
          d={`M -500 ${875 - rise * 120} C -180 ${790 - rise * 140} 120 ${745 - rise * 155 + Math.sin(now * 4) * 20} 420 ${810 - rise * 120} C 740 885 1120 790 1600 ${800 - rise * 130} L 1600 1450 L -500 1450 Z`}
          fill="#030b10"
        />
        <path
          d={`M -500 ${875 - rise * 120} C -180 ${790 - rise * 140} 120 ${745 - rise * 155 + Math.sin(now * 4) * 20} 420 ${810 - rise * 120} C 740 885 1120 790 1600 ${800 - rise * 130}`}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth={7}
          opacity={0.68}
        />
      </g>
    );
  }

  const lightningFlash = Math.pow(Math.max(0, Math.sin(now * 9.5)), 12) * 0.65 * storm;

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-g2a-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#03090e" />
          <stop offset="55%" stopColor="#081c24" />
          <stop offset="100%" stopColor="#163b47" />
        </linearGradient>
        <linearGradient id={`${uid}-g2a-wave1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2e7680" />
          <stop offset="35%" stopColor="#0e313a" />
          <stop offset="100%" stopColor="#041117" />
        </linearGradient>
        <linearGradient id={`${uid}-g2a-wave2`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1d545e" />
          <stop offset="45%" stopColor="#092128" />
          <stop offset="100%" stopColor="#030c11" />
        </linearGradient>
      </defs>

      {/* Bruised lightning-lit storm sky + multi-puff cloud banks */}
      <g transform={layer(0.1)}>
        <rect x={-900} y={-350} width={2900} height={1750} fill={`url(#${uid}-g2a-sky)`} />
        {Array.from({ length: 10 }).map((_, i) => (
          <g key={`g2a-cloud-${i}`} transform={`translate(${-140 + i * 185 + Math.sin(now * 0.5 + i) * 24}, ${95 + (i % 3) * 62})`}>
            <ellipse cx={0} cy={0} rx={210} ry={68} fill="#081720" opacity={0.85} />
            <ellipse cx={45} cy={18} rx={155} ry={46} fill="#163340" opacity={0.35 + lightningFlash} />
          </g>
        ))}
        <rect x={-900} y={-350} width={2900} height={1000} fill="#bae6fd" opacity={lightningFlash} />
        <path
          d="M 320 -100 L 295 80 L 340 120 L 280 290 L 315 310 L 260 440 M 295 80 L 220 175"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth={3.8}
          opacity={0.32 + lightningFlash * 1.2}
        />
      </g>

      {/* Distant colossal Ark riding steadily on the upper-right misty horizon */}
      <g transform={layer(0.22)}>
        <g
          transform={`translate(785, ${505 + Math.sin(now * 1.8) * 8}) rotate(${Math.sin(now * 1.5) * 2.2})`}
          opacity={0.92}
        >
          {/* Curved wooden hull with prow & stern */}
          <path d="M -165 -26 C -110 -14 110 -14 175 -28 L 132 34 L -126 34 Z" fill="#24150c" stroke="#b45309" strokeWidth={2} />
          {/* Multi-tiered wooden decks */}
          <rect x={-96} y={-44} width={192} height={24} rx={3} fill="#301c10" stroke="#92400e" strokeWidth={1.3} />
          <rect x={-64} y={-64} width={128} height={20} rx={2} fill="#3d2415" stroke="#92400e" strokeWidth={1} />
          {/* Timber planking & porthole slits */}
          {[-110, -70, -30, 10, 50, 90].map((tx, tidx) => (
            <line key={`g2a-rib-${tidx}`} x1={tx} y1={-16} x2={tx * 0.78} y2={32} stroke="#451a03" strokeWidth={2.2} />
          ))}
          {[-72, -36, 0, 36, 72].map((wx, widx) => (
            <rect key={`g2a-port-${widx}`} x={wx - 4} y={-36} width={8} height={8} rx={1} fill="#fde68a" opacity={0.45} />
          ))}
        </g>
      </g>

      {/* Mid-far surging ocean ridges with foam */}
      <g transform={layer(0.45)}>
        <path
          d={`M -600 610 Q -120 ${545 + Math.sin(now * 2.4) * 18} 340 590 T 1400 560 L 1400 1350 L -600 1350 Z`}
          fill="#0a232b"
        />
        <path
          d={`M -600 610 Q -120 ${545 + Math.sin(now * 2.4) * 18} 340 590 T 1400 560`}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth={4.5}
          opacity={0.42}
        />
      </g>

      {/* Stage 40m towering liquid wall of water + second overlapping swell */}
      <g transform={layer(0.85)}>
        <path
          d={`M -500 740 C -120 ${500 - rise * 80} 240 ${395 - rise * 100} 615 ${485 - rise * 60} C 820 595 1120 690 1500 670 L 1500 1380 L -500 1380 Z`}
          fill={`url(#${uid}-g2a-wave1)`}
        />
        {/* Subsurface translucent emerald-cyan wave ribs */}
        {[0, 1, 2].map((wIdx) => (
          <path
            key={`g2a-ribw-${wIdx}`}
            d={`M ${-220 + wIdx * 120} ${720 + wIdx * 40} C ${40 + wIdx * 90} ${545 - rise * 65 + wIdx * 35} ${310 + wIdx * 80} ${475 - rise * 75 + wIdx * 35} ${590 + wIdx * 70} ${575 + wIdx * 30}`}
            fill="none"
            stroke="#5eead4"
            strokeWidth={2.5}
            opacity={0.22 - wIdx * 0.05}
          />
        ))}
        {/* Curling white sea-foam crest + spray droplets */}
        <path
          d={`M -300 695 C -60 ${490 - rise * 80} 240 ${395 - rise * 100} 615 ${485 - rise * 60}`}
          fill="none"
          stroke="#f8fafc"
          strokeWidth={13}
          strokeLinecap="round"
          opacity={0.86}
        />
        {/* Overlapping secondary swell */}
        <path
          d={`M -400 820 C 120 ${680 - rise * 40} 580 ${610 - rise * 50} 1180 710 L 1450 740 L 1450 1350 L -400 1350 Z`}
          fill={`url(#${uid}-g2a-wave2)`}
          opacity={0.92}
        />
        <path
          d={`M -400 820 C 120 ${680 - rise * 40} 580 ${610 - rise * 50} 1180 710`}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={6}
          opacity={0.55}
        />
        {Array.from({ length: 32 }).map((_, i) => (
          <circle
            key={`g2a-foam-${i}`}
            cx={-120 + i * 36 + Math.sin(now * 5 + i) * 12}
            cy={485 - rise * 70 + Math.cos(i * 1.4) * 34}
            r={3.5 + random(`g2a-fr-${i}`) * 8.5}
            fill="#f1f5f9"
            opacity={0.48 + random(`g2a-fo-${i}`) * 0.38}
          />
        ))}
      </g>
    </g>
  );
};

/**
 * Scene 2B: The People of 'Aad (40:31b)
 * Apocalyptic amber sandstorm tearing through Iram of the Pillars, snapping a
 * colossal carved sandstone pillar at its base while palm trunks tumble.
 */
export const GhafirAadSandstormSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const storm = clamp01(world.sandstorm ?? 0.9);
  const collapse = clamp01(world.ruin ?? 0.55);

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        {Array.from({ length: 52 }).map((_, i) => {
          const sx = ((random(`g2b-sx-${i}`) * 1600 + now * 1350) % 1600) - 200;
          const sy = random(`g2b-sy-${i}`) * 1150;
          return (
            <line
              key={`g2b-sand-${i}`}
              x1={sx}
              y1={sy}
              x2={sx + 52 + storm * 34}
              y2={sy + 5}
              stroke="#fbbf24"
              strokeWidth={2}
              opacity={0.5 + random(`g2b-so-${i}`) * 0.35}
            />
          );
        })}
      </g>
    );
  }

  const tiltAngle = collapse * 28;

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-g2b-sky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#451a03" />
          <stop offset="50%" stopColor="#78350f" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id={`${uid}-g2b-pillar`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#451a03" />
          <stop offset="48%" stopColor="#92400e" />
          <stop offset="78%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#291206" />
        </linearGradient>
      </defs>

      <g transform={layer(0.1)}>
        <rect x={-900} y={-350} width={2900} height={1750} fill={`url(#${uid}-g2b-sky)`} />
        {Array.from({ length: 7 }).map((_, i) => (
          <ellipse
            key={`g2b-dust-${i}`}
            cx={120 + i * 240 + Math.sin(now * 2 + i) * 40}
            cy={260 + (i % 2) * 180}
            rx={300}
            ry={105}
            fill="#92400e"
            opacity={0.38}
          />
        ))}
      </g>

      <g transform={layer(0.38)} opacity={0.68}>
        {[60, 260, 810, 990].map((px, idx) => (
          <g key={`g2b-bgcol-${idx}`}>
            <rect x={px} y={-60} width={85} height={950} fill="#5c280a" />
            <rect x={px - 10} y={140} width={105} height={16} fill="#78350f" />
            <rect x={px - 8} y={360} width={101} height={12} fill="#92400e" opacity={0.45} />
          </g>
        ))}
        <g transform={`translate(${240 + collapse * 560}, ${440 - Math.sin(collapse * Math.PI) * 110}) rotate(${now * 140})`}>
          <path d="M -95 -12 L 95 -8 L 88 14 L -88 10 Z" fill="#291507" />
          {[-35, -15, 10, 32].map((ang, fidx) => (
            <path
              key={`g2b-frond-${fidx}`}
              d="M 88 2 Q 130 -25 155 10 Q 120 5 88 6 Z"
              fill="#3f220d"
              transform={`rotate(${ang}, 88, 3)`}
            />
          ))}
        </g>
      </g>

      <g transform={layer(0.85)}>
        <rect x={-600} y={840} width={2400} height={560} fill="#451a03" />
        <path d="M 420 840 L 660 840 L 650 720 L 540 745 L 430 710 Z" fill={`url(#${uid}-g2b-pillar)`} />
        <g transform={`translate(540, 725) rotate(${tiltAngle})`}>
          <rect x={-110} y={-780} width={220} height={780} fill={`url(#${uid}-g2b-pillar)`} />
          {[0, 1, 2, 3].map((r) => (
            <g key={`g2b-frz-${r}`}>
              <rect x={-110} y={-640 + r * 145} width={220} height={18} fill="#d97706" opacity={0.42} />
              <line x1={-95} y1={-600 + r * 145} x2={40} y2={-540 + r * 145} stroke="#291206" strokeWidth={3} opacity={0.68} />
            </g>
          ))}
        </g>
        {Array.from({ length: 22 }).map((_, i) => (
          <polygon
            key={`g2b-frag-${i}`}
            points="0,-10 12,4 -8,10"
            fill="#92400e"
            stroke="#d97706"
            strokeWidth={0.9}
            transform={`translate(${440 + random(`g2b-fx-${i}`) * 280 + collapse * 160}, ${640 + random(`g2b-fy-${i}`) * 180}) rotate(${now * 120 + i * 40}) scale(${0.7 + random(`g2b-fs-${i}`) * 0.9})`}
          />
        ))}
      </g>
    </g>
  );
};

/**
 * Scene 2C: The People of Thamud (40:31c)
 * Jagged rose-red & terracotta sandstone mountain cliffs (Al-Hijr / Mada'in Salih)
 * with deeply carved Nabataean rock-cut tomb facades (5-tier crowsteps, pediments,
 * fluted pilasters, burial portals) split by a blinding white-gold sonic shockwave.
 */
export const GhafirThamudCliffsSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const strike = clamp01(world.lightning ?? 0.7);

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        {/* Cascading terracotta rock shards & red dust */}
        {Array.from({ length: 34 }).map((_, i) => {
          const sy = (random(`g2c-sy-${i}`) * 900 + strike * 480) % 1100;
          const sx = 90 + random(`g2c-sx-${i}`) * 900;
          return (
            <polygon
              key={`g2c-shard-${i}`}
              points="-10,-7 12,-2 5,12 -11,6"
              fill={i % 2 === 0 ? "#7c2d12" : "#c2410c"}
              stroke="#fb923c"
              strokeWidth={0.8}
              transform={`translate(${sx}, ${sy}) rotate(${now * 95 + i * 35})`}
              opacity={0.86}
            />
          );
        })}
        {/* Red sandstone dust cloud at base */}
        <ellipse cx={540} cy={880} rx={580} ry={95} fill="#9a3412" opacity={0.35 + strike * 0.35} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-g2c-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="55%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
        <linearGradient id={`${uid}-g2c-cliff`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c2410c" />
          <stop offset="45%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#431407" />
        </linearGradient>
        <linearGradient id={`${uid}-g2c-niche`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#431407" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
      </defs>

      <g transform={layer(0.1)}>
        <rect x={-900} y={-350} width={2900} height={1750} fill={`url(#${uid}-g2c-sky)`} />
      </g>

      {/* Distant craggy sandstone mesas */}
      <g transform={layer(0.28)} opacity={0.55}>
        <path d="M -300 420 L -60 220 L 210 240 L 340 390 L 760 360 L 940 210 L 1220 250 L 1400 410 L 1400 880 L -300 880 Z" fill="#5c1d0c" />
      </g>

      {/* Stage: Jagged rose-red cliffs with ornate Nabataean rock-cut tomb facades */}
      <g transform={layer(0.75)}>
        {/* Left cliff massif */}
        <g transform={`translate(${-strike * 22}, 0)`}>
          <path
            d="M -300 180 L -80 135 L 120 155 L 260 110 L 420 145 L 548 165 L 520 430 L 555 690 L 515 1100 L -300 1100 Z"
            fill={`url(#${uid}-g2c-cliff)`}
          />
          {/* Natural rock strata & crags */}
          {[240, 410, 620, 790].map((sy, sidx) => (
            <path key={`g2c-st-l-${sidx}`} d={`M -240 ${sy} Q 140 ${sy + 18} 510 ${sy - 10}`} fill="none" stroke="#5c1d0c" strokeWidth={4.5} opacity={0.65} />
          ))}
          {/* Carved recessed rock-cut tomb facade */}
          <rect x={145} y={325} width={340} height={415} fill={`url(#${uid}-g2c-niche)`} stroke="#431407" strokeWidth={2} />
          {/* 5-tier Nabataean crowstepped pediment */}
          {[0, 1, 2, 3].map((step) => (
            <rect
              key={`g2c-crow-l-${step}`}
              x={160 + step * 26}
              y={305 - step * 18}
              width={310 - step * 52}
              height={18}
              fill="#7c2d12"
              stroke="#ea580c"
              strokeOpacity={0.3}
            />
          ))}
          {/* Fluted rock-cut pilasters with capitals */}
          {[168, 434].map((px, pidx) => (
            <g key={`g2c-pil-l-${pidx}`}>
              <rect x={px - 6} y={335} width={44} height={22} fill="#9a3412" />
              <rect x={px} y={357} width={32} height={365} fill="#5c1d0c" />
              <line x1={px + 10} y1={360} x2={px + 10} y2={715} stroke="#290d04" strokeWidth={2} />
              <line x1={px + 22} y1={360} x2={px + 22} y2={715} stroke="#290d04" strokeWidth={2} />
            </g>
          ))}
          {/* Ornate triangular lintel + dark carved tomb doorway */}
          <polygon points="245,455 385,455 315,410" fill="#9a3412" stroke="#ea580c" strokeOpacity={0.35} />
          <rect x={265} y={465} width={100} height={255} fill="#1a0702" />
          <rect x={252} y={452} width={126} height={16} fill="#7c2d12" />
        </g>

        {/* Right cliff massif */}
        <g transform={`translate(${strike * 22}, 0)`}>
          <path
            d="M 552 165 L 720 120 L 910 155 L 1120 125 L 1400 175 L 1400 1100 L 525 1100 L 565 690 L 530 430 Z"
            fill={`url(#${uid}-g2c-cliff)`}
          />
          {[250, 440, 650, 810].map((sy, sidx) => (
            <path key={`g2c-st-r-${sidx}`} d={`M 570 ${sy} Q 920 ${sy - 14} 1300 ${sy + 12}`} fill="none" stroke="#5c1d0c" strokeWidth={4.5} opacity={0.65} />
          ))}
          {/* Second rock-cut facade */}
          <rect x={605} y={345} width={330} height={395} fill={`url(#${uid}-g2c-niche)`} stroke="#431407" strokeWidth={2} />
          {[0, 1, 2, 3].map((step) => (
            <rect
              key={`g2c-crow-r-${step}`}
              x={620 + step * 25}
              y={325 - step * 18}
              width={300 - step * 50}
              height={18}
              fill="#7c2d12"
              stroke="#ea580c"
              strokeOpacity={0.3}
            />
          ))}
          {[626, 882].map((px, pidx) => (
            <g key={`g2c-pil-r-${pidx}`}>
              <rect x={px - 6} y={355} width={44} height={22} fill="#9a3412" />
              <rect x={px} y={377} width={32} height={345} fill="#5c1d0c" />
            </g>
          ))}
          <rect x={718} y={480} width={96} height={240} fill="#1a0702" />
        </g>

        {/* Blinding vertical white-gold sonic shockwave & branching glowing fissures */}
        <path
          d="M 545 -200 L 530 220 L 560 460 L 520 740 L 545 1080"
          fill="none"
          stroke="#fef3c7"
          strokeWidth={12 + strike * 16}
          opacity={0.78 + strike * 0.22}
        />
        <path
          d="M 530 220 L 455 315 L 405 395 M 560 460 L 655 535 L 725 615 M 520 740 L 435 825"
          fill="none"
          stroke="#fde047"
          strokeWidth={4.5}
          opacity={0.75 * strike}
        />
        <path
          d="M 545 -200 L 530 220 L 560 460 L 520 740 L 545 1080"
          fill="none"
          stroke="#fbbf24"
          strokeWidth={38 + strike * 26}
          opacity={0.38}
        />
      </g>
    </g>
  );
};

/**
 * Scene 2D: Allah Wants No Injustice (40:31d)
 * Absolute stillness. Crystal-clear twilight sky (#1E293B -> #FDE68A), silent ruins,
 * a single sharp beam of warm-white sunlight illuminating a lone green wildflower
 * sprouting from a cracked fallen stone block.
 */
export const GhafirMercyRuinsSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const glow = clamp01(world.glow ?? 0.9);
  const bloom = clamp01(world.rise ?? 0.8);

  if (pass === "fg") {
    return (
      <g transform={layer(1.25)}>
        {Array.from({ length: 24 }).map((_, i) => (
          <circle
            key={`g2d-mote-${i}`}
            cx={220 + random(`g2d-mx-${i}`) * 640 + Math.sin(now * 0.8 + i) * 14}
            cy={220 + random(`g2d-my-${i}`) * 620 + Math.cos(now * 0.6 + i) * 10}
            r={1.4 + random(`g2d-mr-${i}`) * 2}
            fill="#fef3c7"
            opacity={0.45 + glow * 0.4}
          />
        ))}
      </g>
    );
  }

  const sway = Math.sin(now * 1.4) * 3;

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-g2d-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="65%" stopColor="#475569" />
          <stop offset="100%" stopColor="#fde68a" />
        </linearGradient>
        <linearGradient id={`${uid}-g2d-beam`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity={0.92} />
          <stop offset="100%" stopColor="#fef3c7" stopOpacity={0.08} />
        </linearGradient>
        <linearGradient id={`${uid}-g2d-stone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="50%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>

      <g transform={layer(0.1)}>
        <rect x={-900} y={-350} width={2900} height={1750} fill={`url(#${uid}-g2d-sky)`} />
      </g>

      <g transform={layer(0.32)} opacity={0.68}>
        <path d="M -200 760 L 140 720 L 160 620 L 210 620 L 225 725 L 820 735 L 845 605 L 895 605 L 920 730 L 1400 760 L 1400 1100 L -200 1100 Z" fill="#1e293b" />
        <rect x={165} y={620} width={40} height={10} fill="#fde68a" opacity={0.42} />
        <rect x={850} y={605} width={40} height={10} fill="#fde68a" opacity={0.42} />
      </g>

      <g transform={layer(0.85)}>
        <rect x={-600} y={760} width={2400} height={600} fill="#1f242d" />
        <path d="M 340 780 L 740 765 L 765 885 L 320 895 Z" fill={`url(#${uid}-g2d-stone)`} />
        <path d="M 340 780 L 740 765 L 725 795 L 355 805 Z" fill="#94a3b8" opacity={0.45} />
        <ellipse cx={420} cy={835} rx={36} ry={12} fill="#3f6212" opacity={0.55} />
        <ellipse cx={650} cy={820} rx={28} ry={10} fill="#3f6212" opacity={0.45} />
        <path d="M 540 772 L 534 815 L 548 855 L 536 882" fill="none" stroke="#0f172a" strokeWidth={3.5} />
        <g transform={`translate(540, 774) rotate(${sway}) scale(${0.9 + bloom * 0.25})`}>
          <path d="M 0 0 Q -4 -38 2 -74" fill="none" stroke="#22c55e" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M -1 -28 C -22 -36 -26 -50 -6 -42 Z" fill="#16a34a" />
          <path d="M 1 -42 C 22 -50 26 -64 6 -56 Z" fill="#15803d" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={`g2d-pet-${deg}`}
              cx={0}
              cy={-84}
              rx={5.5}
              ry={10.5}
              fill="#fef08a"
              transform={`rotate(${deg}, 0, -74)`}
            />
          ))}
          <circle cx={0} cy={-74} r={5.5} fill="#f59e0b" />
        </g>
      </g>

      <g transform={layer(1.0)} pointerEvents="none">
        <polygon points="465,-200 615,-200 680,860 400,860" fill={`url(#${uid}-g2d-beam)`} opacity={0.44 * glow} />
      </g>
    </g>
  );
};

/**
 * Scene 3: The Day of Calling / Yawm at-Tanad (40:32)
 * Endless parched pale-gray alkali plain (#4B5563) with Voronoi-style salt-crust
 * fissures, 180+ expressive robed faceless silhouettes casting long shadows,
 * organic swirling sulfur-gold/slate storm clouds, diagonal cold light shafts,
 * and an acoustic heat-haze shockwave sweeping across the horizon.
 */
export const GhafirDayOfCallingSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const wave = clamp01(world.wind ?? 0.5);
  const glow = clamp01(world.glow ?? 0.6);

  if (pass === "fg") {
    return (
      <g transform={layer(1.26)}>
        {/* Foreground cracked alkali shelf & drifting ash */}
        <path d="M -400 885 L 180 865 L 520 890 L 940 868 L 1480 885 L 1480 1200 L -400 1200 Z" fill="#374151" opacity={0.55} />
        {Array.from({ length: 32 }).map((_, i) => {
          const ax = ((random(`g3-ax-${i}`) * 1400 + now * 165) % 1400) - 150;
          const ay = 360 + random(`g3-ay-${i}`) * 620;
          return (
            <circle
              key={`g3-ash-${i}`}
              cx={ax}
              cy={ay}
              r={1.3 + random(`g3-ar-${i}`) * 2}
              fill="#d1d5db"
              opacity={0.38}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-g3-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="58%" stopColor="#374151" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id={`${uid}-g3-beam`} x1="0.7" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" stopOpacity={0.32} />
          <stop offset="100%" stopColor="#fde68a" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-g3-plain`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6b7280" />
          <stop offset="45%" stopColor="#4b5563" />
          <stop offset="100%" stopColor="#1f2937" />
        </linearGradient>
      </defs>

      {/* Bruised eschatological sky with organic swirling cloud strata & diagonal light rifts */}
      <g transform={layer(0.1)}>
        <rect x={-900} y={-350} width={2900} height={1100} fill={`url(#${uid}-g3-sky)`} />
        {/* Layered swirling slate & sulfur cloud banks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const cx = -180 + i * 165 + Math.sin(now * 0.4 + i) * 28;
          const cy = 120 + (i % 4) * 105;
          return (
            <g key={`g3-cloud-${i}`}>
              <ellipse cx={cx} cy={cy} rx={240} ry={62} fill="#1e293b" opacity={0.52} />
              <ellipse cx={cx + 50} cy={cy + 24} rx={170} ry={40} fill="#92400e" opacity={0.18 + glow * 0.14} />
            </g>
          );
        })}
        {/* Pale brassy horizon glow intensifying */}
        <rect x={-900} y={635} width={2900} height={145} fill="#d97706" opacity={0.22 + glow * 0.36} />
        {/* Diagonal atmospheric light rifts breaking through cloud gaps */}
        {[
          { x1: 220, x2: 40, w: 95 },
          { x1: 680, x2: 460, w: 120 },
          { x1: 980, x2: 780, w: 85 },
        ].map((b, idx) => (
          <polygon
            key={`g3-shaft-${idx}`}
            points={`${b.x1},-180 ${b.x1 + b.w},-180 ${b.x2 + b.w * 1.6},735 ${b.x2},735`}
            fill={`url(#${uid}-g3-beam)`}
            opacity={0.45}
          />
        ))}
      </g>

      {/* Endless cracked alkali earth plain */}
      <g transform={layer(0.65)}>
        <rect x={-900} y={710} width={2900} height={700} fill={`url(#${uid}-g3-plain)`} />
        {/* Organic Voronoi-style alkali crust fissures */}
        {Array.from({ length: 34 }).map((_, i) => {
          const fx = -280 + i * 54 + random(`g3-fx-${i}`) * 35;
          const fy = 716 + random(`g3-fy-${i}`) * 195;
          const dx1 = (random(`g3-dx1-${i}`) - 0.5) * 84;
          const dx2 = (random(`g3-dx2-${i}`) - 0.5) * 105;
          return (
            <path
              key={`g3-cr-${i}`}
              d={`M ${fx} ${fy} L ${fx + dx1} ${fy + 32} L ${fx + dx2} ${fy + 74} M ${fx + dx1} ${fy + 32} L ${fx + dx1 - 42} ${fy + 56}`}
              fill="none"
              stroke="#111827"
              strokeWidth={1.6}
              opacity={0.62}
            />
          );
        })}

        {/* 180+ expressive robed faceless silhouettes in fractured clusters */}
        {Array.from({ length: 180 }).map((_, i) => {
          const depth = random(`g3-cd-${i}`);
          const px = -260 + random(`g3-cx-${i}`) * 1600;
          const py = 720 + depth * 225;
          const sc = 0.09 + depth * 0.28;
          const armRaise = Math.sin(now * 2.2 + i) * 0.16 + 0.86;
          const turn = random(`g3-turn-${i}`) > 0.5 ? 1 : -1;
          return (
            <g key={`g3-crowd-${i}`} transform={`translate(${px}, ${py}) scale(${sc * turn}, ${sc})`} opacity={0.6 + depth * 0.38}>
              {/* Long dramatic cast shadow */}
              <polygon points="-8,0 8,0 52,14 26,16" fill="#090d16" opacity={0.65} />
              {/* Robed lower garment & torso */}
              <path d="M -15 0 L -11 -78 L 11 -78 L 15 0 Z" fill="#111827" />
              {/* Raised calling arms */}
              <path
                d={`M -11 -74 L -28 ${-98 * armRaise} L -22 ${-104 * armRaise} L -6 -80 L 6 -80 L 22 ${-104 * armRaise} L 28 ${-98 * armRaise} L 11 -74 Z`}
                fill="#0f172a"
              />
              {/* Head turned toward horizon / others */}
              <circle cx={3} cy={-93} r={9.5} fill="#090d16" stroke="#f59e0b" strokeOpacity={0.28} strokeWidth={1} />
            </g>
          );
        })}

        {/* Translucent acoustic heat-haze shockwave */}
        <ellipse
          cx={540}
          cy={760}
          rx={120 + wave * 980}
          ry={18 + wave * 65}
          fill="none"
          stroke="#fde68a"
          strokeWidth={3.5}
          opacity={(1 - wave) * 0.48}
        />
      </g>
    </g>
  );
};

/**
 * Scene 4A: Turning Backs Fleeing, No Protector (40:33a)
 * Cracked volcanic shale, crumbling distant rocky ridge, intense ember-crimson
 * backlighting (#991B1B, #F97316), and flying stone fragments.
 */
export const GhafirFleeingPlainSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const crumble = clamp01(world.ruin ?? 0.5);
  const glow = clamp01(world.fire ?? 0.85);

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        {Array.from({ length: 28 }).map((_, i) => {
          const fx = ((random(`g4a-fx-${i}`) * 1400 + now * 280) % 1400) - 150;
          const fy = 660 + random(`g4a-fy-${i}`) * 340;
          return (
            <circle
              key={`g4a-sp-${i}`}
              cx={fx}
              cy={fy}
              r={1.8 + random(`g4a-fr-${i}`) * 2.4}
              fill="#f97316"
              opacity={0.55 + glow * 0.4}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-g4a-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d16" />
          <stop offset="55%" stopColor="#450a0a" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>

      <g transform={layer(0.1)}>
        <rect x={-900} y={-350} width={2900} height={1750} fill={`url(#${uid}-g4a-sky)`} />
        <ellipse
          cx={540}
          cy={760}
          rx={780}
          ry={240}
          fill="#f97316"
          opacity={0.32 * glow + Math.sin(now * 5) * 0.08}
        />
      </g>

      <g transform={layer(0.45)} opacity={1 - crumble * 0.85}>
        <path
          d={`M -300 720 L 180 ${640 + crumble * 80} L 460 ${600 + crumble * 120} L 780 ${625 + crumble * 95} L 1300 720 L 1300 840 L -300 840 Z`}
          fill="#1f2937"
        />
      </g>

      <g transform={layer(0.85)}>
        <rect x={-900} y={720} width={2900} height={680} fill="#111827" />
        {Array.from({ length: 18 }).map((_, i) => {
          const sx = -200 + i * 90 + random(`g4a-sx-${i}`) * 25;
          return (
            <path
              key={`g4a-shale-${i}`}
              d={`M ${sx} 730 L ${sx + 28} 810 L ${sx - 18} 910`}
              fill="none"
              stroke="#030712"
              strokeWidth={2.5}
              opacity={0.75}
            />
          );
        })}
      </g>
    </g>
  );
};

/**
 * Scene 4B: Whoever Allah Leaves Astray Has No Guide (40:33b)
 * Extreme low-key minimalism: 90% pitch black (#020408), 10% cold slate mist (#475569),
 * smooth wet-black obsidian ground, and curling charcoal fog closing inward.
 */
export const GhafirLostVoidSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const fog = clamp01(world.shadow ?? 0.45);

  if (pass === "fg") {
    const closeIn = fog * 420;
    return (
      <g transform={layer(1.32)}>
        <ellipse cx={-120 + closeIn} cy={720} rx={440} ry={520} fill="#020408" opacity={0.78 + fog * 0.22} />
        <ellipse cx={1200 - closeIn} cy={720} rx={440} ry={520} fill="#020408" opacity={0.78 + fog * 0.22} />
        {[0, 1, 2].map((fIdx) => (
          <path
            key={`g4b-tendril-${fIdx}`}
            d={`M -300 ${775 + fIdx * 36} Q ${320 + Math.sin(now * 1.4 + fIdx) * 80} ${745 + fIdx * 28} 1380 ${780 + fIdx * 36}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth={36 + fog * 30}
            opacity={0.78}
          />
        ))}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-g4b-mist`} cx="50%" cy="55%" r="48%">
          <stop offset="0%" stopColor="#334155" stopOpacity={0.42 * (1 - fog * 0.85)} />
          <stop offset="55%" stopColor="#0f172a" stopOpacity={0.24 * (1 - fog * 0.85)} />
          <stop offset="100%" stopColor="#020408" stopOpacity={0} />
        </radialGradient>
      </defs>

      <g transform={layer(0.1)}>
        <rect x={-900} y={-350} width={2900} height={1750} fill="#020408" />
        <ellipse cx={540} cy={760} rx={520} ry={460} fill={`url(#${uid}-g4b-mist)`} />
      </g>

      <g transform={layer(0.85)}>
        <rect x={-900} y={840} width={2900} height={600} fill="#03060c" />
      </g>
    </g>
  );
};
