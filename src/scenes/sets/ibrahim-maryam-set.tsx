import { random } from "remotion";
import { OliveTree } from "../props/oliveTree";
import { GoodPalmTree } from "../props/goodPalmTree";
import { FlameBrazier } from "../props/flameBrazier";
import { DesertVegetation } from "../props/desertVegetation";
import { BabylonianIdolPlinth } from "../props/IbrahimMaryamProps";
import type { SceneSetComponent, SceneSetProps } from "./types";

type IbrahimMaryamMode = "workshop" | "twilight" | "desert" | "dawn";

const PainterlyCloud = ({
  x,
  y,
  scale = 1,
  fill,
  opacity = 0.25,
}: {
  x: number;
  y: number;
  scale?: number;
  fill: string;
  opacity?: number;
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <ellipse cx={0} cy={8} rx={92} ry={22} fill={fill} opacity={0.55} />
    <ellipse cx={-38} cy={0} rx={52} ry={24} fill={fill} opacity={0.85} />
    <ellipse cx={12} cy={-8} rx={64} ry={28} fill={fill} />
    <ellipse cx={54} cy={2} rx={44} ry={20} fill={fill} opacity={0.9} />
  </g>
);

const IbrahimMaryamBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: IbrahimMaryamMode }) => {
  const drift = (now * 14) % 1800;
  const pulse = 0.78 + 0.22 * Math.sin(now * 2.4);
  const flicker = 0.85 + 0.15 * Math.sin(now * 7.3) * Math.cos(now * 4.1);
  const breeze = Math.sin(now * 1.7) * 5;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          {mode === "workshop" && (
            <>
              {/* Close Babylonian mud-brick archway piers framing the workshop */}
              <path
                d="M-360 -220 L-55 -220 C-95 160 -145 580 -180 1280 L-360 1280 Z"
                fill="#160b07"
                opacity={0.88}
              />
              <path
                d="M1135 -220 L1440 -220 L1440 1280 L1260 1280 C1225 580 1175 160 1135 -220 Z"
                fill="#160b07"
                opacity={0.88}
              />
              {/* Hanging bronze chain & smoky incense wisp */}
              <path
                d={`M120 -200 Q${125 + breeze * 0.6} 40 118 240`}
                fill="none"
                stroke="#29170d"
                strokeWidth={7}
                strokeDasharray="16 8"
                opacity={0.75}
              />
              <path
                d={`M960 -200 Q${955 - breeze * 0.5} 30 962 210`}
                fill="none"
                stroke="#29170d"
                strokeWidth={6}
                strokeDasharray="14 7"
                opacity={0.68}
              />
            </>
          )}

          {mode === "twilight" && (
            <>
              <path
                d="M-360 -220 L-75 -220 C-110 210 -150 620 -180 1280 L-360 1280 Z"
                fill="#0b1220"
                opacity={0.84}
              />
              <DesertVegetation x={1055} y={965} scale={1.18} pal={pal} t={now} />
              <DesertVegetation x={115} y={985} scale={1.05} pal={pal} t={now} />
            </>
          )}

          {mode === "desert" && (
            <>
              <path
                d="M-340 940 Q-160 850 -40 930 L20 1260 L-340 1260 Z"
                fill="#070b14"
                opacity={0.9}
              />
              <path
                d="M1020 945 Q1160 865 1380 935 L1380 1260 L960 1260 Z"
                fill="#070b14"
                opacity={0.9}
              />
              <DesertVegetation x={95} y={980} scale={1.12} pal={pal} t={now} />
            </>
          )}

          {mode === "dawn" && (
            <>
              <OliveTree x={-70} y={965} scale={1.15} pal={pal} t={now} />
              <OliveTree x={1155} y={975} scale={1.12} pal={pal} t={now} />
              {Array.from({ length: 10 }).map((_, i) => {
                const px = ((i * 185 + now * (42 + (i % 3) * 14)) % 1400) - 160;
                const py = 120 + ((i * 110 + now * 28) % 720) + Math.sin(now * 2 + i) * 18;
                return (
                  <ellipse
                    key={i}
                    cx={px}
                    cy={py}
                    rx={6.5}
                    ry={3}
                    transform={`rotate(${(now * 35 + i * 40) % 360} ${px} ${py})`}
                    fill="#fde68a"
                    opacity={0.62}
                  />
                );
              })}
            </>
          )}
        </g>
      </g>
    );
  }

  const skyStops =
    mode === "workshop"
      ? ["#180905", "#4c170a", "#9a3412"]
      : mode === "twilight"
        ? ["#070d1f", "#1e293b", "#475569"]
        : mode === "desert"
          ? ["#030612", "#0f172a", "#1e293b"]
          : ["#0d4a43", "#d97706", "#fef08a"];

  return (
    <g>
      <defs>
        <linearGradient id={`im-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyStops[0]} />
          <stop offset="56%" stopColor={skyStops[1]} />
          <stop offset="100%" stopColor={skyStops[2]} />
        </linearGradient>
        <linearGradient id={`im-noor-${uid}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.55 * pulse} />
          <stop offset="65%" stopColor="#fde047" stopOpacity={0.2 * pulse} />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`im-torch-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fb923c" stopOpacity={0.34 * flicker} />
          <stop offset="55%" stopColor="#ea580c" stopOpacity={0.14 * flicker} />
          <stop offset="100%" stopColor="#7c2d12" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`im-stream-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0f766e" stopOpacity={0.65} />
          <stop offset="50%" stopColor="#fde68a" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#0f766e" stopOpacity={0.65} />
        </linearGradient>
      </defs>

      {/* Plane 1: Sky, stars, moon, sun & multi-puff clouds */}
      <g transform={layer(0.1)}>
        <rect x="-560" y="-280" width="2200" height="1560" fill={`url(#im-sky-${uid})`} />

        {(mode === "twilight" || mode === "desert") && (
          <>
            {Array.from({ length: 34 }).map((_, i) => (
              <circle
                key={i}
                cx={-360 + random(i * 13 + 7) * 1800}
                cy={-180 + random(i * 19 + 3) * 580}
                r={1.1 + random(i * 5) * 2}
                fill="#f8fafc"
                opacity={0.4 + 0.45 * Math.sin(now * 1.8 + i)}
              />
            ))}
            <path
              d="M840 120 A46 46 0 1 0 885 182 A36 36 0 1 1 840 120 Z"
              fill="#e2e8f0"
              opacity={0.86}
            />
            <circle cx={852} cy={148} r={78} fill="#cbd5e1" opacity={0.08} />
          </>
        )}

        {mode === "dawn" && (
          <>
            <circle cx={540} cy={410} r={195} fill="#fef08a" opacity={0.28 * pulse} />
            <circle cx={540} cy={410} r={120} fill="#fef9c3" opacity={0.44 * pulse} />
            <circle cx={540} cy={410} r={74} fill="#ffffff" opacity={0.72} />
          </>
        )}

        {mode !== "workshop" && (
          <>
            <PainterlyCloud
              x={180 + drift * 0.14}
              y={165}
              scale={1.15}
              fill={mode === "dawn" ? "#fef3c7" : "#94a3b8"}
              opacity={mode === "desert" ? 0.12 : 0.28}
            />
            <PainterlyCloud
              x={840 + drift * 0.09}
              y={128}
              scale={0.95}
              fill={mode === "dawn" ? "#fde68a" : "#cbd5e1"}
              opacity={mode === "desert" ? 0.1 : 0.24}
            />
          </>
        )}
      </g>

      {/* Plane 2: Far sculpted mountain massifs, ziggurat & atmospheric rim highlights */}
      <g transform={layer(0.22)}>
        {mode === "workshop" && (
          <>
            {/* Warm amber dusk sky visible only through the far workshop arch */}
            <rect x="-460" y="340" width="2000" height="500" fill="#7c2d12" opacity={0.45} />
            <g transform="translate(540, 590)" opacity={0.62}>
              <rect x={-95} y={-28} width={190} height={46} fill="#451a03" />
              <rect x={-68} y={-62} width={136} height={36} fill="#5c2408" />
              <rect x={-42} y={-92} width={84} height={32} fill="#78350f" />
            </g>
          </>
        )}

        {mode === "twilight" && (
          <>
            <path
              d="M-540 650 L-220 535 L90 605 L440 520 L820 595 L1220 510 L1640 635 L1640 1100 L-540 1100 Z"
              fill="#0f172a"
              opacity={0.86}
            />
            {/* Rim highlight along mountain crests */}
            <path
              d="M-220 535 L90 605 L440 520 L820 595 L1220 510"
              fill="none"
              stroke="#64748b"
              strokeWidth={2.5}
              opacity={0.45}
            />
            {/* Distant stepped Mesopotamian ziggurat with glowing altar brazier */}
            <g transform="translate(800, 560)" opacity={0.82}>
              <rect x={-120} y={-35} width={240} height={58} fill="#1e293b" stroke="#334155" strokeWidth={1.5} />
              <rect x={-86} y={-76} width={172} height={43} fill="#273549" stroke="#334155" strokeWidth={1.5} />
              <rect x={-56} y={-114} width={112} height={39} fill="#334155" />
              <rect x={-28} y={-146} width={56} height={33} fill="#475569" />
              <circle cx={0} cy={-154} r={7} fill="#fb923c" opacity={0.75 * flicker} />
            </g>
          </>
        )}

        {mode === "desert" && (
          <>
            <path
              d="M-540 660 L-240 540 L40 615 L360 525 L720 605 L1080 515 L1580 630 L1580 1100 L-540 1100 Z"
              fill="#0b1324"
              opacity={0.84}
            />
            <path
              d="M-240 540 L40 615 L360 525 L720 605 L1080 515"
              fill="none"
              stroke="#475569"
              strokeWidth={2.2}
              opacity={0.5}
            />
          </>
        )}

        {mode === "dawn" && (
          <>
            <path
              d="M-540 655 Q-220 505 140 600 T740 530 T1380 615 L1620 1100 L-540 1100 Z"
              fill="#3f6212"
              opacity={0.62}
            />
            <path
              d="M-220 555 Q140 595 480 545 T1080 580"
              fill="none"
              stroke="#fde68a"
              strokeWidth={3}
              opacity={0.5}
            />
          </>
        )}
      </g>

      {/* Plane 3: Mid-far architectural walls, colonnades, or oasis ridge */}
      <g transform={layer(0.45)}>
        {mode === "workshop" && (
          <>
            {/* Mud-brick workshop hall wall */}
            <rect x="-480" y="210" width="2040" height="620" fill="#2c140b" opacity={0.96} />
            {/* Exposed cedar ceiling beams */}
            <rect x="-480" y="195" width="2040" height="28" fill="#1c0b05" stroke="#451a03" strokeWidth={2} />
            {[-260, -20, 220, 460, 700, 940, 1180].map((bx, i) => (
              <rect
                key={i}
                x={bx}
                y="180"
                width={38}
                height={42}
                rx={2}
                fill="#3b190c"
                stroke="#140703"
                strokeWidth={2}
              />
            ))}
            {/* Horizontal mud-brick mortar courses */}
            {[290, 360, 430, 500, 570, 640, 710].map((by, i) => (
              <line
                key={i}
                x1="-480"
                y1={by}
                x2="1560"
                y2={by}
                stroke="#1a0a05"
                strokeWidth={1.8}
                opacity={0.55}
              />
            ))}
            {/* Warm torchlight pools on wall behind braziers */}
            <circle cx={335} cy={610} r={190} fill={`url(#im-torch-${uid})`} />
            <circle cx={745} cy={610} r={190} fill={`url(#im-torch-${uid})`} />
            {/* Central arched doorway revealing distant ziggurat */}
            <path
              d="M410 820 L410 470 Q540 340 670 470 L670 820 Z"
              fill="#6b2710"
              stroke="#9a3412"
              strokeWidth={5}
              opacity={0.62}
            />
            {/* Flanking recessed niches with carved idols on display shelves */}
            {[-60, 175, 765, 1000].map((nx, idx) => {
              const idolFill = idx % 2 === 0 ? "#475569" : "#78350f";
              const idolStroke = idx % 2 === 0 ? "#0f172a" : "#27150a";
              return (
                <g key={idx}>
                  <path
                    d={`M${nx} 805 L${nx} 485 L${nx + 130} 485 L${nx + 130} 805 Z`}
                    fill="#180b06"
                    stroke="#5c2408"
                    strokeWidth={3.5}
                    opacity={0.92}
                  />
                  <rect x={nx + 18} y={510} width={94} height={18} fill="#2e160c" opacity={0.8} />
                  {/* Shelf & carved idol inside the niche */}
                  <rect x={nx + 16} y={712} width={98} height={14} fill="#451a03" stroke="#1c0d07" strokeWidth={1.5} />
                  <path
                    d={`M${nx + 42} 712 L${nx + 46} 610 Q${nx + 65} 588 ${nx + 84} 610 L${nx + 88} 712 Z`}
                    fill={idolFill}
                    stroke={idolStroke}
                    strokeWidth={2}
                  />
                  <path
                    d={`M${nx + 48} 608 Q${nx + 38} 592 ${nx + 46} 582 M${nx + 82} 608 Q${nx + 92} 592 ${nx + 84} 582`}
                    fill="none"
                    stroke={idolFill}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                  />
                  <circle cx={nx + 58} cy={618} r={2.2} fill="#0f172a" />
                  <circle cx={nx + 72} cy={618} r={2.2} fill="#0f172a" />
                </g>
              );
            })}
          </>
        )}

        {mode === "twilight" && (
          <>
            {/* Detailed Babylonian mud-brick city gate & battlements */}
            <path
              d="M-380 820 L-380 390 L280 390 L280 820 Z"
              fill="#1e293b"
              stroke="#334155"
              strokeWidth={2.5}
              opacity={0.94}
            />
            {/* Crenellated battlements along top of gate */}
            {[-340, -260, -180, -100, -20, 60, 140, 220].map((mx, i) => (
              <rect
                key={i}
                x={mx}
                y={358}
                width={46}
                height={34}
                fill="#1e293b"
                stroke="#334155"
                strokeWidth={2}
              />
            ))}
            {/* Warm distant torch glow inside gateway */}
            <circle cx={120} cy={640} r={115} fill={`url(#im-torch-${uid})`} />
            <path
              d="M40 820 L40 530 Q120 430 200 530 L200 820 Z"
              fill="#0b1120"
              stroke="#475569"
              strokeWidth={3.5}
            />
            {/* Rolling twilight desert dunes */}
            <path
              d="M250 820 Q520 715 860 770 T1560 735 L1560 920 L250 920 Z"
              fill="#172033"
              opacity={0.85}
            />
            <GoodPalmTree x={920} y={810} scale={0.78} pal={pal} t={now} />
          </>
        )}

        {mode === "desert" && (
          <>
            <path
              d="M-500 735 Q-120 640 260 710 T960 665 T1580 735 L1580 1050 L-500 1050 Z"
              fill="#172033"
              opacity={0.84}
            />
            <path
              d="M-120 672 Q260 710 620 680 T1240 700"
              fill="none"
              stroke="#334155"
              strokeWidth={2}
              opacity={0.5}
            />
            <polygon points="360,-240 680,-240 620,860 420,860" fill={`url(#im-noor-${uid})`} />
            {/* Rising luminous dust motes inside the Noor beam */}
            {Array.from({ length: 10 }).map((_, i) => (
              <circle
                key={i}
                cx={440 + (i % 5) * 38 + Math.sin(now * 1.4 + i) * 10}
                cy={800 - ((now * 26 + i * 74) % 620)}
                r={2.2}
                fill="#fef9c3"
                opacity={0.5 * pulse}
              />
            ))}
          </>
        )}

        {mode === "dawn" && (
          <>
            {/* Terraced fertile oasis hills */}
            <path
              d="M-500 715 Q-140 620 220 690 T940 650 T1580 720 L1580 1060 L-500 1060 Z"
              fill="#166534"
              opacity={0.62}
            />
            <path
              d="M-400 760 Q60 680 480 735 T1360 705 L1580 1060 L-400 1060 Z"
              fill="#14532d"
              opacity={0.72}
            />
            <GoodPalmTree x={160} y={805} scale={0.86} pal={pal} t={now} />
            <OliveTree x={920} y={808} scale={0.9} pal={pal} t={now} />
            <polygon points="320,-240 760,-240 720,860 360,860" fill={`url(#im-noor-${uid})`} />
          </>
        )}
      </g>

      {/* Plane 4: Stage props — idol plinths, braziers, desert scrub, oasis trees */}
      <g transform={layer(0.78)}>
        {mode === "workshop" && (
          <>
            <BabylonianIdolPlinth x={180} y={825} scale={0.92} pal={pal} t={now} seed={11} />
            <BabylonianIdolPlinth x={895} y={825} scale={0.92} pal={pal} t={now} seed={22} />
            <FlameBrazier x={335} y={822} scale={0.84} pal={pal} t={now} />
            <FlameBrazier x={745} y={822} scale={0.84} pal={pal} t={now} />
          </>
        )}
        {mode === "twilight" && (
          <>
            <DesertVegetation x={320} y={825} scale={0.82} pal={pal} t={now} />
            <DesertVegetation x={820} y={828} scale={0.9} pal={pal} t={now} />
          </>
        )}
        {mode === "desert" && (
          <>
            <DesertVegetation x={190} y={832} scale={0.85} pal={pal} t={now} />
            <DesertVegetation x={880} y={832} scale={0.88} pal={pal} t={now} />
          </>
        )}
        {mode === "dawn" && (
          <>
            <OliveTree x={210} y={824} scale={0.88} pal={pal} t={now} />
            <GoodPalmTree x={885} y={822} scale={0.92} pal={pal} t={now} />
          </>
        )}
      </g>

      {/* Plane 5: Bespoke perspective floor converging on vanishing point */}
      <g transform={layer(1)}>
        <rect
          x="-560"
          y="805"
          width="2200"
          height="580"
          fill={
            mode === "workshop"
              ? "#3a2216"
              : mode === "twilight"
                ? "#1e293b"
                : mode === "desert"
                  ? "#172033"
                  : "#78350f"
          }
        />

        {/* Dawn oasis shimmering water stream */}
        {mode === "dawn" && (
          <path
            d="M420 805 Q510 855 470 940 T580 1120 L740 1120 Q610 950 640 870 T560 805 Z"
            fill={`url(#im-stream-${uid})`}
            opacity={0.78}
          />
        )}

        {/* Perspective floor flagstones / sand ridges converging toward (540, 560) */}
        {[-320, -120, 80, 280, 480, 680, 880, 1080, 1280].map((fx, i) => (
          <line
            key={i}
            x1={540 + (fx - 540) * 0.45}
            y1={805}
            x2={fx}
            y2={1320}
            stroke={mode === "dawn" ? "#92400e" : "#0f172a"}
            strokeWidth={2}
            opacity={0.35}
          />
        ))}
        {/* Horizontal stone / sand ripple bands */}
        {[835, 875, 925].map((fy, i) => (
          <line
            key={i}
            x1="-560"
            y1={fy}
            x2="1640"
            y2={fy}
            stroke={mode === "dawn" ? "#92400e" : "#0f172a"}
            strokeWidth={1.6}
            opacity={0.22}
          />
        ))}
        <rect x="-560" y="805" width="2200" height="24" fill="#000000" opacity={0.28} />
      </g>
    </g>
  );
};

export const IbrahimWorkshopSet: SceneSetComponent = (props) => (
  <IbrahimMaryamBaseSet {...props} mode="workshop" />
);
export const IbrahimTwilightRoadSet: SceneSetComponent = (props) => (
  <IbrahimMaryamBaseSet {...props} mode="twilight" />
);
export const IbrahimDesertSanctuarySet: SceneSetComponent = (props) => (
  <IbrahimMaryamBaseSet {...props} mode="desert" />
);
export const IbrahimDawnOasisSet: SceneSetComponent = (props) => (
  <IbrahimMaryamBaseSet {...props} mode="dawn" />
);
