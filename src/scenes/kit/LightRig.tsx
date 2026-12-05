import React, { createContext, useContext } from "react";
import { interpolateColors } from "remotion";
import type { LightConfig, LightDir, WorldState } from "../../engine/story";
import type { StyleId, StyleTokens } from "../../engine/styles";
import { clamp01 } from "../../engine/theme";
import { BASE_PALETTES, type Mood, type Palette } from "../palette";

export type ResolvedLight = {
  azimuthDeg: number;
  elevation: number;
  color: string;
  intensity: number;
  warmth: number;
  dir: LightDir;
  castX: number;
  castY: number;
  rimSide: number;
  shadowColor: string;
  rimColor: string;
};

export type ShadowGeometry = {
  contactOffsetX: number;
  contactOffsetY: number;
  contactRx: number;
  contactRy: number;
  contactOpacity: number;
  contactBlur: number;
  castDx: number;
  castDy: number;
  castBlur: number;
  castOpacity: number;
};

type DirVector = {
  azimuthDeg: number;
  castX: number;
  castY: number;
  rimSide: number;
};

const DIR_VECTORS: Record<LightDir, DirVector> = {
  right: { azimuthDeg: 0, castX: -1, castY: 0.22, rimSide: 1 },
  "bottom-right": { azimuthDeg: 45, castX: -0.85, castY: -0.18, rimSide: 1 },
  front: { azimuthDeg: 90, castX: 0, castY: -0.1, rimSide: 0 },
  "bottom-left": { azimuthDeg: 135, castX: 0.85, castY: -0.18, rimSide: -1 },
  left: { azimuthDeg: 180, castX: 1, castY: 0.22, rimSide: -1 },
  top: { azimuthDeg: 270, castX: 0, castY: 0.14, rimSide: 0 },
  back: { azimuthDeg: 270, castX: 0, castY: 0.52, rimSide: 0 },
};

export const STYLE_DEFAULT_LIGHTS: Record<StyleId, Required<LightConfig>> = {
  "parchment-storybook": { dir: "right", elevation: 44, warmth: 0.72, intensity: 0.76 },
  "illuminated-manuscript": { dir: "right", elevation: 48, warmth: 0.76, intensity: 0.8 },
  "celestial-nocturne": { dir: "top", elevation: 38, warmth: 0.28, intensity: 0.82 },
  "archival-woodblock": { dir: "left", elevation: 42, warmth: 0.45, intensity: 0.78 },
  "desert-fresco": { dir: "right", elevation: 46, warmth: 0.82, intensity: 0.8 },
  "andalusian-mosaic": { dir: "right", elevation: 52, warmth: 0.68, intensity: 0.78 },
  "cinematic-dusk": { dir: "left", elevation: 32, warmth: 0.62, intensity: 0.86 },
  "minimal-calligraphy": { dir: "top", elevation: 56, warmth: 0.48, intensity: 0.58 },
  "ottoman-iznik": { dir: "right", elevation: 50, warmth: 0.7, intensity: 0.8 },
  "oceanic-ink": { dir: "top", elevation: 40, warmth: 0.24, intensity: 0.82 },
  "saharan-gold": { dir: "right", elevation: 42, warmth: 0.88, intensity: 0.84 },
  "mamluk-brass": { dir: "left", elevation: 38, warmth: 0.78, intensity: 0.82 },
  "persian-lapis": { dir: "right", elevation: 50, warmth: 0.68, intensity: 0.84 },
  "damascus-stone": { dir: "right", elevation: 48, warmth: 0.62, intensity: 0.78 },
};

