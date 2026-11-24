import { Puppet } from "../puppet";
import { TreasureChest } from "../props/treasureChest";
import { Lamp } from "../props/lamp";
import { PrayerRug } from "../props/prayerRug";
import { QuranStand } from "../props/quranStand";
import { EmptyHourglass } from "../props/emptyHourglass";
import { ResurrectionTrumpet } from "../props/resurrectionTrumpet";
import type { SceneSetComponent, SceneSetProps } from "./types";

type BarzakhMode =
  | "deathbed"
  | "plea"
  | "missedDeeds"
  | "kalla"
  | "wall"
  | "trumpet"
  | "severed";

/** Authentic desert surface earthen grave mound (قبر) with weathered headstone & fissures. */
const SurfaceGrave: React.FC<{
  x: number;
  y: number;
  scale?: number;
  cracked?: boolean;
}> = ({ x, y, scale = 1, cracked = false }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="6" rx="62" ry="12" fill="#090402" opacity={0.55} />
    {cracked && (
      <>
        <ellipse cx="0" cy="0" rx="54" ry="15" fill="#fbbf24" opacity={0.42} />
        <path
          d="M -48 4 L -24 -6 L 4 2 L 32 -8 L 52 4"
          fill="none"
          stroke="#fef08a"
          strokeWidth={2}
          opacity={0.75}
        />
      </>
    )}
    <path
      d="M -54 5 C -48 -19 -20 -26 0 -26 C 20 -26 48 -19 54 5 Z"
      fill="#451a03"
      stroke="#1c0904"
      strokeWidth={1.8}
    />
    <path d="M -38 -5 Q 0 -22 38 -5" fill="none" stroke="#9a3412" strokeWidth={2.2} strokeOpacity={0.55} />
    <path d="M -40 2 L -42 -28 Q -35 -37 -28 -28 L -26 2 Z" fill="#292524" stroke="#0c0a09" strokeWidth={1.5} />
    <path d="M 28 2 L 30 -22 Q 36 -29 42 -22 L 44 2 Z" fill="#292524" stroke="#0c0a09" strokeWidth={1.5} />
  </g>
);

/** Jagged desert dead thorn-tree silhouette for graveyard / Barzakh desolation. */
const DeadThornTree: React.FC<{
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
}> = ({ x, y, scale = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} opacity={0.82}>
    <path
      d="M -8 0 Q -6 -45 -2 -95 L -38 -135 L -32 -140 L -2 -108 L 12 -152 L 18 -148 L 4 -102 L 42 -128 L 46 -122 L 6 -85 Q 8 -40 10 0 Z"
      fill="#1c0904"
      stroke="#090402"
      strokeWidth={1.4}
    />
  </g>
);

/** Stone masonry wall pattern so interior chambers never look plain. */
const StoneMasonryWall: React.FC<{
  yStart: number;
  yEnd: number;
  opacity?: number;
}> = ({ yStart, yEnd, opacity = 0.28 }) => (
  <g stroke="#090d1e" strokeWidth={2} opacity={opacity}>
    {Array.from({ length: Math.ceil((yEnd - yStart) / 64) }).map((_, rIdx) => {
      const y = yStart + rIdx * 64;
      const offset = (rIdx % 2) * 55;
      return (
        <g key={rIdx}>
          <line x1="-1100" y1={y} x2="2200" y2={y} />
          {Array.from({ length: 18 }).map((__, cIdx) => {
            const x = -900 + offset + cIdx * 170;
            return <line key={cIdx} x1={x} y1={y} x2={x} y2={y + 64} />;
          })}
        </g>
      );
    })}
  </g>
);

const MuminunBarzakhBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: BarzakhMode }) => {
  const flicker = 0.7 + Math.sin(now * 9.2) * 0.16 + Math.cos(now * 14) * 0.08;
  const drift = (now * 22) % 1600;
  const wingFloat = Math.sin(now * 1.6) * 10;
  const boltFlash = Math.max(0, Math.sin(now * 5.2) > 0.86 ? 0.85 : 0.22);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        {mode === "deathbed" && (
          <g transform={layer(1.26)}>
            <path
              d="M -260 -120 L 1340 -120 L 1340 1200 L 965 1200 L 965 310 Q 965 85 540 85 Q 115 85 115 310 L 115 1200 L -260 1200 Z"
              fill="#0c0705"
              opacity={0.86}
            />
          </g>
        )}
        {(mode === "trumpet" || mode === "severed" || mode === "wall") && (
          <g transform={layer(1.28)} opacity={0.75}>
            {/* Dark jagged foreground basalt crags framing lower corners */}
            <path d="M -240 1180 L -240 845 L -65 890 L 65 980 L 160 1180 Z" fill="#090402" />
            <path d="M 1320 1180 L 1320 845 L 1145 890 L 1015 980 L 920 1180 Z" fill="#090402" />
          </g>
        )}
        {/* Floating ash, embers & solemn dust motes */}
        <g transform={layer(1.22)} opacity={0.55}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
            const mx = ((i * 195 + drift * (0.55 + (i % 3) * 0.22)) % 1750) - 320;
            const my = 110 + ((i * 107) % 780) + Math.sin(now * 1.4 + i) * 16;
            return (
              <circle
                key={i}
                cx={mx}
                cy={my}
                r={2.2 + (i % 3) * 1.1}
                fill={i % 2 === 0 ? "#f97316" : "#fde68a"}
                opacity={0.35 + 0.4 * Math.sin(now * 2.4 + i)}
              />
            );
          })}
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-chamber`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05070e" />
          <stop offset="52%" stopColor="#17111e" />
          <stop offset="100%" stopColor="#26120b" />
        </linearGradient>
        <linearGradient id={`${uid}-dread-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#04050a" />
          <stop offset="35%" stopColor="#1f0812" />
          <stop offset="70%" stopColor="#450a0a" />
          <stop offset="92%" stopColor="#9a3412" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <radialGradient id={`${uid}-candle`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.68 * flicker} />
          <stop offset="55%" stopColor="#ea580c" stopOpacity={0.22 * flicker} />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-soft-noor`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#dc2626" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-barzakh-wall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#090d1e" />
          <stop offset="30%" stopColor="#1e1b4b" />
          <stop offset="50%" stopColor="#7c2d12" />
          <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#05070e" />
        </linearGradient>
        <linearGradient id={`${uid}-ash-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5c1d0c" />
          <stop offset="45%" stopColor="#2e0f07" />
          <stop offset="100%" stopColor="#0f0503" />
        </linearGradient>
      </defs>

      {/* ==================== 1. DEATHBED CHAMBER (23:99a) ==================== */}
      {mode === "deathbed" && (
        <g>
          <g transform={layer(0.15)}>
            <rect x="-900" y="-300" width="2900" height="1650" fill={`url(#${uid}-chamber)`} />
            <StoneMasonryWall yStart={-100} yEnd={840} opacity={0.34} />
            <circle cx="540" cy="295" r="270" fill={`url(#${uid}-soft-noor)`} />
            {/* Hanging Iron Chains from Vaulted Ceiling */}
            <line x1="295" y1="-200" x2="295" y2="390" stroke="#334155" strokeWidth={4} strokeDasharray="10 6" opacity={0.65} />
            <line x1="785" y1="-200" x2="785" y2="390" stroke="#334155" strokeWidth={4} strokeDasharray="10 6" opacity={0.65} />
          </g>

          {/* Descending Feathered Angelic Wing-Veils of Death */}
          <g transform={layer(0.45)} opacity={0.44 + 0.1 * Math.sin(now * 1.5)}>
            <path
              d={`M 540 ${175 + wingFloat} C 415 110 265 165 185 280 C 295 260 420 265 540 ${232 + wingFloat} C 660 265 785 260 895 280 C 815 165 665 110 540 ${175 + wingFloat} Z`}
              fill="#cbd5e1"
              opacity={0.52}
            />
            <path
              d={`M 540 ${210 + wingFloat} C 445 165 340 205 275 295 C 375 280 460 282 540 ${252 + wingFloat} C 620 282 705 280 805 295 C 740 205 635 165 540 ${210 + wingFloat} Z`}
              fill="#fef3c7"
              opacity={0.72}
            />
          </g>

          {/* Stone Flagstones, Woven Carpet, Carved Bedstead & Worldly Possessions */}
          <g transform={layer(0.84)}>
            <rect x="-900" y="790" width="2900" height="560" fill="#1c0f0a" />
            <rect x="220" y="810" width="640" height="84" rx="6" fill="#7c2d12" stroke="#d97706" strokeWidth={2.2} />
            {/* Carved Mahogany Bedstead & Finials */}
            <rect x="355" y="750" width="14" height="75" fill="#270e07" stroke="#92400e" strokeWidth={1.5} />
            <rect x="710" y="750" width="14" height="75" fill="#270e07" stroke="#92400e" strokeWidth={1.5} />
            <rect x="368" y="768" width="344" height="58" rx="6" fill="#451a03" stroke="#92400e" strokeWidth={2} />
            <rect x="382" y="755" width="316" height="22" rx="6" fill="#d6d3d1" opacity={0.9} />

            {/* Locked Treasure Chest, Spilled Gold & Rolled Scrolls */}
            <TreasureChest pal={pal} x={795} y={832} scale={0.95} t={now} />
            <circle cx="745" cy="855" r="4" fill="#fbbf24" />
            <circle cx="758" cy="860" r="3.5" fill="#f59e0b" />
            <rect x="695" y="852" width="32" height="8" rx="3" fill="#e7e5e4" transform="rotate(-12 695 852)" />

            <Lamp pal={pal} x={265} y={815} scale={0.85} t={now} />
            <circle cx="265" cy="765" r="150" fill={`url(#${uid}-candle)`} />

            {/* Powerless Weeping Family Members */}
            <Puppet
              pal={pal}
              x={195}
              y={842}
              scale={0.62}
              robe="#334155"
              sash="#94a3b8"
              wrap="#1e293b"
              headwear="turban"
              pose="wring"
              prevPose="wring"
              blend={1}
              walking={0}
              talking={0}
              visible={1}
              t={now}
              noRug={true}
            />
            <Puppet
              pal={pal}
              x={895}
              y={842}
              scale={0.6}
              robe="#475569"
              sash="#cbd5e1"
              wrap="#1e293b"
              headwear="hijab"
              pose="remorse"
              prevPose="remorse"
              blend={1}
              walking={0}
              talking={0}
              flip={true}
              visible={1}
              t={now + 0.8}
              noRug={true}
            />
          </g>
        </g>
      )}

      {/* ==================== 2. PLEA AT THE THRESHOLD (23:99b) ==================== */}
      {mode === "plea" && (
        <g>
          <g transform={layer(0.15)}>
            <rect x="-900" y="-300" width="2900" height="1650" fill={`url(#${uid}-dread-sky)`} />
            <StoneMasonryWall yStart={-200} yEnd={840} opacity={0.22} />
            <circle cx="540" cy="215" r="330" fill={`url(#${uid}-soft-noor)`} />
          </g>
          {/* Towering Flanking Pillars & Receding Worldly Wealth */}
          <g transform={layer(0.55)}>
            <rect x="135" y="-120" width="68" height="960" fill="#1c0f0a" stroke="#451a03" strokeWidth={2.5} />
            <rect x="875" y="-120" width="68" height="960" fill="#1c0f0a" stroke="#451a03" strokeWidth={2.5} />
            <TreasureChest pal={pal} x={275} y={825} scale={0.9} t={now} opacity={0.78} />
            <TreasureChest pal={pal} x={815} y={825} scale={0.85} flip t={now} opacity={0.78} />
          </g>
          <g transform={layer(0.88)}>
            <rect x="-900" y="810" width="2900" height="540" fill="#1c0904" />
            <rect x="200" y="818" width="680" height="82" rx="6" fill="#7c2d12" stroke="#d97706" strokeWidth={2} opacity={0.88} />
          </g>
        </g>
      )}

      {/* ==================== 3. MEMORY CORRIDOR OF MISSED DEEDS (23:100a) ==================== */}
      {mode === "missedDeeds" && (
        <g>
          <g transform={layer(0.18)}>
            <rect x="-1100" y="-300" width="3300" height="1650" fill="#140c18" />
            <StoneMasonryWall yStart={-150} yEnd={760} opacity={0.28} />
            <circle cx="540" cy="460" r="460" fill={`url(#${uid}-soft-noor)`} />
          </g>
          {/* Receding Arched Colonnade + Neglected Good Deeds */}
          <g transform={layer(0.55)}>
            {[-20, 220, 460, 700, 940].map((ax, idx) => (
              <path
                key={idx}
                d={`M ${ax} 755 L ${ax} 360 Q ${ax + 90} 260 ${ax + 180} 360 L ${ax + 180} 755`}
                fill="none"
                stroke="#451a03"
                strokeWidth={18}
                opacity={0.55}
              />
            ))}
            <rect x="-1100" y="745" width="3300" height="600" fill="#27140d" />
            <PrayerRug pal={pal} x={235} y={812} scale={1.1} t={now} />
            <QuranStand pal={pal} x={410} y={808} scale={1.05} t={now} />
            <Puppet
              pal={pal}
              x={685}
              y={815}
              scale={0.6}
              robe="#475569"
              sash="#94a3b8"
              wrap="#334155"
              headwear="hood"
              pose="receive"
              prevPose="receive"
              blend={1}
              walking={0}
              talking={0}
              flip={true}
              visible={1}
              t={now}
              noRug={true}
            />
            <EmptyHourglass pal={pal} x={875} y={815} scale={1.18} t={now} />
          </g>
          <g transform={layer(0.9)}>
            <rect x="-1100" y="835" width="3300" height="520" fill="#120805" opacity={0.78} />
          </g>
        </g>
      )}

      {/* ==================== 4. KALLA — CYCLOPEAN SEALED GATE (23:100b) ==================== */}
      {mode === "kalla" && (
        <g>
          <g transform={layer(0.15)}>
            <rect x="-1100" y="-300" width="3300" height="1650" fill="#05070e" />
            <StoneMasonryWall yStart={-200} yEnd={850} opacity={0.42} />
            <circle cx="540" cy="480" r="420" fill={`url(#${uid}-soft-noor)`} />
          </g>
          <g transform={layer(0.65)}>
            {/* Towering Basalt Buttresses & Heavy Stone Archway */}
            <path d="M 195 850 L 195 205 Q 195 80 540 80 Q 885 80 885 205 L 885 850 Z" fill="#1e293b" stroke="#475569" strokeWidth={5} />
            <path d="M 265 850 L 265 235 Q 265 145 540 145 Q 815 145 815 235 L 815 850 Z" fill="#0f172a" stroke="#b45309" strokeWidth={4} />
            {/* Glowing Ember Seal Along Center Seam */}
            <line x1="540" y1="145" x2="540" y2="850" stroke="#ea580c" strokeWidth={5} opacity={0.65} />
            <line x1="540" y1="145" x2="540" y2="850" stroke="#090d1e" strokeWidth={3} />
            {[340, 505, 670].map((gy, idx) => (
              <rect key={idx} x="265" y={gy} width="550" height="22" fill="#334155" stroke="#b45309" strokeWidth={2} />
            ))}
            {/* Heavy Iron Chains Crossed Across the Sealed Gate */}
            <line x1="275" y1="415" x2="805" y2="625" stroke="#475569" strokeWidth={9} strokeDasharray="14 8" />
            <line x1="805" y1="415" x2="275" y2="625" stroke="#475569" strokeWidth={9} strokeDasharray="14 8" />
            <circle cx="485" cy="560" r="24" fill="none" stroke="#d97706" strokeWidth={5} />
            <circle cx="595" cy="560" r="24" fill="none" stroke="#d97706" strokeWidth={5} />
          </g>
          <g transform={layer(0.92)}>
            <rect x="-1100" y="825" width="3300" height="520" fill="#0d0912" />
          </g>
        </g>
      )}

      {/* ==================== 5. THE TERRIFYING BARZAKH BARRIER WALL (23:100c) ==================== */}
      {mode === "wall" && (
        <g>
          <g transform={layer(0.14)}>
            <rect x="-1100" y="-300" width="3300" height="1650" fill={`url(#${uid}-dread-sky)`} />
            {/* Jagged Lightning & Storm Clouds */}
            <path d="M 190 60 L 235 165 L 205 185 L 265 305" fill="none" stroke="#fef08a" strokeWidth={3} opacity={boltFlash} />
            <path d="M 860 40 L 820 155 L 855 170 L 795 280" fill="none" stroke="#fca5a5" strokeWidth={2.5} opacity={boltFlash * 0.8} />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <circle key={i} cx={90 + i * 65} cy={85 + (i % 3) * 55} r={1.8} fill="#fef9c3" opacity={0.45} />
            ))}
          </g>

          {/* Distant Jagged Ridge Horizon */}
          <g transform={layer(0.32)}>
            <path d="M -1100 680 L -450 560 L -120 620 L 240 545 L 540 615 L 820 550 L 1220 610 L 2200 570 L 2200 1350 L -1100 1350 Z" fill="#1c0904" opacity={0.78} />
          </g>

          {/* Left: Desolate Dunya Graveyard | Right: Waiting Dread-Filled Souls */}
          <g transform={layer(0.55)}>
            <path d="M -1100 680 Q 540 645 2200 680 L 2200 1350 L -1100 1350 Z" fill={`url(#${uid}-ash-floor)`} />
            {/* Cracked Desert Earth Fissures */}
            <path d="M -20 790 L 95 815 L 185 800 M 640 835 L 740 818 L 860 842" fill="none" stroke="#090402" strokeWidth={3} opacity={0.65} />

            <DeadThornTree x={85} y={715} scale={0.9} />
            <DeadThornTree x={425} y={705} scale={0.72} flip />
            <SurfaceGrave x={145} y={770} scale={0.95} />
            <SurfaceGrave x={295} y={825} scale={1.1} />
            <SurfaceGrave x={395} y={735} scale={0.78} />
            <SurfaceGrave x={75} y={845} scale={1.05} />

            {/* Right: Multi-Depth Crowds of Veiled Souls in Silent Dread */}
            {[
              { x: 675, y: 745, s: 0.48 },
              { x: 785, y: 740, s: 0.46 },
              { x: 905, y: 748, s: 0.48 },
              { x: 645, y: 820, s: 0.6 },
              { x: 765, y: 825, s: 0.62 },
              { x: 890, y: 820, s: 0.6 },
            ].map((p, idx) => (
              <Puppet
                key={idx}
                pal={pal}
                x={p.x}
                y={p.y}
                scale={p.s}
                robe={idx % 2 === 0 ? "#1e293b" : "#334155"}
                sash="#94a3b8"
                wrap="#0f172a"
                headwear="hood"
                pose={idx % 2 === 0 ? "remorse" : "stand"}
                prevPose={idx % 2 === 0 ? "remorse" : "stand"}
                blend={1}
                walking={0}
                talking={0}
                visible={0.92}
                t={now + idx * 0.6}
                noRug={true}
              />
            ))}
          </g>

          {/* Colossal Textured Obsidian & Molten-Veined Barzakh Barrier Wall */}
          <g transform={layer(0.78)}>
            <rect
              x="498"
              y="-240"
              width="84"
              height="1480"
              fill={`url(#${uid}-barzakh-wall)`}
              stroke="#ea580c"
              strokeWidth={3}
            />
            <line x1="518" y1="-240" x2="518" y2="1240" stroke="#090d1e" strokeWidth={4} />
            <line x1="562" y1="-240" x2="562" y2="1240" stroke="#fbbf24" strokeWidth={2} strokeOpacity={0.55} />
            {/* Glowing Horizontal Barrier Ribs */}
            {[-80, 140, 360, 580, 800, 1020].map((wy, idx) => (
              <line key={idx} x1="498" y1={wy} x2="582" y2={wy} stroke="#f97316" strokeWidth={2.5} strokeOpacity={0.5} />
            ))}
          </g>
        </g>
      )}

      {/* ==================== 6. APOCALYPTIC BLOWING OF THE TRUMPET (23:101a) ==================== */}
      {mode === "trumpet" && (
        <g>
          <g transform={layer(0.15)}>
            <rect x="-1100" y="-300" width="3300" height="1650" fill={`url(#${uid}-dread-sky)`} />
            {/* Forked Lightning Bolts */}
            <path d="M 140 20 L 210 180 L 175 210 L 245 390" fill="none" stroke="#fef08a" strokeWidth={4} opacity={boltFlash} />
            <path d="M 940 30 L 870 190 L 905 220 L 835 385" fill="none" stroke="#fef08a" strokeWidth={4} opacity={boltFlash} />
          </g>
          <g transform={layer(0.35)}>
            <ResurrectionTrumpet pal={pal} x={540} y={240} scale={1.42} t={now} />
          </g>
          {/* Shattered Resurrection Earth & Rising Terrified Humanity */}
          <g transform={layer(0.76)}>
            <path d="M -1100 715 Q 540 675 2200 715 L 2200 1350 L -1100 1350 Z" fill={`url(#${uid}-ash-floor)`} />
            {/* Glowing Seismic Cracks */}
            <path
              d="M 80 865 L 235 815 L 365 855 L 540 805 L 725 855 L 865 815 L 1015 865"
              fill="none"
              stroke="#fbbf24"
              strokeWidth={3.5}
              opacity={0.75}
            />
            <SurfaceGrave x={215} y={840} scale={1.1} cracked />
            <SurfaceGrave x={475} y={785} scale={0.9} cracked />
            <SurfaceGrave x={655} y={795} scale={0.92} cracked />
            <SurfaceGrave x={865} y={840} scale={1.1} cracked />

            {[
              { x: 185, y: 845, s: 0.64, pose: "despair" as const },
              { x: 355, y: 805, s: 0.56, pose: "lookUp" as const },
              { x: 515, y: 785, s: 0.52, pose: "shield" as const },
              { x: 645, y: 795, s: 0.54, pose: "lookUp" as const },
              { x: 785, y: 825, s: 0.6, pose: "despair" as const },
              { x: 915, y: 845, s: 0.64, pose: "shield" as const },
            ].map((p, idx) => (
              <Puppet
                key={idx}
                pal={pal}
                x={p.x}
                y={p.y}
                scale={p.s}
                robe={idx % 2 === 0 ? "#334155" : "#475569"}
                sash="#cbd5e1"
                wrap="#0f172a"
                headwear="hood"
                pose={p.pose}
                prevPose={p.pose}
                blend={1}
                walking={0}
                talking={0}
                flip={idx >= 3}
                visible={1}
                t={now + idx * 0.5}
                noRug={true}
              />
            ))}
          </g>
        </g>
      )}

      {/* ==================== 7. SEVERED LINEAGES ON JUDGMENT DAY (23:101b) ==================== */}
      {mode === "severed" && (
        <g>
          <g transform={layer(0.14)}>
            <rect x="-1100" y="-300" width="3300" height="1650" fill={`url(#${uid}-dread-sky)`} />
            <circle cx="540" cy="495" r="380" fill={`url(#${uid}-soft-noor)`} />
          </g>
          <g transform={layer(0.36)}>
            {/* Jagged Scorched Mountain Silhouettes on the Judgment Horizon */}
            <path
              d="M -1100 725 L -520 560 L -180 640 L 140 535 L 480 650 L 820 545 L 1180 635 L 2200 570 L 2200 1350 L -1100 1350 Z"
              fill="#1c0904"
              opacity={0.85}
            />
          </g>
          <g transform={layer(0.78)}>
            <path d="M -1100 725 Q 540 685 2200 725 L 2200 1350 L -1100 1350 Z" fill={`url(#${uid}-ash-floor)`} />
            {/* Cracked Volcanic Fissures Glowing Faintly */}
            <path d="M 110 855 L 295 825 L 490 870 L 725 830 L 965 865" fill="none" stroke="#ea580c" strokeWidth={2.5} opacity={0.55} />

            {/* 7 Isolated Souls Across 2.5D Depth Tiers Turning Away From One Another */}
            {[
              { x: 145, y: 748, scale: 0.46, flip: true, pose: "remorse" as const, robe: "#1e293b", hw: "hood" as const },
              { x: 540, y: 735, scale: 0.44, flip: false, pose: "despair" as const, robe: "#475569", hw: "kufi" as const },
              { x: 935, y: 748, scale: 0.46, flip: false, pose: "shield" as const, robe: "#334155", hw: "hood" as const },
              { x: 195, y: 842, scale: 0.66, flip: true, pose: "remorse" as const, robe: "#334155", hw: "turban" as const },
              { x: 405, y: 785, scale: 0.56, flip: true, pose: "shield" as const, robe: "#7c2d12", hw: "kufi" as const },
              { x: 665, y: 792, scale: 0.58, flip: false, pose: "head" as const, robe: "#1e3a5f", hw: "turban" as const },
              { x: 880, y: 848, scale: 0.68, flip: false, pose: "despair" as const, robe: "#475569", hw: "hood" as const },
            ].map((p, idx) => (
              <Puppet
                key={idx}
                pal={pal}
                x={p.x}
                y={p.y}
                scale={p.scale}
                robe={p.robe}
                sash="#94a3b8"
                wrap="#0f172a"
                headwear={p.hw}
                pose={p.pose}
                prevPose={p.pose}
                blend={1}
                walking={0}
                talking={0}
                flip={p.flip}
                visible={1}
                t={now + idx * 0.6}
                noRug={true}
              />
            ))}

            {/* Snapping Glowing Threads of Kinship Disintegrating Into Sparks */}
            {[315, 540, 765].map((gx, idx) => (
              <g key={idx} opacity={0.75 + 0.25 * Math.sin(now * 3.5 + idx)}>
                <path
                  d={`M ${gx - 58} 755 Q ${gx - 25} ${735 + Math.sin(now * 4 + idx) * 8} ${gx - 10} 762`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth={2.6}
                  strokeDasharray="6 4"
                />
                <path
                  d={`M ${gx + 10} 766 Q ${gx + 28} ${742 - Math.sin(now * 4 + idx) * 8} ${gx + 58} 755`}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth={2.6}
                  strokeDasharray="6 4"
                />
                <circle cx={gx} cy={764} r={4} fill="#f97316" />
              </g>
            ))}

            {/* Abandoned Broken Crown, Spilled Gold & Torn Lineage Scroll */}
            <g transform="translate(540 860)">
              <path d="M -24 6 L -19 -12 L -6 0 L 0 -16 L 8 0 L 19 -10 L 24 6 Z" fill="#b45309" stroke="#451a03" strokeWidth={1.6} transform="rotate(-18)" />
              <rect x="-48" y="10" width="40" height="10" rx="4" fill="#e7e5e4" stroke="#78350f" strokeWidth={1.2} transform="rotate(14)" />
              <circle cx="38" cy="14" r="3.5" fill="#fbbf24" />
              <circle cx="48" cy="18" r="3" fill="#d97706" />
            </g>
          </g>
        </g>
      )}
    </g>
  );
};

