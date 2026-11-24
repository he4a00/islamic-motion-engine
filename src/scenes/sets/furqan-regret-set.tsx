import { HangingLantern } from "../props/hangingLantern";
import { ClayJars } from "../props/clayJars";
import { CrescentMoon } from "../props/crescentMoon";
import { FlameBrazier } from "../props/flameBrazier";
import { QuranStand } from "../props/quranStand";
import { PrayerRug } from "../props/prayerRug";
import { GoodPalmTree } from "../props/goodPalmTree";
import { HellfireSet } from "./hellfire";
import type { SceneSetComponent, SceneSetProps } from "./types";

type FurqanMode =
  | "crossroads"
  | "distraction"
  | "neglected"
  | "mockers"
  | "revelation"
  | "jahannam";

const FurqanBaseSet = (props: SceneSetProps & { mode: FurqanMode }) => {
  const { mode, pal, now, uid, layer, pass = "bg" } = props;
  const pulse = 0.78 + 0.22 * Math.sin(now * 4.5);
  const smokeDrift = Math.sin(now * 2.2) * 18;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        {mode === "jahannam" && (
          <g transform={layer(1.26)}>
            <path
              d="M-340 890 L-90 770 L110 885 L110 1280 L-340 1280 Z"
              fill="#090304"
            />
            <path
              d="M950 875 L1140 760 L1420 890 L1420 1280 L950 1280 Z"
              fill="#090304"
            />
          </g>
        )}

        {(mode === "neglected" || mode === "mockers" || mode === "revelation") && (
          <g transform={layer(1.26)}>
            <path
              d="M-320 -180 L-70 -180 C-130 160 -200 560 -230 1240 L-340 1240 Z"
              fill="#060914"
              opacity={0.78}
            />
            <path
              d="M1150 -180 L1420 -180 L1420 1240 L1290 1240 C1260 560 1200 160 1150 -180 Z"
              fill="#060914"
              opacity={0.78}
            />
          </g>
        )}

        {(mode === "crossroads" || mode === "distraction") && (
          <g transform={layer(1.26)}>
            <path
              d="M-340 930 Q-140 845 95 955 L95 1280 L-340 1280 Z"
              fill="#0c080a"
              opacity={0.85}
            />
            <path
              d="M985 955 Q1190 845 1420 930 L1420 1280 L985 1280 Z"
              fill="#0c080a"
              opacity={0.85}
            />
          </g>
        )}
      </g>
    );
  }

  // ==================== 1. JUDGMENT CROSSROADS ====================
  if (mode === "crossroads") {
    return (
      <g>
        <defs>
          <linearGradient id={`fc-sky-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#1c0b10" />
            <stop offset="50%" stopColor="#311728" />
            <stop offset="100%" stopColor="#0f3d36" />
          </linearGradient>
          <linearGradient id={`fc-path-${uid}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#10b981" stopOpacity={0.75} />
            <stop offset="100%" stopColor="#fef08a" stopOpacity={0.95} />
          </linearGradient>
        </defs>

        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#fc-sky-${uid})`} />
          {/* Soft heavenly horizon glow on the right */}
          <radialGradient id={`fc-horizon-${uid}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.85 * pulse} />
            <stop offset="45%" stopColor="#10b981" stopOpacity={0.38 * pulse} />
            <stop offset="100%" stopColor="#0f3d36" stopOpacity={0} />
          </radialGradient>
          <ellipse cx="860" cy="610" rx="280" ry="210" fill={`url(#fc-horizon-${uid})`} />
        </g>

        <g transform={layer(0.45)}>
          <path
            d="M-480 710 L-140 590 L140 675 L460 615 L720 695 L1560 640 L1560 1240 L-480 1240 Z"
            fill="#1c1118"
          />
          {/* Winding luminous Straight Path curves disappearing into the right horizon */}
          <path
            d="M660 825 C730 765 805 705 860 620 C885 695 940 765 1020 825 Z"
            fill={`url(#fc-path-${uid})`}
            opacity={0.78 * pulse}
          />
        </g>

        <g transform={layer(0.78)}>
          {/* Organic stratified basalt boulders on the left (regret side) */}
          <path
            d="M45 825 C55 775 82 745 112 732 C138 722 152 752 175 762 C202 774 222 795 238 825 Z"
            fill="#27141a"
            stroke="#0f0709"
            strokeWidth={3}
          />
          <path
            d="M78 815 C95 785 130 778 158 790"
            fill="none"
            stroke="#451a24"
            strokeWidth={2.5}
          />
          <FlameBrazier x={195} y={825} scale={0.85} pal={pal} t={now} />
        </g>

        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#1e1518" />
          <polygon points="640,815 1080,815 1240,1260 560,1260" fill="#065f46" opacity={0.55} />
        </g>
      </g>
    );
  }

  // ==================== 2. WORLDLY DISTRACTION FLASHBACK ====================
  if (mode === "distraction") {
    return (
      <g>
        <defs>
          <linearGradient id={`fd-sky-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e0b16" />
            <stop offset="55%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#0f3d36" />
          </linearGradient>
        </defs>

        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#fd-sky-${uid})`} />
          <ellipse cx={220 + smokeDrift} cy={520} rx={360} ry={180} fill="#7f1d1d" opacity={0.28} />
        </g>

        <g transform={layer(0.45)}>
          <rect x="-420" y="340" width="900" height="500" fill="#180d12" opacity={0.75} />
          <GoodPalmTree x={960} y={780} scale={0.82} pal={pal} t={now} />
        </g>

        <g transform={layer(0.78)}>
          {/* Luminous Quran Stand (الذكر) on the right */}
          <circle cx="885" cy="760" r="95" fill="#fef08a" opacity={0.28 * pulse} />
          <QuranStand x={885} y={828} scale={1.08} pal={pal} t={now} />
          {/* Worldly distractions (vessels & braziers) on the left */}
          <ClayJars x={165} y={825} scale={0.95} pal={pal} t={now} />
          <FlameBrazier x={315} y={828} scale={0.88} pal={pal} t={now} />
        </g>

        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#2a1814" />
        </g>
      </g>
    );
  }

  // ==================== 3. NEGLECTED MUSHAF SANCTUARY ====================
  if (mode === "neglected") {
    return (
      <g>
        <defs>
          <linearGradient id={`fn-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#080e24" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
        </defs>

        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#fn-sky-${uid})`} />
          <CrescentMoon x={180} y={165} scale={0.74} pal={pal} t={now} />
        </g>

        <g transform={layer(0.45)}>
          <rect x="-420" y="300" width="1920" height="560" fill="#1f1a24" />
          {[-100, 180, 460, 740, 1020].map((ax, i) => (
            <path
              key={i}
              d={`M${ax} 820 L${ax} 460 Q${ax + 95} 340 ${ax + 190} 460 L${ax + 190} 820 Z`}
              fill="#0f172a"
              stroke="#475569"
              strokeWidth={4}
            />
          ))}
        </g>

        <g transform={layer(0.78)}>
          <HangingLantern x={320} y={325} scale={0.9} pal={pal} t={now} />
          <HangingLantern x={760} y={325} scale={0.9} pal={pal} t={now} />
        </g>

        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#27202b" />
          <PrayerRug x={290} y={840} scale={1.08} pal={pal} t={now} />
        </g>
      </g>
    );
  }

  // ==================== 4. MOCKERS CONFRONTATION ====================
  if (mode === "mockers") {
    return (
      <g>
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill="#0f0c18" />
        </g>
        <g transform={layer(0.45)}>
          <path
            d="M-480 680 L-120 530 L240 650 L580 510 L940 640 L1560 560 L1560 1240 L-480 1240 Z"
            fill="#1e1b2e"
          />
        </g>
        <g transform={layer(0.78)}>
          <FlameBrazier x={850} y={828} scale={0.92} pal={pal} t={now} />
          <ClayJars x={190} y={825} scale={0.85} pal={pal} t={now} />
        </g>
        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#1a1626" />
        </g>
      </g>
    );
  }

  // ==================== 5. REVELATION DESCENT SKY ====================
  if (mode === "revelation") {
    return (
      <g>
        <defs>
          <linearGradient id={`fr-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#040b1c" />
            <stop offset="60%" stopColor="#0f2942" />
            <stop offset="100%" stopColor="#134e4a" />
          </linearGradient>
        </defs>
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#fr-sky-${uid})`} />
          <CrescentMoon x={860} y={160} scale={0.75} pal={pal} t={now} />
          {[140, 310, 490, 680, 950].map((sx, i) => (
            <circle
              key={i}
              cx={sx}
              cy={100 + (i % 3) * 40}
              r={2.4}
              fill="#fef3c7"
              opacity={0.6 + 0.35 * Math.sin(now * 2.8 + i)}
            />
          ))}
        </g>
        <g transform={layer(0.45)}>
          <path
            d="M-480 710 Q-80 600 320 690 T1120 660 T1560 720 L1560 1240 L-480 1240 Z"
            fill="#0f172a"
          />
          <GoodPalmTree x={165} y={805} scale={0.88} pal={pal} t={now} />
          <GoodPalmTree x={935} y={810} scale={0.92} flip pal={pal} t={now} />
        </g>
        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#1e293b" />
          <PrayerRug x={325} y={840} scale={1.0} pal={pal} t={now} />
        </g>
      </g>
    );
  }

  // ==================== 6. JAHANNAM ABYSS BRIDGE (REALISTIC HELLFIRE) ====================
  return (
    <g>
      <HellfireSet {...props} />
      <g transform={layer(1)}>
        {/* Scorched cracked obsidian ledge overhanging the roaring magma abyss */}
        <path
          d="M-460 822 C-140 812 180 826 540 818 C880 810 1220 824 1540 816 L1540 1335 L-460 1335 Z"
          fill="#0b0405"
          stroke="#7f1d1d"
          strokeWidth={3}
        />
        {/* Glowing magma fissures across the scorched ground */}
        <path
          d="M-120 865 L140 880 L280 855 M420 875 L610 860 L790 890 M920 862 L1140 878"
          fill="none"
          stroke="#ea580c"
          strokeWidth={2.5}
          opacity={0.75 * pulse}
        />
      </g>
    </g>
  );
};

export const JudgmentCrossroadsSet: SceneSetComponent = (p) => (
  <FurqanBaseSet {...p} mode="crossroads" />
);
export const WorldlyDistractionFlashbackSet: SceneSetComponent = (p) => (
  <FurqanBaseSet {...p} mode="distraction" />
);
export const NeglectedMushafSanctuarySet: SceneSetComponent = (p) => (
  <FurqanBaseSet {...p} mode="neglected" />
);
export const MockersConfrontationSet: SceneSetComponent = (p) => (
  <FurqanBaseSet {...p} mode="mockers" />
);
export const RevelationDescentSkySet: SceneSetComponent = (p) => (
  <FurqanBaseSet {...p} mode="revelation" />
);
export const JahannamAbyssBridgeSet: SceneSetComponent = (p) => (
  <FurqanBaseSet {...p} mode="jahannam" />
);