const SCENE_LIGHT_HINTS: Record<string, LightConfig> = {
  "luqman-wisdom-prayer": { dir: "right", elevation: 34, warmth: 0.76, intensity: 0.82 },
  "luqman-wisdom-market": { dir: "right", elevation: 44, warmth: 0.8, intensity: 0.84 },
  "luqman-wisdom-storm": { dir: "top", elevation: 50, warmth: 0.24, intensity: 0.68 },
  "luqman-wisdom-summit": { dir: "top", elevation: 60, warmth: 0.78, intensity: 0.88 },
  "luqman-wisdom-marble": { dir: "top", elevation: 52, warmth: 0.42, intensity: 0.72 },
  "luqman-wisdom-garden": { dir: "right", elevation: 48, warmth: 0.78, intensity: 0.84 },
  "luqman-wisdom-dusk": { dir: "back", elevation: 24, warmth: 0.65, intensity: 0.74 },
  "ghafir-pharaoh-court": { dir: "left", elevation: 40, warmth: 0.74, intensity: 0.82 },
  "ghafir-nuh-flood": { dir: "top", elevation: 48, warmth: 0.18, intensity: 0.72 },
  "ghafir-aad-sandstorm": { dir: "left", elevation: 30, warmth: 0.68, intensity: 0.66 },
  "ghafir-thamud-cliffs": { dir: "top", elevation: 46, warmth: 0.22, intensity: 0.76 },
  "ghafir-mercy-ruins": { dir: "top", elevation: 44, warmth: 0.76, intensity: 0.82 },
  "ghafir-day-of-calling": { dir: "back", elevation: 26, warmth: 0.55, intensity: 0.78 },
  "ghafir-fleeing-plain": { dir: "back", elevation: 22, warmth: 0.52, intensity: 0.84 },
  "ghafir-lost-void": { dir: "top", elevation: 38, warmth: 0.2, intensity: 0.64 },
  "imran-dawn-canyon": { dir: "left", elevation: 24, warmth: 0.78, intensity: 0.82 },
  "imran-olive-stream": { dir: "left", elevation: 42, warmth: 0.78, intensity: 0.84 },
  "imran-moonlit-window": { dir: "left", elevation: 32, warmth: 0.18, intensity: 0.78 },
  "imran-dewdrop-cosmos": { dir: "top", elevation: 46, warmth: 0.28, intensity: 0.76 },
  "imran-cosmic-harmony": { dir: "top", elevation: 54, warmth: 0.42, intensity: 0.84 },
  "imran-sanctuary-abyss": { dir: "top", elevation: 52, warmth: 0.34, intensity: 0.82 },
  "kahf-ship-poor": { dir: "right", elevation: 48, warmth: 0.82, intensity: 0.84 },
  "kahf-ship-defect": { dir: "top", elevation: 42, warmth: 0.32, intensity: 0.72 },
  "kahf-tyrant-fleet": { dir: "left", elevation: 36, warmth: 0.22, intensity: 0.74 },
  "kahf-believing-parents": { dir: "right", elevation: 34, warmth: 0.74, intensity: 0.82 },
  "kahf-fear-shadow": { dir: "top", elevation: 44, warmth: 0.2, intensity: 0.72 },
  "kahf-mercy-replaced": { dir: "top", elevation: 52, warmth: 0.82, intensity: 0.9 },
  "cosmic-sunrise": { dir: "right", elevation: 28, warmth: 0.82, intensity: 0.86 },
  "jannah-rivers": { dir: "right", elevation: 48, warmth: 0.82, intensity: 0.86 },
  "cave-hira-dawn": { dir: "left", elevation: 24, warmth: 0.76, intensity: 0.82 },
  "ancient-souq-bazaar": { dir: "right", elevation: 52, warmth: 0.78, intensity: 0.85 },
  "madinah-courtyard": { dir: "right", elevation: 50, warmth: 0.8, intensity: 0.84 },
  "nile-reeds-dawn": { dir: "right", elevation: 26, warmth: 0.78, intensity: 0.82 },
  "olive-grove-hillside": { dir: "right", elevation: 44, warmth: 0.76, intensity: 0.84 },
  "mountain-caravan-pass": { dir: "left", elevation: 34, warmth: 0.68, intensity: 0.8 },
  "mizan-scales-cosmos": { dir: "top", elevation: 56, warmth: 0.44, intensity: 0.86 },
  "masjid-mihrab-dawn": { dir: "right", elevation: 48, warmth: 0.8, intensity: 0.84 },
  "kaaba-valley-dawn": { dir: "right", elevation: 32, warmth: 0.78, intensity: 0.85 },
  "sinai-sacred-valley": { dir: "right", elevation: 26, warmth: 0.72, intensity: 0.78 },
  "desert-oasis-palms": { dir: "right", elevation: 48, warmth: 0.82, intensity: 0.85 },
  "ship-open-sea-storm": { dir: "top", elevation: 44, warmth: 0.2, intensity: 0.72 },
  "house-of-wisdom-library": { dir: "right", elevation: 46, warmth: 0.76, intensity: 0.82 },
  "vineyard-two-gardens": { dir: "right", elevation: 48, warmth: 0.8, intensity: 0.84 },
  "harvest-wheat-field": { dir: "right", elevation: 44, warmth: 0.86, intensity: 0.86 },
  "night-desert-camp": { dir: "right", elevation: 24, warmth: 0.36, intensity: 0.74 },
  "ancient-harbor-quayside": { dir: "right", elevation: 46, warmth: 0.76, intensity: 0.84 },
  "ashab-kahf-sun-arc": { dir: "right", elevation: 32, warmth: 0.72, intensity: 0.82 },
  "barren-cracked-earth": { dir: "right", elevation: 52, warmth: 0.84, intensity: 0.86 },
  "al-aqsa-jerusalem-dawn": { dir: "right", elevation: 26, warmth: 0.78, intensity: 0.84 },
  "madyan-watering-well": { dir: "right", elevation: 54, warmth: 0.84, intensity: 0.86 },
  "egypt-prison-beam": { dir: "right", elevation: 38, warmth: 0.68, intensity: 0.82 },
  "yusuf-egypt-granary": { dir: "right", elevation: 46, warmth: 0.82, intensity: 0.85 },
  "yemen-marib-dam": { dir: "right", elevation: 48, warmth: 0.8, intensity: 0.84 },
};

