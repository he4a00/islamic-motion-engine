import React from "react";
import type { SceneSetComponent, SceneSetProps } from "./types";
import { CouncilDais } from "../props/councilDais";
import { SkeletalTombs } from "../props/skeletalTombs";
import { GroundTomb } from "../props/groundTomb";
import { BanquetTable } from "../props/banquetTable";

export const MuminunMalaSet: React.FC<SceneSetProps> = ({
  pal,
  world: _world,
  now,
  uid,
  base: _base,
  horizon,
  layer,
  pass = "bg",
}) => {
  // Timing boundaries for the 4 beats:
  // Beat 1: 0.0s - 6.4s (Council Plaza)
  // Beat 2: 6.4s - 15.0s (Ancient Burial Ground & Bones)
  // Beat 3: 15.0s - 20.0s (Cynical Dismissal)
  // Beat 4: 20.0s - 27.49s (Generational Burial Cycle & Worldly Banquet)

  const isBeat1 = now < 6.4;
  const isBeat2 = now >= 6.4 && now < 15.0;
  const isBeat3 = now >= 15.0 && now < 20.0;
  const isBeat4 = now >= 20.0;

  // Dynamic animation clocks
  const windSway = Math.sin(now * 1.5) * 5;

  // Burial descent progress: ramps from 0 to 1 between 23.5s and 26.5s
  const buryProg = Math.max(0, Math.min(1, (now - 23.5) / 3.0));
  // Youth emergence progress: ramps from 0 to 1 between 24.0s and 27.0s
  const youthProg = Math.max(0, Math.min(1, (now - 24.0) / 3.0));

  // =========================================================================
  // BACKGROUND PASS
  // =========================================================================
  if (pass === "bg") {
    return (
      <g>
        <defs>
          <linearGradient id={`muminun-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            {isBeat1 && (
              <>
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="40%" stopColor="#831843" />
                <stop offset="75%" stopColor="#c2410c" />
                <stop offset="100%" stopColor="#f59e0b" />
              </>
            )}
            {isBeat2 && (
              <>
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="45%" stopColor="#1e293b" />
                <stop offset="75%" stopColor="#334155" />
                <stop offset="100%" stopColor="#475569" />
              </>
            )}
            {isBeat3 && (
              <>
                <stop offset="0%" stopColor="#020617" />
                <stop offset="50%" stopColor="#0f172a" />
                <stop offset="85%" stopColor="#1e1b4b" />
                <stop offset="100%" stopColor="#312e81" />
              </>
            )}
            {isBeat4 && (
              <>
                <stop offset="0%" stopColor="#18181b" />
                <stop offset="40%" stopColor="#27272a" />
                <stop offset="70%" stopColor="#3f3f46" />
                <stop offset="100%" stopColor="#713f12" />
              </>
            )}
          </linearGradient>

          {/* Megalithic Plaza Sandstone Floor Gradient */}
          <linearGradient id={`plaza-floor-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78716c" />
            <stop offset="25%" stopColor="#a8a29e" />
            <stop offset="60%" stopColor="#57534e" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>

          {/* Cracked Desert Earth Gradient */}
          <linearGradient id={`desert-cracked-earth-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="30%" stopColor="#92400e" />
            <stop offset="70%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>

          {/* Palatial Carpet Pattern */}
          <linearGradient id={`palatial-carpet-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#065f46" />
            <stop offset="50%" stopColor="#047857" />
            <stop offset="100%" stopColor="#022c22" />
          </linearGradient>
        </defs>

        {/* 1. Dynamic Atmosphere & Sky Canopy */}
        <rect x="0" y="0" width="1080" height="1920" fill={`url(#muminun-sky-${uid})`} />

        {/* Distant Sun / Twilight Celestial Glow */}
        {isBeat1 && (
          <g transform="translate(540, 480)">
            <circle cx="0" cy="0" r="140" fill="#fbbf24" opacity={0.3} />
            <circle cx="0" cy="0" r="70" fill="#fef08a" opacity={0.5} />
            <circle cx="0" cy="0" r="32" fill="#ffffff" opacity={0.8} />
          </g>
        )}

        {/* Beat 2 Stormy Twilight Dusky Moon */}
        {isBeat2 && (
          <g transform="translate(860, 320)">
            <circle cx="0" cy="0" r="50" fill="#f8fafc" opacity={0.25} />
            <circle cx="0" cy="0" r="28" fill="#e2e8f0" opacity={0.7} />
            <path d="M -15 -10 Q 5 -5 18 10 Q 2 -2 -15 -10 Z" fill="#94a3b8" opacity={0.5} />
          </g>
        )}

        {/* 2. Distant Architectural Horizon (Parallax Depth 0.25) */}
        <g transform={layer(0.25)}>
          {/* Ancient Citadel & Megalithic Walls */}
          {isBeat1 && (
            <g fill="#44403c" opacity={0.55}>
              <polygon points="120,620 180,520 240,620" />
              <rect x="220" y="560" width="160" height="260" />
              <polygon points="340,560 380,480 420,560" />
              <rect x="520" y="540" width="220" height="280" />
              <polygon points="700,540 760,460 820,540" />
              <rect x="800" y="580" width="180" height="240" />
            </g>
          )}

          {/* Desolate Desert Burial Dunes & Monoliths */}
          {isBeat2 && (
            <g fill="#334155" opacity={0.6}>
              <path d="M 0 680 Q 280 590 560 670 Q 840 600 1080 660 L 1080 820 L 0 820 Z" />
              <polygon points="180,680 195,580 220,680" />
              <polygon points="460,670 480,550 510,670" />
              <polygon points="820,660 840,560 870,660" />
            </g>
          )}

          {/* Ominous Storm Clouds Rolling */}
          {isBeat3 && (
            <g opacity={0.5}>
              <path
                d={`M -50 420 Q 240 ${380 + windSway} 540 440 Q 840 ${360 - windSway} 1130 420 L 1130 750 L -50 750 Z`}
                fill="#1e293b"
              />
              <path
                d={`M -50 490 Q 320 ${460 - windSway} 680 500 Q 980 ${440 + windSway} 1130 480 L 1130 780 L -50 780 Z`}
                fill="#0f172a"
              />
            </g>
          )}

          {/* Palatial Velvet Draperies & Arches */}
          {isBeat4 && (
            <g opacity={0.65}>
              <path d="M 0 350 Q 270 280 540 350 Q 810 280 1080 350 L 1080 750 L 0 750 Z" fill="#27272a" />
              {/* Grand Archways */}
              <path
                d="M 120 750 L 120 480 C 120 380 340 380 340 480 L 340 750 Z"
                fill="#18181b"
                stroke="#d97706"
                strokeWidth={2}
              />
              <path
                d="M 740 750 L 740 480 C 740 380 960 380 960 480 L 960 750 Z"
                fill="#18181b"
                stroke="#d97706"
                strokeWidth={2}
              />
            </g>
          )}
        </g>

        {/* 3. Midground Stage Pillars & Monuments (Parallax Depth 0.65) */}
        <g transform={layer(0.65)}>
          {isBeat1 && (
            <g>
              {/* Colossal Flanking Colonnade */}
              <polygon points="60,340 120,340 135,820 45,820" fill="#57534e" stroke="#292524" strokeWidth={2} />
              <polygon points="960,340 1020,340 1035,820 945,820" fill="#57534e" stroke="#292524" strokeWidth={2} />
            </g>
          )}

          {isBeat2 && (
            <g>
              {/* Cracked Ancient Obelisks in Midground */}
              <polygon points="120,820 135,520 160,820" fill="#475569" stroke="#1e293b" strokeWidth={1.8} />
              <polygon points="920,820 935,480 965,820" fill="#475569" stroke="#1e293b" strokeWidth={1.8} />
            </g>
          )}
        </g>

        {/* 4. Bespoke Floor & Stage Platform per Beat */}
        <g>
          {/* BEAT 1 FLOOR: Polished Megalithic Sandstone with Ceremonial Crimson Runner */}
          {isBeat1 && (
            <g>
              {/* Solid Base Slabs */}
              <rect x="0" y={horizon} width="1080" height={1920 - horizon} fill={`url(#plaza-floor-${uid})`} />
              {/* Megalithic Block Joints */}
              {[840, 890, 950].map((ly, lIdx) => (
                <line key={`plaza-joint-${lIdx}`} x1="0" y1={ly} x2="1080" y2={ly} stroke="#292524" strokeWidth={2.4} />
              ))}
              {/* Vertical Mortar Creases */}
              {[180, 360, 540, 720, 900].map((vx, vIdx) => (
                <line key={`plaza-v-${vIdx}`} x1={vx} y1={horizon} x2={vx + 15} y2={horizon + 140} stroke="#292524" strokeWidth={1.8} />
              ))}
              {/* Wide Ceremonial Crimson Carpet Runner */}
              <polygon points="280,820 800,820 860,1100 220,1100" fill="#991b1b" stroke="#ca8a04" strokeWidth={3} />
              {/* Gold Embroidered Border */}
              <polygon points="300,824 780,824 835,1090 245,1090" fill="none" stroke="#fbbf24" strokeWidth={2} strokeDasharray="8 4" />
            </g>
          )}

          {/* BEAT 2 FLOOR: Arid Cracked Desert Earth with Layered Sand & Bedrock */}
          {isBeat2 && (
            <g>
              <rect x="0" y={horizon} width="1080" height={1920 - horizon} fill={`url(#desert-cracked-earth-${uid})`} />
              {/* Deep Ground Fissures & Cracks */}
              <path d="M 80 840 L 160 870 L 220 860 L 310 890" fill="none" stroke="#1c1917" strokeWidth={3.2} />
              <path d="M 640 850 L 720 885 L 810 870 L 920 910" fill="none" stroke="#1c1917" strokeWidth={3} />
              <path d="M 380 870 L 440 910 L 510 895" fill="none" stroke="#1c1917" strokeWidth={2.4} />
              {/* Shifting Wind Sand Dunes on Horizon */}
              <path d="M 0 820 Q 270 805 540 822 Q 810 808 1080 820 L 1080 850 L 0 850 Z" fill="#92400e" opacity={0.65} />
            </g>
          )}

          {/* BEAT 3 FLOOR: Dark Stepped Basalt Dais Platform */}
          {isBeat3 && (
            <g>
              <rect x="0" y={horizon} width="1080" height={1920 - horizon} fill="#1c1917" />
              {/* Stepped Basalt Tiers */}
              <polygon points="80,820 1000,820 1040,865 40,865" fill="#292524" stroke="#09090b" strokeWidth={2} />
              <polygon points="120,865 960,865 990,915 90,915" fill="#18181b" stroke="#09090b" strokeWidth={2} />
              <polygon points="160,915 920,915 950,970 130,970" fill="#09090b" stroke="#000000" strokeWidth={2} />
            </g>
          )}

          {/* BEAT 4 FLOOR: Split Stage — Palatial Banquet Left & Excavated Earth Right */}
          {isBeat4 && (
            <g>
              {/* Left Palatial Floor (x: 0 to 480) */}
              <rect x="0" y={horizon} width="480" height={1920 - horizon} fill={`url(#palatial-carpet-${uid})`} />
              <rect x="0" y={horizon} width="480" height="20" fill="#ca8a04" stroke="#78350f" strokeWidth={1.5} />
              {/* Golden Arabesque Diamond Inlays */}
              {[80, 160, 240, 320, 400].map((dx, dIdx) => (
                <polygon
                  key={`carpet-diamond-${dIdx}`}
                  points={`${dx},840 ${dx + 25},865 ${dx},890 ${dx - 25},865`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth={1.8}
                />
              ))}

              {/* Right Excavated Soil & Grave Field (x: 480 to 1080) */}
              <rect x="480" y={horizon} width="600" height={1920 - horizon} fill="#292524" />
              <path
                d="M 480 820 L 510 825 L 530 820 L 1080 820 L 1080 850 L 480 850 Z"
                fill="#451a03"
              />
            </g>
          )}
        </g>

        {/* 5. Stage Props Placement */}
        {/* Beat 1: Grand Council Dais with Columns & Braziers */}
        {isBeat1 && (
          <CouncilDais pal={pal} x={660} y={810} scale={1.05} t={now} />
        )}

        {/* Beat 2: Skeletal Tombs & Pedestal of Ancient Bones */}
        {isBeat2 && (
          <SkeletalTombs pal={pal} x={540} y={815} scale={1.12} t={now} />
        )}

        {/* Beat 3: Council Dais with Fire Braziers in Dismissal Beat */}
        {isBeat3 && (
          <CouncilDais pal={pal} x={540} y={812} scale={1.15} t={now} />
        )}

        {/* Beat 4: Split Scene — Banquet Table on Left & Ground Tomb on Right */}
        {isBeat4 && (
          <g>
            {/* Worldly Banquet Table on Left */}
            <BanquetTable pal={pal} x={200} y={828} scale={1.05} t={now} />

            {/* Brand New Excavated Ground Tomb Asset on Center Right */}
            <GroundTomb
              pal={pal}
              x={640}
              y={822}
              scale={1.15}
              t={now}
              dustProgress={buryProg}
            />

            {/* Generational Lifecycle Crowd Animation (*نَمُوتُ وَنَحْيَا*) */}
            {/* The Procession of Citizens transitioning from life to old age to tomb */}
            <g transform={`translate(${640 - (1 - buryProg) * 160}, ${820 + buryProg * 65}) scale(${1 - buryProg * 0.28})`}>
              {/* Dying Ancestor Figure descending into dust */}
              <g opacity={Math.max(0, 1 - buryProg * 0.85)}>
                {/* Stooped body */}
                <ellipse cx="0" cy="-45" rx="18" ry="38" fill="#44403c" stroke="#1c1917" strokeWidth={2} />
                {/* Silver haired head leaning forward */}
                <circle cx="12" cy="-90" r="14" fill="#d6d3d1" stroke="#292524" strokeWidth={1.5} />
                <path d="M 8 -82 Q 18 -68 14 -55" fill="none" stroke="#e2e8f0" strokeWidth={3} />
                {/* Walking Cane sinking */}
                <line x1="22" y1="-85" x2="30" y2="0" stroke="#78350f" strokeWidth={3.5} />
              </g>
            </g>

            {/* Emerging Young Generation (Youth) appearing from the left */}
            {youthProg > 0 && (
              <g
                transform={`translate(${460 + youthProg * 50}, 825) scale(${0.72 + youthProg * 0.18})`}
                opacity={Math.min(1, youthProg * 1.5)}
              >
                {/* Energetic youthful silhouette standing on the surface of the earth */}
                <rect x="-12" y="-95" width="24" height="60" rx="6" fill="#0284c7" stroke="#0369a1" strokeWidth={1.8} />
                <circle cx="0" cy="-115" r="14" fill="#fde68a" stroke="#292524" strokeWidth={1.5} />
                <circle cx="0" cy="-115" r="15" fill="#fde68a" />
                {/* Headband / Hair */}
                <path d="M -12 -122 Q 0 -130 12 -122" fill="none" stroke="#451a03" strokeWidth={4} />
              </g>
            )}
          </g>
        )}
      </g>
    );
  }

  // =========================================================================
  // FOREGROUND PASS: Environmental Dust Particles & Framing Draperies
  // =========================================================================
  return (
    <g>
      {/* 1. Dust & Wind Particles Sweeping across Tombs (Beat 2 & Beat 4) */}
      {(isBeat2 || isBeat4) && (
        <g>
          {Array.from({ length: 22 }).map((_, pIdx) => {
            const px = (pIdx * 163 + now * 48) % 1080;
            const py = (pIdx * 119 + Math.sin(now * 2 + pIdx) * 28) % 940;
            return (
              <circle
                key={`fg-muminun-dust-${pIdx}`}
                cx={px}
                cy={py}
                r={1.5 + (pIdx % 2) * 0.9}
                fill="#d97706"
                opacity={0.35 + 0.3 * Math.sin(now * 3 + pIdx)}
              />
            );
          })}
        </g>
      )}

      {/* 2. Heavy Silk Drapery Framing the Left & Right Borders in Council & Banquet */}
      {(isBeat1 || isBeat4) && (
        <g>
          {/* Left Drapery Swag */}
          <path
            d="M -30 0 L 120 0 C 95 280 65 560 30 840 L -30 840 Z"
            fill="#7f1d1d"
            stroke="#450a0a"
            strokeWidth={2.5}
            opacity={0.85}
          />
          {/* Right Drapery Swag */}
          <path
            d="M 1110 0 L 960 0 C 985 280 1015 560 1050 840 L 1110 840 Z"
            fill="#7f1d1d"
            stroke="#450a0a"
            strokeWidth={2.5}
            opacity={0.85}
          />
        </g>
      )}

      {/* 3. Settling Dust Curtain Veil over the Ground Tomb in Beat 4 */}
      {isBeat4 && buryProg > 0 && (
        <g opacity={buryProg * 0.6}>
          <polygon
            points="555,825 725,825 705,960 575,960"
            fill="#a16207"
            opacity={0.4}
          />
        </g>
      )}
    </g>
  );
};

(MuminunMalaSet as SceneSetComponent).hasForeground = true;
