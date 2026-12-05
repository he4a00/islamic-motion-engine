import React, { useId } from "react";
import {
  AbsoluteFill,
  Easing,
  interpolateColors,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { beatIndexAt, type Beat, type BubbleTone, type WorldState } from "../engine/beats";
import type { VideoData } from "../engine/data";
import {
  DEFAULT_VIDEO_FORMAT,
  getFormatMetrics,
  inferBiome,
  type FormatMetrics,
  type VideoFormat,
} from "../engine/format";
import type { FramingKind, LightConfig, StoryDirection } from "../engine/story";
import { useVisualStyle } from "../engine/styles";
import { clamp01, HORIZON } from "../engine/theme";
import {
  Birds,
  DustSwirl,
  Leaves,
  Lightning,
  Pollen,
  Rain,
  Sandstorm,
  SkyEvent,
  Stars,
  SunRays,
  WindStreaks,
} from "./effects";
import {
  AtmosphereBackdrop,
  AtmosphereForeground,
  LightRigProvider,
  WeatherOverlay,
  blendResolvedLight,
  resolveLight,
} from "./kit";
import { River, Sun } from "./motifs";
import { sceneSetFor } from "./sets";
import { PROP_COMPONENTS } from "./props";
import type { Palette } from "./palette";
import { Puppet } from "./puppet";
import { HellfireThoughtBubble } from "./props/HellfireThoughtBubble";
import { mulberry32 } from "./random";
import { Bubble } from "../ui/Bubble";
import { PaperTexture } from "../ui/PaperTexture";

const BASE = 900;

const BUBBLE_Y: Record<BubbleTone, number> = {
  boast: 700,
  denial: 690,
  rebuke: 680,
  sad: 660,
  faith: 690,
  divine: 195,
  calm: 685,
  warning: 680,
};

const pebbleRand = mulberry32(31);
const PEBBLES = Array.from({ length: 24 }, () => ({
  x: pebbleRand() * 1080,
  y: 842 + pebbleRand() * 118,
  rx: 2 + pebbleRand() * 4.5,
  ry: 1 + pebbleRand() * 2,
  o: 0.1 + pebbleRand() * 0.14,
}));
const TUFTS = Array.from({ length: 18 }, () => ({
  x: pebbleRand() * 1080,
  y: 838 + pebbleRand() * 112,
  h: 8 + pebbleRand() * 15,
  lean: (pebbleRand() - 0.5) * 9,
  phase: pebbleRand() * Math.PI * 2,
}));

const BismillahIllumination: React.FC<{
  now: number;
  progress: number;
  x: number;
  y: number;
  uid: string;
}> = ({ now, progress, x, y, uid }) => {
  const envelope = Math.sin(clamp01(progress) * Math.PI);
  if (envelope <= 0.01) return null;
  const pulse = 1 + Math.sin(now * 8) * 0.08;
  const rayAngle = (now * 22) % 360;

  return (
    <g style={{ pointerEvents: "none" }}>
      <defs>
        <radialGradient id={`bismillah-bloom-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.98 * envelope} />
          <stop offset="20%" stopColor="#fef08a" stopOpacity={0.9 * envelope} />
          <stop offset="48%" stopColor="#fbbf24" stopOpacity={0.65 * envelope} />
          <stop offset="75%" stopColor="#d97706" stopOpacity={0.3 * envelope} />
          <stop offset="100%" stopColor="#92400e" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`bismillah-pillar-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.6 * envelope} />
          <stop offset="40%" stopColor="#fde047" stopOpacity={0.35 * envelope} />
          <stop offset="85%" stopColor="#fbbf24" stopOpacity={0.15 * envelope} />
          <stop offset="100%" stopColor="#b45309" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Atmospheric celestial golden wash over Sabaean palace hall */}
      <rect
        x="0"
        y="0"
        width="1080"
        height="1080"
        fill="#fef08a"
        opacity={0.16 * envelope}
      />

      {/* Descending Heavenly Pillar of Divine Light onto the Noble Letter */}
      <polygon
        points={`380,0 720,0 ${x + 95},${y} ${x - 95},${y}`}
        fill={`url(#bismillah-pillar-${uid})`}
      />

      {/* Radiant celestial bloom centered on Solomon's scroll in Bilqis's hands */}
      <g transform={`translate(${x}, ${y})`}>
        {/* Deep outer celestial halo */}
        <circle cx="0" cy="0" r={320 * pulse} fill={`url(#bismillah-bloom-${uid})`} opacity={0.45} />
        {/* Mid-range golden aura */}
        <circle cx="0" cy="0" r={190 * pulse} fill={`url(#bismillah-bloom-${uid})`} opacity={0.8} />
        {/* Core brilliant radiance */}
        <circle cx="0" cy="0" r={95 * pulse} fill={`url(#bismillah-bloom-${uid})`} />
        {/* Pure white divine center at the seal of Solomon */}
        <circle cx="0" cy="0" r={28 * pulse} fill="#ffffff" opacity={0.95 * envelope} />

        {/* Concentric luminous light halos around the scroll */}
        <g opacity={0.75 * envelope}>
          <circle
            cx={0}
            cy={0}
            r={62 * pulse}
            fill="none"
            stroke="#fef08a"
            strokeWidth={2.2}
            strokeDasharray="6 4"
          />
          <circle
            cx={0}
            cy={0}
            r={82 * pulse}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={1.6}
            strokeDasharray="4 6"
          />
        </g>

        {/* 24 Rotating Sacred Beams of Light radiating outward */}
        {Array.from({ length: 24 }).map((_, rayIdx) => {
          const ang = ((rayIdx * 15 + rayAngle) * Math.PI) / 180;
          const isMajor = rayIdx % 3 === 0;
          const isMid = rayIdx % 3 === 1;
          const rLen = (140 + (isMajor ? 160 : isMid ? 85 : 35)) * pulse;
          return (
            <line
              key={`bismillah-ray-${rayIdx}`}
              x1={Math.cos(ang) * 18}
              y1={Math.sin(ang) * 18}
              x2={Math.cos(ang) * rLen}
              y2={Math.sin(ang) * rLen}
              stroke={isMajor ? "#ffffff" : isMid ? "#fef08a" : "#fbbf24"}
              strokeWidth={isMajor ? 3.6 : isMid ? 2.2 : 1.4}
              strokeLinecap="round"
              opacity={(isMajor ? 0.9 : isMid ? 0.65 : 0.4) * envelope}
            />
          );
        })}

        {/* Ascending Golden Light Sparkles & Sacred Stars */}
        {Array.from({ length: 26 }).map((_, spIdx) => {
          const seed = spIdx * 17.7;
          const sx = Math.sin(seed + now * 2.8) * (55 + (spIdx * 7.5));
          const sy = -((((now * 85 + spIdx * 28) % 280)) - 30);
          const sR = 2.4 + (spIdx % 3.2);
          const sO = Math.sin(clamp01(-sy / 280) * Math.PI) * 0.92 * envelope;
          return (
            <g key={`bismillah-sparkle-${spIdx}`} transform={`translate(${sx}, ${sy})`} opacity={Math.max(0, sO)}>
              <circle
                cx={0}
                cy={0}
                r={sR}
                fill="#ffffff"
                stroke="#fbbf24"
                strokeWidth={1}
              />
              {spIdx % 2 === 0 && (
                <path
                  d={`M 0 ${-sR * 2.2} L 0 ${sR * 2.2} M ${-sR * 2.2} 0 L ${sR * 2.2} 0`}
                  stroke="#fef08a"
                  strokeWidth={1.2}
                />
              )}
            </g>
          );
        })}
      </g>
    </g>
  );
};