/**
 * Infer directional lighting from scene sun/moon placement, backdrop, mood, and world state.
 */
export const inferSceneLight = (
  scene: string,
  backdrop: "outdoor" | "indoor",
  mood: Mood,
  world: WorldState,
): LightConfig => {
  const hint = SCENE_LIGHT_HINTS[scene];
  if (hint) {
    return hint;
  }

  const isNightLike = mood === "night" || mood === "storm" || world.stars > 0.5;
  const warmthByMood: Record<Mood, number> = {
    dawn: 0.74,
    gold: 0.85,
    dusk: 0.8,
    night: 0.22,
    grey: 0.38,
    storm: 0.2,
  };
  const elevByMood: Record<Mood, number> = {
    dawn: 28,
    gold: 50,
    dusk: 22,
    night: 42,
    grey: 46,
    storm: 48,
  };

  if (backdrop === "outdoor") {
    // Outdoor Stage.tsx renders Sun at x=790, y=300 (upper right).
    const baseIntensity = clamp01(0.62 + world.glow * 0.28 - world.shadow * 0.14);
    return {
      dir: isNightLike && world.stars > 0.6 ? "top" : "right",
      elevation: elevByMood[mood] ?? 44,
      warmth: warmthByMood[mood] ?? 0.6,
      intensity: baseIntensity,
    };
  }

  return {
    elevation: elevByMood[mood] ?? 44,
    warmth: warmthByMood[mood] ?? 0.55,
    intensity: clamp01(0.58 + world.glow * 0.3 - world.shadow * 0.12),
  };
};

const mixNum = (a: number, b: number, f: number): number => a + (b - a) * f;

const blendAzimuth = (aDeg: number, bDeg: number, f: number): number => {
  const delta = ((bDeg - aDeg + 540) % 360) - 180;
  return (((aDeg + delta * f) % 360) + 360) % 360;
};

/**
 * Resolve beat light in strict precedence:
 * override -> beat.light -> direction.light -> inferred scene sun/moon -> style default.
 */
export const resolveLight = ({
  override,
  beatLight,
  directionLight,
  scene,
  backdrop,
  mood,
  world,
  style,
  pal,
}: {
  override?: LightConfig;
  beatLight?: LightConfig;
  directionLight?: LightConfig;
  scene: string;
  backdrop: "outdoor" | "indoor";
  mood: Mood;
  world: WorldState;
  style: StyleTokens;
  pal: Palette;
}): ResolvedLight => {
  const sceneLight = inferSceneLight(scene, backdrop, mood, world);
  const styleDefault =
    STYLE_DEFAULT_LIGHTS[style.id] ?? STYLE_DEFAULT_LIGHTS["parchment-storybook"];

  const dir: LightDir =
    override?.dir ??
    beatLight?.dir ??
    directionLight?.dir ??
    sceneLight.dir ??
    styleDefault.dir;

  const elevation = Math.max(
    5,
    Math.min(
      88,
      override?.elevation ??
        beatLight?.elevation ??
        directionLight?.elevation ??
        sceneLight.elevation ??
        styleDefault.elevation,
    ),
  );

  const warmth = clamp01(
    override?.warmth ??
      beatLight?.warmth ??
      directionLight?.warmth ??
      sceneLight.warmth ??
      styleDefault.warmth,
  );

  const intensity = clamp01(
    override?.intensity ??
      beatLight?.intensity ??
      directionLight?.intensity ??
      sceneLight.intensity ??
      styleDefault.intensity,
  );

  const vec = DIR_VECTORS[dir] ?? DIR_VECTORS.right;
  const coolColor = interpolateColors(0.35, [0, 1], [pal.cream, pal.skyBottom]);
  const warmColor = interpolateColors(
    0.45,
    [0, 1],
    [pal.sunGlow, style.ink.highlightTint],
  );
  const color = interpolateColors(warmth, [0, 1], [coolColor, warmColor]);
  const shadowColor = style.ink.shadowTint;
  const rimColor = interpolateColors(
    0.45,
    [0, 1],
    [style.ink.highlightTint, color],
  );

  return {
    azimuthDeg: vec.azimuthDeg,
    elevation,
    color,
    intensity,
    warmth,
    dir,
    castX: vec.castX,
    castY: vec.castY,
    rimSide: vec.rimSide,
    shadowColor,
    rimColor,
  };
};

