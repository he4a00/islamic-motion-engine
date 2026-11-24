import { interpolateColors, random } from "remotion";
import { GoodPalmTree } from "../props/goodPalmTree";
import { HangingLantern } from "../props/hangingLantern";
import { ClayJars } from "../props/clayJars";
import { DesertVegetation } from "../props/desertVegetation";
import type { SceneSetComponent, SceneSetProps } from "./types";

type NuhMode =
  | "night-day"
  | "plaza-flight"
  | "twilight-rejection"
  | "public-terrace"
  | "secret-doorway"
  | "mercy-dawn";

const CloudPuff = ({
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
    <ellipse cx={0} cy={8} rx={96} ry={22} fill={fill} opacity={0.5} />
    <ellipse cx={-38} cy={0} rx={54} ry={24} fill={fill} opacity={0.85} />
    <ellipse cx={14} cy={-8} rx={68} ry={28} fill={fill} />
    <ellipse cx={58} cy={2} rx={44} ry={20} fill={fill} opacity={0.9} />
  </g>
);

const MudBrickHouse = ({
  x,
  y,
  w,
  h,
  fill,
  shade,
  doorFill = "#1e1b18",
  hasAwning = false,
  warmWindow = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  shade: string;
  doorFill?: string;
  hasAwning?: boolean;
  warmWindow?: boolean;
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Main mud-brick mass & side shadow */}
    <rect x={0} y={-h} width={w} height={h} fill={fill} stroke="#291d18" strokeWidth={1.6} />
    <rect x={w * 0.66} y={-h} width={w * 0.34} height={h} fill={shade} opacity={0.58} />
    {/* Weathered mud-plaster courses & vertical buttress */}
    <rect x={w * 0.08} y={-h + 14} width={10} height={h - 14} fill={shade} opacity={0.35} />
    <line x1={8} y1={-h * 0.45} x2={w * 0.62} y2={-h * 0.45} stroke="#291d18" strokeWidth={1.2} opacity={0.28} />
    <line x1={12} y1={-h * 0.78} x2={w * 0.85} y2={-h * 0.78} stroke="#291d18" strokeWidth={1.2} opacity={0.25} />
    {/* Parapet roofline & protruding cedar roof beams (vigas) */}
    <rect x={-4} y={-h - 10} width={w + 8} height={11} fill={fill} stroke="#291d18" strokeWidth={1.3} />
    {[0.14, 0.32, 0.5, 0.68, 0.86].map((rx, idx) => (
      <circle key={idx} cx={w * rx} cy={-h + 6} r={3.2} fill="#3e2723" stroke="#1c120e" strokeWidth={0.8} />
    ))}
    {/* Recessed upper window (optional warm hearth glow) */}
    <rect x={w * 0.2} y={-h * 0.68} width={w * 0.17} height={w * 0.19} rx={2} fill={doorFill} />
    {warmWindow && (
      <rect x={w * 0.22} y={-h * 0.66} width={w * 0.13} height={w * 0.15} rx={1.5} fill="#f59e0b" opacity={0.42} />
    )}
    {/* Arched mud-brick doorway with threshold shadow */}
    <path
      d={`M${w * 0.36} 0 L${w * 0.36} ${-h * 0.38} Q${w * 0.49} ${-h * 0.49} ${w * 0.62} ${-h * 0.38} L${w * 0.62} 0 Z`}
      fill={doorFill}
    />
    {/* Optional woven reed market awning */}
    {hasAwning && (
      <path
        d={`M${w * 0.12} ${-h * 0.44} L${w * 0.72} ${-h * 0.44} L${w * 0.78} ${-h * 0.33} L${w * 0.06} ${-h * 0.33} Z`}
        fill="#92400e"
        stroke="#451a03"
        strokeWidth={1.2}
        opacity={0.9}
      />
    )}
  </g>
);

const NuhBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
  world,
}: SceneSetProps & { mode: NuhMode }) => {
  const drift = (now * 16) % 1800;
  const pulse = 0.78 + 0.22 * Math.sin(now * 2.2);
  const dustLevel = world?.wind ?? 0.35;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          {mode === "night-day" && (
            <>
              {/* Foreground mud-brick courtyard archways framing viewport edges */}
              <path
                d="M-380 -220 L55 -220 C22 190 -5 590 -35 1280 L-380 1280 Z"
                fill="#140f0c"
                opacity={0.86}
              />
              <path
                d="M1025 -220 L1460 -220 L1460 1280 L1115 1280 C1085 590 1058 190 1025 -220 Z"
                fill="#140f0c"
                opacity={0.86}
              />
              <HangingLantern x={72} y={135} scale={1.1} pal={pal} t={now} />
            </>
          )}
          {mode === "plaza-flight" && (
            <>
              <GoodPalmTree x={25} y={975} scale={1.08} pal={pal} t={now} />
              <ClayJars x={990} y={980} scale={1.2} pal={pal} t={now} />
            </>
          )}
          {mode === "twilight-rejection" && (
            <>
              {/* Close mud-brick colonnade silhouettes */}
              <rect x={-340} y={-220} width={385} height={1500} fill="#1c1410" opacity={0.88} />
              <rect x={1035} y={-220} width={385} height={1500} fill="#1c1410" opacity={0.88} />
              <DesertVegetation x={110} y={985} scale={1.12} pal={pal} t={now} />
            </>
          )}
          {mode === "public-terrace" && (
            <>
              <path
                d="M-360 910 Q-80 855 95 935 L110 1280 L-360 1280 Z"
                fill="#1c1410"
                opacity={0.88}
              />
              <GoodPalmTree x={1035} y={965} scale={1.12} pal={pal} t={now} />
            </>
          )}
          {mode === "secret-doorway" && (
            <>
              <path
                d="M-360 -220 L48 -220 C20 210 -8 610 -35 1280 L-360 1280 Z"
                fill="#0c0a09"
                opacity={0.88}
              />
              <HangingLantern x={975} y={165} scale={1.18} pal={pal} t={now} />
            </>
          )}
          {mode === "mercy-dawn" && (
            <>
              <GoodPalmTree x={32} y={960} scale={1.08} pal={pal} t={now} />
              <GoodPalmTree x={1048} y={965} scale={1.06} pal={pal} t={now} />
              {Array.from({ length: 14 }).map((_, i) => {
                const px = -100 + i * 95 + Math.sin(now * 1.4 + i) * 14;
                const py = -120 + ((now * 280 + i * 95) % 1180);
                return (
                  <line
                    key={i}
                    x1={px}
                    y1={py}
                    x2={px - 6}
                    y2={py + 28}
                    stroke="#bae6fd"
                    strokeWidth={2}
                    strokeLinecap="round"
                    opacity={0.35}
                  />
                );
              })}
            </>
          )}
        </g>
      </g>
    );
  }

  // Continuous alternating day-night cycle for 71:5 (night and day)
  const dayCycle = mode === "night-day" ? 0.5 - 0.5 * Math.cos(now * 1.45) : 0;
  const sunAngle = now * 1.45 - Math.PI * 0.5;
  const moonAngle = sunAngle + Math.PI;
  const sunX = 540 + Math.cos(sunAngle) * 420;
  const sunY = 470 - Math.sin(sunAngle) * 310;
  const moonX = 540 + Math.cos(moonAngle) * 420;
  const moonY = 470 - Math.sin(moonAngle) * 310;

  const skyStops =
    mode === "night-day"
      ? [
          interpolateColors(dayCycle, [0, 0.45, 0.55, 1], ["#05091d", "#1e293b", "#0369a1", "#0284c7"]),
          interpolateColors(dayCycle, [0, 0.45, 0.55, 1], ["#172554", "#334155", "#d97706", "#38bdf8"]),
          interpolateColors(dayCycle, [0, 0.45, 0.55, 1], ["#1e293b", "#7c2d12", "#fbbf24", "#fef3c7"]),
        ]
      : mode === "plaza-flight"
      ? ["#b45309", "#d97706", "#fde68a"]
      : mode === "twilight-rejection"
      ? ["#1e1b2e", "#4c2c3c", "#92400e"]
      : mode === "public-terrace"
      ? ["#9a3412", "#d97706", "#fef3c7"]
      : mode === "secret-doorway"
      ? ["#0f172a", "#1e293b", "#475569"]
      : ["#064e3b", "#059669", "#fde68a"];

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyStops[0]} />
          <stop offset="52%" stopColor={skyStops[1]} />
          <stop offset="100%" stopColor={skyStops[2]} />
        </linearGradient>
        <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mode === "mercy-dawn" ? "#4d382b" : "#5c4033"} />
          <stop offset="55%" stopColor={mode === "mercy-dawn" ? "#3b2c23" : "#3e2723"} />
          <stop offset="100%" stopColor="#1c120e" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor={mode === "mercy-dawn" ? "#fef08a" : "#fbbf24"} stopOpacity={0.32} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Plane 1: Sky & Celestial Bodies */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-280} width={2900} height={1600} fill={`url(#${uid}-sky)`} />
        <ellipse cx={540} cy={380} rx={680} ry={420} fill={`url(#${uid}-glow)`} />

        {(mode === "night-day" || mode === "secret-doorway") &&
          Array.from({ length: 32 }).map((_, i) => (
            <circle
              key={i}
              cx={-600 + random(i * 11 + 3) * 2300}
              cy={-180 + random(i * 17 + 7) * 520}
              r={1.4 + (i % 3)}
              fill="#fef9c3"
              opacity={
                (0.35 + 0.55 * Math.sin(now * 2.1 + i)) *
                (world?.stars ?? 0.9) *
                (mode === "night-day" ? Math.max(0.06, 1 - dayCycle * 1.15) : 1)
              }
            />
          ))}

        {mode === "night-day" && (
          <>
            {/* Detailed animated Moon */}
            <g transform={`translate(${moonX}, ${moonY})`} opacity={Math.max(0.15, 1 - dayCycle * 0.9)}>
              <circle cx={0} cy={0} r={76} fill="#e2e8f0" opacity={0.14} />
              <circle cx={0} cy={0} r={46} fill="#fef3c7" stroke="#fde68a" strokeWidth={2} />
              <circle cx={-12} cy={-10} r={9} fill="#d6d3d1" opacity={0.45} />
              <circle cx={14} cy={12} r={6} fill="#d6d3d1" opacity={0.4} />
              <circle cx={8} cy={-16} r={4.5} fill="#d6d3d1" opacity={0.35} />
            </g>

            {/* Detailed animated Sun with corona & rays */}
            <g transform={`translate(${sunX}, ${sunY})`} opacity={Math.max(0.15, dayCycle)}>
              <circle cx={0} cy={0} r={92} fill="#fbbf24" opacity={0.22 * pulse} />
              <circle cx={0} cy={0} r={62} fill="#f59e0b" opacity={0.35 * pulse} />
              {Array.from({ length: 12 }).map((_, rIdx) => {
                const ang = (rIdx * 30 + now * 22) * (Math.PI / 180);
                return (
                  <line
                    key={rIdx}
                    x1={Math.cos(ang) * 54}
                    y1={Math.sin(ang) * 54}
                    x2={Math.cos(ang) * 78}
                    y2={Math.sin(ang) * 78}
                    stroke="#fef08a"
                    strokeWidth={3}
                    strokeLinecap="round"
                    opacity={0.75}
                  />
                );
              })}
              <circle cx={0} cy={0} r={44} fill="#fef08a" stroke="#f59e0b" strokeWidth={2.5} />
            </g>
          </>
        )}
        {mode === "mercy-dawn" && (
          <circle cx={540} cy={270} r={92} fill="#fef08a" opacity={0.62 * pulse} />
        )}

        <CloudPuff
          x={-180 + drift * 0.35}
          y={190}
          scale={1.1}
          fill={mode === "night-day" ? interpolateColors(dayCycle, [0, 1], ["#94a3b8", "#fef3c7"]) : "#fef3c7"}
          opacity={0.22}
        />
        <CloudPuff
          x={620 - drift * 0.25}
          y={280}
          scale={1.3}
          fill={mode === "night-day" ? interpolateColors(dayCycle, [0, 1], ["#64748b", "#fed7aa"]) : "#fed7aa"}
          opacity={0.2}
        />
        <CloudPuff
          x={260 + drift * 0.18}
          y={135}
          scale={0.88}
          fill={mode === "night-day" ? interpolateColors(dayCycle, [0, 1], ["#94a3b8", "#fef9c3"]) : "#fef3c7"}
          opacity={0.16}
        />
        {/* Subtle atmospheric light shafts */}
        {(mode === "mercy-dawn" || mode === "public-terrace" || (mode === "night-day" && dayCycle > 0.45)) && (
          <g opacity={mode === "night-day" ? (dayCycle - 0.45) * 0.35 : 0.14}>
            <polygon points="480,180 610,180 860,820 340,820" fill="#fef08a" />
            <polygon points="220,220 310,220 460,820 120,820" fill="#fde68a" opacity={0.6} />
          </g>
        )}
      </g>

      {/* Plane 2: Far Antediluvian Plateau, Ridges & Distant Ziggurat */}
      <g transform={layer(0.2)}>
        <path
          d="M-900 720 L-460 540 L-120 620 L260 510 L680 605 L1060 500 L1520 590 L2000 720 L2000 1200 L-900 1200 Z"
          fill={mode === "mercy-dawn" ? "#1e293b" : "#2d1e18"}
          opacity={0.78}
        />
        {/* Rim-lit ridge crest */}
        <path
          d="M-460 540 L-120 620 L260 510 L680 605 L1060 500 L1520 590"
          fill="none"
          stroke={mode === "mercy-dawn" ? "#34d399" : "#d97706"}
          strokeWidth={2}
          opacity={0.28}
        />
        {/* Distant stepped Mesopotamian ziggurat silhouette */}
        <path
          d="M420 610 L420 565 L455 565 L455 525 L495 525 L495 490 L585 490 L585 525 L625 525 L625 565 L660 565 L660 610 Z"
          fill={mode === "mercy-dawn" ? "#1e293b" : "#38231b"}
          opacity={0.85}
        />
        <path
          d="M-900 745 L-310 615 L140 675 L540 585 L940 665 L1460 595 L2000 745 L2000 1200 L-900 1200 Z"
          fill={mode === "mercy-dawn" ? "#283548" : "#3e2723"}
          opacity={0.88}
        />
      </g>

      {/* Plane 3: Mid-Far Mud-Brick Settlement & Palms */}
      <g transform={layer(0.45)}>
        <MudBrickHouse x={-320} y={760} w={155} h={165} fill="#6d4c3d" shade="#4a3228" hasAwning />
        <MudBrickHouse x={-120} y={760} w={135} h={135} fill="#78523f" shade="#52362a" warmWindow={mode === "night-day" || mode === "secret-doorway"} />
        <MudBrickHouse x={120} y={755} w={165} h={185} fill="#5c4033" shade="#3e2723" hasAwning warmWindow={mode === "night-day" || mode === "secret-doorway"} />
        <MudBrickHouse x={760} y={758} w={170} h={175} fill="#6d4c3d" shade="#4a3228" warmWindow={mode === "night-day" || mode === "secret-doorway"} />
        <MudBrickHouse x={980} y={762} w={150} h={145} fill="#78523f" shade="#52362a" hasAwning />
        <MudBrickHouse x={1180} y={760} w={165} h={170} fill="#5c4033" shade="#3e2723" />
        <GoodPalmTree x={355} y={760} scale={0.62} pal={pal} t={now} />
        <GoodPalmTree x={695} y={762} scale={0.58} pal={pal} t={now} />
      </g>

      {/* Plane 4: Bespoke Perspective-Converging Ground Plane */}
      <g transform={layer(0.85)}>
        <rect x={-900} y={745} width={2900} height={660} fill={`url(#${uid}-floor)`} />
        {/* Perspective stone/mud-brick paving lines converging to center horizon */}
        {[-650, -380, -160, 80, 320, 540, 760, 1000, 1260, 1540].map((gx, i) => (
          <line
            key={i}
            x1={540 + (gx - 540) * 0.42}
            y1={745}
            x2={gx}
            y2={1320}
            stroke="#1c120e"
            strokeWidth={2}
            opacity={0.42}
          />
        ))}
        {[785, 845, 925, 1030].map((gy, j) => (
          <line
            key={j}
            x1={-900}
            y1={gy}
            x2={2000}
            y2={gy}
            stroke="#1c120e"
            strokeWidth={1.8}
            opacity={0.35}
          />
        ))}
        {/* Elevated terrace step for public proclamation */}
        {mode === "public-terrace" && (
          <path
            d="M-240 845 L460 845 L510 925 L-280 925 Z"
            fill="#78523f"
            stroke="#291d18"
            strokeWidth={2.5}
          />
        )}
      </g>

      {/* Plane 5: Atmospheric Dust Motes / Particles */}
      <g transform={layer(0.95)} pointerEvents="none">
        {Array.from({ length: 16 }).map((_, i) => {
          const mx = -250 + ((random(i * 7 + 1) * 1650 + now * 24 * (1 + dustLevel)) % 1750);
          const my = 340 + random(i * 13 + 5) * 520 + Math.sin(now * 1.6 + i) * 14;
          return (
            <circle
              key={i}
              cx={mx}
              cy={my}
              r={1.6 + (i % 2)}
              fill={mode === "mercy-dawn" ? "#fef08a" : "#fed7aa"}
              opacity={0.28 + dustLevel * 0.25}
            />
          );
        })}
      </g>
    </g>
  );
};

export const NuhNightDayCallSet: SceneSetComponent = (p) => (
  <NuhBaseSet {...p} mode="night-day" />
);
export const NuhPlazaFlightSet: SceneSetComponent = (p) => (
  <NuhBaseSet {...p} mode="plaza-flight" />
);
export const NuhTwilightRejectionSet: SceneSetComponent = (p) => (
  <NuhBaseSet {...p} mode="twilight-rejection" />
);
export const NuhPublicTerraceSet: SceneSetComponent = (p) => (
  <NuhBaseSet {...p} mode="public-terrace" />
);
export const NuhSecretDoorwaySet: SceneSetComponent = (p) => (
  <NuhBaseSet {...p} mode="secret-doorway" />
);
export const NuhMercyDawnSet: SceneSetComponent = (p) => (
  <NuhBaseSet {...p} mode="mercy-dawn" />
);
