import { BedouinTent } from "../props/bedouinTent";
import { ClayJars } from "../props/clayJars";
import { DesertVegetation } from "../props/desertVegetation";
import { FlameBrazier } from "../props/flameBrazier";
import { GoodPalmTree } from "../props/goodPalmTree";
import type { SceneSetComponent, SceneSetProps } from "./types";

type BaladMode =
  | "dusk-sanctuary"
  | "forking-paths"
  | "steep-pass"
  | "liberation"
  | "famine-camp"
  | "dawn-oasis";

const BaladBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: BaladMode }) => {
  const drift = (now * 16) % 1600;
  const isDawn = mode === "dawn-oasis" || mode === "liberation";
  const isFamine = mode === "famine-camp";
  const isSteep = mode === "steep-pass" || mode === "forking-paths";

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.26)}>
          {/* Foreground framing rock overhangs & desert grass silhouettes */}
          <path
            d="M-360 935 C-220 845 -80 860 80 945 L80 1290 L-360 1290 Z"
            fill={isDawn ? "#451a03" : "#160c08"}
            opacity={0.9}
          />
          <path
            d="M990 945 C1120 855 1265 845 1440 935 L1440 1290 L990 1290 Z"
            fill={isDawn ? "#451a03" : "#160c08"}
            opacity={0.9}
          />
          {/* Foreground desert scrub & silhouette stones */}
          <path
            d="M-65 925 Q-45 875 -20 925 M-50 925 Q-25 888 -5 925 M1055 925 Q1075 875 1100 925"
            fill="none"
            stroke={isDawn ? "#78350f" : "#291509"}
            strokeWidth={4}
            strokeLinecap="round"
            opacity={0.75}
          />
          {mode === "dawn-oasis" && (
            <GoodPalmTree x={-110} y={965} scale={1.15} pal={pal} t={now} />
          )}
        </g>
      </g>
    );
  }

  const skyTop = isDawn ? "#1e3a5f" : isFamine ? "#2c1810" : "#18101c";
  const skyMid = isDawn ? "#f59e0b" : isSteep ? "#7c2d12" : "#6b211a";
  const skyBot = isDawn ? "#fef3c7" : isFamine ? "#b45309" : "#d97706";

  return (
    <g>
      <defs>
        <linearGradient id={`ba-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="56%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id={`ba-mtn-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDawn ? "#92400e" : "#451a03"} />
          <stop offset="100%" stopColor="#1c100b" />
        </linearGradient>
        <linearGradient id={`ba-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDawn ? "#d97706" : "#92400e"} />
          <stop offset="45%" stopColor={isDawn ? "#92400e" : "#5c3309"} />
          <stop offset="100%" stopColor="#291509" />
        </linearGradient>
        <radialGradient id={`ba-sun-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.95} />
          <stop offset="45%" stopColor="#fbbf24" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Sky, stars, atmospheric clouds & distant craggy mountain range */}
      <g transform={layer(0.14)}>
        <rect
          x="-520"
          y="-300"
          width="2120"
          height="1600"
          fill={`url(#ba-sky-${uid})`}
        />
        <circle
          cx={isDawn ? 540 : 820}
          cy={isDawn ? 340 : 410}
          r={isDawn ? 220 : 140}
          fill={`url(#ba-sun-${uid})`}
        />

        {/* Twinkling dusk/dawn stars */}
        {!isDawn &&
          [
            [120, 110],
            [290, 75],
            [470, 145],
            [630, 88],
            [860, 115],
            [980, 165],
          ].map(([sx, sy], idx) => (
            <circle
              key={idx}
              cx={sx}
              cy={sy}
              r={1.6 + (idx % 2) * 0.8}
              fill="#fef3c7"
              opacity={0.35 + 0.35 * Math.sin(now * 2.2 + idx)}
            />
          ))}

        {/* Multi-puff painterly clouds with sunlit under-rim */}
        {[
          { cx: 180 + drift * 0.14, cy: 170, s: 1.05 },
          { cx: 740 + drift * 0.1, cy: 135, s: 0.9 },
        ].map((cl, idx) => (
          <g key={idx} transform={`translate(${cl.cx} ${cl.cy}) scale(${cl.s})`}>
            <path
              d="M-130 18 C-145 -6 -108 -24 -76 -16 C-62 -44 -14 -50 18 -30 C50 -48 102 -32 112 -6 C144 -2 156 22 128 32 L-118 32 Z"
              fill={isDawn ? "#fef3c7" : "#78350f"}
              opacity={isDawn ? 0.55 : 0.42}
            />
            <path
              d="M-112 28 Q0 36 122 28"
              fill="none"
              stroke={isDawn ? "#fde68a" : "#d97706"}
              strokeWidth={2}
              opacity={0.35}
            />
          </g>
        ))}

        {/* Far jagged craggy mountain massif (organic bezier peaks + sunlit ridges) */}
        <path
          d="M-520 710 C-410 610 -310 530 -210 505 C-130 485 -65 555 20 535 C115 510 175 415 265 425 C345 435 405 535 485 520 C575 505 635 390 735 405 C830 420 885 525 975 500 C1065 475 1135 405 1235 430 C1340 455 1450 535 1580 490 L1580 1240 L-520 1240 Z"
          fill={`url(#ba-mtn-${uid})`}
          opacity={0.72}
        />
        {/* Sunlit ridge highlights on far massif */}
        <path
          d="M190 455 C235 425 275 425 320 460 M665 435 C715 402 755 405 805 450 M1165 445 C1215 422 1255 430 1305 462"
          fill="none"
          stroke={isDawn ? "#fde68a" : "#d97706"}
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.38}
        />
      </g>

      {/* Mid-distant stratified sandstone mesas, boulders & canyon strata */}
      <g transform={layer(0.3)}>
        <path
          d="M-520 790 L-310 655 L-175 655 L-95 725 L65 620 L215 620 L295 715 L440 675 L560 725 L710 610 L875 615 L965 710 L1145 645 L1320 655 L1580 770 L1580 1240 L-520 1240 Z"
          fill={isDawn ? "#78350f" : "#2e160c"}
          opacity={0.84}
        />
        {/* Geological strata & shadow facets on mesas */}
        <path
          d="M-280 685 L-170 685 M85 650 L210 650 M725 642 L865 642 M1160 675 L1300 675"
          stroke={isDawn ? "#b45309" : "#5c2b14"}
          strokeWidth={2.5}
          opacity={0.55}
        />
        <path
          d="M215 620 L295 715 L235 760 L185 685 Z M875 615 L965 710 L895 755 L840 680 Z"
          fill="#140a05"
          opacity={0.45}
        />
        {/* Distant desert ridge watchtower silhouette */}
        <path
          d="M115 620 L115 568 L108 568 L108 556 L120 556 L120 562 L130 562 L130 556 L142 556 L142 568 L135 568 L135 620 Z"
          fill={isDawn ? "#451a03" : "#1a0c06"}
          opacity={0.78}
        />
      </g>

      {/* Mid-distant terrain features per mode */}
      <g transform={layer(0.45)}>
        {mode === "forking-paths" && (
          <g>
            {/* Left descending path of ruin (cracked slate cobblestones, thorns, ember chasm) */}
            <path
              d="M510 865 C355 810 175 740 -260 645 L-260 775 C110 845 280 890 405 925 Z"
              fill="#19131e"
              stroke="#7f1d1d"
              strokeWidth={3}
              opacity={0.96}
            />
            {/* Broken dark slate flagstones & jagged cracks */}
            {[
              [340, 860, 48, 18],
              [240, 825, 52, 20],
              [135, 788, 56, 20],
              [25, 750, 58, 22],
              [-90, 715, 62, 22],
            ].map(([fx, fy, fw, fh], idx) => (
              <rect
                key={idx}
                x={fx}
                y={fy}
                width={fw}
                height={fh}
                rx="3"
                fill="#27272a"
                stroke="#09090b"
                strokeWidth={1.8}
                transform={`rotate(${14 + idx * 1.5} ${fx} ${fy})`}
                opacity={0.85}
              />
            ))}
            {/* Glowing magma/ember fissures & rising ash smoke */}
            <path
              d="M420 862 L355 836 L330 842 M265 808 L195 776 L165 782 M95 748 L20 720 L-15 726"
              fill="none"
              stroke="#ef4444"
              strokeWidth={2.5}
              strokeLinecap="round"
              opacity={0.78}
            />
            {/* Tangled thorny brambles & cracked pillar ruin on the evil road */}
            <path
              d="M150 765 L128 700 L102 680 M128 700 L158 678 M112 722 L88 712 M265 805 L245 748 L222 732 M245 748 L268 730"
              fill="none"
              stroke="#291509"
              strokeWidth={4}
              strokeLinecap="round"
            />
            <path
              d="M-30 700 L-12 638 L16 645 L0 706 Z"
              fill="#3f3f46"
              stroke="#18181b"
              strokeWidth={2}
            />
            {[0, 1, 2].map((i) => (
              <circle
                key={i}
                cx={45 + i * 95}
                cy={715 + i * 28 - ((now * 18 + i * 15) % 45)}
                r={7 + i * 2}
                fill="#52525b"
                opacity={0.32}
              />
            ))}

            {/* Right ascending path of righteousness (carved stone steps, lanterns, palms & dawn) */}
            <path
              d="M555 865 C715 775 885 650 1125 530 L1320 620 L840 940 Z"
              fill="#9a4a09"
              stroke="#fbbf24"
              strokeWidth={3}
              opacity={0.95}
            />
            {/* Carved stone ascent steps showing purposeful effort */}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const sx = 610 + i * 68;
              const sy = 842 - i * 44;
              return (
                <path
                  key={i}
                  d={`M${sx} ${sy} L${sx + 78} ${sy - 14} L${sx + 92} ${sy + 4} L${sx + 14} ${sy + 18} Z`}
                  fill="#d97706"
                  stroke="#fef3c7"
                  strokeWidth={1.6}
                  opacity={0.85}
                />
              );
            })}
            {/* Guiding golden light posts & oasis greenery along the good path */}
            {[
              [690, 775],
              [845, 680],
            ].map(([lx, ly], idx) => (
              <g key={idx} transform={`translate(${lx} ${ly})`}>
                <rect x="-3" y="-44" width="6" height="44" fill="#451a03" />
                <circle
                  cx="0"
                  cy="-48"
                  r="14"
                  fill="#fef08a"
                  opacity={0.35 + 0.2 * Math.sin(now * 3 + idx)}
                />
                <circle cx="0" cy="-48" r="5" fill="#fef9c3" />
              </g>
            ))}
            <DesertVegetation x={770} y={760} scale={0.78} pal={pal} t={now} />
            <GoodPalmTree x={920} y={670} scale={0.76} pal={pal} t={now} />
          </g>
        )}

        {mode === "steep-pass" && (
          <g>
            {/* Towering jagged mountain pass incline with carved stone stairs & summit beacon */}
            <path
              d="M-320 960 L120 770 L410 640 L760 460 L1140 310 L1480 310 L1480 1200 L-320 1200 Z"
              fill="#3b2318"
              stroke="#78350f"
              strokeWidth={3}
            />
            {/* Geological cliff cracks */}
            <path
              d="M460 720 L520 760 L505 815 M790 540 L840 590 L820 650"
              fill="none"
              stroke="#1c0f0a"
              strokeWidth={3}
              opacity={0.7}
            />
            {/* Carved stone ascent stairs climbing Al-Aqabah */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const sx = 360 + i * 74;
              const sy = 845 - i * 54;
              return (
                <path
                  key={i}
                  d={`M${sx} ${sy} L${sx + 68} ${sy - 14} L${sx + 80} ${sy + 4} L${sx + 12} ${sy + 18} Z`}
                  fill="#78350f"
                  stroke="#f59e0b"
                  strokeWidth={1.6}
                  opacity={0.85}
                />
              );
            })}
            {/* Guiding summit beacon light */}
            <circle cx="965" cy="390" r="65" fill="#fef08a" opacity={0.22} />
            <FlameBrazier x={965} y={400} scale={0.75} pal={pal} t={now} />
          </g>
        )}

        {mode === "liberation" && (
          <g>
            {/* Volumetric dawn light shafts pouring through the archway */}
            <path
              d="M350 370 L730 370 L880 900 L200 900 Z"
              fill="#fef08a"
              opacity={0.14}
            />
            {/* Stone courtyard archway opening to golden dawn */}
            <path
              d="M160 880 L160 460 C160 320 340 280 540 280 C740 280 920 320 920 460 L920 880 L790 880 L790 500 C790 390 680 360 540 360 C400 360 290 390 290 500 L290 880 Z"
              fill="#451a03"
              stroke="#291509"
              strokeWidth={4}
            />
            {/* Masonry courses on archway pillars */}
            {[540, 620, 700, 780].map((my, idx) => (
              <g key={idx} stroke="#291509" strokeWidth={2} opacity={0.65}>
                <line x1="160" y1={my} x2="290" y2={my} />
                <line x1="790" y1={my} x2="920" y2={my} />
              </g>
            ))}
            <FlameBrazier x={235} y={880} scale={0.88} pal={pal} t={now} />
            <FlameBrazier x={845} y={880} scale={0.88} pal={pal} t={now} />
          </g>
        )}

        {(mode === "famine-camp" || mode === "dawn-oasis") && (
          <g>
            {mode === "dawn-oasis" && (
              <path
                d="M280 350 L800 350 L960 920 L120 920 Z"
                fill="#fef3c7"
                opacity={0.16}
              />
            )}
            <BedouinTent x={190} y={860} scale={0.9} pal={pal} t={now} />
            <BedouinTent x={890} y={865} scale={0.82} pal={pal} t={now} />
            <DesertVegetation x={370} y={870} scale={0.8} pal={pal} t={now} />
            {mode === "dawn-oasis" && (
              <DesertVegetation x={735} y={872} scale={0.84} pal={pal} t={now} />
            )}
          </g>
        )}
      </g>

      {/* Main textured ground plane & stage masonry */}
      <g transform={layer(1.0)}>
        <path
          d="M-520 855 Q540 828 1600 855 L1600 1350 L-520 1350 Z"
          fill={`url(#ba-ground-${uid})`}
          stroke="#291509"
          strokeWidth={3}
        />
        {/* Textured stone cracks and pebble strata */}
        {[-120, 180, 460, 740, 960].map((sx, idx) => (
          <path
            key={idx}
            d={`M${sx} ${900 + (idx % 2) * 24} Q${sx + 65} ${892 + (idx % 3) * 12} ${sx + 130} ${906 + (idx % 2) * 18}`}
            fill="none"
            stroke="#451a03"
            strokeWidth={2.5}
            opacity={0.45}
          />
        ))}

        {mode === "dusk-sanctuary" && (
          <g>
            <FlameBrazier x={210} y={875} scale={0.92} pal={pal} t={now} />
            <ClayJars x={840} y={885} scale={0.95} pal={pal} t={now} />
            <DesertVegetation x={320} y={872} scale={0.72} pal={pal} t={now} />
            <DesertVegetation x={735} y={874} scale={0.68} pal={pal} t={now} />
            <ellipse cx="145" cy="875" rx="34" ry="14" fill="#3b2318" />
            <ellipse cx="920" cy="878" rx="42" ry="16" fill="#3b2318" />
          </g>
        )}

        {mode === "famine-camp" && (
          <ClayJars x={260} y={890} scale={0.92} pal={pal} t={now} />
        )}

        {mode === "dawn-oasis" && (
          <GoodPalmTree x={880} y={880} scale={0.95} pal={pal} t={now} />
        )}

        {/* Drifting desert dust motes */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const mx = ((i * 210 + now * 38) % 1280) - 100;
          const my = 520 + (i % 3) * 115 + Math.sin(now * 2 + i) * 18;
          return (
            <circle
              key={i}
              cx={mx}
              cy={my}
              r={2.8 + (i % 2)}
              fill="#fde68a"
              opacity={isDawn ? 0.65 : 0.4}
            />
          );
        })}
      </g>
    </g>
  );
};

export const BaladDuskSanctuarySet: SceneSetComponent = (props) => (
  <BaladBaseSet {...props} mode="dusk-sanctuary" />
);
BaladDuskSanctuarySet.hasForeground = true;

export const BaladForkingPathsSet: SceneSetComponent = (props) => (
  <BaladBaseSet {...props} mode="forking-paths" />
);
BaladForkingPathsSet.hasForeground = true;

export const BaladSteepPassSet: SceneSetComponent = (props) => (
  <BaladBaseSet {...props} mode="steep-pass" />
);
BaladSteepPassSet.hasForeground = true;

export const BaladLiberationSet: SceneSetComponent = (props) => (
  <BaladBaseSet {...props} mode="liberation" />
);
BaladLiberationSet.hasForeground = true;

export const BaladFamineCampSet: SceneSetComponent = (props) => (
  <BaladBaseSet {...props} mode="famine-camp" />
);
BaladFamineCampSet.hasForeground = true;

export const BaladDawnOasisSet: SceneSetComponent = (props) => (
  <BaladBaseSet {...props} mode="dawn-oasis" />
);
BaladDawnOasisSet.hasForeground = true;