export const BarzakhDeathbedChamberSet: SceneSetComponent = (props) => (
  <MuminunBarzakhBaseSet {...props} mode="deathbed" />
);
BarzakhDeathbedChamberSet.hasForeground = true;

export const BarzakhPleaThresholdSet: SceneSetComponent = (props) => (
  <MuminunBarzakhBaseSet {...props} mode="plea" />
);
BarzakhPleaThresholdSet.hasForeground = true;

export const BarzakhMissedDeedsSet: SceneSetComponent = (props) => (
  <MuminunBarzakhBaseSet {...props} mode="missedDeeds" />
);
BarzakhMissedDeedsSet.hasForeground = true;

export const BarzakhKallaSealSet: SceneSetComponent = (props) => (
  <MuminunBarzakhBaseSet {...props} mode="kalla" />
);
BarzakhKallaSealSet.hasForeground = true;

export const BarzakhWallRealmSet: SceneSetComponent = (props) => (
  <MuminunBarzakhBaseSet {...props} mode="wall" />
);
BarzakhWallRealmSet.hasForeground = true;

export const SurResurrectionHornSet: SceneSetComponent = (props) => (
  <MuminunBarzakhBaseSet {...props} mode="trumpet" />
);
SurResurrectionHornSet.hasForeground = true;

export const JudgmentSeveredTiesSet: SceneSetComponent = (props) => (
  <MuminunBarzakhBaseSet {...props} mode="severed" />
);
JudgmentSeveredTiesSet.hasForeground = true;
