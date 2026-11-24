import React from "react";
import { GoodPalmTree } from "../props/goodPalmTree";
import { HangingLantern } from "../props/hangingLantern";
import { ClayJars } from "../props/clayJars";
import type { SceneSetComponent, SceneSetProps } from "./types";

type DuhaMode =
  | "duha-dawn"
  | "makkah-night-cutaway"
  | "hereafter-horizon"
  | "hijazi-shelter-flashback"
  | "cave-hira-guidance"
  | "hijazi-provision-courtyard"
  | "courtyard-mercy-morning";

/**
 * Multi-pass sculpted Makkan basalt/granite mountain massif with base shadow,
 * sunlit body, rim highlight, and internal geological strata & vertical crevices.
 */
const SculptedMakkanRidge: React.FC<{
  uid: string;
  bodyColor: string;
  shadeColor: string;
  rimColor: string;
  creviceColor: string;
  yBase?: number;
}> = ({ uid, bodyColor, shadeColor, rimColor, creviceColor, yBase = 860 }) => (
  <g>
    {/* Base shadow massif */}
    <path
      d={`M-520 ${yBase} L-360 560 C-290 520 -220 495 -140 535 L-20 430 C60 360 155 340 230 395 L340 485 L490 385 C580 325 680 340 770 420 L920 510 C1020 470 1120 485 1260 555 L1540 ${yBase} Z`}
      fill={shadeColor}
    />
    {/* Sunlit upper ridge faces */}
    <path
      d={`M-360 560 C-290 520 -220 495 -140 535 L-20 430 C60 360 155 340 230 395 L265 565 L95 620 L-60 595 L-210 660 Z`}
      fill={bodyColor}
      opacity={0.92}
    />
    <path
      d={`M490 385 C580 325 680 340 770 420 L920 510 L1040 615 L790 660 L540 590 L425 510 Z`}
      fill={bodyColor}
      opacity={0.88}
    />
    {/* Crisp sunlit rim highlights along crest */}
    <path
      d="M-360 560 C-290 520 -220 495 -140 535 L-20 430 C60 360 155 340 230 395 M490 385 C580 325 680 340 770 420 L920 510"
      fill="none"
      stroke={rimColor}
      strokeWidth={4.5}
      strokeLinecap="round"
      opacity={0.82}
    />
    {/* Internal geological strata & vertical erosion crevices */}
    <g stroke={creviceColor} strokeLinecap="round" fill="none" opacity={0.55}>
      <path d="M125 368 L108 515 L122 610" strokeWidth={3.5} />
      <path d="M178 378 L195 500 L182 590" strokeWidth={2.5} />
      <path d="M-95 520 L-112 630" strokeWidth={2.8} />
      <path d="M620 355 L604 510 L618 620" strokeWidth={3.5} />
      <path d="M715 395 L736 530" strokeWidth={2.4} />
      <path d={`M-240 645 Q80 612 410 648 Q740 680 1120 635`} strokeWidth={2.2} opacity={0.35} />
      <path d={`M-180 710 Q160 685 520 715 Q860 740 1240 700`} strokeWidth={2.2} opacity={0.3} />
    </g>
    {/* Subtle atmospheric base mist */}
    <rect x="-520" y={yBase - 95} width="2060" height="110" fill={`url(#duha-mist-${uid})`} />
  </g>
);

/**
 * Multi-puff painterly cloud cluster with lit top and shaded belly.
 */
const PainterlyCloud: React.FC<{
  x: number;
  y: number;
  scale?: number;
  lit: string;
  belly: string;
}> = ({ x, y, scale = 1, lit, belly }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <ellipse cx="0" cy="14" rx="92" ry="22" fill={belly} opacity={0.55} />
    <circle cx="-48" cy="4" r="34" fill={belly} opacity={0.78} />
    <circle cx="48" cy="6" r="30" fill={belly} opacity={0.78} />
    <circle cx="0" cy="-10" r="46" fill={lit} opacity={0.86} />
    <circle cx="-36" cy="-4" r="30" fill={lit} opacity={0.88} />
    <circle cx="38" cy="-2" r="28" fill={lit} opacity={0.85} />
  </g>
);

const SurahDuhaBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: DuhaMode }) => {
  const isDawn = mode === "duha-dawn";
  const isNight = mode === "makkah-night-cutaway";
  const isHereafter = mode === "hereafter-horizon";
  const isFlashback = mode === "hijazi-shelter-flashback";
  const isCave = mode === "cave-hira-guidance";
  const isProvision = mode === "hijazi-provision-courtyard";
  const isMorning = mode === "courtyard-mercy-morning";

  const cloudDrift = (now * 14) % 1650;
  const motePulse = 0.72 + 0.28 * Math.sin(now * 2.1);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          {/* Framing rock / mud-brick arch silhouettes at edges */}
          {(isDawn || isHereafter || isCave) && (
            <>
              <path
                d="M-380 960 C-230 855 -85 870 75 965 L75 1320 L-380 1320 Z"
                fill={isDawn ? "#451a03" : "#0f172a"}
                opacity={0.92}
              />
              <path
                d="M995 965 C1135 865 1275 860 1460 960 L1460 1320 L995 1320 Z"
                fill={isDawn ? "#451a03" : "#0f172a"}
                opacity={0.92}
              />
            </>
          )}

          {(isNight || isProvision || isMorning || isFlashback) && (
            <>
              {/* Foreground Hijazi mud-brick archway piers */}
              <path
                d="M-340 160 L85 160 C110 290 65 440 15 620 L15 1320 L-340 1320 Z"
                fill={isNight ? "#0d1326" : isFlashback ? "#291408" : "#3b1f0b"}
                opacity={0.9}
              />
              <path
                d="M1420 160 L995 160 C970 290 1015 440 1065 620 L1065 1320 L1420 1320 Z"
                fill={isNight ? "#0d1326" : isFlashback ? "#291408" : "#3b1f0b"}
                opacity={0.9}
              />
            </>
          )}

          {isNight && (
            <HangingLantern x={92} y={325} scale={1.08} pal={pal} t={now} />
          )}

          {(isDawn || isMorning) && (
            <GoodPalmTree x={-95} y={1020} scale={1.18} pal={pal} t={now} />
          )}

          {isMorning && (
            <ClayJars x={990} y={1005} scale={1.05} pal={pal} t={now} />
          )}
        </g>
      </g>
    );
  }

  // Color & time-of-day palette per mode
  const skyTop = isDawn
    ? "#1e3a5f"
    : isNight
      ? "#070b1a"
      : isHereafter
        ? "#062c2b"
        : isFlashback
          ? "#3c1d0c"
          : isCave
            ? "#18121e"
            : isProvision
              ? "#43210b"
              : "#1d4ed8";

  const skyMid = isDawn
    ? "#d97706"
    : isNight
      ? "#111c3d"
      : isHereafter
        ? "#0d5c52"
        : isFlashback
          ? "#92400e"
          : isCave
            ? "#3b2316"
            : isProvision
              ? "#b45309"
              : "#f59e0b";

  const skyBot = isDawn
    ? "#fef3c7"
    : isNight
      ? "#1e2952"
      : isHereafter
        ? "#fde68a"
        : isFlashback
          ? "#f59e0b"
          : isCave
            ? "#d97706"
            : isProvision
              ? "#fde68a"
              : "#fef9c3";

  const ridgeBody = isNight
    ? "#162040"
    : isHereafter
      ? "#11423b"
      : isFlashback
        ? "#7c2d12"
        : isCave
          ? "#451a03"
          : "#854d0e";

  const ridgeShade = isNight
    ? "#0b1126"
    : isHereafter
      ? "#072622"
      : isFlashback
        ? "#431407"
        : "#291205";

  const ridgeRim = isNight
    ? "#60a5fa"
    : isHereafter
      ? "#6ee7b7"
      : "#fde68a";

  const groundTop = isNight
    ? "#172038"
    : isHereafter
      ? "#113b35"
      : isFlashback
        ? "#92400e"
        : isCave
          ? "#3b2114"
          : isProvision
            ? "#b45309"
            : "#d4a359";

  const groundBot = isNight
    ? "#090d1a"
    : isHereafter
      ? "#051916"
      : isFlashback
        ? "#451a03"
        : isCave
          ? "#1a0c05"
          : "#6b3f16";

  return (
    <g>
      <defs>
        <linearGradient id={`duha-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="56%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id={`duha-mist-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyBot} stopOpacity={0} />
          <stop offset="100%" stopColor={skyBot} stopOpacity={0.35} />
        </linearGradient>
        <linearGradient id={`duha-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={groundTop} />
          <stop offset="100%" stopColor={groundBot} />
        </linearGradient>
        <radialGradient id={`duha-sun-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.98} />
          <stop offset="32%" stopColor="#fef08a" stopOpacity={0.78} />
          <stop offset="68%" stopColor="#f59e0b" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`duha-noor-ribbon-${uid}`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="#34d399" stopOpacity={0} />
          <stop offset="35%" stopColor="#6ee7b7" stopOpacity={0.55} />
          <stop offset="65%" stopColor="#fef08a" stopOpacity={0.75} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Plane 1: Sky, Sun / Stars / Noor Ribbons & Painterly Clouds */}
      <g transform={layer(0.12)}>
        <rect x="-520" y="-260" width="2120" height="1220" fill={`url(#duha-sky-${uid})`} />

        {/* Twinkling stars for night & hereafter */}
        {(isNight || isHereafter || isCave) &&
          Array.from({ length: 28 }, (_, i) => {
            const sx = ((i * 197 + 80) % 1480) - 200;
            const sy = ((i * 131 + 40) % 480) - 60;
            const tw = 0.35 + 0.65 * Math.abs(Math.sin(now * (1.2 + (i % 4) * 0.4) + i));
            return (
              <circle
                key={`duha-star-${i}`}
                cx={sx}
                cy={sy}
                r={i % 5 === 0 ? 2.8 : 1.7}
                fill="#fef9c3"
                opacity={tw}
              />
            );
          })}

        {/* Morning Duha Sun cresting Jabal Al-Noor */}
        {(isDawn || isMorning) && (
          <g transform={`translate(${isDawn ? 540 : 760} ${isDawn ? 380 : 280})`}>
            <circle r={270 * motePulse} fill={`url(#duha-sun-${uid})`} />
            <circle r={66} fill="#fffbeb" opacity={0.95} />
            {/* Volumetric god rays */}
            <path
              d="M-24 0 L-290 520 L-110 520 Z M10 0 L190 520 L340 520 Z"
              fill="#fef9c3"
              opacity={0.14 * motePulse}
            />
          </g>
        )}

        {/* Celestial Hereafter Noor Ribbons */}
        {isHereafter && (
          <g opacity={0.85}>
            <path
              d={`M-360 220 Q180 ${80 + Math.sin(now * 0.8) * 28} 640 190 T1460 110`}
              fill="none"
              stroke={`url(#duha-noor-ribbon-${uid})`}
              strokeWidth={54}
              strokeLinecap="round"
            />
            <path
              d={`M-320 330 Q260 ${190 + Math.cos(now * 0.7) * 24} 740 280 T1460 210`}
              fill="none"
              stroke={`url(#duha-noor-ribbon-${uid})`}
              strokeWidth={34}
              strokeLinecap="round"
              opacity={0.75}
            />
          </g>
        )}

        {/* Multi-puff painterly clouds */}
        {!isCave && (
          <>
            <PainterlyCloud
              x={((cloudDrift + 120) % 1650) - 280}
              y={165}
              scale={1.05}
              lit={isNight ? "#334155" : "#fef3c7"}
              belly={isNight ? "#1e293b" : "#d97706"}
            />
            <PainterlyCloud
              x={((cloudDrift * 0.75 + 780) % 1650) - 280}
              y={235}
              scale={0.82}
              lit={isNight ? "#334155" : "#fde68a"}
              belly={isNight ? "#1e293b" : "#b45309"}
            />
          </>
        )}
      </g>

      {/* Plane 2: Far Sculpted Makkan Ridges (Jabal Al-Noor) */}
      <g transform={layer(0.24)}>
        <SculptedMakkanRidge
          uid={uid}
          bodyColor={ridgeBody}
          shadeColor={ridgeShade}
          rimColor={ridgeRim}
          creviceColor={ridgeShade}
        />
      </g>

      {/* Plane 3: Mid-Far Receding Makkan Architecture & Palm Groves */}
      <g transform={layer(0.46)}>
        {!isCave && (
          <g opacity={isNight ? 0.55 : 0.78}>
            {/* Distant mud-brick dwellings receding along horizon */}
            {[
              { hx: 80, hw: 115, hh: 92 },
              { hx: 225, hw: 95, hh: 78 },
              { hx: 760, hw: 105, hh: 85 },
              { hx: 895, hw: 120, hh: 96 },
            ].map((h, idx) => (
              <g key={`duha-house-${idx}`} transform={`translate(${h.hx} ${785 - h.hh})`}>
                <rect
                  x="0"
                  y="0"
                  width={h.hw}
                  height={h.hh}
                  fill={isNight ? "#1e293b" : "#9a5b25"}
                  stroke={ridgeShade}
                  strokeWidth={2}
                />
                <rect x="0" y="0" width={h.hw} height={10} fill={ridgeRim} opacity={0.22} />
                {/* Timber beam ends */}
                <circle cx="14" cy="18" r="3" fill={ridgeShade} />
                <circle cx={h.hw - 14} cy="18" r="3" fill={ridgeShade} />
              </g>
            ))}
            <GoodPalmTree x={370} y={795} scale={0.58} pal={pal} t={now} />
            <GoodPalmTree x={715} y={790} scale={0.54} pal={pal} t={now + 1.4} />
          </g>
        )}
      </g>

      {/* Plane 4: Stage Ground Plane with Perspective Converging Seams & Architectural Cutaways */}
      <g transform={layer(0.88)}>
        <rect x="-520" y="775" width="2120" height="580" fill={`url(#duha-ground-${uid})`} />
        <line
          x1="-520"
          y1="775"
          x2="1600"
          y2="775"
          stroke={ridgeRim}
          strokeWidth={2.4}
          opacity={0.35}
        />

        {/* Perspective converging limestone flagstones */}
        <g stroke={ridgeShade} strokeWidth={1.8} opacity={0.32}>
          {[-260, -80, 120, 340, 540, 740, 960, 1180].map((gx, idx) => (
            <line key={`duha-persp-${idx}`} x1={540 + (gx - 540) * 0.45} y1="775" x2={gx} y2="1280" />
          ))}
          {[815, 865, 930, 1015].map((gy, idx) => (
            <line key={`duha-horiz-${idx}`} x1="-520" y1={gy} x2="1600" y2={gy} />
          ))}
        </g>

        {/* Architectural Cutaway: Hijazi Mud-Brick Courtyard Wall & Arched Window (93:2-3) */}
        {isNight && (
          <g>
            <path
              d="M110 410 L970 410 L970 785 L110 785 Z M470 500 C470 450 610 450 610 500 L610 660 L470 660 Z"
              fill="#1b243f"
              fillRule="evenodd"
              stroke="#0b1126"
              strokeWidth={3}
            />
            {/* Exposed timber ceiling beams */}
            {[180, 340, 540, 740, 900].map((bx, i) => (
              <circle key={`beam-${i}`} cx={bx} cy="428" r="9" fill="#451a03" stroke="#0b1126" strokeWidth={2} />
            ))}
            {/* Roof opening letting down soft celestial light */}
            <path
              d="M450 220 L630 220 L740 820 L340 820 Z"
              fill="#fef9c3"
              opacity={0.08 * motePulse}
            />
          </g>
        )}

        {/* Architectural Cutaway: Cave Hira Stratified Granite Walls & Guidance Shaft (93:7) */}
        {isCave && (
          <g>
            {/* Granite cavern surround */}
            <path
              d="M-420 -120 L1460 -120 L1460 1240 L-420 1240 Z M260 360 C340 240 690 230 820 410 C860 540 845 730 780 805 L240 805 C195 660 205 465 260 360 Z"
              fill="#27160c"
              fillRule="evenodd"
            />
            {/* Stratified granite ledges & fissures */}
            <path
              d="M190 460 Q250 440 295 470 M765 445 Q835 425 890 460 M210 640 Q275 620 310 650"
              fill="none"
              stroke="#78350f"
              strokeWidth={3.2}
              opacity={0.7}
            />
            {/* Divine guidance light shaft piercing cave mouth */}
            <path
              d="M520 265 L780 280 L670 865 L350 865 Z"
              fill="#fef9c3"
              opacity={0.26 * motePulse}
            />
          </g>
        )}
      </g>
    </g>
  );
};

export const DuhaDawnSet: SceneSetComponent = (p) => (
  <SurahDuhaBaseSet {...p} mode="duha-dawn" />
);
export const DuhaNightCutawaySet: SceneSetComponent = (p) => (
  <SurahDuhaBaseSet {...p} mode="makkah-night-cutaway" />
);
export const DuhaHereafterSet: SceneSetComponent = (p) => (
  <SurahDuhaBaseSet {...p} mode="hereafter-horizon" />
);
export const DuhaShelterFlashbackSet: SceneSetComponent = (p) => (
  <SurahDuhaBaseSet {...p} mode="hijazi-shelter-flashback" />
);
export const DuhaCaveGuidanceSet: SceneSetComponent = (p) => (
  <SurahDuhaBaseSet {...p} mode="cave-hira-guidance" />
);
export const DuhaProvisionCourtyardSet: SceneSetComponent = (p) => (
  <SurahDuhaBaseSet {...p} mode="hijazi-provision-courtyard" />
);
export const DuhaCourtyardMorningSet: SceneSetComponent = (p) => (
  <SurahDuhaBaseSet {...p} mode="courtyard-mercy-morning" />
);
