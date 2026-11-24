import type { FC } from "react";
import type { PuppetPose } from "../puppets/poses";
import type { Palette } from "../palette";
import { Puppet, JinnArtisanPuppet } from "../puppet";
import { Horse } from "../props/horse";
import { GoodPalmTree } from "../props/goodPalmTree";
import { RoyalBanner } from "../props/royalBanner";
import { DetailedEagle } from "../props/detailedEagle";
import { AntWorker } from "../props/antWorker";
import type { SceneSetComponent, SceneSetProps } from "./types";

type ValleyMode =
  | "aerial"
  | "panorama"
  | "wormsEye"
  | "cutaway"
  | "haltRidge"
  | "skywardDua";

const SOLDIER_UNIFORMS: Array<{
  robe: string;
  sash: string;
  wrap: string;
  headwear: "kufi" | "turban" | "hood";
}> = [
  { robe: "#1e3a5f", sash: "#fbbf24", wrap: "#0f172a", headwear: "kufi" },
  { robe: "#334155", sash: "#d97706", wrap: "#1e293b", headwear: "turban" },
  { robe: "#0f766e", sash: "#fbbf24", wrap: "#134e4a", headwear: "kufi" },
  { robe: "#7c2d12", sash: "#f59e0b", wrap: "#451a03", headwear: "hood" },
  { robe: "#3f6212", sash: "#fbbf24", wrap: "#1a2e05", headwear: "turban" },
];

/** Real articulated <Puppet /> human soldier in historical armor/tunic. */
const HumanArmySoldier: FC<{
  pal: Palette;
  x: number;
  y: number;
  scale: number;
  t: number;
  variant: number;
  pose?: PuppetPose;
  walking?: number;
  flip?: boolean;
  prop?: "spear" | "none";
  opacity?: number;
}> = ({
  pal,
  x,
  y,
  scale,
  t,
  variant,
  pose = "walk",
  walking = 1,
  flip = false,
  prop = "spear",
  opacity = 1,
}) => {
  const u = SOLDIER_UNIFORMS[variant % SOLDIER_UNIFORMS.length];
  return (
    <g opacity={opacity}>
      <Puppet
        pal={pal}
        x={x}
        y={y}
        scale={scale}
        robe={u.robe}
        sash={u.sash}
        wrap={u.wrap}
        headwear={u.headwear}
        pose={pose}
        prevPose={pose}
        blend={1}
        walking={walking}
        talking={0}
        flip={flip}
        visible={1}
        t={t + variant * 0.45}
        prop={prop}
        noRug={true}
      />
    </g>
  );
};

/** Real <JinnArtisanPuppet /> smokeless-fire warrior (never omits prop). */
const JinnWarrior: FC<{
  pal: Palette;
  x: number;
  y: number;
  scale: number;
  t: number;
  variant: number;
  pose?: PuppetPose;
  flip?: boolean;
  prop?: "spear" | "none";
  opacity?: number;
}> = ({
  pal,
  x,
  y,
  scale,
  t,
  variant,
  pose = "stand",
  flip = true,
  prop = "spear",
  opacity = 1,
}) => (
  <g opacity={opacity}>
    <JinnArtisanPuppet
      pal={pal}
      x={x}
      y={y}
      scale={scale}
      pose={pose}
      prevPose={pose}
      blend={1}
      flip={flip}
      visible={1}
      t={t + variant * 0.55}
      talking={0}
      prop={prop}
    />
  </g>
);

/** Multi-puff painterly cloud bank with warm sunlit bottom rim (zero flat ovals). */
const PainterlyCloud: FC<{
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  tint?: string;
  rim?: string;
}> = ({ x, y, scale = 1, opacity = 0.28, tint = "#fef3c7", rim = "#f59e0b" }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <path
      d="M -180 18 C -175 -12 -140 -26 -112 -14 C -92 -48 -38 -58 2 -32 C 32 -60 95 -52 118 -18 C 150 -26 184 -6 178 22 C 130 34 -130 34 -180 18 Z"
      fill={tint}
    />
    <path
      d="M -165 18 Q -40 34 168 20"
      fill="none"
      stroke={rim}
      strokeWidth={4}
      strokeOpacity={0.55}
    />
  </g>
);

const SulaimanAntsMultiDimSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: ValleyMode }) => {
  const swaySlow = Math.sin(now * 1.15) * 8;
  const dustDrift = (now * 24) % 1800;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        {mode === "aerial" && (
          <g transform={layer(1.26)}>
            {[
              { bx: -140, by: 165, s: 1.05, flip: false },
              { bx: 55, by: 125, s: 0.78, flip: false },
              { bx: 185, by: 195, s: 0.68, flip: false },
              { bx: 840, by: 145, s: 0.98, flip: true },
              { bx: 990, by: 190, s: 0.72, flip: true },
            ].map((e, idx) => (
              <DetailedEagle
                key={idx}
                pal={pal}
                x={((e.bx + now * 46) % 1560) - 240}
                y={e.by}
                scale={e.s}
                flip={e.flip}
                opacity={0.94}
                t={now + idx * 0.4}
              />
            ))}
          </g>
        )}

        {mode === "panorama" && (
          <g transform={layer(1.26)}>
            {[
              { bx: -520, by: 205, s: 0.95, flip: false },
              { bx: -80, by: 235, s: 0.82, flip: false },
              { bx: 420, by: 215, s: 1.0, flip: false },
              { bx: 960, by: 230, s: 0.88, flip: true },
              { bx: 1420, by: 210, s: 0.96, flip: true },
            ].map((e, idx) => (
              <DetailedEagle
                key={idx}
                pal={pal}
                x={e.bx + now * 38}
                y={e.by}
                scale={e.s}
                flip={e.flip}
                opacity={0.92}
                t={now + idx * 0.5}
              />
            ))}
          </g>
        )}

        {mode === "wormsEye" && (
          <g transform={layer(1.3)}>
            {/* Detailed swaying foreground botanical desert grass fronds with midrib veins */}
            <g>
              <path
                d={`M -90 1160 Q ${38 + swaySlow * 1.4} 720 ${178 + swaySlow * 1.9} 365 Q ${92 + swaySlow * 1.1} 740 -12 1160 Z`}
                fill="#365314"
                stroke="#1a2e05"
                strokeWidth={2}
              />
              <path
                d={`M -48 1140 Q ${58 + swaySlow * 1.3} 730 ${168 + swaySlow * 1.8} 395`}
                fill="none"
                stroke="#84cc16"
                strokeWidth={2}
                strokeOpacity={0.45}
              />
              <path
                d={`M 1180 1160 Q ${1040 + swaySlow * 1.3} 735 ${912 + swaySlow * 1.7} 405 Q ${1010 + swaySlow} 760 1110 1160 Z`}
                fill="#3f6212"
                stroke="#1a2e05"
                strokeWidth={2}
              />
              <path
                d={`M 1142 1140 Q ${1022 + swaySlow * 1.1} 745 ${924 + swaySlow * 1.6} 430`}
                fill="none"
                stroke="#84cc16"
                strokeWidth={2}
                strokeOpacity={0.45}
              />
            </g>
          </g>
        )}

        {mode === "cutaway" && (
          <g transform={layer(1.24)}>
            <path
              d={`M -35 685 Q ${22 + swaySlow} 510 ${78 + swaySlow * 1.3} 360 Q ${42 + swaySlow * 0.7} 530 12 685 Z`}
              fill="#4d7c0f"
              opacity={0.9}
            />
            <path
              d={`M 1115 685 Q ${1058 + swaySlow} 515 ${1002 + swaySlow * 1.3} 375 Q ${1038 + swaySlow * 0.7} 535 1072 685 Z`}
              fill="#4d7c0f"
              opacity={0.9}
            />
          </g>
        )}

        {mode === "haltRidge" && (
          <g transform={layer(1.28)}>
            {/* Stratified jagged limestone cliff spur framing lower-left foreground */}
            <path
              d="M -280 1180 L -280 680 C -190 688 -95 725 -15 785 C 45 832 110 925 185 1180 Z"
              fill="#270e07"
              stroke="#451a03"
              strokeWidth={2}
            />
          </g>
        )}

        {/* Luminous floating atmospheric dust & Noor motes across all sets */}
        <g transform={layer(1.22)} opacity={mode === "skywardDua" ? 0.65 : 0.34}>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            const mx = ((i * 210 + dustDrift * (0.5 + (i % 3) * 0.25)) % 1800) - 360;
            const my =
              mode === "skywardDua"
                ? 880 - ((now * 48 + i * 95) % 820)
                : 140 + ((i * 105) % 720) + Math.sin(now * 1.5 + i) * 16;
            return (
              <circle
                key={i}
                cx={mx}
                cy={my}
                r={2.4 + (i % 3) * 1.3}
                fill={mode === "skywardDua" ? "#fef08a" : "#fde68a"}
                opacity={0.45 + 0.35 * Math.sin(now * 2.2 + i)}
              />
            );
          })}
        </g>
      </g>
    );
  }

  // ==================== SHARED GRADIENTS ====================
  const renderSharedDefs = () => (
    <defs>
      <linearGradient id={`${uid}-sky-dawn`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#172554" />
        <stop offset="28%" stopColor="#7c2d12" />
        <stop offset="56%" stopColor="#ea580c" />
        <stop offset="82%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#fef3c7" />
      </linearGradient>
      <radialGradient id={`${uid}-sun-aura`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.95" />
        <stop offset="28%" stopColor="#fde68a" stopOpacity="0.58" />
        <stop offset="65%" stopColor="#f59e0b" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${uid}-sky-worms`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fef9c3" />
        <stop offset="45%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#9a3412" />
      </linearGradient>
      <radialGradient id={`${uid}-dust-cloud`} cx="50%" cy="55%" r="55%">
        <stop offset="0%" stopColor="#fef3c7" stopOpacity="0.72" />
        <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#b45309" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${uid}-sky-dua`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#070b1a" />
        <stop offset="32%" stopColor="#172554" />
        <stop offset="65%" stopColor="#7c2d12" />
        <stop offset="88%" stopColor="#d97706" />
        <stop offset="100%" stopColor="#fef3c7" />
      </linearGradient>
      <linearGradient id={`${uid}-canyon-sand`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#d97706" />
        <stop offset="45%" stopColor="#9a3412" />
        <stop offset="100%" stopColor="#451a03" />
      </linearGradient>
      <linearGradient id={`${uid}-mountain-far`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#7c2d12" />
        <stop offset="100%" stopColor="#451a03" />
      </linearGradient>
      <linearGradient id={`${uid}-cliff`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9a3412" />
        <stop offset="55%" stopColor="#5c1d0c" />
        <stop offset="100%" stopColor="#270e07" />
      </linearGradient>
      <linearGradient id={`${uid}-noor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.52" />
        <stop offset="65%" stopColor="#fde047" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
      </linearGradient>
      <radialGradient id={`${uid}-chamber-glow`} cx="50%" cy="42%" r="60%">
        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.34" />
        <stop offset="65%" stopColor="#451a03" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#1c0904" />
      </radialGradient>
    </defs>
  );

  // ==================== 1. HIGH-ANGLE AERIAL CANYON & REAL <Puppet /> + <JinnArtisanPuppet /> HOSTS ====================
  if (mode === "aerial") {
    return (
      <g>
        {renderSharedDefs()}
        {/* Sky Dome, Soft Radial Sun & Painterly Clouds (depth 0.12) */}
        <g transform={layer(0.12)}>
          <rect x="-1100" y="-300" width="3300" height="1650" fill={`url(#${uid}-sky-dawn)`} />
          <circle cx="540" cy="210" r="240" fill={`url(#${uid}-sun-aura)`} />
          <PainterlyCloud x={180 - swaySlow * 1.1} y={145} scale={1.15} opacity={0.34} />
          <PainterlyCloud x={890 + swaySlow * 1.1} y={175} scale={1.25} opacity={0.32} />
        </g>

        {/* Organic Multi-Summit Mountain Massifs & Far Mist (depth 0.22) */}
        <g transform={layer(0.22)}>
          <path
            d="M -1100 520 C -720 390 -460 320 -180 355 C 120 385 260 280 540 315 C 790 345 960 260 1280 330 C 1560 390 1850 310 2200 440 L 2200 1350 L -1100 1350 Z"
            fill={`url(#${uid}-mountain-far)`}
            opacity={0.78}
          />
          <PainterlyCloud x={470} y={370} scale={1.6} opacity={0.22} tint="#fde68a" />
        </g>

        {/* Winding Sunlit Desert Valley Floor Behind Flanking Cliffs (depth 0.32) */}
        <g transform={layer(0.32)}>
          <path
            d="M -1100 430 C -480 410 180 395 540 405 C 920 415 1520 400 2200 425 L 2200 1350 L -1100 1350 Z"
            fill={`url(#${uid}-canyon-sand)`}
            opacity={0.94}
          />
          {/* Winding sun-kissed valley road carving through warm shadow banks */}
          <path
            d="M 380 410 C 460 510 290 615 410 760 L 820 1200 L -220 1200 L 180 760 C 310 615 510 515 640 410 Z"
            fill="#d97706"
            opacity={0.48}
          />
          {/* Moving avian ground shadows */}
          {[0, 1, 2].map((s) => (
            <ellipse
              key={s}
              cx={((s * 340 + now * 45) % 1300) - 100}
              cy={510 + s * 95}
              rx={52}
              ry={12}
              fill="#451a03"
              opacity={0.2}
            />
          ))}
        </g>

        {/* Stratified Sandstone Canyon Cliffs & Canyon Oasis Palms (depth 0.42) */}
        <g transform={layer(0.42)}>
          <path
            d="M -1100 320 C -620 340 -140 330 220 375 C 330 390 365 480 265 650 C 165 785 -350 860 -1100 940 Z"
            fill={`url(#${uid}-cliff)`}
          />
          <path
            d="M 2200 300 C 1650 320 1120 335 760 395 C 660 415 650 510 745 660 C 860 800 1420 880 2200 940 Z"
            fill={`url(#${uid}-cliff)`}
          />
          <GoodPalmTree pal={pal} x={245} y={485} scale={0.34} trunkHeight={320} showFruit={false} t={now} />
          <GoodPalmTree pal={pal} x={855} y={475} scale={0.32} trunkHeight={320} showFruit={false} flip t={now} />
        </g>

        {/* Far-Mid Receding REAL <Puppet /> Human Army + Cavalry (depth 0.52) */}
        <g transform={layer(0.52)}>
          {/* Far Tier (6 real Puppets) */}
          {[330, 395, 460, 525, 590, 655].map((sx, idx) => (
            <HumanArmySoldier
              key={`ft-${idx}`}
              pal={pal}
              x={sx}
              y={535 + (idx % 2) * 8}
              scale={0.28}
              t={now}
              variant={idx}
            />
          ))}
          {/* Mid Tier (7 real Puppets + Horse + Standards) */}
          <RoyalBanner pal={pal} x={235} y={645} scale={0.65} t={now} />
          <RoyalBanner pal={pal} x={720} y={645} scale={0.65} flip t={now} />
          <Horse pal={pal} x={295} y={642} scale={0.56} t={now} />
          {[360, 420, 480, 540, 600, 660, 705].map((sx, idx) => (
            <HumanArmySoldier
              key={`mt-${idx}`}
              pal={pal}
              x={sx}
              y={635 + (idx % 2) * 12}
              scale={0.38}
              t={now}
              variant={idx + 1}
            />
          ))}
        </g>

        {/* Elevated Eastern Terrace: REAL <JinnArtisanPuppet /> Back Legions (depth 0.64) */}
        <g transform={layer(0.64)}>
          {[
            { jx: 805, jy: 585, js: 0.38 },
            { jx: 910, jy: 600, js: 0.4 },
            { jx: 1015, jy: 615, js: 0.42 },
          ].map((j, idx) => (
            <JinnWarrior
              key={`jb-${idx}`}
              pal={pal}
              x={j.jx}
              y={j.jy}
              scale={j.js}
              t={now}
              variant={idx}
              pose="stand"
              prop="spear"
            />
          ))}
        </g>

        {/* Near Valley Pass: REAL <Puppet /> Infantry + Cavalry + <JinnArtisanPuppet /> Front Ranks (depth 0.72) */}
        <g transform={layer(0.72)}>
          <Horse pal={pal} x={215} y={760} scale={0.72} t={now} />
          {[285, 365, 445, 635, 725].map((sx, idx) => (
            <HumanArmySoldier
              key={`nt-${idx}`}
              pal={pal}
              x={sx}
              y={748 + (idx % 2) * 10}
              scale={0.48}
              t={now}
              variant={idx + 2}
            />
          ))}
          {/* Front Eastern Jinn Legions */}
          {[
            { jx: 825, jy: 725, js: 0.52 },
            { jx: 935, jy: 738, js: 0.54 },
            { jx: 1050, jy: 750, js: 0.56 },
          ].map((j, idx) => (
            <JinnWarrior
              key={`jf-${idx}`}
              pal={pal}
              x={j.jx}
              y={j.jy}
              scale={j.js}
              t={now}
              variant={idx + 3}
              pose="supervise"
              prop={idx % 2 === 0 ? "spear" : "none"}
            />
          ))}
        </g>

        {/* Sculpted Foreground Command Bluff & Standards (depth 0.92) */}
        <g transform={layer(0.92)}>
          <path
            d="M -700 845 C -240 805 220 792 540 802 C 860 812 1320 825 1800 855 L 1800 1350 L -700 1350 Z"
            fill="#7c2d12"
            stroke="#d97706"
            strokeWidth={2.5}
          />
          <path d="M 160 818 Q 540 796 920 822" fill="none" stroke="#fde68a" strokeWidth={2.5} strokeOpacity={0.38} />
          <RoyalBanner pal={pal} x={355} y={845} scale={1.04} t={now} />
          <RoyalBanner pal={pal} x={735} y={845} scale={1.04} flip t={now} />
        </g>
      </g>
    );
  }

  // ==================== 2. ULTRA-WIDE PANORAMIC CORRIDOR (فَهُمْ يُوزَعُونَ) ====================
  if (mode === "panorama") {
    return (
      <g>
        {renderSharedDefs()}
        {/* Panoramic Sky, Sun & Organic Canyon Cliffs (depth 0.18) */}
        <g transform={layer(0.18)}>
          <rect x="-1200" y="-300" width="3500" height="1650" fill={`url(#${uid}-sky-dawn)`} />
          <circle cx="540" cy="215" r="220" fill={`url(#${uid}-sun-aura)`} />
          <PainterlyCloud x={-260} y={165} scale={1.2} opacity={0.3} />
          <PainterlyCloud x={560} y={145} scale={1.15} opacity={0.28} />
          <PainterlyCloud x={1350} y={170} scale={1.25} opacity={0.32} />
          <path
            d="M -1200 545 C -820 420 -520 370 -180 420 C 180 465 480 355 820 405 C 1180 455 1540 360 2200 490 L 2200 1350 L -1200 1350 Z"
            fill={`url(#${uid}-cliff)`}
            opacity={0.78}
          />
        </g>

        {/* Oasis Palm Groves & Wide Causeway Floor (depth 0.45) */}
        <g transform={layer(0.45)}>
          <rect x="-1200" y="655" width="3500" height="720" fill={`url(#${uid}-canyon-sand)`} />
          <GoodPalmTree pal={pal} x={-640} y={670} scale={0.42} trunkHeight={360} showFruit={false} t={now} />
          <GoodPalmTree pal={pal} x={1650} y={670} scale={0.42} trunkHeight={360} showFruit={false} flip t={now} />
        </g>

        {/* Overhead Feathered Bird Canopy Across Panoramic Sky (depth 0.50) */}
        <g transform={layer(0.5)}>
          {[-480, -210, 60, 320, 680, 960, 1240, 1520].map((bx, idx) => (
            <DetailedEagle
              key={idx}
              pal={pal}
              x={bx + Math.sin(now * 0.8 + idx) * 24}
              y={175 + (idx % 3) * 46}
              scale={0.55 + (idx % 2) * 0.14}
              flip={idx % 2 === 1}
              opacity={0.86}
              t={now + idx * 0.35}
            />
          ))}
        </g>

        {/* Back Ranks Across All 3 Divisions (depth 0.60) */}
        <g transform={layer(0.6)}>
          {/* LEFT: Human Back Rank + Cavalry + Standards */}
          <RoyalBanner pal={pal} x={-460} y={740} scale={0.85} t={now} />
          <Horse pal={pal} x={-350} y={742} scale={0.64} t={now} />
          {[-245, -170, -95, -20, 55, 130].map((sx, idx) => (
            <HumanArmySoldier
              key={`pbh-${idx}`}
              pal={pal}
              x={sx}
              y={742}
              scale={0.42}
              t={now}
              variant={idx}
            />
          ))}
          {/* CENTER: Royal Terrace Flank Standards */}
          <RoyalBanner pal={pal} x={380} y={760} scale={0.95} t={now} />
          <RoyalBanner pal={pal} x={700} y={760} scale={0.95} flip t={now} />
          {/* RIGHT: Jinn Back Rank */}
          {[895, 1020, 1145, 1270].map((jx, idx) => (
            <JinnWarrior
              key={`pbj-${idx}`}
              pal={pal}
              x={jx}
              y={742}
              scale={0.46}
              t={now}
              variant={idx}
              pose="stand"
              prop="spear"
            />
          ))}
        </g>

        {/* Front Depth Ranks Flanking Marshal & Prophet Sulayman (depth 0.84) */}
        <g transform={layer(0.84)}>
          {[-420, -305, -190, -75, 225].map((sx, idx) => (
            <HumanArmySoldier
              key={`pfh-${idx}`}
              pal={pal}
              x={sx}
              y={822}
              scale={0.55}
              t={now}
              variant={idx + 1}
              pose={idx % 2 === 0 ? "walk" : "stand"}
              walking={idx % 2 === 0 ? 1 : 0}
            />
          ))}
          {[860, 995, 1130, 1265].map((jx, idx) => (
            <JinnWarrior
              key={`pfj-${idx}`}
              pal={pal}
              x={jx}
              y={822}
              scale={0.62}
              t={now}
              variant={idx + 2}
              pose="supervise"
              prop={idx % 2 === 0 ? "spear" : "none"}
            />
          ))}
        </g>

        {/* Stratified Foreground Causeway Extending Past Tear Edge (depth 0.96) */}
        <g transform={layer(0.96)}>
          <path d="M -1200 835 L 2300 835 L 2300 1350 L -1200 1350 Z" fill="#7c2d12" opacity={0.55} />
          <line x1="-1200" y1="835" x2="2300" y2="835" stroke="#fde68a" strokeWidth={2.5} strokeOpacity={0.3} />
        </g>
      </g>
    );
  }

  // ==================== 3. WORM'S-EYE ANTS VIEW: REAL LOOMING ARMY OVER RIDGE ====================
  if (mode === "wormsEye") {
    return (
      <g>
        {renderSharedDefs()}
        {/* Low-Angle Sunlit Sky & Billowing Golden Dust Clouds (depth 0.18) */}
        <g transform={layer(0.18)}>
          <rect x="-1100" y="-300" width="3300" height="1650" fill={`url(#${uid}-sky-worms)`} />
          <circle cx="540" cy="240" r="320" fill={`url(#${uid}-sun-aura)`} />
          <ellipse cx="320" cy="480" rx="460" ry="150" fill={`url(#${uid}-dust-cloud)`} />
          <ellipse cx="780" cy="500" rx="500" ry="165" fill={`url(#${uid}-dust-cloud)`} />
        </g>

        {/* Looming Real Army (<Puppet /> Soldiers, <Horse /> Warhorses & <JinnArtisanPuppet /> Giants) Over Ridge (depth 0.48) */}
        <g transform={layer(0.48)}>
          {/* Surging Royal Banners high in dust storm */}
          <RoyalBanner pal={pal} x={240} y={530} scale={1.15} t={now} />
          <RoyalBanner pal={pal} x={850} y={530} scale={1.15} flip t={now} />

          {/* Two Monumental Approaching Warhorses */}
          <Horse pal={pal} x={155} y={562} scale={1.18} t={now} opacity={0.92} />
          <Horse pal={pal} x={915} y={565} scale={1.22} flip t={now + 0.6} opacity={0.92} />

          {/* Giant Looming Jinn Warriors Tower Over Horizon */}
          <JinnWarrior pal={pal} x={370} y={558} scale={1.08} t={now} variant={0} pose="walk" prop="spear" opacity={0.86} />
          <JinnWarrior pal={pal} x={720} y={558} scale={1.12} t={now} variant={2} pose="supervise" prop="none" opacity={0.88} />

          {/* Advancing Line of Looming Human Soldiers */}
          {[45, 290, 520, 625, 985].map((sx, idx) => (
            <HumanArmySoldier
              key={`we-${idx}`}
              pal={pal}
              x={sx}
              y={565 + (idx % 2) * 12}
              scale={0.9}
              t={now}
              variant={idx}
              pose="walk"
              walking={1}
              opacity={0.92}
            />
          ))}
        </g>

        {/* Layered Golden Dust Haze Softening Lower Horizon Transition (depth 0.62) */}
        <g transform={layer(0.62)}>
          <ellipse cx="540" cy="595" rx="680" ry="75" fill={`url(#${uid}-dust-cloud)`} />
        </g>

        {/* Macro Desert Floor & Jagged Sculpted Terracotta Sandstone Outcrop (depth 0.85) */}
        <g transform={layer(0.85)}>
          <path d="M -1100 585 Q 240 545 540 572 T 2200 560 L 2200 1350 L -1100 1350 Z" fill={`url(#${uid}-canyon-sand)`} />
          {/* Multi-faceted Sandstone Ledge Cradling AntQueen (NO rectangle outline) */}
          <path
            d="M 85 865 C 125 815 190 792 265 782 C 365 768 475 774 565 802 C 625 822 670 865 705 925 L 735 1200 L 45 1200 Z"
            fill="#7c2d12"
          />
          <path
            d="M 155 825 C 250 782 375 772 520 792 C 575 805 615 835 645 875 L 540 895 L 220 875 Z"
            fill="#9a3412"
            opacity={0.7}
          />
          <path
            d="M 150 818 C 260 774 405 768 545 798"
            fill="none"
            stroke="#fbbf24"
            strokeWidth={3.5}
            strokeOpacity={0.5}
          />
          {/* Sculpted Macro Sand Boulders with Highlight & Contact Shadow */}
          <ellipse cx="920" cy="875" rx="145" ry="62" fill="#451a03" opacity={0.35} />
          <path d="M 790 868 C 805 812 870 792 935 798 C 1010 806 1055 835 1045 874 Z" fill="#5c1d0c" />
          <path d="M 815 832 C 865 804 930 802 985 820" fill="none" stroke="#d97706" strokeWidth={2.5} strokeOpacity={0.45} />
        </g>
      </g>
    );
  }

  // ==================== 4. MUSEUM-GRADE SUBTERRANEAN ANT CITY CUTAWAY ====================
  if (mode === "cutaway") {
    const scurryProgress = Math.max(0, Math.min(1, (now - 25.0) / 21.5));

    const antRoutes = Array.from({ length: 18 }).map((_, i) => {
      const fromLeft = i % 2 === 0;
      const lane = i % 3;
      const waveOffset = (i * 0.045) % 0.45;
      const p = Math.max(0, Math.min(1, (scurryProgress - waveOffset) / (1 - waveOffset)));
      const ease = p * p * (3 - 2 * p);

      const startX = fromLeft ? 75 + (i % 4) * 38 : 1005 - (i % 4) * 38;
      const startY = 562 + (i % 3) * 14;
      const portalX = lane === 0 ? 540 : lane === 1 ? 395 : 685;
      const portalY = 568;
      const chamberX =
        lane === 0
          ? 540 + ((i % 3) - 1) * 30
          : lane === 1
            ? 295 + (i % 3) * 26
            : 785 - (i % 3) * 26;
      const chamberY = lane === 0 ? 875 + (i % 2) * 18 : 795 + (i % 2) * 18;

      if (ease < 0.45) {
        const s = ease / 0.45;
        return {
          x: startX + (portalX - startX) * s,
          y: startY + (portalY - startY) * s - Math.sin(s * Math.PI) * 12,
          flip: startX > portalX,
          scale: 0.72 + (i % 3) * 0.08,
        };
      }
      const d = (ease - 0.45) / 0.55;
      return {
        x: portalX + (chamberX - portalX) * d,
        y: portalY + (chamberY - portalY) * d,
        flip: portalX > chamberX,
        scale: 0.72 + (i % 3) * 0.08,
      };
    });

    return (
      <g>
        {renderSharedDefs()}
        {/* Surface Sky & Approaching Army Dust Haze (depth 0.2) */}
        <g transform={layer(0.2)}>
          <rect x="-1100" y="-300" width="3300" height="920" fill={`url(#${uid}-sky-worms)`} />
          <ellipse cx="540" cy="395" rx="680" ry="135" fill={`url(#${uid}-dust-cloud)`} />
        </g>

        {/* Surface Ridge & Multi-Strata Subterranean Cutaway Cross-Section (depth 0.85) */}
        <g transform={layer(0.85)}>
          <path d="M -800 548 Q 140 520 540 542 T 1880 548 L 1880 620 L -800 620 Z" fill="#b45309" />

          {/* Sculpted Earthen Anthill Crest & Portal Arches */}
          <path
            d="M 255 578 C 305 510 410 452 540 452 C 670 452 775 510 825 578 Z"
            fill="#9a3412"
          />
          <path
            d="M 335 495 Q 540 442 745 495"
            fill="none"
            stroke="#fbbf24"
            strokeWidth={3}
            strokeOpacity={0.35}
          />
          {/* 3 Rugged Surface Portals */}
          <path d="M 368 578 C 368 536 384 518 395 518 C 406 518 422 536 422 578 Z" fill="#1c0904" />
          <path d="M 505 578 C 505 522 522 496 540 496 C 558 496 575 522 575 578 Z" fill="#1c0904" />
          <path d="M 658 578 C 658 536 674 518 685 518 C 696 518 712 536 712 578 Z" fill="#1c0904" />

          {/* 5 Wavy Organic Subterranean Geological Soil Strata */}
          <rect x="-800" y="575" width="2680" height="720" fill="#451a03" />
          <path d="M -800 660 C -200 645 220 675 540 662 C 880 648 1320 680 1880 660 L 1880 1295 L -800 1295 Z" fill="#3b1208" />
          <path d="M -800 760 C -180 780 240 740 540 765 C 860 790 1280 745 1880 765 L 1880 1295 L -800 1295 Z" fill="#2e1007" />
          <path d="M -800 920 C -140 895 260 935 540 918 C 880 898 1340 940 1880 915 L 1880 1295 L -800 1295 Z" fill="#1c0904" />

          {/* Fine Underground Root Tendrils Hanging From Topsoil */}
          <g stroke="#78350f" strokeWidth={1.6} fill="none" opacity={0.65}>
            <path d="M 110 578 Q 104 615 118 650 M 112 612 Q 126 625 130 642" />
            <path d="M 965 578 Q 972 618 958 655 M 968 614 Q 950 628 946 644" />
          </g>

          {/* Embedded Geological Pebbles & Soil Speckles */}
          <g fill="#5c1d0c" opacity={0.55}>
            <ellipse cx="145" cy="725" rx="18" ry="9" />
            <ellipse cx="195" cy="945" rx="22" ry="11" />
            <ellipse cx="920" cy="715" rx="20" ry="10" />
            <ellipse cx="875" cy="955" rx="16" ry="8" />
            <ellipse cx="445" cy="720" rx="12" ry="6" />
            <ellipse cx="635" cy="730" rx="14" ry="7" />
          </g>

          {/* Hand-Carved Winding Subterranean Tunnels */}
          <path
            d="M 395 568 C 370 635 330 705 295 795 M 540 568 C 532 670 546 775 540 875 M 685 568 C 710 635 750 705 785 795 M 295 795 Q 415 848 540 875 Q 665 848 785 795"
            fill="none"
            stroke="#5c1d0c"
            strokeWidth={54}
            strokeLinecap="round"
            strokeOpacity={0.35}
          />
          <path
            d="M 395 568 C 370 635 330 705 295 795 M 540 568 C 532 670 546 775 540 875 M 685 568 C 710 635 750 705 785 795 M 295 795 Q 415 848 540 875 Q 665 848 785 795"
            fill="none"
            stroke="#160703"
            strokeWidth={42}
            strokeLinecap="round"
          />

          {/* Three Organic Vaulted Earthen Caverns (Granary, Sanctuary Hall, Nursery) */}
          <path
            d="M 195 805 C 190 742 240 732 295 734 C 350 736 398 750 395 805 C 392 848 348 858 295 856 C 242 854 198 844 195 805 Z"
            fill={`url(#${uid}-chamber-glow)`}
          />
          <path
            d="M 395 885 C 390 818 462 806 540 808 C 618 810 688 824 685 885 C 682 936 615 950 540 948 C 465 946 398 934 395 885 Z"
            fill={`url(#${uid}-chamber-glow)`}
          />
          <path
            d="M 685 805 C 682 750 730 736 785 734 C 840 732 890 742 885 805 C 882 844 838 854 785 856 C 732 858 688 848 685 805 Z"
            fill={`url(#${uid}-chamber-glow)`}
          />

          {/* Stored Golden Grain Pile Inside Left Granary */}
          <g fill="#f59e0b" stroke="#78350f" strokeWidth={0.9}>
            {[
              [235, 830], [252, 834], [270, 832], [286, 835],
              [243, 821], [260, 823], [277, 822],
              [251, 812], [268, 813], [260, 804],
            ].map(([gx, gy], idx) => (
              <ellipse key={idx} cx={gx} cy={gy} rx="8" ry="4.5" />
            ))}
          </g>

          {/* Sheltered Pearlescent Eggs Inside Right Nursery Vault */}
          <g fill="#fef3c7" stroke="#b45309" strokeWidth={0.9} opacity={0.88}>
            {[
              [785, 832], [802, 835], [818, 832],
              [793, 822], [810, 823], [801, 814],
            ].map(([ex, ey], idx) => (
              <ellipse key={idx} cx={ex} cy={ey} rx="6.5" ry="4.5" />
            ))}
          </g>

          {/* 18 Animated Worker Ants Descending Smoothly into Their Dwellings */}
          {antRoutes.map((a, idx) => (
            <AntWorker
              key={idx}
              pal={pal}
              x={a.x}
              y={a.y}
              scale={a.scale}
              flip={a.flip}
              t={now}
            />
          ))}
        </g>
      </g>
    );
  }

  // ==================== 5. HALTED VALLEY OVERLOOK (فَتَبَسَّمَ ضَاحِكًا) ====================
  if (mode === "haltRidge") {
    return (
      <g>
        {renderSharedDefs()}
        {/* Golden Hour Sky, Radial Sun & Organic Clouds (depth 0.16) */}
        <g transform={layer(0.16)}>
          <rect x="-1100" y="-300" width="3300" height="1650" fill={`url(#${uid}-sky-dawn)`} />
          <circle cx="540" cy="235" r="245" fill={`url(#${uid}-sun-aura)`} />
          <PainterlyCloud x={190} y={165} scale={1.1} opacity={0.28} />
          <PainterlyCloud x={910} y={190} scale={1.15} opacity={0.26} />
          <path
            d="M -1100 540 C -650 420 -250 375 180 425 C 480 460 740 370 1120 420 C 1480 465 1820 390 2200 480 L 2200 1350 L -1100 1350 Z"
            fill={`url(#${uid}-mountain-far)`}
            opacity={0.72}
          />
        </g>

        {/* Peaceful Serene Valley Below with Real Halted Legions (depth 0.44) */}
        <g transform={layer(0.44)}>
          <path d="M -1100 585 Q 540 535 2200 585 L 2200 1350 L -1100 1350 Z" fill={`url(#${uid}-canyon-sand)`} />
          <GoodPalmTree pal={pal} x={75} y={635} scale={0.36} trunkHeight={330} showFruit={false} t={now} />
          <GoodPalmTree pal={pal} x={1010} y={635} scale={0.36} trunkHeight={330} showFruit={false} flip t={now} />

          {/* Serene Circling Birds */}
          {[190, 410, 680, 910].map((bx, idx) => (
            <DetailedEagle
              key={idx}
              pal={pal}
              x={bx}
              y={270 + (idx % 2) * 36}
              scale={0.55}
              flip={idx % 2 === 1}
              opacity={0.82}
              t={now + idx * 0.6}
            />
          ))}

          {/* Left Wing: Halted Real <Puppet /> Human Army + Cavalry */}
          <Horse pal={pal} x={125} y={698} scale={0.56} t={now} opacity={0.88} />
          {[190, 248, 306, 364, 422].map((sx, idx) => (
            <HumanArmySoldier
              key={`hrh-${idx}`}
              pal={pal}
              x={sx}
              y={695 + (idx % 2) * 6}
              scale={0.36}
              t={now}
              variant={idx}
              pose="stand"
              walking={0}
              opacity={0.9}
            />
          ))}

          {/* Right Wing: Halted Real <JinnArtisanPuppet /> Legions */}
          {[695, 785, 875, 965].map((jx, idx) => (
            <JinnWarrior
              key={`hrj-${idx}`}
              pal={pal}
              x={jx}
              y={695 + (idx % 2) * 6}
              scale={0.42}
              t={now}
              variant={idx + 1}
              pose="stand"
              prop="spear"
              opacity={0.9}
            />
          ))}
        </g>

        {/* Elevated Stratified Sandstone Bluff Cradling Prophet Sulayman (depth 0.88) */}
        <g transform={layer(0.88)}>
          <path d="M -800 845 C -220 800 220 778 540 788 C 860 798 1340 820 1880 845 L 1880 1350 L -800 1350 Z" fill="#7c2d12" />
          <path d="M 160 818 Q 540 780 920 820" fill="none" stroke="#fde68a" strokeWidth={2.8} strokeOpacity={0.45} />
          <RoyalBanner pal={pal} x={345} y={845} scale={1.06} t={now} />
        </g>
      </g>
    );
  }

  // ==================== 6. SKYWARD DUA OF GRATITUDE (رَبِّ أَوْزِعْنِي...) ====================
  return (
    <g>
      {renderSharedDefs()}
      {/* Celestial Twilight Sky, Stars, Painterly Clouds & Cathedral Noor Beams (depth 0.12) */}
      <g transform={layer(0.12)}>
        <rect x="-1100" y="-350" width="3300" height="1700" fill={`url(#${uid}-sky-dua)`} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <circle
            key={i}
            cx={((i * 179) % 1400) - 160}
            cy={45 + ((i * 73) % 360)}
            r={1.6 + (i % 3) * 0.6}
            fill="#fef9c3"
            opacity={0.38 + 0.45 * Math.sin(now * 2.1 + i)}
          />
        ))}
        {/* Volumetric Cathedral Noor Beams */}
        <g opacity={0.78 + 0.16 * Math.sin(now * 1.2)}>
          <polygon points="540,-140 80,1080 390,1080" fill={`url(#${uid}-noor)`} />
          <polygon points="540,-140 400,1080 680,1080" fill={`url(#${uid}-noor)`} />
          <polygon points="540,-140 690,1080 1000,1080" fill={`url(#${uid}-noor)`} />
        </g>
        {/* Parting Multi-Puff Painterly Twilight Clouds (zero flat ovals) */}
        <PainterlyCloud x={185 - swaySlow * 1.5} y={205} scale={1.15} opacity={0.26} tint="#fef3c7" rim="#f59e0b" />
        <PainterlyCloud x={895 + swaySlow * 1.5} y={205} scale={1.15} opacity={0.26} tint="#fef3c7" rim="#f59e0b" />
      </g>

      {/* Distant Organic Mountain Horizon & Reverent Praying Army Flanks (depth 0.42) */}
      <g transform={layer(0.42)}>
        <path
          d="M -1100 795 C -680 710 -260 725 140 765 C 420 792 680 765 1020 735 C 1420 700 1820 755 2200 795 L 2200 1350 L -1100 1350 Z"
          fill="#270e07"
          opacity={0.82}
        />
        {/* Quiet Distant Soldiers & Jinn Bowed/Praying in Valley Mist */}
        {[-120, -35, 50, 135].map((sx, idx) => (
          <HumanArmySoldier
            key={`dh-${idx}`}
            pal={pal}
            x={sx}
            y={815}
            scale={0.28}
            t={now}
            variant={idx}
            pose="bow"
            walking={0}
            prop="none"
            opacity={0.62}
          />
        ))}
        {[930, 1025, 1120].map((jx, idx) => (
          <JinnWarrior
            key={`dj-${idx}`}
            pal={pal}
            x={jx}
            y={815}
            scale={0.32}
            t={now}
            variant={idx}
            pose="bow"
            prop="none"
            opacity={0.62}
          />
        ))}
      </g>

      {/* High Sunlit Sanctuary Peak Cradling Prophet Sulayman (depth 0.92) */}
      <g transform={layer(0.92)}>
        <path
          d="M -800 865 C -240 820 220 796 540 806 C 860 816 1340 835 1880 865 L 1880 1350 L -800 1350 Z"
          fill={`url(#${uid}-canyon-sand)`}
        />
        <path d="M -200 835 Q 540 794 1280 838" fill="none" stroke="#fde68a" strokeWidth={2.5} strokeOpacity={0.35} />
      </g>
    </g>
  );
};

export const SulaimanAerialValleySet: SceneSetComponent = (props) => (
  <SulaimanAntsMultiDimSet {...props} mode="aerial" />
);
SulaimanAerialValleySet.hasForeground = true;

export const SulaimanArmyPanoramaSet: SceneSetComponent = (props) => (
  <SulaimanAntsMultiDimSet {...props} mode="panorama" />
);
SulaimanArmyPanoramaSet.hasForeground = true;

export const AntWormsEyeSet: SceneSetComponent = (props) => (
  <SulaimanAntsMultiDimSet {...props} mode="wormsEye" />
);
AntWormsEyeSet.hasForeground = true;

export const AntCityCutawaySet: SceneSetComponent = (props) => (
  <SulaimanAntsMultiDimSet {...props} mode="cutaway" />
);
AntCityCutawaySet.hasForeground = true;

export const SulaimanHaltRidgeSet: SceneSetComponent = (props) => (
  <SulaimanAntsMultiDimSet {...props} mode="haltRidge" />
);
SulaimanHaltRidgeSet.hasForeground = true;

export const SulaimanSkywardDuaSet: SceneSetComponent = (props) => (
  <SulaimanAntsMultiDimSet {...props} mode="skywardDua" />
);
SulaimanSkywardDuaSet.hasForeground = true;