const NUM_KEYS = [
  "trees",
  "walls",
  "garden",
  "grapes",
  "palms",
  "crops",
  "river",
  "wealth",
  "crowd",
  "clock",
  "glow",
  "shadow",
  "birds",
  "wind",
  "fire",
  "rain",
  "lightning",
  "creation",
  "ruin",
  "stars",
  "rise",
  "set",
  "waves",
  "sandstorm",
] as const;

const mix = (a: number, b: number, f: number): number => a + (b - a) * f;

const blendWorld = (a: WorldState, b: WorldState, f: number): WorldState => {
  const out = { ...b } as unknown as Record<string, unknown>;
  for (const key of NUM_KEYS) {
    out[key] = mix(a[key], b[key], f);
  }
  return out as unknown as WorldState;
};

const PALETTE_KEYS = [
  "paper",
  "paperDeep",
  "ink",
  "inkSoft",
  "skyTop",
  "skyBottom",
  "sun",
  "sunGlow",
  "hillFar",
  "hillNear",
  "ground",
  "groundDeep",
  "teal",
  "tealLight",
  "olive",
  "oliveLight",
  "saffron",
  "saffronLight",
  "terracotta",
  "wood",
  "grape",
  "grapeLight",
  "date",
  "water",
  "waterDeep",
  "skin",
  "skinDeep",
  "cream",
] as const;

const blendPalette = (a: Palette, b: Palette, f: number): Palette => {
  const out = {} as Record<string, string>;
  for (const key of PALETTE_KEYS) {
    out[key] = interpolateColors(f, [0, 1], [a[key], b[key]]);
  }
  return out as unknown as Palette;
};

const Hills: React.FC<{ pal: Palette }> = ({ pal }) => (
  <path
    d="M-40 820 C 150 766 280 812 440 786 C 610 758 720 804 880 776 C 980 758 1040 784 1120 774 L1120 900 L-40 900 Z"
    fill={pal.hillNear}
    stroke={pal.ink}
    strokeWidth={2.4}
    strokeLinejoin="round"
  />
);

