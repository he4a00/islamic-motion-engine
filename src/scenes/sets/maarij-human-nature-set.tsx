import { OliveTree } from "../props/oliveTree";
import { GoodPalmTree } from "../props/goodPalmTree";
import { HangingLantern } from "../props/hangingLantern";
import { PrayerRug } from "../props/prayerRug";
import { ClayJars } from "../props/clayJars";
import { CrescentMoon } from "../props/crescentMoon";
import { Column } from "../props/column";
import { TreasureChest } from "../props/treasureChest";
import { HellfireSet } from "./hellfire";
import type { SceneSetComponent, SceneSetProps } from "./types";

type MaarijMode =
  | "storm"
  | "hoard"
  | "prayer"
  | "market"
  | "judgment"
  | "awe";

const MaarijBaseSet = (props: SceneSetProps & { mode: MaarijMode }) => {
  const { mode, pal, now, uid, layer, pass = "bg" } = props;
  const drift = (now * 18) % 1600;
  const pulse = 0.8 + 0.2 * Math.sin(now * 4.2);
  // Time-lapse factor across 70:23 (15.5s -> 22.7s)
  const nightMix = mode === "prayer" ? Math.min(1, Math.max(0, (now - 15.5) / 6.8)) : 0;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        {mode === "storm" && (
          <g transform={layer(1.26)}>
            <path
              d="M-340 905 L-110 790 L95 905 L95 1280 L-340 1280 Z"
              fill="#1c1412"
            />
            <path
              d="M965 895 L1170 780 L1420 905 L1420 1280 L965 1280 Z"
              fill="#1c1412"
            />
          </g>
        )}

        {(mode === "hoard" || mode === "prayer" || mode === "market") && (
          <g transform={layer(1.26)}>
            <path
              d="M-320 -180 L-80 -180 C-135 160 -205 560 -230 1240 L-340 1240 Z"
              fill="#1b120d"
              opacity={0.76}
            />
            <path
              d="M1160 -180 L1420 -180 L1420 1240 L1295 1240 C1265 560 1205 160 1160 -180 Z"
              fill="#1b120d"
              opacity={0.76}
            />
            {mode === "prayer" && <OliveTree x={-85} y={935} scale={1.1} pal={pal} t={now} />}
            {mode === "market" && <GoodPalmTree x={1190} y={950} scale={1.12} flip pal={pal} t={now} />}
          </g>
        )}

        {(mode === "judgment" || mode === "awe") && (
          <g transform={layer(1.26)}>
            <path
              d="M-340 925 Q-130 845 100 945 L100 1280 L-340 1280 Z"
              fill="#0b0608"
              opacity={0.86}
            />
            <path
              d="M980 945 Q1195 845 1420 925 L1420 1280 L980 1280 Z"
              fill="#0b0608"
              opacity={0.86}
            />
          </g>
        )}
      </g>
    );
  }

  // ==================== 1. STORM CRAGS (70:19-20) — RICH GEOLOGICAL DETAILS ====================
  if (mode === "storm") {
    const lightningFlash = Math.max(0, Math.sin(now * 5.7) * Math.cos(now * 2.3));
    return (
      <g>
        <defs>
          <linearGradient id={`ms-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="48%" stopColor="#334155" />
            <stop offset="82%" stopColor="#78350f" />
            <stop offset="100%" stopColor="#9a3412" />
          </linearGradient>
          <linearGradient id={`ms-mtn1-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3f3330" />
            <stop offset="100%" stopColor="#1c1412" />
          </linearGradient>
          <linearGradient id={`ms-mtn2-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4a2c1d" />
            <stop offset="100%" stopColor="#1e120d" />
          </linearGradient>
        </defs>
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#ms-sky-${uid})`} />
          {/* Multi-puff painterly storm clouds with silver-amber rim highlights */}
          {[
            { cx: 180 + drift * 0.22, cy: 155, s: 1.1 },
            { cx: 740 + drift * 0.16, cy: 120, s: 0.95 },
          ].map((cl, idx) => (
            <g key={idx} transform={`translate(${cl.cx} ${cl.cy}) scale(${cl.s})`}>
              <path
                d="M-150 22 C-165 -6 -125 -28 -88 -18 C-74 -48 -18 -56 18 -34 C54 -54 112 -38 124 -8 C162 -4 176 26 144 38 L-138 38 C-162 36 -166 28 -150 22 Z"
                fill="#1e293b"
                opacity={0.82}
              />
              <path
                d="M-128 24 C-112 2 -72 -6 -42 8 C-16 -18 42 -20 76 4 C104 -4 134 8 138 26 Z"
                fill="#0f172a"
                opacity={0.78}
              />
              <path
                d="M-84 -16 C-66 -42 -16 -48 16 -28 M48 -36 C82 -44 112 -28 120 -8"
                fill="none"
                stroke="#94a3b8"
                strokeWidth={2.5}
                opacity={0.35}
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Forked storm lightning */}
          <path
            d="M340 165 L312 245 L345 258 L295 365 M312 245 L285 280"
            fill="none"
            stroke="#fef08a"
            strokeWidth={3.5}
            opacity={lightningFlash * 0.85}
            strokeLinecap="round"
          />

          {/* Distant jagged mountain range with sunlit left ridge & shadowed right face */}
          <path
            d="M-480 650 L-290 520 L-185 545 L-65 440 L35 510 L145 455 L285 570 L420 495 L560 565 L715 430 L850 515 L990 465 L1160 575 L1560 510 L1560 1200 L-480 1200 Z"
            fill={`url(#ms-mtn1-${uid})`}
          />
          {/* Mountain ridge crevices & strata */}
          <path
            d="M-65 440 L-45 525 L-95 615 M145 455 L168 540 L130 635 M715 430 L740 525 L685 620 M990 465 L965 550 L1020 630"
            fill="none"
            stroke="#0f0a09"
            strokeWidth={3}
            opacity={0.65}
          />
          <path
            d="M-65 440 L-140 530 L-105 560 Z M715 430 L645 520 L690 545 Z"
            fill="#64748b"
            opacity={0.22}
          />
        </g>

        {/* Midground canyon cliffs & drifting storm mist */}
        <g transform={layer(0.45)}>
          <ellipse cx={540} cy={650} rx={720} ry={58} fill="#d97706" opacity={0.14} />
          <path
            d="M-480 735 L-260 635 L-110 615 L45 685 L215 640 L365 705 L555 595 L725 675 L915 635 L1120 710 L1560 635 L1560 1240 L-480 1240 Z"
            fill={`url(#ms-mtn2-${uid})`}
          />
          {/* Horizontal geological strata lines across canyon wall */}
          <path
            d="M-220 685 Q120 668 420 695 T1080 680 M-180 725 Q180 712 520 735 T1140 720"
            fill="none"
            stroke="#78350f"
            strokeWidth={2.2}
            opacity={0.45}
          />
        </g>

        <g transform={layer(0.78)}>
          {/* Organic multi-faceted boulders with highlight planes & dry desert scrub */}
          <g transform="translate(175 820)">
            <path
              d="M-78 0 C-74 -34 -46 -64 -18 -72 C8 -78 28 -52 52 -38 C70 -26 78 -12 82 0 Z"
              fill="#451a03"
              stroke="#1c0d02"
              strokeWidth={2.8}
            />
            <path d="M-18 -72 L-8 -36 L-55 -10" fill="none" stroke="#1c0d02" strokeWidth={2.2} />
            <path d="M-18 -72 L-45 -45 L-12 -36 Z" fill="#92400e" opacity={0.45} />
          </g>
          <g transform="translate(865 822)">
            <path
              d="M-68 0 C-62 -28 -36 -56 -10 -62 C18 -68 42 -42 66 -22 L76 0 Z"
              fill="#451a03"
              stroke="#1c0d02"
              strokeWidth={2.8}
            />
            <path d="M-10 -62 L4 -28 L46 -12" fill="none" stroke="#1c0d02" strokeWidth={2.2} />
            <path d="M-10 -62 L-38 -36 L2 -28 Z" fill="#92400e" opacity={0.45} />
          </g>
          {/* Wind-bent desert scrub */}
          {[95, 310, 740, 965].map((gx, i) => (
            <path
              key={i}
              d={`M${gx} 818 Q${gx + 8} 798 ${gx + 16} 792 M${gx} 818 Q${gx + 2} 794 ${gx + 6} 788 M${gx} 818 Q${gx - 6} 802 ${gx - 12} 798`}
              fill="none"
              stroke="#78350f"
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          ))}
          {/* Angular falling stone shards during hardship */}
          {[0, 1, 2, 3].map((i) => {
            const rx = 280 + i * 155;
            const ry = 220 + ((now * 190 + i * 120) % 520);
            return (
              <polygon
                key={i}
                points={`${rx - 7},${ry} ${rx - 2},${ry - 8} ${rx + 8},${ry - 3} ${rx + 5},${ry + 7} ${rx - 5},${ry + 6}`}
                fill="#78350f"
                stroke="#1c0d02"
                strokeWidth={1.6}
                opacity={0.8}
              />
            );
          })}
        </g>

        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#3b2618" />
          <path
            d="M-460 855 Q120 832 540 865 T1540 845 L1540 1330 L-460 1330 Z"
            fill="#2c1a0e"
          />
          <path
            d="M-120 845 L140 870 L280 840 M420 865 L610 845 L790 878 M900 850 L1140 872"
            fill="none"
            stroke="#1c0d02"
            strokeWidth={2.5}
            opacity={0.7}
          />
          {[140, 340, 480, 650, 820, 990].map((px, i) => (
            <ellipse key={i} cx={px} cy={842 + (i % 3) * 18} rx={9 + (i % 2) * 5} ry={3.5} fill="#1c0d02" opacity={0.45} />
          ))}
        </g>
      </g>
    );
  }

  // ==================== 2. HOARD COURTYARD (70:21) ====================
  if (mode === "hoard") {
    return (
      <g>
        <defs>
          <linearGradient id={`mh-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="60%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#mh-sky-${uid})`} />
        </g>
        <g transform={layer(0.45)}>
          <rect x="-420" y="340" width="1920" height="500" fill="#78350f" />
          {[-120, 160, 440, 720, 1000].map((ax, i) => (
            <path
              key={i}
              d={`M${ax} 820 L${ax} 475 Q${ax + 100} 360 ${ax + 200} 475 L${ax + 200} 820 Z`}
              fill="#451a03"
              stroke="#d97706"
              strokeWidth={4}
            />
          ))}
        </g>
        <g transform={layer(0.78)}>
          <Column x={220} y={825} scale={0.9} pal={pal} t={now} />
          <Column x={860} y={825} scale={0.9} pal={pal} t={now} />
          <TreasureChest x={720} y={825} scale={1.15} pal={pal} t={now} />
          <ClayJars x={140} y={825} scale={0.85} pal={pal} t={now} />
        </g>
        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#5c3309" />
          {[-220, 0, 220, 440, 660, 880, 1100].map((fx, i) => (
            <line key={i} x1={fx} y1={815} x2={fx - 75} y2={1250} stroke="#271303" strokeWidth={2.5} opacity={0.45} />
          ))}
        </g>
      </g>
    );
  }

  // ==================== 3. PRAYER SANCTUARY DAY-TO-NIGHT (70:22-23) ====================
  if (mode === "prayer") {
    return (
      <g>
        <defs>
          <linearGradient id={`mp-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={nightMix > 0.5 ? "#070b1a" : "#0284c7"} />
            <stop offset="60%" stopColor={nightMix > 0.5 ? "#1e293b" : "#fde68a"} />
            <stop offset="100%" stopColor={nightMix > 0.5 ? "#334155" : "#f59e0b"} />
          </linearGradient>
        </defs>
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#mp-sky-${uid})`} />
          {/* Sun setting and Crescent Moon rising to show steadfastness across all prayer times */}
          <circle
            cx={340 + nightMix * 260}
            cy={210 + nightMix * 160}
            r="68"
            fill="#fef08a"
            opacity={1 - nightMix * 0.85}
          />
          <g opacity={nightMix}>
            <CrescentMoon x={820} y={165} scale={0.78} pal={pal} t={now} />
          </g>
        </g>
        <g transform={layer(0.45)}>
          <rect x="-420" y="340" width="1920" height="500" fill={nightMix > 0.5 ? "#1f1a24" : "#92400e"} />
          {[-120, 160, 440, 720, 1000].map((ax, i) => (
            <path
              key={i}
              d={`M${ax} 820 L${ax} 475 Q${ax + 100} 360 ${ax + 200} 475 L${ax + 200} 820 Z`}
              fill={nightMix > 0.5 ? "#0f172a" : "#451a03"}
              stroke="#d97706"
              strokeWidth={3.5}
            />
          ))}
        </g>
        <g transform={layer(0.78)}>
          <OliveTree x={135} y={815} scale={0.85} pal={pal} t={now} />
          <GoodPalmTree x={945} y={805} scale={0.88} pal={pal} t={now} />
          <HangingLantern x={320} y={335} scale={0.9} pal={pal} t={now} />
          <HangingLantern x={760} y={335} scale={0.9} pal={pal} t={now} />
        </g>
        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill={nightMix > 0.5 ? "#27202b" : "#78350f"} />
          <PrayerRug x={380} y={840} scale={1.08} pal={pal} t={now} />
          <PrayerRug x={675} y={840} scale={1.08} pal={pal} t={now} />
        </g>
      </g>
    );
  }

  // ==================== 4. CHARITY MARKET (70:24-25) ====================
  if (mode === "market") {
    return (
      <g>
        <defs>
          <linearGradient id={`mm-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#mm-sky-${uid})`} />
          <path
            d="M-480 650 Q-100 540 300 620 T1060 590 T1560 640 L1560 1200 L-480 1200 Z"
            fill="#b45309"
            opacity={0.55}
          />
        </g>
        <g transform={layer(0.45)}>
          <rect x="-420" y="340" width="1920" height="500" fill="#78350f" />
          {/* Stone bazaar arches */}
          {[-120, 160, 440, 720, 1000].map((ax, i) => (
            <path
              key={i}
              d={`M${ax} 820 L${ax} 475 Q${ax + 100} 360 ${ax + 200} 475 L${ax + 200} 820 Z`}
              fill="#451a03"
              stroke="#b45309"
              strokeWidth={3.5}
              opacity={0.78}
            />
          ))}
          {/* Supported timber-post market stalls with awnings & counters */}
          {[140, 620].map((mx, i) => (
            <g key={i} transform={`translate(${mx} 495)`}>
              <line x1="10" y1="70" x2="10" y2="325" stroke="#451a03" strokeWidth={10} />
              <line x1="250" y1="70" x2="250" y2="325" stroke="#451a03" strokeWidth={10} />
              <rect x="0" y="255" width="260" height="65" fill="#5c3309" stroke="#271303" strokeWidth={3} />
              <polygon points="0,0 260,0 285,75 -25,75" fill="#9a3412" stroke="#271303" strokeWidth={3} />
              <line x1="65" y1="0" x2="65" y2="75" stroke="#fde68a" strokeWidth={7} opacity={0.75} />
              <line x1="130" y1="0" x2="130" y2="75" stroke="#fde68a" strokeWidth={7} opacity={0.75} />
              <line x1="195" y1="0" x2="195" y2="75" stroke="#fde68a" strokeWidth={7} opacity={0.75} />
            </g>
          ))}
          <GoodPalmTree x={970} y={805} scale={0.88} pal={pal} t={now} />
        </g>
        <g transform={layer(0.78)}>
          <ClayJars x={165} y={825} scale={0.92} pal={pal} t={now} />
          <TreasureChest x={860} y={825} scale={0.85} pal={pal} t={now} />
          {/* Burlap spice sacks & wooden bread basket */}
          <g transform="translate(275 820)">
            <ellipse cx="0" cy="-12" rx="22" ry="15" fill="#78350f" stroke="#271303" strokeWidth={2} />
            <ellipse cx="26" cy="-10" rx="18" ry="13" fill="#a16207" stroke="#271303" strokeWidth={2} />
          </g>
        </g>
        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#a16207" />
          {[-220, 0, 220, 440, 660, 880, 1100].map((fx, i) => (
            <line key={i} x1={fx} y1={815} x2={fx - 80} y2={1250} stroke="#451a03" strokeWidth={2} opacity={0.38} />
          ))}
        </g>
      </g>
    );
  }

  // ==================== 5. JUDGMENT COSMIC HORIZON (70:26) ====================
  if (mode === "judgment") {
    return (
      <g>
        <defs>
          <linearGradient id={`mj-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#040814" />
            <stop offset="55%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#4338ca" />
          </linearGradient>
        </defs>
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#mj-sky-${uid})`} />
          {[140, 310, 490, 680, 920].map((sx, i) => (
            <circle
              key={i}
              cx={sx}
              cy={115 + (i % 3) * 45}
              r={2.5}
              fill="#fef3c7"
              opacity={0.6 + 0.35 * Math.sin(now * 2.8 + i)}
            />
          ))}
          <path
            d="M-480 680 Q-80 580 340 660 T1120 620 T1560 660 L1560 1200 L-480 1200 Z"
            fill="#0f172a"
          />
        </g>
        <g transform={layer(0.78)}>
          <polygon points="410,-240 670,-240 720,860 360,860" fill="#fef08a" opacity={0.12 * pulse} />
        </g>
        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#1e293b" />
          <PrayerRug x={540} y={840} scale={1.18} pal={pal} t={now} />
        </g>
      </g>
    );
  }

  // ==================== 6. AWE & HELLFIRE WARNING HORIZON (70:27-28) ====================
  return (
    <g>
      <HellfireSet {...props} />
      <g transform={layer(1)}>
        <path
          d="M-460 820 C-140 810 180 824 540 816 C880 808 1220 822 1540 814 L1540 1335 L-460 1335 Z"
          fill="#0b0405"
          stroke="#7f1d1d"
          strokeWidth={3}
        />
        <PrayerRug x={540} y={840} scale={1.2} pal={pal} t={now} />
      </g>
    </g>
  );
};

export const MaarijStormCragsSet: SceneSetComponent = (p) => (
  <MaarijBaseSet {...p} mode="storm" />
);
export const MaarijHoardCourtyardSet: SceneSetComponent = (p) => (
  <MaarijBaseSet {...p} mode="hoard" />
);
export const MaarijPrayerSanctuarySet: SceneSetComponent = (p) => (
  <MaarijBaseSet {...p} mode="prayer" />
);
export const MaarijCharityMarketSet: SceneSetComponent = (p) => (
  <MaarijBaseSet {...p} mode="market" />
);
export const MaarijJudgmentHorizonSet: SceneSetComponent = (p) => (
  <MaarijBaseSet {...p} mode="judgment" />
);
export const MaarijAweHellHorizonSet: SceneSetComponent = (p) => (
  <MaarijBaseSet {...p} mode="awe" />
);
