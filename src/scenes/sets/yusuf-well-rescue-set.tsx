import { OliveTree } from "../props/oliveTree";
import { GoodPalmTree } from "../props/goodPalmTree";
import { HangingLantern } from "../props/hangingLantern";
import { PrayerRug } from "../props/prayerRug";
import { ClayJars } from "../props/clayJars";
import { CrescentMoon } from "../props/crescentMoon";
import { FlameBrazier } from "../props/flameBrazier";
import { Camel } from "../props/camel";
import { BedouinTent } from "../props/bedouinTent";
import { TreasureChest } from "../props/treasureChest";
import type { SceneSetComponent, SceneSetProps } from "./types";

type YusufMode =
  | "courtyard"
  | "race"
  | "wolf"
  | "well"
  | "well-cutaway"
  | "tent"
  | "trade";

const YusufBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: YusufMode }) => {
  const drift = (now * 22) % 1600;
  const lampFlicker = 0.84 + 0.16 * Math.sin(now * 7.2);
  const shadowSway = Math.sin(now * 5.4) * 8;
  const waterRipple = (now * 0.9) % 1;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        {mode === "courtyard" && (
          <g transform={layer(1.26)}>
            <path
              d="M-320 -180 L-80 -180 C-140 160 -220 560 -240 1240 L-360 1240 Z"
              fill="#090d1a"
              opacity={0.78}
            />
            <path
              d="M1160 -180 L1420 -180 L1420 1240 L1300 1240 C1280 560 1210 160 1160 -180 Z"
              fill="#090d1a"
              opacity={0.78}
            />
            <OliveTree x={-80} y={930} scale={1.15} pal={pal} t={now} />
          </g>
        )}

        {(mode === "race" || mode === "wolf") && (
          <g transform={layer(1.26)}>
            <path
              d="M-340 940 Q-140 840 120 960 L120 1260 L-340 1260 Z"
              fill={mode === "wolf" ? "#0b070a" : "#3a2210"}
              opacity={0.82}
            />
            <path
              d="M960 950 Q1180 830 1420 930 L1420 1260 L960 1260 Z"
              fill={mode === "wolf" ? "#0b070a" : "#3a2210"}
              opacity={0.82}
            />
          </g>
        )}

        {(mode === "well" || mode === "trade") && (
          <g transform={layer(1.26)}>
            <GoodPalmTree x={-110} y={960} scale={1.18} pal={pal} t={now} />
            <GoodPalmTree x={1190} y={950} scale={1.15} flip pal={pal} t={now} />
          </g>
        )}

        {mode === "well-cutaway" && (
          <g transform={layer(1.26)}>
            {/* Cutaway stone shaft borders framing the subterranean well */}
            <path
              d="M-280 -220 L185 -220 C165 140 195 480 170 860 C155 1040 185 1180 185 1300 L-280 1300 Z"
              fill="#070504"
              stroke="#1f1610"
              strokeWidth={4}
            />
            <path
              d="M895 -220 L1360 -220 L1360 1300 L895 1300 C915 1120 885 880 910 520 C930 220 895 20 895 -220 Z"
              fill="#070504"
              stroke="#1f1610"
              strokeWidth={4}
            />
          </g>
        )}

        {mode === "tent" && (
          <g transform={layer(1.26)}>
            <path
              d="M-260 -180 L120 -180 C40 240 -20 620 -60 1260 L-260 1260 Z"
              fill="#1c0d07"
              opacity={0.86}
            />
            <path
              d="M960 -180 L1360 -180 L1360 1260 L1140 1260 C1100 620 1040 240 960 -180 Z"
              fill="#1c0d07"
              opacity={0.86}
            />
          </g>
        )}
      </g>
    );
  }

  // ==================== 1. YAQOUB EVENING COURTYARD ====================
  if (mode === "courtyard") {
    return (
      <g>
        <defs>
          <linearGradient id={`yc-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#070b1a" />
            <stop offset="55%" stopColor="#131c38" />
            <stop offset="100%" stopColor="#2d2030" />
          </linearGradient>
          <radialGradient id={`yc-glow-${uid}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.34 * lampFlicker} />
            <stop offset="60%" stopColor="#d97706" stopOpacity={0.14 * lampFlicker} />
            <stop offset="100%" stopColor="#0f172a" stopOpacity={0} />
          </radialGradient>
        </defs>

        {/* Distant night sky & Canaan hills */}
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#yc-sky-${uid})`} />
          <CrescentMoon x={165} y={175} scale={0.76} pal={pal} t={now} />
          {[
            [120, 95],
            [290, 145],
            [460, 75],
            [630, 118],
            [960, 88],
          ].map(([sx, sy], i) => (
            <circle
              key={i}
              cx={sx}
              cy={sy}
              r={2.2 + (i % 2)}
              fill="#fef3c7"
              opacity={0.45 + 0.45 * Math.sin(now * 2.5 + i)}
            />
          ))}
          <path
            d="M-480 680 Q-120 560 280 640 T1060 610 T1560 660 L1560 1200 L-480 1200 Z"
            fill="#111827"
            opacity={0.85}
          />
        </g>

        {/* Mid-distant mudbrick courtyard colonnade & dancing lamp shadows */}
        <g transform={layer(0.45)}>
          <rect x="-420" y="300" width="1920" height="620" fill="#2a1d17" />
          {/* Dancing warm light pool */}
          <ellipse cx={540 + shadowSway} cy={620} rx={420} ry={240} fill={`url(#yc-glow-${uid})`} />
          {[-120, 160, 440, 720, 1000].map((ax, i) => (
            <g key={i} transform={`translate(${ax} 340)`}>
              <path
                d="M0 480 L0 140 Q100 20 200 140 L200 480 Z"
                fill="#151320"
                stroke="#452c1e"
                strokeWidth={5}
              />
              <path
                d="M12 480 L12 148 Q100 38 188 148 L188 480 Z"
                fill="none"
                stroke="#78350f"
                strokeWidth={2}
                opacity={0.45}
              />
            </g>
          ))}
        </g>

        {/* Midground lanterns, olive tree, brazier & amphorae */}
        <g transform={layer(0.78)}>
          <OliveTree x={980} y={840} scale={0.92} pal={pal} t={now} />
          <HangingLantern x={270} y={330} scale={0.9} pal={pal} t={now} />
          <HangingLantern x={540} y={300} scale={1.0} pal={pal} t={now} />
          <HangingLantern x={810} y={330} scale={0.9} pal={pal} t={now} />
          <ClayJars x={130} y={825} scale={0.85} pal={pal} t={now} />
          <FlameBrazier x={905} y={832} scale={0.88} pal={pal} t={now} />
        </g>

        {/* Hero floor extending below reels-safe card */}
        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#3b2618" />
          <path
            d="M-460 815 L1540 815"
            stroke="#78350f"
            strokeWidth={3}
          />
          {[-260, -40, 180, 400, 620, 840, 1060].map((fx, i) => (
            <line
              key={i}
              x1={fx}
              y1={815}
              x2={fx - 90}
              y2={1250}
              stroke="#24160c"
              strokeWidth={2.5}
              opacity={0.5}
            />
          ))}
          <PrayerRug x={740} y={842} scale={1.1} pal={pal} t={now} />
        </g>
      </g>
    );
  }

  // ==================== 2. CANAANITE WILDERNESS RACE ====================
  if (mode === "race") {
    return (
      <g>
        <defs>
          <linearGradient id={`wr-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="55%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#wr-sky-${uid})`} />
          <circle cx="880" cy="210" r="85" fill="#fef08a" opacity={0.85} />
          <ellipse cx={240 + drift * 0.15} cy={170} rx={150} ry={34} fill="#ffffff" opacity={0.45} />
          <ellipse cx={640 + drift * 0.1} cy={125} rx={115} ry={24} fill="#ffffff" opacity={0.35} />
          {/* Layered distant sandstone plateaus & ridges */}
          <path
            d="M-480 650 L-240 530 L-60 530 L120 610 L360 490 L520 490 L690 595 L980 510 L1180 510 L1560 630 L1560 1200 L-480 1200 Z"
            fill="#b45309"
            opacity={0.58}
          />
        </g>

        <g transform={layer(0.45)}>
          <path
            d="M-480 730 Q-120 620 340 720 T1080 670 T1560 740 L1560 1240 L-480 1240 Z"
            fill="#92400e"
          />
          <OliveTree x={90} y={765} scale={0.82} pal={pal} t={now} />
          <GoodPalmTree x={395} y={745} scale={0.62} pal={pal} t={now} />
          <OliveTree x={645} y={755} scale={0.72} pal={pal} t={now} />
          <OliveTree x={945} y={770} scale={0.88} pal={pal} t={now} />
          {/* Race distance pennant */}
          <g transform="translate(540 700)">
            <line x1="0" y1="0" x2="0" y2="95" stroke="#451a03" strokeWidth={4} />
            <path d="M0 0 L48 14 L0 28 Z" fill="#dc2626" />
          </g>
          {/* Archery target post in mid-distance with embedded arrows */}
          <g transform="translate(810 720)">
            <line x1="0" y1="0" x2="0" y2="95" stroke="#451a03" strokeWidth={6} />
            <circle cx="0" cy="0" r="28" fill="#fef3c7" stroke="#451a03" strokeWidth={3} />
            <circle cx="0" cy="0" r="18" fill="#b91c1c" />
            <circle cx="0" cy="0" r="8" fill="#f59e0b" />
            <line x1="-26" y1="-12" x2="-3" y2="-2" stroke="#271303" strokeWidth={2.5} />
            <line x1="-22" y1="10" x2="2" y2="3" stroke="#271303" strokeWidth={2.5} />
          </g>
        </g>

        <g transform={layer(0.78)}>
          {/* Stratified sandstone boulders & desert scrub */}
          <path
            d="M-120 820 C-90 730 10 720 45 820 Z"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth={2.5}
          />
          <path
            d="M210 818 C230 785 268 785 285 818 Z"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth={2}
          />
          <path
            d="M990 830 C1030 750 1120 760 1150 830 Z"
            fill="#78350f"
            stroke="#451a03"
            strokeWidth={2.5}
          />
          {/* Desert grass tufts */}
          {[145, 440, 690, 965].map((gx, i) => (
            <path
              key={i}
              d={`M${gx} 816 L${gx - 8} 796 M${gx} 816 L${gx} 792 M${gx} 816 L${gx + 9} 797`}
              stroke="#3f6212"
              strokeWidth={3}
              strokeLinecap="round"
            />
          ))}
          {/* Swirling dust puffs kicked up behind racing feet */}
          {[0, 1, 2, 3].map((i) => (
            <ellipse
              key={i}
              cx={260 + i * 110 + ((now * 45) % 40)}
              cy={822 - (i % 2) * 8}
              rx={26 + (i % 2) * 10}
              ry={10}
              fill="#fde68a"
              opacity={0.32}
            />
          ))}
        </g>

        <g transform={layer(1)}>
          <rect x="-460" y="810" width="2000" height="520" fill="#b45309" />
          {/* Textured sandy race trail & pebbles */}
          <path
            d="M-460 855 Q200 830 540 865 T1540 845 L1540 1330 L-460 1330 Z"
            fill="#92400e"
          />
          {[120, 290, 470, 660, 880].map((px, i) => (
            <ellipse
              key={i}
              cx={px}
              cy={848 + (i % 3) * 18}
              rx={8 + (i % 2) * 5}
              ry={3.5}
              fill="#451a03"
              opacity={0.38}
            />
          ))}
        </g>
      </g>
    );
  }

  // ==================== 3. WOLF SHADOW THICKET ====================
  if (mode === "wolf") {
    return (
      <g>
        <defs>
          <linearGradient id={`wt-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e1b2e" />
            <stop offset="55%" stopColor="#6b1d2f" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>

        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#wt-sky-${uid})`} />
          <path
            d="M-480 640 L-180 480 L80 610 L360 440 L680 590 L980 460 L1560 640 L1560 1200 L-480 1200 Z"
            fill="#1a0f18"
          />
        </g>

        <g transform={layer(0.45)}>
          <path
            d="M-480 730 L-80 630 L280 710 L620 610 L960 700 L1560 650 L1560 1240 L-480 1240 Z"
            fill="#120b12"
          />
          {/* Organic gnarled multi-branching thicket silhouettes */}
          <path
            d="M170 800 C175 720 190 650 185 560 C165 510 130 470 95 450 M185 560 C215 510 250 475 285 455 M182 630 C150 600 125 585 95 575 M190 605 C235 580 265 560 290 540"
            fill="none"
            stroke="#09060a"
            strokeWidth={11}
            strokeLinecap="round"
          />
          <path
            d="M890 800 C880 710 865 635 875 545 C905 495 940 460 975 440 M875 545 C840 500 810 470 780 455 M878 625 C915 595 940 575 968 565"
            fill="none"
            stroke="#09060a"
            strokeWidth={11}
            strokeLinecap="round"
          />
          {/* Stratified jagged rock outcrops */}
          <path
            d="M40 820 L95 725 L155 755 L210 705 L265 820 Z"
            fill="#1f121c"
            stroke="#09060a"
            strokeWidth={3}
          />
        </g>

        <g transform={layer(0.78)}>
          {/* Eerie mist drifting through ravine */}
          <ellipse cx={540 + shadowSway * 2} cy={790} rx={520} ry={45} fill="#fb923c" opacity={0.14} />
        </g>

        <g transform={layer(1)}>
          <rect x="-460" y="815" width="2000" height="520" fill="#1a1216" />
        </g>
      </g>
    );
  }

  // ==================== 4. DESERT WELL CARAVAN ====================
  if (mode === "well") {
    return (
      <g>
        <defs>
          <linearGradient id={`dw-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0284c7" />
            <stop offset="52%" stopColor="#fde68a" />
            <stop offset="100%" stopColor="#f59e0b" />
          </linearGradient>
        </defs>

        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#dw-sky-${uid})`} />
          <circle cx="540" cy="220" r="95" fill="#fef9c3" opacity={0.9} />
          <path
            d="M-480 650 Q-40 530 420 630 T1240 590 T1560 650 L1560 1200 L-480 1200 Z"
            fill="#d97706"
            opacity={0.55}
          />
        </g>

        {/* Distant caravan arriving */}
        <g transform={layer(0.45)}>
          <path
            d="M-480 735 Q0 660 480 725 T1180 680 T1560 735 L1560 1240 L-480 1240 Z"
            fill="#b45309"
          />
          <BedouinTent x={140} y={715} scale={0.75} pal={pal} t={now} />
          <Camel x={280} y={735} scale={0.62} pal={pal} t={now} />
          <Camel x={830} y={730} scale={0.68} flip pal={pal} t={now} />
          <GoodPalmTree x={940} y={760} scale={0.85} pal={pal} t={now} />
        </g>

        {/* Masonry stone wellhead & timber pulley */}
        <g transform={layer(0.78)}>
          <g transform="translate(540 825)">
            {/* Timber A-frame pulley */}
            <line x1="-78" y1="-10" x2="-12" y2="-190" stroke="#5c3309" strokeWidth={12} strokeLinecap="round" />
            <line x1="78" y1="-10" x2="12" y2="-190" stroke="#5c3309" strokeWidth={12} strokeLinecap="round" />
            <line x1="-22" y1="-182" x2="22" y2="-182" stroke="#451a03" strokeWidth={14} strokeLinecap="round" />
            <circle cx="0" cy="-164" r="18" fill="#78350f" stroke="#271303" strokeWidth={3} />
            {/* Stone well cylinder */}
            <path
              d="M-92 -48 L92 -48 L96 18 C40 34 -40 34 -96 18 Z"
              fill="#94a3b8"
              stroke="#334155"
              strokeWidth={3}
            />
            <ellipse cx="0" cy="-48" rx="92" ry="18" fill="#0f172a" stroke="#475569" strokeWidth={4} />
            {/* Mortar stone lines */}
            <path
              d="M-92 -22 L92 -22 M-94 0 L94 0 M-45 -48 L-45 -22 M15 -48 L15 -22 M55 -22 L55 0 M-20 -22 L-20 0"
              stroke="#475569"
              strokeWidth={2}
            />
          </g>
          <ClayJars x={360} y={825} scale={0.85} pal={pal} t={now} />
        </g>

        <g transform={layer(1)}>
          <rect x="-460" y="818" width="2000" height="520" fill="#ca8a04" />
          <path
            d="M-460 875 Q260 845 640 880 T1540 855 L1540 1330 L-460 1330 Z"
            fill="#a16207"
          />
        </g>
      </g>
    );
  }

  // ==================== 5. DESERT WELL SUBTERRANEAN CUTAWAY ====================
  if (mode === "well-cutaway") {
    return (
      <g>
        <defs>
          <linearGradient id={`wc-shaft-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="45%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#04070d" />
          </linearGradient>
          <linearGradient id={`wc-beam-${uid}`} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity={0.55} />
            <stop offset="55%" stopColor="#fde047" stopOpacity={0.22} />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.04} />
          </linearGradient>
        </defs>

        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1580" fill={`url(#wc-shaft-${uid})`} />
          {/* Narrow shaft of golden sunlight pouring from well mouth above */}
          <polygon points="440,-240 640,-240 760,960 320,960" fill={`url(#wc-beam-${uid})`} />
        </g>

        {/* Wet mossy stone shaft masonry courses */}
        <g transform={layer(0.45)}>
          {[-40, 120, 280, 440, 600, 740].map((ry, i) => (
            <g key={i}>
              <path
                d={`M175 ${ry} Q540 ${ry + 36} 905 ${ry}`}
                fill="none"
                stroke="#334155"
                strokeWidth={5}
                opacity={0.78}
              />
              {/* Individual stone masonry joints */}
              {[240, 380, 540, 700, 820].map((jx, j) => (
                <line
                  key={j}
                  x1={jx + (i % 2) * 45}
                  y1={ry + 10}
                  x2={jx + (i % 2) * 45}
                  y2={ry + 90}
                  stroke="#1e293b"
                  strokeWidth={3}
                  opacity={0.65}
                />
              ))}
              <path
                d={`M${205 + (i % 2) * 590} ${ry + 35} C${225 + (i % 2) * 590} ${ry + 25} ${255 + (i % 2) * 590} ${ry + 35} ${245 + (i % 2) * 590} ${ry + 55} Z`}
                fill="#15803d"
                opacity={0.42}
              />
            </g>
          ))}
        </g>

        {/* Sunlit dust motes inside beam */}
        <g transform={layer(0.78)}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle
              key={i}
              cx={430 + i * 42}
              cy={180 + ((i * 110 + now * 26) % 580)}
              r={2.8}
              fill="#fef9c3"
              opacity={0.55}
            />
          ))}
        </g>

        {/* Subterranean pool & rough-hewn stepped stone ledge where Yusuf waits */}
        <g transform={layer(1)}>
          <rect x="-460" y="835" width="2000" height="500" fill="#0c4a6e" />
          <ellipse
            cx={540}
            cy={860}
            rx={190 + waterRipple * 60}
            ry={14 + waterRipple * 6}
            fill="none"
            stroke="#38bdf8"
            strokeWidth={2.5}
            opacity={1 - waterRipple}
          />
          <path
            d="M175 842 C240 822 330 828 420 824 C510 820 595 828 648 840 L672 895 L615 912 L175 905 Z"
            fill="#475569"
            stroke="#1e293b"
            strokeWidth={3.5}
          />
          <path
            d="M210 855 C320 848 450 858 585 852 M245 875 C360 870 490 878 615 872"
            fill="none"
            stroke="#334155"
            strokeWidth={2.5}
            opacity={0.7}
          />
          {/* Mossy rock tufts on ledge */}
          <ellipse cx="265" cy="836" rx="22" ry="6" fill="#15803d" opacity={0.55} />
          <ellipse cx="605" cy="842" rx="18" ry="5" fill="#15803d" opacity={0.55} />
        </g>
      </g>
    );
  }

  // ==================== 6. CARAVAN TENT SECRET ====================
  if (mode === "tent") {
    return (
      <g>
        <g transform={layer(0.14)}>
          <rect x="-480" y="-280" width="2040" height="1560" fill="#2a140c" />
        </g>
        <g transform={layer(0.45)}>
          {/* Striped woven Bedouin tent canopy */}
          {[-200, 0, 200, 400, 600, 800, 1000].map((tx, i) => (
            <rect
              key={i}
              x={tx}
              y={-180}
              width={200}
              height={1020}
              fill={i % 2 === 0 ? "#451a03" : "#7c2d12"}
              opacity={0.78}
            />
          ))}
          <HangingLantern x={540} y={240} scale={1.05} pal={pal} t={now} />
        </g>
        <g transform={layer(0.78)}>
          <TreasureChest x={200} y={810} scale={0.95} pal={pal} t={now} />
          <ClayJars x={870} y={815} scale={0.95} pal={pal} t={now} />
        </g>
        <g transform={layer(1)}>
          <rect x="-460" y="812" width="2000" height="520" fill="#3b180b" />
          <PrayerRug x={540} y={840} scale={1.35} pal={pal} t={now} />
        </g>
      </g>
    );
  }

  // ==================== 7. DESERT TRADE OUTSKIRTS (EGYPT HORIZON) ====================
  return (
    <g>
      <defs>
        <linearGradient id={`to-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0369a1" />
          <stop offset="55%" stopColor="#fcd34d" />
          <stop offset="100%" stopColor="#ea580c" />
        </linearGradient>
      </defs>
      <g transform={layer(0.14)}>
        <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#to-sky-${uid})`} />
        <circle cx="920" cy="240" r="88" fill="#fef08a" opacity={0.88} />
        <ellipse cx={260 + drift * 0.12} cy={180} rx={140} ry={28} fill="#ffffff" opacity={0.3} />
        {/* Distant sandstone cliffs & Egyptian pyramid silhouette on far right horizon */}
        <path
          d="M-480 680 L-220 550 L-40 550 L140 640 Q360 580 640 645 L890 545 L975 630 L1035 565 L1100 635 L1560 660 L1560 1200 L-480 1200 Z"
          fill="#9a3412"
          opacity={0.62}
        />
      </g>
      <g transform={layer(0.45)}>
        <path
          d="M-480 740 Q120 680 560 730 T1560 700 L1560 1240 L-480 1240 Z"
          fill="#b45309"
        />
        <BedouinTent x={115} y={735} scale={0.78} pal={pal} t={now} />
        <Camel x={295} y={748} scale={0.58} pal={pal} t={now} />
        <Camel x={820} y={760} scale={0.78} flip pal={pal} t={now} />
        <Camel x={985} y={755} scale={0.64} flip pal={pal} t={now} />
        <GoodPalmTree x={1020} y={780} scale={0.9} pal={pal} t={now} />
      </g>
      <g transform={layer(0.78)}>
        {/* Trade outpost spice sacks, merchant crates, balance scale & desert scrub */}
        <TreasureChest x={720} y={820} scale={0.88} pal={pal} t={now} />
        <ClayJars x={240} y={825} scale={0.82} pal={pal} t={now} />
        {/* Stacked burlap spice sacks */}
        <g transform="translate(650 822)">
          <ellipse cx="0" cy="-12" rx="22" ry="15" fill="#78350f" stroke="#271303" strokeWidth={2} />
          <ellipse cx="28" cy="-10" rx="18" ry="13" fill="#92400e" stroke="#271303" strokeWidth={2} />
          <ellipse cx="14" cy="-28" rx="16" ry="12" fill="#a16207" stroke="#271303" strokeWidth={2} />
        </g>
        {/* Merchant wooden crate & brass balance scale */}
        <g transform="translate(505 820)">
          <rect x="-24" y="-28" width="48" height="28" fill="#5c3309" stroke="#271303" strokeWidth={2} />
          <line x1="0" y1="-28" x2="0" y2="-68" stroke="#b45309" strokeWidth={3} />
          <line x1="-20" y1="-64" x2="20" y2="-64" stroke="#fbbf24" strokeWidth={2.5} />
          <path d="M-20 -64 L-26 -46 L-14 -46 Z M20 -64 L14 -46 L26 -46 Z" fill="none" stroke="#d97706" strokeWidth={1.6} />
        </g>
      </g>
      <g transform={layer(1)}>
        <rect x="-460" y="818" width="2000" height="520" fill="#a16207" />
        <path
          d="M-460 885 Q240 855 580 890 T1540 865 L1540 1330 L-460 1330 Z"
          fill="#854d0e"
        />
        {[130, 340, 520, 760, 940].map((px, i) => (
          <ellipse
            key={i}
            cx={px}
            cy={860 + (i % 3) * 16}
            rx={10 + (i % 2) * 4}
            ry={4}
            fill="#451a03"
            opacity={0.35}
          />
        ))}
      </g>
    </g>
  );
};

export const YaqoubEveningCourtyardSet: SceneSetComponent = (p) => (
  <YusufBaseSet {...p} mode="courtyard" />
);
export const CanaaniteWildernessRaceSet: SceneSetComponent = (p) => (
  <YusufBaseSet {...p} mode="race" />
);
export const WolfShadowThicketSet: SceneSetComponent = (p) => (
  <YusufBaseSet {...p} mode="wolf" />
);
export const DesertWellCaravanSet: SceneSetComponent = (p) => (
  <YusufBaseSet {...p} mode="well" />
);
export const DesertWellCutawaySet: SceneSetComponent = (p) => (
  <YusufBaseSet {...p} mode="well-cutaway" />
);
export const CaravanTentSecretSet: SceneSetComponent = (p) => (
  <YusufBaseSet {...p} mode="tent" />
);
export const DesertTradeOutskirtsSet: SceneSetComponent = (p) => (
  <YusufBaseSet {...p} mode="trade" />
);