/**
 * Smoothly blend two resolved beat lights across a transition.
 */
export const blendResolvedLight = (
  a: ResolvedLight,
  b: ResolvedLight,
  f: number,
): ResolvedLight => {
  const t = clamp01(f);
  return {
    azimuthDeg: blendAzimuth(a.azimuthDeg, b.azimuthDeg, t),
    elevation: mixNum(a.elevation, b.elevation, t),
    color: interpolateColors(t, [0, 1], [a.color, b.color]),
    intensity: mixNum(a.intensity, b.intensity, t),
    warmth: mixNum(a.warmth, b.warmth, t),
    dir: t < 0.5 ? a.dir : b.dir,
    castX: mixNum(a.castX, b.castX, t),
    castY: mixNum(a.castY, b.castY, t),
    rimSide: mixNum(a.rimSide, b.rimSide, t),
    shadowColor: interpolateColors(t, [0, 1], [a.shadowColor, b.shadowColor]),
    rimColor: interpolateColors(t, [0, 1], [a.rimColor, b.rimColor]),
  };
};

/**
 * Compute contact and directional cast shadow geometry from a resolved light.
 */
export const computeShadowGeometry = (light: ResolvedLight): ShadowGeometry => {
  const elevNorm = clamp01((light.elevation - 5) / 80);
  const contactOffsetX = light.castX * (1 - elevNorm * 0.72) * 26;
  const contactOffsetY = 6 + light.castY * (1 - elevNorm * 0.5) * 8;
  const contactRx = 38 + (1 - elevNorm) * 28;
  const contactRy = 7.5 + elevNorm * 3.5;
  const contactOpacity = clamp01(0.14 + (0.16 + elevNorm * 0.14) * light.intensity);
  const contactBlur = 1.2 + (1 - elevNorm) * 4.5;

  const castDx = light.castX * (1 - elevNorm * 0.65) * 14;
  const castDy = 3 + (1 - elevNorm * 0.55) * 7;
  const castBlur = 1.5 + (1 - elevNorm) * 6.5;
  const castOpacity = clamp01(0.12 + 0.24 * light.intensity);

  return {
    contactOffsetX,
    contactOffsetY,
    contactRx,
    contactRy,
    contactOpacity,
    contactBlur,
    castDx,
    castDy,
    castBlur,
    castOpacity,
  };
};

const DEFAULT_PAL = BASE_PALETTES.dawn;

const DEFAULT_RESOLVED_LIGHT: ResolvedLight = {
  azimuthDeg: 0,
  elevation: 44,
  color: DEFAULT_PAL.sunGlow,
  intensity: 0.76,
  warmth: 0.72,
  dir: "right",
  castX: -1,
  castY: 0.22,
  rimSide: 1,
  shadowColor: DEFAULT_PAL.ink,
  rimColor: DEFAULT_PAL.cream,
};

const LightRigContext = createContext<ResolvedLight>(DEFAULT_RESOLVED_LIGHT);

export const LightRigProvider: React.FC<{
  value: ResolvedLight;
  children: React.ReactNode;
}> = ({ value, children }) => (
  <LightRigContext.Provider value={value}>{children}</LightRigContext.Provider>
);

/**
 * Read the active beat light rig ({ azimuthDeg, elevation, color, intensity, ... }).
 */
export const useLight = (): ResolvedLight => useContext(LightRigContext);
