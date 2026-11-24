import React, { useId } from "react";
import type { PropProps } from "./types";

export interface ThamudRockCityProps extends PropProps {
  cataclysmProgress?: number; // 0 (intact) to 1 (shattered & leveled)
  shakeOffset?: number;
}

/**
 * ThamudRockCity: Monumental Nabataean Rock-Hewn Facade at Al-Hijr (Mada'in Saleh)
 * representing "كَذَّبَتْ ثَمُودُ بِطَغْوَاهَا • فَدَمْدَمَ عَلَيْهِمْ رَبُّهُم بِذَنبِهِمْ فَسَوَّاهَا • وَلَا يَخَافُ عُقْبَاهَا"
 * Features red sandstone cliff canyon walls, classical Nabataean facade with crow-step merlons,
 * carved pediment rosette medallion, fluted columns with horned capitals, epigraphic inscription
 * lintel, recessed cavern portal, and realistic seismic fault lines, crumbling masonry blocks,
 * violent dust clouds, and divine lightning bolts during the cataclysm.
 */
export const ThamudRockCity: React.FC<ThamudRockCityProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  cataclysmProgress = 0,
  shakeOffset = 0,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const shake = cataclysmProgress > 0.05 ? Math.sin(t * 48) * 10 * cataclysmProgress : 0;
  const lightningFlicker = Math.sin(t * 26) > 0.65 ? 1 : 0;

  return (
    <g
      transform={`translate(${x + shake + shakeOffset} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Red Sandstone Mountain Cliff Gradient */}
        <linearGradient id={`sandstoneRock-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="25%" stopColor="#9a3412" />
          <stop offset="60%" stopColor="#c2410c" />
          <stop offset="85%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>

        {/* Carved Architectural Stone Facade Gradient */}
        <linearGradient id={`facadeStone-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9a3412" />
          <stop offset="35%" stopColor="#c2410c" />
          <stop offset="70%" stopColor="#ea580c" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>

        {/* Deep Rock Cave / Portal Shadow */}
        <linearGradient id={`portalShadow-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c0a04" />
          <stop offset="60%" stopColor="#2e0f06" />
          <stop offset="100%" stopColor="#431407" />
        </linearGradient>

        {/* Cataclysm Dust & Smoke Cloud Gradient */}
        <radialGradient id={`dustCloud-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.88" />
          <stop offset="40%" stopColor="#ea580c" stopOpacity="0.55" />
          <stop offset="75%" stopColor="#7c2d12" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#431407" stopOpacity="0" />
        </radialGradient>

        {/* Divine Lightning Glow Filter */}
        <filter id={`shamsLightning-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* 1. MOUNTAIN CLIFF MASSIVE (NATURAL CANYON WALLS & BEDROCK) */}
      <path
        d={`M-340 20
           L-310 -370
           Q-250 -395 -180 -375
           L180 -375
           Q250 -395 310 -370
           L340 20
           Z`}
        fill={`url(#sandstoneRock-${uid})`}
        stroke="#431407"
        strokeWidth={3}
      />

      {/* Side Canyon Rock Flanks (Siq Gorge Walls) */}
      <path
        d="M-340 20 L-420 -320 L-310 -370 Z"
        fill="#5c2409"
        opacity={0.8}
      />
      <path
        d="M340 20 L420 -320 L310 -370 Z"
        fill="#5c2409"
        opacity={0.8}
      />

      {/* Horizontal Geological Sediment Strata Bands */}
      {[-320, -260, -210, -140, -50].map((ly, lIdx) => (
        <path
          key={lIdx}
          d={`M-300 ${ly} Q0 ${ly - 15 + (lIdx % 2 ? 8 : -8)} 300 ${ly + 6}`}
          fill="none"
          stroke="#7c2d12"
          strokeWidth={4.5}
          opacity={0.68}
        />
      ))}

      {/* 2. CARVED NABATAEAN ROCK-HEWN FACADE (AL-HIJR STYLE) */}
      <g id="rock-hewn-facade" transform="translate(0 -20)">
        {/* Stepped Crow-Step Merlons on Top Attic */}
        <path
          d={`M-160 -290
             L-160 -310 L-145 -310 L-145 -325 L-130 -325 L-130 -340 L-115 -340 L-115 -290
             L115 -290 L115 -340 L130 -340 L130 -325 L145 -325 L145 -310 L160 -310 L160 -290
             Z`}
          fill={`url(#facadeStone-${uid})`}
          stroke="#451a03"
          strokeWidth={2}
        />

        {/* Triangular Classical Pediment */}
        <polygon
          points="-150,-280 0,-330 150,-280"
          fill={`url(#facadeStone-${uid})`}
          stroke="#451a03"
          strokeWidth={2.5}
        />
        {/* Pediment Tympanum Floral Medallion */}
        <circle cx="0" cy="-295" r="15" fill="#78350f" stroke="#fbbf24" strokeWidth={1.8} />
        {/* 6-petaled carved rosette inside medallion */}
        {Array.from({ length: 6 }, (_, pIdx) => {
          const ang = (pIdx * 60 * Math.PI) / 180;
          return (
            <ellipse
              key={pIdx}
              cx={Math.cos(ang) * 6}
              cy={-295 + Math.sin(ang) * 6}
              rx={2.2}
              ry={4.5}
              transform={`rotate(${pIdx * 60} ${Math.cos(ang) * 6} ${-295 + Math.sin(ang) * 6})`}
              fill="#fbbf24"
            />
          );
        })}

        {/* Entablature Molded Beam */}
        <rect x="-160" y="-280" width="320" height="24" fill="#9a3412" stroke="#451a03" strokeWidth={2} />
        {/* Decorative Triglyph Blocks along beam */}
        {[-140, -90, -40, 10, 60, 110].map((bx, bIdx) => (
          <rect key={bIdx} x={bx} y="-276" width="16" height="16" fill="#78350f" stroke="#451a03" strokeWidth={1} />
        ))}

        {/* Two Carved Monolithic Columns with Capitals & Fluting */}
        {[-130, 130].map((cx, cIdx) => (
          <g key={cIdx} transform={`translate(${cx} 0)`}>
            {/* Capital with Nabataean Horns */}
            <path d="M-20 -256 L20 -256 L14 -240 L-14 -240 Z" fill="#b45309" stroke="#451a03" strokeWidth={2} />
            {/* Column Shaft */}
            <rect x="-13" y="-240" width="26" height="250" fill={`url(#facadeStone-${uid})`} stroke="#451a03" strokeWidth={2} />
            {/* Fine Chisel Fluting Lines */}
            <line x1="-7" y1="-235" x2="-7" y2="5" stroke="#78350f" strokeWidth={1.5} />
            <line x1="0" y1="-235" x2="0" y2="5" stroke="#fbbf24" strokeWidth={1} opacity={0.6} />
            <line x1="7" y1="-235" x2="7" y2="5" stroke="#78350f" strokeWidth={1.5} />
            {/* Base Plinth */}
            <rect x="-18" y="8" width="36" height="14" fill="#9a3412" stroke="#451a03" strokeWidth={2} />
          </g>
        ))}

        {/* Chiseled Epigraphic Lintel Tablet above portal */}
        <rect x="-65" y="-222" width="130" height="18" fill="#78350f" stroke="#451a03" strokeWidth={1.5} />
        {/* Inscription marks representing ancient Nabataean script */}
        {[-50, -30, -10, 10, 30].map((ix, iIdx) => (
          <line key={iIdx} x1={ix} y1="-213" x2={ix + 12} y2="-213" stroke="#fed7aa" strokeWidth={2} strokeLinecap="round" opacity={0.75} />
        ))}

        {/* Recessed Monumental Entrance Portal */}
        <path
          d="M-75 18 L-75 -200 Q0 -225 75 -200 L75 18 Z"
          fill={`url(#portalShadow-${uid})`}
          stroke="#260e04"
          strokeWidth={3}
        />
        {/* Molded Archway Trim */}
        <path
          d="M-85 18 L-85 -205 Q0 -235 85 -205 L85 18"
          fill="none"
          stroke="#ea580c"
          strokeWidth={4.5}
        />
      </g>

      {/* 3. REALISTIC SEISMIC CRACKS, CRUMBLING MASONRY & LIGHTNING (فَدَمْدَمَ عَلَيْهِمْ رَبُّهُم) */}
      {cataclysmProgress > 0.05 && (
        <g id="seismic-cataclysm-fx">
          {/* Terrifying Celestial Lightning Bolt striking the mountain crest (الصَّاعِقَة) */}
          {lightningFlicker === 1 && (
            <path
              d="M-80 -420 L-40 -340 L-70 -260 L-10 -180 L-50 -100 L-15 15"
              fill="none"
              stroke="#ffffff"
              strokeWidth={4.5}
              filter={`url(#shamsLightning-${uid})`}
            />
          )}

          {/* Tapered Jagged Geological Crevices shearing the West Cliff (Polygonal Chasms + Glowing Rim) */}
          <path
            d="M-220 -380 L-168 -310 L-188 -240 L-142 -160 L-156 -80 L-124 18 L-136 18 L-166 -80 L-150 -160 L-196 -240 L-174 -310 Z"
            fill="#170501"
            stroke="#d97706"
            strokeWidth={0.8}
            strokeOpacity={0.45}
          />
          {/* Fine tapered lateral stress fissures West */}
          <path
            d="M-170 -310 L-110 -324 L-75 -342 L-112 -328 Z"
            fill="#1c0702"
          />
          <path
            d="M-192 -240 L-252 -258 L-295 -248 L-250 -263 Z"
            fill="#1c0702"
          />
          <path
            d="M-145 -160 L-95 -178 L-60 -168 L-97 -183 Z"
            fill="#1c0702"
          />

          {/* Tapered Jagged Geological Crevice shearing the East Cliff & Archway */}
          <path
            d="M120 -370 L158 -300 L134 -220 L170 -140 L146 -50 L182 18 L168 18 L135 -50 L160 -140 L125 -220 L150 -300 Z"
            fill="#170501"
            stroke="#d97706"
            strokeWidth={0.8}
            strokeOpacity={0.45}
          />
          {/* Fine tapered lateral stress fissures East */}
          <path
            d="M155 -300 L212 -278 L255 -290 L210 -283 Z"
            fill="#1c0702"
          />
          <path
            d="M130 -220 L78 -238 L45 -228 L80 -243 Z"
            fill="#1c0702"
          />

          {/* Jagged Fissure cutting across the Pediment and Archway */}
          <path
            d="M-60 -325 L-18 -280 L28 -250 L64 -210 L34 -160 L54 -80 L46 -80 L26 -160 L56 -210 L22 -250 L-23 -280 Z"
            fill="#170501"
          />

          {/* Sculpted Irregular Sandstone Shards Tumbling Downward into the Dust Plume */}
          {[
            // Pediment corner shard left
            { origX: -140, origY: -225, dx: -45, dy: 165, rot: -48, path: "M-14 -8 L6 -11 L15 3 L4 10 L-11 6 Z" },
            // Pediment peak shard right
            { origX: 35, origY: -240, dx: 40, dy: 175, rot: 54, path: "M-11 -9 L10 -6 L13 7 L-3 11 L-13 2 Z" },
            // Lintel stone wedge
            { origX: -30, origY: -180, dx: -30, dy: 145, rot: -32, path: "M-16 -6 L14 -8 L18 5 L-8 9 L-17 3 Z" },
            // West column fractured drum shard
            { origX: -130, origY: -120, dx: -50, dy: 115, rot: 38, path: "M-12 -10 L11 -9 L14 8 L-5 12 L-14 4 Z" },
            // East column fractured drum shard
            { origX: 130, origY: -135, dx: 48, dy: 125, rot: -42, path: "M-11 -11 L12 -7 L10 10 L-8 11 L-13 -1 Z" },
            // Attic merlon boulder shard
            { origX: 95, origY: -210, dx: 35, dy: 160, rot: 64, path: "M-9 -8 L9 -9 L12 5 L2 9 L-10 4 Z" },
          ].map((blk, idx) => (
            <g
              key={`tumble-blk-${idx}`}
              transform={`translate(${blk.origX + blk.dx * cataclysmProgress} ${blk.origY + blk.dy * cataclysmProgress}) rotate(${blk.rot * cataclysmProgress})`}
            >
              <path
                d={blk.path}
                fill="#78350f"
                stroke="#260e04"
                strokeWidth={1.2}
              />
              <path
                d="M-6 -3 L5 2"
                stroke="#b45309"
                strokeWidth={1}
                opacity={0.65}
              />
            </g>
          ))}

          {/* Billowing Volumetric Sandstone Dust Plumes Leveling the City (فَسَوَّاهَا) */}
          <ellipse
            cx="0"
            cy="0"
            rx={320 * cataclysmProgress}
            ry={160 * cataclysmProgress}
            fill={`url(#dustCloud-${uid})`}
            opacity={Math.min(0.95, cataclysmProgress * 1.6)}
          />
          <ellipse
            cx="-120"
            cy="-70"
            rx={240 * cataclysmProgress}
            ry={130 * cataclysmProgress}
            fill={`url(#dustCloud-${uid})`}
            opacity={Math.min(0.92, cataclysmProgress * 1.5)}
          />
          <ellipse
            cx="120"
            cy="-50"
            rx={230 * cataclysmProgress}
            ry={125 * cataclysmProgress}
            fill={`url(#dustCloud-${uid})`}
            opacity={Math.min(0.90, cataclysmProgress * 1.4)}
          />
        </g>
      )}
    </g>
  );
};