const Ground: React.FC<{ pal: Palette }> = ({ pal }) => (
  <g>
    <path
      d="M-60 825 C 300 810 780 810 1140 825 L1140 1500 L-60 1500 Z"
      fill={pal.ground}
    />
    <path
      d="M-60 920 C 300 906 760 908 1140 922 L1140 1500 L-60 1500 Z"
      fill={pal.groundDeep}
      opacity="0.4"
    />
    <path
      d="M-60 825 C 300 810 780 810 1140 825"
      fill="none"
      stroke={pal.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    {PEBBLES.map((pebble, index) => (
      <ellipse
        key={index}
        cx={pebble.x}
        cy={pebble.y}
        rx={pebble.rx}
        ry={pebble.ry}
        fill={pal.ink}
        opacity={pebble.o}
      />
    ))}
    {TUFTS.map((tuft, index) => (
      <g key={index} opacity={0.45}>
        <path
          d={`M ${tuft.x} ${tuft.y} C ${tuft.x + tuft.lean * 0.3} ${tuft.y - tuft.h * 0.5}, ${tuft.x + tuft.lean * 0.7} ${tuft.y - tuft.h * 0.8}, ${tuft.x + tuft.lean + Math.sin(tuft.phase) * 1.5} ${tuft.y - tuft.h}`}
          fill="none"
          stroke={pal.ink}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
        <path
          d={`M ${tuft.x + 2} ${tuft.y} C ${tuft.x + 4} ${tuft.y - tuft.h * 0.4}, ${tuft.x + 6} ${tuft.y - tuft.h * 0.65}, ${tuft.x + 8} ${tuft.y - tuft.h * 0.8}`}
          fill="none"
          stroke={pal.ink}
          strokeWidth={1.4}
          strokeLinecap="round"
        />
      </g>
    ))}
  </g>
);


type Props = {
  beats: Beat[];
  data: VideoData;
  direction: StoryDirection;
  cardPalette?: Palette;
  format?: VideoFormat;
  metrics?: FormatMetrics;
  lightOverride?: LightConfig;
};

export const Stage: React.FC<Props> = ({
  beats,
  data,
  direction,
  cardPalette,
  format,
  metrics,
  lightOverride,
}) => {
  const style = useVisualStyle();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uid = useId().replace(/:/g, "");
  const activeFormat = format ?? direction.format ?? DEFAULT_VIDEO_FORMAT;
  const activeMetrics =
    metrics ?? getFormatMetrics(activeFormat, direction.layout);
  const isVertical = activeFormat === "vertical";
  const isLandscape = activeFormat === "landscape";
  const isSquare = activeFormat === "square";

  const ms = data.audio.chapterStartMs + (frame / fps) * 1000;
  const index = beatIndexAt(beats, ms);
  if (beats.length === 0 || index < 0) {
    const fallbackPal = cardPalette ?? style.palettes.dawn;
    return (
      <AbsoluteFill
        style={{ background: style.chrome.cardFadeColor(fallbackPal) }}
      />
    );
  }
  const beat = beats[index];
  const prev = beats[Math.max(0, index - 1)];
  const t = clamp01((ms - beat.startMs) / 900);
  const eased = Easing.out(Easing.cubic)(t);

  const world = blendWorld(prev.world, beat.world, eased);
  for (const track of beat.tracks) {
    const p = clamp01(
      (ms - track.fromMs) / Math.max(1, track.toMs - track.fromMs),
    );
    const baseVal =
      (world as unknown as Record<string, number>)[track.key] ?? 0;
    const startVal = track.fromValue ?? baseVal;
    (world as unknown as Record<string, number>)[track.key] =
      startVal + (track.value - startVal) * Easing.out(Easing.quad)(p);
  }

  const pal = {
    ...blendPalette(
      style.palettes[prev.world.mood] ?? style.palettes.dawn,
      style.palettes[beat.world.mood] ?? style.palettes.dawn,
      eased,
    ),
    ...direction.palette,
  } as Palette;

  const prevLight = resolveLight({
    override: lightOverride,
    beatLight: prev.light,
    directionLight: direction.light,
    scene: prev.scene,
    backdrop: prev.backdrop,
    mood: prev.world.mood,
    world: prev.world,
    style,
    pal: style.palettes[prev.world.mood] ?? style.palettes.dawn,
  });
  const curLight = resolveLight({
    override: lightOverride,
    beatLight: beat.light,
    directionLight: direction.light,
    scene: beat.scene,
    backdrop: beat.backdrop,
    mood: beat.world.mood,
    world: beat.world,
    style,
    pal: style.palettes[beat.world.mood] ?? style.palettes.dawn,
  });
  const resolvedLight = blendResolvedLight(prevLight, curLight, eased);

  const now = (ms - data.audio.chapterStartMs) / 1000;
  const beatDuration = Math.max(1, beat.endMs - beat.startMs);
  const beatProg = clamp01((ms - beat.startMs) / beatDuration);
  const camMode = beat.cam.mode ?? "drift";

  // Camera Easing for smooth keyframed transitions
  const applyCameraEasing = (prog: number, easing?: string): number => {
    if (easing === "easeIn") return prog * prog * prog;
    if (easing === "easeOut") return 1 - Math.pow(1 - prog, 3);
    if (easing === "easeInOut" || easing === "cubicBezier") {
      return prog < 0.5 ? 4 * prog * prog * prog : 1 - Math.pow(-2 * prog + 2, 3) / 2;
    }
    return prog; // linear
  };

  const camEaseProg = applyCameraEasing(beatProg, beat.cam.easing ?? "easeInOut");

  // Dynamic Camera Modes:
  // - "pushIn": Slow reverent push-in (+6% zoom over the beat duration)
  // - "pullOut": Slow expansive pull-out (-6% zoom)
  // - "panLeft": Slow majestic drift left (-35px)
  // - "panRight": Slow majestic drift right (+35px)
  // - "drift": Default subtle breathing calm
  const modeZoom =
    camMode === "pushIn"
      ? camEaseProg * 0.06
      : camMode === "pullOut"
      ? -camEaseProg * 0.06
      : 0;

  const modePanX =
    camMode === "panLeft"
      ? -camEaseProg * 35
      : camMode === "panRight" || camMode === "pan"
      ? camEaseProg * 35
      : 0;

  // Keyframed camera zoom, position & roll override (if specified)
  const kfs = beat.cam.keyframes;
  let kfZoom: number | undefined;
  let kfX: number | undefined;
  let kfY: number | undefined;
  let kfRoll: number | undefined;
  let kfShake: number | undefined;
  if (kfs && kfs.length >= 2) {
    const sorted = [...kfs].sort((a, b) => (a.at ?? 0) - (b.at ?? 0));
    let k0 = sorted[0];
    let k1 = sorted[sorted.length - 1];
    for (let ki = 0; ki < sorted.length - 1; ki++) {
      const a0 = sorted[ki].at ?? ki / (sorted.length - 1);
      const a1 = sorted[ki + 1].at ?? (ki + 1) / (sorted.length - 1);
      if (camEaseProg >= a0 && camEaseProg <= a1) {
        k0 = sorted[ki];
        k1 = sorted[ki + 1];
        const localP = clamp01((camEaseProg - a0) / Math.max(0.0001, a1 - a0));
        if (k0.zoom !== undefined && k1.zoom !== undefined) kfZoom = mix(k0.zoom, k1.zoom, localP);
        if (k0.x !== undefined && k1.x !== undefined) kfX = mix(k0.x, k1.x, localP);
        if (k0.y !== undefined && k1.y !== undefined) kfY = mix(k0.y, k1.y, localP);
        if (k0.roll !== undefined && k1.roll !== undefined) kfRoll = mix(k0.roll, k1.roll, localP);
        if (k0.shake !== undefined && k1.shake !== undefined) kfShake = mix(k0.shake, k1.shake, localP);
        break;
      }
    }
  }

  const baseZoom =
    kfZoom ??
    (beat.cam.start?.zoom !== undefined && beat.cam.end?.zoom !== undefined
      ? mix(beat.cam.start.zoom, beat.cam.end.zoom, camEaseProg)
      : mix(prev.cam.zoom, beat.cam.zoom, eased) + modeZoom);

  const baseX =
    kfX ??
    (beat.cam.start?.x !== undefined && beat.cam.end?.x !== undefined
      ? mix(beat.cam.start.x, beat.cam.end.x, camEaseProg)
      : mix(prev.cam.x, beat.cam.x, eased) + modePanX);

  const baseY =
    kfY ??
    (beat.cam.start?.y !== undefined && beat.cam.end?.y !== undefined
      ? mix(beat.cam.start.y, beat.cam.end.y, camEaseProg)
      : mix(prev.cam.y, beat.cam.y, eased));

  const baseRoll =
    kfRoll ??
    (beat.cam.start?.roll !== undefined && beat.cam.end?.roll !== undefined
      ? mix(beat.cam.start.roll, beat.cam.end.roll, camEaseProg)
      : mix(prev.cam.roll ?? 0, beat.cam.roll ?? 0, eased));

  // Focal Tracking: keeps focusX, focusY locked smoothly to baseZoom without mid-beat drift
  const prevTargetX =
    prev.cam.focusX !== undefined ? (540 - prev.cam.focusX) * baseZoom : 0;
  const prevTargetY =
    prev.cam.focusY !== undefined ? (HORIZON - prev.cam.focusY) * baseZoom : 0;

  const curTargetX =
    beat.cam.focusX !== undefined ? (540 - beat.cam.focusX) * baseZoom : 0;
  const curTargetY =
    beat.cam.focusY !== undefined ? (HORIZON - beat.cam.focusY) * baseZoom : 0;

  const focusOffsetX = mix(prevTargetX, curTargetX, eased);
  const focusOffsetY = mix(prevTargetY, curTargetY, eased);

  // Seismic / Impact Camera Shake (for earthquakes, thunder, divine signs)
  const shakeIntensity =
    kfShake ??
    beat.cam.shake ??
    (beat.cam.start?.shake !== undefined && beat.cam.end?.shake !== undefined
      ? mix(beat.cam.start.shake, beat.cam.end.shake, camEaseProg)
      : 0);
  const shakeDecay = Math.max(0, 1 - (ms - beat.startMs) / 1400);
  const shakeX =
    shakeIntensity > 0
      ? Math.sin(now * 52) * 16 * shakeIntensity * shakeDecay
      : 0;
  const shakeY =
    shakeIntensity > 0
      ? Math.cos(now * 48) * 14 * shakeIntensity * shakeDecay
      : 0;

  // Gentle, reverent documentary drift (disabled when camMode === "static")
  const driftAmt = camMode === "static" ? 0 : 1;
  const handheldX =
    (Math.sin(now * 3.1) * 1.2 + Math.sin(now * 7.7) * 0.6) * driftAmt;
  const handheldY =
    (Math.cos(now * 2.7) * 1.0 + Math.sin(now * 6.3) * 0.5) * driftAmt;
  const subtleDriftX = Math.sin(now * 0.45) * 8 * driftAmt;
  const subtleDriftY = Math.sin(now * 0.38) * 5 * driftAmt;
  const subtleDriftZoom = 1 + Math.sin(now * 0.35) * 0.005 * driftAmt;

  const cam = {
    zoom: baseZoom * 1.06 * subtleDriftZoom,
    x: baseX + focusOffsetX + subtleDriftX + handheldX + shakeX,
    y: baseY + focusOffsetY + subtleDriftY + handheldY + shakeY,
    roll: baseRoll,
  };

  const dofBlur =
    (beat.cam.dof ?? 0) > 0 && cam.zoom > 1.25
      ? Math.min(5, (cam.zoom - 1.25) * 3.5 * (beat.cam.dof ?? 0))
      : 0;
  const explicitFgBlur = beat.fgBlur ?? direction.fgBlur ?? 0;
  const fgBlur = Math.max(
    explicitFgBlur,
    cam.zoom > 1.32 ? Math.min(3.5, (cam.zoom - 1.32) * 2.8) : 0,
  );
  const perspTiltY = Math.max(-1.6, Math.min(1.6, cam.x * 0.008));
  const perspTiltX = Math.max(-1.2, Math.min(1.2, -cam.y * 0.008));

  const layer = (depth: number): string => {
    const zoom = 1 + (cam.zoom - 1) * depth;
    const rollStr = Math.abs(cam.roll) > 0.01 ? ` rotate(${cam.roll * Math.min(1, depth + 0.25)})` : "";
    return `translate(${540 + cam.x * depth} ${HORIZON + cam.y * depth})${rollStr} scale(${zoom}) translate(-540 -${HORIZON})`;
  };

  const travelEase = Easing.inOut(Easing.quad)(
    clamp01((ms - beat.startMs) / Math.max(1, beatDuration)),
  );

  const blended = (id: string) => {
    const current = beat.actors[id];
    if (!current) return null;
    const before = prev.actors[id] ?? current;
    const dx = current.x - before.x;
    const dy = (current.y ?? BASE) - (before.y ?? BASE);
    const dist = Math.hypot(dx, dy);
    const isTraveling =
      dist > 28 && current.visible > 0 && before.visible > 0;
    const f = current.pose === "walk" || isTraveling ? travelEase : eased;
    const activeWalk =
      current.pose === "walk" ||
      (isTraveling && f > 0.03 && f < 0.96)
        ? 1
        : 0;
    const beforeFlip = before.flip ? -1 : 1;
    const curFlip = current.flip ? -1 : 1;
    let turnScaleX: number | undefined;
    if (beforeFlip !== curFlip) {
      const turnEase = Easing.inOut(Easing.cubic)(clamp01(framesSinceBeatStart / 10));
      const rawTurn = mix(beforeFlip, curFlip, turnEase);
      turnScaleX = Math.abs(rawTurn) < 0.08 ? (rawTurn >= 0 ? 0.08 : -0.08) : rawTurn;
    }
    return {
      x: mix(before.x, current.x, f),
      y: mix(before.y ?? BASE, current.y ?? BASE, f),
      scale: mix(before.scale, current.scale, f),
      visible: mix(before.visible, current.visible, eased),
      turnScaleX,
      pose: current.pose,
      prevPose: before.pose,
      talking: current.talking,
      chestGlow: mix(before.chestGlow ?? 0, current.chestGlow ?? 0, eased),
      kneel: mix(before.kneel ?? 0, current.kneel ?? 0, eased),
      walk: activeWalk,
      floating: current.floating ?? before.floating,
      prop: current.prop ?? before.prop,
      isPharaoh: current.isPharaoh ?? before.isPharaoh,
      isNimrod: current.isNimrod ?? before.isNimrod,
      isBilqis: current.isBilqis ?? before.isBilqis,
      isHoopoe: current.isHoopoe ?? before.isHoopoe,
      isJibreel: current.isJibreel ?? before.isJibreel,
      isProphetMuhammad: current.isProphetMuhammad ?? before.isProphetMuhammad,
      fullBodyLight: current.fullBodyLight ?? before.fullBodyLight,
      isJinn: current.isJinn ?? before.isJinn,
      noRug: current.noRug ?? before.noRug,
      archetype: current.archetype ?? before.archetype,
      wardrobe: current.wardrobe ?? before.wardrobe,
      accent: current.accent ?? before.accent,
      turban: current.turban ?? before.turban,
      facialHair: current.facialHair ?? before.facialHair,
      beardColor: current.beardColor ?? before.beardColor,
      motion: current.motion ?? before.motion,
    };
  };

  const hashActorId = (id: string): number => {
    let h = 2166136261;
    for (let i = 0; i < id.length; i++) {
      h = Math.imul(h ^ id.charCodeAt(i), 16777619);
    }
    return (h >>> 0) + 1;
  };

  const framesSinceBeatStart = Math.max(0, ((ms - beat.startMs) / 1000) * fps);
  const actorEntries = [...direction.actors]
    .map((actor, index) => ({
      actor,
      index,
      state: blended(actor.id),
    }))
    .filter(
      (
        item,
      ): item is {
        actor: (typeof direction.actors)[number];
        index: number;
        state: NonNullable<ReturnType<typeof blended>>;
      } => Boolean(item.state),
    )
    .sort((a, b) => a.state.y - b.state.y || a.state.scale - b.state.scale);

  const visibleEntries = actorEntries.filter((item) => item.state.visible > 0.05);
  const activeDialogueBubble =
    visibleEntries.length >= 2
      ? beat.bubbles.find(
          (b) =>
            b.speaker !== "narrator" &&
            ms >= b.startMs &&
            ms <= b.endMs &&
            visibleEntries.some((item) => item.actor.id === b.actor),
        )
      : undefined;
  const fallbackTalkingEntry =
    visibleEntries.length >= 2 && !activeDialogueBubble && !beat.bubble
      ? (() => {
          const talkers = visibleEntries.filter((item) => item.state.talking > 0.5);
          return talkers.length === 1 ? talkers[0] : undefined;
        })()
      : undefined;
  const activeSpeakerId =
    visibleEntries.length >= 2
      ? activeDialogueBubble?.actor ??
        (beat.bubble && visibleEntries.some((item) => item.actor.id === beat.bubble!.actor)
          ? beat.bubble.actor
          : fallbackTalkingEntry?.actor.id)
      : undefined;
  const activeSpeakerEntry = activeSpeakerId
    ? visibleEntries.find((item) => item.actor.id === activeSpeakerId)
    : undefined;
  const speakerWindowStartMs = activeDialogueBubble?.startMs ?? beat.startMs;
  const speakerWindowEndMs = activeDialogueBubble?.endMs ?? beat.endMs;
  const speechElapsedFrames = Math.max(0, ((ms - speakerWindowStartMs) / 1000) * fps);
  const speechRemainingFrames = Math.max(0, ((speakerWindowEndMs - ms) / 1000) * fps);
  const turnEase = Easing.inOut(Easing.cubic);
  const beatHeadTurnWeight =
    activeSpeakerEntry
      ? turnEase(clamp01(speechElapsedFrames / 12)) *
        turnEase(clamp01(speechRemainingFrames / 12))
      : 0;

  const stageCoordScale = isLandscape ? activeMetrics.stageWidth / 1080 : 1;
  const stageCoordOffsetY = isLandscape
    ? (activeMetrics.stageHeight - 1080 * stageCoordScale) / 2
    : isSquare
      ? activeMetrics.stageHeight - 1005
      : 0;
  const toStageX = (svgX: number) => svgX * stageCoordScale;
  const toStageY = (svgY: number) => svgY * stageCoordScale + stageCoordOffsetY;

  const bubbleSeed = beat.key
    .split("")
    .reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const bubblePlacement = (actorId: string, tone: BubbleTone) => {
    if (tone === "divine" || actorId === "divine") {
      return {
        left: activeMetrics.stageWidth / 2,
        top: isSquare ? 128 : isLandscape ? 185 : 195,
      };
    }
    const speaker = blended(actorId);
    const isShipActor = beat.scene === "deluge" && actorId !== "son";
    const shipSwayX = isShipActor ? Math.sin(now * 1.5) * 4 : 0;
    const shipHeaveY = isShipActor ? Math.cos(now * 1.5) * 6 : 0;
    const stageX = (speaker?.x ?? 540) + shipSwayX;
    const stageY = (speaker?.y ?? BASE) + shipHeaveY;
    const scale = speaker?.scale ?? 1;
    const screenX = toStageX(540 + cam.x + (stageX - 540) * cam.zoom);
    const screenY = toStageY(HORIZON + cam.y + (stageY - HORIZON) * cam.zoom);
    const onRight = stageX >= 540;
    const minLeft = 320;
    const maxLeft = Math.max(minLeft, activeMetrics.stageWidth - 320);
    const left =
      Math.min(maxLeft, Math.max(minLeft, screenX + (onRight ? -90 : 90))) +
      ((bubbleSeed % 5) - 2) * 8 +
      Math.sin(now * 0.6) * 8;
    const actorOffset =
      (speaker?.pose === "bow" || speaker?.pose === "prostrate"
        ? 175
        : speaker?.kneel
          ? 225
          : 232) *
      scale *
      cam.zoom *
      stageCoordScale;
    const rawTop =
      (speaker ? screenY - actorOffset : toStageY(BUBBLE_Y[tone])) +
      ((bubbleSeed % 3) - 1) * 10 +
      Math.cos(now * 0.5) * 8;
    const minTop = isSquare ? 130 : 185;
    const maxTop = isSquare
      ? activeMetrics.stageHeight - 40
      : isLandscape
        ? activeMetrics.stageHeight - 140
        : 820;
    const top = Math.max(minTop, Math.min(maxTop, rawTop));
    return { left, top };
  };
  const singleBubble = beat.bubble
    ? bubblePlacement(beat.bubble.actor, beat.tone)
    : null;
  const bubbleX = singleBubble?.left ?? 0;
  const bubbleY = singleBubble?.top ?? 0;

  const gift = beat.gift;
  const giftProgress = gift
    ? clamp01((ms - gift.fromMs) / Math.max(1, gift.toMs - gift.fromMs))
    : 0;
  const giftX = gift ? mix(gift.fromX, gift.toX, giftProgress) : 0;
  const giftY = gift
    ? mix(gift.fromY, gift.toY, giftProgress) -
      Math.sin(giftProgress * Math.PI) * 34
    : 0;
  const giftOpacity = gift
    ? Math.min(1, (ms - gift.fromMs + 120) / 180) *
      clamp01((gift.toMs + 350 - ms) / 300)
    : 0;

  const SceneSet = sceneSetFor(beat.scene);
  const PrevSceneSet = sceneSetFor(prev.scene);
  const outdoor = beat.backdrop === "outdoor";
  const biome = beat.biome ?? direction.biome ?? inferBiome(beat.scene, beat.backdrop);
  const useAutoAtmosphere = beat.autoAtmosphere ?? direction.autoAtmosphere ?? true;
  const sceneHasForeground = Boolean((SceneSet as { hasForeground?: boolean }).hasForeground);

  const activeTransition =
    index > 0 && beat.sceneTransition && beat.sceneTransition.kind !== "cut"
      ? beat.sceneTransition
      : undefined;
  const transDurationMs = activeTransition?.durationMs ?? 700;
  const transProg = activeTransition
    ? Easing.inOut(Easing.cubic)(clamp01((ms - beat.startMs) / Math.max(1, transDurationMs)))
    : 1;
  const isTransitioning = Boolean(activeTransition && transProg < 1);

  const stageProps = beat.props ?? direction.props ?? [];
  const bgProps = stageProps.filter((p) => p.pass === "bg");
  const midProps = stageProps.filter((p) => !p.pass || p.pass === "mid");
  const fgProps = stageProps.filter((p) => p.pass === "fg");

  const renderPropList = (list: typeof stageProps) =>
    list.map((prop, pIdx) => {
      const Component = PROP_COMPONENTS[prop.kind];
      if (!Component) return null;
      const node = (
        <Component
          key={prop.id ?? `${prop.kind}-${pIdx}`}
          pal={pal}
          x={prop.x}
          y={prop.y}
          scale={prop.scale}
          flip={prop.flip}
          opacity={prop.opacity}
          t={now}
          {...(prop.params ?? {})}
        />
      );
      if (prop.depth !== undefined) {
        return (
          <g key={prop.id ?? `${prop.kind}-${pIdx}-d`} transform={layer(prop.depth)}>
            {node}
          </g>
        );
      }
      return node;
    });

  const renderSceneContent = (
    SetComp: typeof SceneSet,
    pass: "bg" | "fg",
  ) => (
    <SetComp
      pal={pal}
      world={world}
      now={now}
      uid={uid}
      base={BASE}
      horizon={HORIZON}
      layer={layer}
      pass={pass}
    />
  );

  const cardFadeColor = style.chrome.cardFadeColor(cardPalette ?? pal);
  const svgViewBox = isLandscape
    ? "0 0 1080 1080"
    : isSquare
      ? "0 0 1080 1005"
      : "0 0 1080 1920";
  const svgPreserveAspectRatio = isLandscape
    ? "xMidYMid slice"
    : isSquare
      ? "xMidYMax slice"
      : "xMidYMid meet";

  const stageContainerStyle: React.CSSProperties = isVertical
    ? { backgroundColor: pal.paper }
    : {
        position: "absolute",
        left: activeMetrics.stageX,
        top: activeMetrics.stageY,
        width: activeMetrics.stageWidth,
        height: activeMetrics.stageHeight,
        overflow: "hidden",
        backgroundColor: pal.paper,
      };

  return (
    <div style={isVertical ? { position: "absolute", inset: 0, ...stageContainerStyle } : stageContainerStyle}>
      <LightRigProvider value={resolvedLight}>
      <svg
        viewBox={svgViewBox}
        preserveAspectRatio={svgPreserveAspectRatio}
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          filter: style.stageGrade.cssFilter,
          transform: `perspective(1600px) rotateY(${perspTiltY.toFixed(2)}deg) rotateX(${perspTiltX.toFixed(2)}deg)`,
          transformOrigin: "50% 42%",
        }}
      >
        <defs>
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={pal.skyTop} />
            <stop offset="100%" stopColor={pal.skyBottom} />
          </linearGradient>
          <linearGradient id={`fade-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={cardFadeColor} stopOpacity="0" />
            <stop offset="45%" stopColor={cardFadeColor} stopOpacity="0.9" />
            <stop offset="72%" stopColor={cardFadeColor} stopOpacity="1" />
            <stop offset="100%" stopColor={cardFadeColor} stopOpacity="1" />
          </linearGradient>
          <radialGradient id={`glow-${uid}`}>
            <stop offset="0%" stopColor={pal.saffronLight} stopOpacity="0.65" />
            <stop offset="60%" stopColor={pal.saffronLight} stopOpacity="0.18" />
            <stop offset="100%" stopColor={pal.saffronLight} stopOpacity="0" />
          </radialGradient>
          {dofBlur > 0.1 && (
            <filter id={`dof-bg-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation={dofBlur.toFixed(2)} />
            </filter>
          )}
          {fgBlur > 0.2 && (
            <filter id={`dof-fg-${uid}`} x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation={fgBlur.toFixed(2)} />
            </filter>
          )}
          {beat.splitScreen &&
            (() => {
              const splitX = clamp01(beat.splitScreen.splitRatio ?? 0.5) * 1080;
              return (
                <>
                  <clipPath id={`split-left-${uid}`}>
                    <rect x="-160" y="-220" width={splitX + 160} height="1600" />
                  </clipPath>
                  <clipPath id={`split-right-${uid}`}>
                    <rect x={splitX} y="-220" width={1240 - splitX} height="1600" />
                  </clipPath>
                </>
              );
            })()}
          {beat.spotlight && (
            <radialGradient
              id={`spotlight-${uid}`}
              gradientUnits="userSpaceOnUse"
              cx={beat.spotlight.x ?? 540}
              cy={beat.spotlight.y ?? 720}
              r={Math.max(120, (beat.spotlight.radius ?? 260) * 1.9)}
            >
              <stop offset="0%" stopColor={pal.ink} stopOpacity={0} />
              <stop offset="52%" stopColor={pal.ink} stopOpacity={0} />
              <stop offset="100%" stopColor={pal.ink} stopOpacity={beat.spotlight.strength ?? 0.45} />
            </radialGradient>
          )}
          {isTransitioning && activeTransition?.kind === "noorIris" && (
            <clipPath id={`trans-clip-${uid}`}>
              <circle cx="540" cy="500" r={Math.max(1, transProg * 1400)} />
            </clipPath>
          )}
          {isTransitioning && activeTransition?.kind === "inkWash" && (
            <clipPath id={`trans-clip-${uid}`}>
              <circle cx="540" cy="480" r={Math.max(1, transProg * 1350)} />
            </clipPath>
          )}
          {isTransitioning && activeTransition?.kind === "sandWipe" && (
            <clipPath id={`trans-clip-${uid}`}>
              <polygon
                points={`${1300 - transProg * 1500},-200 1300,-200 1300,1400 ${1100 - transProg * 1500},1400`}
              />
            </clipPath>
          )}
          {isTransitioning && activeTransition?.kind === "cloudPart" && (
            <clipPath id={`trans-clip-${uid}`}>
              <rect
                x={540 - transProg * 620}
                y="-200"
                width={Math.max(1, transProg * 1240)}
                height="1600"
              />
            </clipPath>
          )}
          {isTransitioning && activeTransition?.kind === "lanternIris" && (
            <clipPath id={`trans-clip-${uid}`}>
              <circle cx="540" cy="480" r={Math.max(1, transProg * 1450)} />
            </clipPath>
          )}
          {isTransitioning && activeTransition?.kind === "horizonWipe" && (
            <clipPath id={`trans-clip-${uid}`}>
              <rect
                x="-120"
                y={HORIZON - transProg * 980}
                width="1320"
                height={Math.max(2, transProg * 1960)}
              />
            </clipPath>
          )}
          {isTransitioning && activeTransition?.kind === "archReveal" && (
            <clipPath id={`trans-clip-${uid}`}>
              {(() => {
                const half = Math.max(2, transProg * 760);
                const top = 540 - transProg * 780;
                const bot = 540 + transProg * 780;
                return (
                  <path
                    d={`M ${540 - half} ${bot} L ${540 - half} 520 Q ${540 - half} ${top + 120} 540 ${top} Q ${540 + half} ${top + 120} ${540 + half} 520 L ${540 + half} ${bot} Z`}
                  />
                );
              })()}
            </clipPath>
          )}
        </defs>

        <rect x="0" y="0" width="1080" height="1920" fill={pal.paper} />

        {outdoor && (
          <g filter={dofBlur > 0.1 ? `url(#dof-bg-${uid})` : undefined}>
        <g transform={layer(0.08)}>
          <rect x="-120" y="-200" width="1320" height="1080" fill={`url(#sky-${uid})`} />
          <Sun pal={pal} x={790} y={300} r={58} p={1} t={now} uid={uid} rays />
          <SunRays
            uid={`${uid}b`}
            t={now}
            intensity={0.45 + world.glow * 0.5}
            x={790}
            y={300}
          />
          <SkyEvent pal={pal} t={now} intensity={world.clock} uid={`${uid}s`} />
          <Stars t={now} intensity={world.stars} color={pal.cream} />
          <Birds t={now} intensity={world.birds} color={pal.ink} />
        </g>


        <g transform={layer(0.35)}>
          <Hills pal={pal} />
        </g>


        <g transform={layer(0.7)}>
          <Ground pal={pal} />
          <River pal={pal} t={now} level={world.river} />
        </g>

          </g>
        )}

        {bgProps.length > 0 && (
          <g transform={layer(0.55)}>
            {renderPropList(bgProps.filter((p) => p.depth === undefined))}
          </g>
        )}
        {renderPropList(bgProps.filter((p) => p.depth !== undefined))}

        {beat.splitScreen
          ? (() => {
              const splitX = clamp01(beat.splitScreen.splitRatio ?? 0.5) * 1080;
              const LeftSet = sceneSetFor(beat.splitScreen.leftScene);
              const RightSet = sceneSetFor(beat.splitScreen.rightScene);
              const leftPal = beat.splitScreen.leftMood
                ? style.palettes[beat.splitScreen.leftMood]
                : pal;
              const rightPal = beat.splitScreen.rightMood
                ? style.palettes[beat.splitScreen.rightMood]
                : pal;
              return (
                <g id="split-screen-layer">
                  <g clipPath={`url(#split-left-${uid})`}>
                    <LeftSet pal={leftPal} world={world} now={now} uid={`${uid}-sl`} base={BASE} horizon={HORIZON} layer={layer} pass="bg" />
                  </g>
                  <g clipPath={`url(#split-right-${uid})`}>
                    <RightSet pal={rightPal} world={world} now={now} uid={`${uid}-sr`} base={BASE} horizon={HORIZON} layer={layer} pass="bg" />
                  </g>
                  <line
                    x1={splitX}
                    y1={0}
                    x2={splitX}
                    y2={BASE + 220}
                    stroke={beat.splitScreen.dividerColor ?? style.chrome.cardBorderColor(pal)}
                    strokeWidth={4}
                  />
                </g>
              );
            })()
          : !isTransitioning && renderSceneContent(SceneSet, "bg")}

        {isTransitioning && (
          <g id="scene-transition-layer">
            {activeTransition?.kind === "crossfade" && (
              <>
                <g opacity={1 - transProg}>{renderSceneContent(PrevSceneSet, "bg")}</g>
                <g opacity={transProg}>{renderSceneContent(SceneSet, "bg")}</g>
              </>
            )}
            {activeTransition?.kind === "solarFlare" && (
              <>
                {transProg < 0.5 ? renderSceneContent(PrevSceneSet, "bg") : renderSceneContent(SceneSet, "bg")}
                <rect
                  x="-100"
                  y="-100"
                  width="1280"
                  height="1300"
                  fill={activeTransition.color ?? "#fef08a"}
                  opacity={Math.sin(transProg * Math.PI) * 0.92}
                />
              </>
            )}
            {activeTransition?.kind === "whipPan" && (
              <>
                <g transform={`translate(${-transProg * 1080} 0)`}>{renderSceneContent(PrevSceneSet, "bg")}</g>
                <g transform={`translate(${(1 - transProg) * 1080} 0)`}>{renderSceneContent(SceneSet, "bg")}</g>
              </>
            )}
            {activeTransition?.kind === "parallaxDive" && (
              <>
                <g
                  opacity={1 - transProg}
                  transform={`translate(540 500) scale(${1 + transProg * 0.45}) translate(-540 -500)`}
                >
                  {renderSceneContent(PrevSceneSet, "bg")}
                </g>
                <g
                  opacity={transProg}
                  transform={`translate(540 500) scale(${0.78 + transProg * 0.22}) translate(-540 -500)`}
                >
                  {renderSceneContent(SceneSet, "bg")}
                </g>
              </>
            )}
            {(activeTransition?.kind === "noorIris" ||
              activeTransition?.kind === "inkWash" ||
              activeTransition?.kind === "sandWipe" ||
              activeTransition?.kind === "cloudPart" ||
              activeTransition?.kind === "archReveal" ||
              activeTransition?.kind === "horizonWipe" ||
              activeTransition?.kind === "lanternIris") && (
              <>
                {renderSceneContent(PrevSceneSet, "bg")}
                <g clipPath={`url(#trans-clip-${uid})`}>
                  {renderSceneContent(SceneSet, "bg")}
                </g>
                {(activeTransition.kind === "noorIris" ||
                  activeTransition.kind === "lanternIris") && (
                  <circle
                    cx="540"
                    cy={activeTransition.kind === "lanternIris" ? 480 : 500}
                    r={Math.max(
                      1,
                      transProg * (activeTransition.kind === "lanternIris" ? 1450 : 1400),
                    )}
                    fill="none"
                    stroke={activeTransition.color ?? "#fef08a"}
                    strokeWidth={18 * (1 - transProg)}
                    opacity={0.75 * (1 - transProg)}
                  />
                )}
              </>
            )}
          </g>
        )}

        {useAutoAtmosphere && (
          <AtmosphereBackdrop
            biome={biome}
            pal={pal}
            world={world}
            now={now}
            uid={uid}
            layer={layer}
          />
        )}

        <g transform={layer(0.92)}>
          {renderPropList(midProps.filter((p) => p.depth === undefined))}
        </g>
        {renderPropList(midProps.filter((p) => p.depth !== undefined))}


        <g transform={layer(1)}>
          {actorEntries.map(({ actor, index, state }) => {
              const isShipActor = beat.scene === "deluge" && actor.id !== "son";
              const shipSwayX = isShipActor ? Math.sin(now * 1.5) * 4 : 0;
              const shipHeaveY = isShipActor ? Math.cos(now * 1.5) * 6 : 0;
              const posX = state.x + shipSwayX;
              const posY = state.y + shipHeaveY;
              const isSpeaking =
                beat.bubble?.actor === actor.id ||
                beat.bubbles.some(
                  (b) =>
                    b.speaker !== "narrator" &&
                    b.actor === actor.id &&
                    ms >= b.startMs &&
                    ms <= b.endMs,
                );
              const speakerDeltaX =
                activeSpeakerEntry && activeSpeakerEntry.actor.id !== actor.id
                  ? activeSpeakerEntry.state.x - state.x
                  : 0;
              const headTurnDir =
                Math.abs(speakerDeltaX) > 4 ? Math.sign(speakerDeltaX) : 0;
              const headTurnWeight = headTurnDir !== 0 ? beatHeadTurnWeight : 0;
              const actorMotion =
                state.motion ?? actor.motion ?? beat.motion ?? direction.motion ?? "calm";
              const color = (token: string) =>
                (pal as unknown as Record<string, string>)[token] ?? token;
              return (
                <React.Fragment key={actor.id}>
                  <Puppet
                  pal={pal}
                  x={posX}
                  y={posY}
                  scale={state.scale}
                  robe={actor.robe ? color(actor.robe) : undefined}
                  sash={actor.sash ? color(actor.sash) : undefined}
                  wrap={
                    actor.wrap
                      ? color(actor.wrap)
                      : (state.wardrobe ?? actor.wardrobe)
                        ? undefined
                        : actor.robe
                          ? color(actor.robe)
                          : undefined
                  }
                  wardrobe={state.wardrobe ?? actor.wardrobe}
                  skin={actor.skin ? color(actor.skin) : undefined}
                  pose={state.pose}
                  prevPose={state.prevPose}
                  blend={eased}
                  flip={beat.actors[actor.id]?.flip ?? false}
                  turnScaleX={state.turnScaleX}
                  visible={state.visible}
                  t={now + index * 2}
                  walking={state.walk}
                  talking={state.talking || isSpeaking ? 1 : 0}
                  actorSeed={hashActorId(actor.id)}
                  frame={frame}
                  fps={fps}
                  framesSinceBeatStart={framesSinceBeatStart}
                  motion={actorMotion}
                  headTurnDir={headTurnDir}
                  headTurnWeight={headTurnWeight}
                  headwear={actor.headwear}
                  faceLight={actor.faceLight}
                  dustFace={beat.scene === "abasa-ash-faces"}
                  wings={actor.wings}
                  isIblis={actor.isIblis ?? actor.id === "iblis"}
                  kneelAmount={state.kneel}
                  holdingBaby={beat.actors[actor.id]?.holdingBaby ?? actor.holdingBaby ?? false}
                  floating={state.floating ?? actor.floating ?? false}
                  prop={state.prop ?? actor.prop}
                  isPharaoh={state.isPharaoh ?? actor.isPharaoh ?? actor.id === "pharaoh"}
                  isNimrod={state.isNimrod ?? actor.isNimrod ?? actor.id === "nimrod"}
                  isBilqis={state.isBilqis ?? actor.isBilqis ?? actor.id === "bilqis"}
                  isHoopoe={state.isHoopoe ?? actor.isHoopoe ?? actor.id === "hudhud"}
                  isJibreel={state.isJibreel ?? actor.isJibreel ?? actor.id === "jibreel"}
                  isProphetMuhammad={state.isProphetMuhammad ?? actor.isProphetMuhammad ?? actor.id === "muhammad"}
                  fullBodyLight={state.fullBodyLight ?? actor.fullBodyLight}
                  archetype={state.archetype ?? actor.archetype}
                  isJinn={state.isJinn ?? actor.isJinn ?? ((state.archetype ?? actor.archetype) === "jinnArtisan")}
                  accent={state.accent}
                  turban={state.turban}
                  facialHair={state.facialHair}
                  beardColor={state.beardColor}
                  noRug={
                    Boolean(state.noRug ?? actor.noRug) ||
                    beat.scene === "sheba-sun-temple" ||
                    beat.scene.includes("sinai") ||
                    beat.scene.includes("mountain") ||
                    beat.scene.includes("cosmic") ||
                    Boolean(state.isBilqis ?? actor.isBilqis)
                  }
                />
                {(state.chestGlow ?? 0) * state.visible > 0.01 && (
                  <g
                    opacity={
                      (state.chestGlow ?? 0) *
                      state.visible *
                      (0.82 + 0.18 * Math.sin(now * 2.2))
                    }
                  >
                    <circle
                      cx={posX}
                      cy={posY - 148 * state.scale}
                      r={(state.isProphetMuhammad ? 68 : 42) * state.scale}
                      fill={pal.saffronLight}
                      opacity={0.4}
                    />
                    <circle
                      cx={posX}
                      cy={posY - 148 * state.scale}
                      r={(state.isProphetMuhammad ? 38 : 18) * state.scale}
                      fill={pal.cream}
                      opacity={0.65}
                    />
                    {Boolean(state.isProphetMuhammad) && (
                      <circle
                        cx={posX}
                        cy={posY - 148 * state.scale}
                        r={16 * state.scale}
                        fill="#ffffff"
                        opacity={0.9}
                      />
                    )}
                  </g>

                )}
              </React.Fragment>
              );
            })}

          {gift && ms >= gift.fromMs - 120 && ms <= gift.toMs + 380 && (
            <g
              transform={`translate(${giftX} ${giftY})`}
              opacity={giftOpacity}
            >
              {[
                { dx: -9, dy: 0, r: 4 },
                { dx: 0, dy: -5, r: 5 },
                { dx: 9, dy: 0, r: 4 },
                { dx: -4, dy: 6, r: 4 },
                { dx: 5, dy: 6, r: 4 },
              ].map((date, index) => (
                <ellipse
                  key={index}
                  cx={date.dx}
                  cy={date.dy}
                  rx={date.r}
                  ry={date.r * 1.2}
                  fill={index % 2 === 0 ? pal.date : pal.olive}
                  stroke={pal.ink}
                  strokeWidth={1.4}
                />
              ))}
            </g>

          )}
        </g>

        {fgProps.length > 0 && (
          <g transform={layer(1.06)}>
            {renderPropList(fgProps.filter((p) => p.depth === undefined))}
          </g>
        )}
        {renderPropList(fgProps.filter((p) => p.depth !== undefined))}

        {beat.fx?.includes("bismillah-illumination") && (
          <BismillahIllumination
            now={now}
            progress={beatProg}
            x={745}
            y={735}
            uid={uid}
          />
        )}

        {sceneHasForeground ? (
          <g filter={fgBlur > 0.2 ? `url(#dof-fg-${uid})` : undefined}>
            <SceneSet
              pal={pal}
              world={world}
              now={now}
              uid={uid}
              base={BASE}
              horizon={HORIZON}
              layer={layer}
              pass="fg"
            />
          </g>
        ) : useAutoAtmosphere ? (
          <g filter={fgBlur > 0.2 ? `url(#dof-fg-${uid})` : undefined}>
            <AtmosphereForeground
              biome={biome}
              pal={pal}
              world={world}
              now={now}
              uid={uid}
              layer={layer}
            />
          </g>
        ) : null}


        <g>
          <Pollen t={now} intensity={0.32} color={pal.saffronLight} />
          <WindStreaks t={now} intensity={world.wind} color={pal.inkSoft} />
          <Sandstorm t={now} intensity={world.sandstorm} pal={pal} />
          <Rain t={now} intensity={world.rain} color={pal.inkSoft} />
          <Lightning t={now} intensity={world.lightning} color={pal.saffron} />
          {/* Ground fire removed to keep character clean */}
          <Leaves t={now} intensity={world.ruin} pal={pal} />
          <DustSwirl
            t={now}
            intensity={world.ruin * 1.1}
            x={540}
            y={900}
            color={pal.groundDeep}
          />
          <DustSwirl
            t={now}
            intensity={world.ruin * 0.6}
            x={300}
            y={900}
            color={pal.groundDeep}
          />
          <DustSwirl
            t={now}
            intensity={world.ruin * 0.6}
            x={780}
            y={900}
            color={pal.groundDeep}
          />
          <WeatherOverlay
            weather={beat.weather}
            pal={pal}
            now={now}
            uid={uid}
            base={BASE}
          />
        </g>

        {world.fire > 0.05 && beat.scene === "hellfire-thought" && (
          <HellfireThoughtBubble
            pal={pal}
            now={now}
            x={540}
            y={370}
            scale={1.05}
            opacity={Math.min(1, world.fire * 1.3)}
          />
        )}


        {isVertical && (
          <rect
            x="0"
            y="980"
            width="1080"
            height="940"
            fill={`url(#fade-${uid})`}
          />
        )}
        <rect
          x="0"
          y="0"
          width="1080"
          height="1100"
          fill={`url(#glow-${uid})`}
          opacity={world.glow}
        />
        {beat.spotlight && (
          <rect
            x="-120"
            y="-120"
            width="1320"
            height="1360"
            fill={`url(#spotlight-${uid})`}
            style={{ pointerEvents: "none" }}
          />
        )}
      </svg>
      </LightRigProvider>

      {style.stageGrade.tintOverlay && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: style.stageGrade.tintOverlay.color,
            opacity: style.stageGrade.tintOverlay.opacity,
            mixBlendMode: style.stageGrade.tintOverlay.blendMode,
          }}
        />
      )}

      <PaperTexture />

      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: style.stageGrade.grain.opacity,
          backgroundImage: `radial-gradient(${style.stageGrade.grain.color} 0.6px, transparent 0.7px)`,
          backgroundSize: `${style.stageGrade.grain.sizePx}px ${style.stageGrade.grain.sizePx}px`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background: `linear-gradient(to left, rgba(20,16,10,${0.38 * world.shadow}) 0%, rgba(20,16,10,0) 55%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: style.stageGrade.vignette.strength,
          background: `radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 58%, ${style.stageGrade.vignette.color} 100%)`,
        }}
      />

      {(() => {
        const activeFraming: FramingKind =
          beat.framing ?? direction.framing ?? "none";
        if (activeFraming === "none") return null;
        if (activeFraming === "flashback") {
          return (
            <div
              style={{
                position: "absolute",
                inset: 16,
                borderRadius: 28,
                pointerEvents: "none",
                border: `2px solid ${pal.saffronLight}`,
                boxShadow:
                  "inset 0 0 85px rgba(92, 60, 24, 0.42), inset 0 0 18px rgba(254, 240, 138, 0.25)",
                opacity: 0.78,
              }}
            />
          );
        }
        if (activeFraming === "dream") {
          const dreamPulse = 0.65 + 0.15 * Math.sin(now * 2.1);
          return (
            <div
              style={{
                position: "absolute",
                inset: 12,
                borderRadius: 36,
                pointerEvents: "none",
                boxShadow: `inset 0 0 95px ${pal.skyTop}, inset 0 0 36px ${pal.saffronLight}`,
                opacity: dreamPulse,
              }}
            />
          );
        }
        if (activeFraming === "parable") {
          return (
            <div
              style={{
                position: "absolute",
                inset: 18,
                borderRadius: 12,
                pointerEvents: "none",
                border: `1.5px solid ${style.ink.highlightTint}`,
                boxShadow: `inset 0 0 0 6px rgba(0,0,0,0), inset 0 0 0 7.5px ${style.chrome.cardBorderColor(pal)}`,
                opacity: 0.55,
              }}
            />
          );
        }
        return (
          <div
            style={{
              position: "absolute",
              inset: 14,
              pointerEvents: "none",
              border: `2.5px double ${style.chrome.cardBorderColor(pal)}`,
              boxShadow: `inset 0 0 0 1px ${style.ink.highlightTint}`,
              opacity: 0.72,
            }}
          />
        );
      })()}

      {Array.from(new Set([Math.max(0, index - 1), index, Math.min(beats.length - 1, index + 1)])).flatMap(
        (bIdx) =>
          beats[bIdx].bubbles.map((bubble, bubbleIdx) => {
            if (ms < bubble.startMs - 320 || ms > bubble.endMs + 380) return null;
            const isNarrator = bubble.speaker === "narrator";
            const placement = isNarrator
              ? {
                  left: activeMetrics.stageWidth / 2,
                  top: isSquare ? 140 : isLandscape ? 205 : 215,
                }
              : bubblePlacement(bubble.actor, bubble.tone);
            const left =
              bubble.left != null
                ? isVertical
                  ? bubble.left
                  : toStageX(bubble.left)
                : placement.left;
            const top =
              bubble.top != null
                ? isVertical
                  ? bubble.top
                  : Math.max(
                      isSquare ? 120 : 160,
                      Math.min(activeMetrics.stageHeight - 60, toStageY(bubble.top)),
                    )
                : placement.top;
            const spk = blended(bubble.actor);
            const spkScreenX = spk
              ? toStageX(540 + cam.x + (spk.x - 540) * cam.zoom)
              : left;
            const tailDir =
              isNarrator || bubble.tone === "divine"
                ? "none"
                : spkScreenX < left - 40
                  ? "left"
                  : spkScreenX > left + 40
                    ? "right"
                    : "center";
            return (
              <Bubble
                key={`b-${bIdx}-${bubbleIdx}-${bubble.actor}-${bubble.startMs}`}
                words={bubble.words}
                nowMs={ms}
                left={left}
                top={top}
                tone={bubble.tone}
                palette={pal}
                endMs={bubble.endMs}
                tail={tailDir}
                stageWidth={activeMetrics.stageWidth}
                compact={isSquare}
              />
            );
          }),
      )}

      {beat.bubble && (
        <Bubble
          words={beat.bubble.words}
          nowMs={ms}
          left={bubbleX}
          top={bubbleY}
          tone={beat.tone}
          palette={pal}
          endMs={beat.bubble.words[beat.bubble.words.length - 1]?.endMs ?? beat.endMs}
          stageWidth={activeMetrics.stageWidth}
          compact={isSquare}
        />
      )}
    </div>
  );
};
