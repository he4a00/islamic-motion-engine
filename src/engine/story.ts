import type { Mood, Palette } from "../scenes/palette";
import type { PuppetPose } from "../scenes/puppet";
import type { WardrobePreset } from "../scenes/puppets/wardrobes";
import type { BiomeKind, VideoFormat } from "./format";
import type { PuppetStyleId, StyleId } from "./styles/types";

export type MotionLevel = "still" | "calm" | "normal" | "lively";

export type WeatherKind =
  | "none"
  | "rain"
  | "sandstorm"
  | "embers"
  | "valley-fog"
  | "noor-petals"
  | "dawn-rays"
  | "snow"
  | "fireflies"
  | "sun-motes";

export type PuppetPropKind =
  | "staff"
  | "sceptre"
  | "spear"
  | "scroll"
  | "chisel"
  | "tongs"
  | "hammer"
  | "lantern"
  | "mushaf"
  | "waterskin"
  | "crook"
  | "oliveBranch"
  | "none";

export type WeatherConfig = {
  kind: WeatherKind;
  intensity?: number;
  speed?: number;
  color?: string;
};

export type FramingKind =
  | "none"
  | "flashback"
  | "parable"
  | "dream"
  | "manuscript-border";

export type AmbienceKind =
  | "none"
  | "desert-wind"
  | "ocean-waves"
  | "gentle-rain"
  | "night-crickets"
  | "courtyard-birds"
  | "campfire-crackle";

export type AmbienceConfig = {
  kind: AmbienceKind;
  volume?: number;
  duckVolume?: number;
  file?: string;
};

export type SplitScreenConfig = {
  leftScene: string;
  rightScene: string;
  leftMood?: Mood;
  rightMood?: Mood;
  splitRatio?: number;
  dividerColor?: string;
};

export type SpotlightConfig = {
  x?: number;
  y?: number;
  radius?: number;
  strength?: number;
};

export type TextDisplayConfig = {
  arabicOnly?: boolean;
  showSurahRibbon?: boolean;
  showProgressBar?: boolean;
  tajweed?: boolean;
};

export type ReflectionCardConfig = {
  title: string;
  subtitle?: string;
  durationSec?: number;
};

export type LightDir =
  | "left"
  | "right"
  | "front"
  | "back"
  | "top"
  | "bottom-left"
  | "bottom-right";

export type LightConfig = {
  dir?: LightDir;
  elevation?: number;
  warmth?: number;
  intensity?: number;
};

export type SceneKind =
  | "garden"
  | "desert"
  | "sea"
  | "cave"
  | "city"
  | "night"
  | "court"
  | (string & {});

export type WorldState = {
  mood: Mood;
  trees: number;
  walls: number;
  garden: number;
  grapes: number;
  palms: number;
  crops: number;
  river: number;
  wealth: number;
  crowd: number;
  clock: number;
  glow: number;
  shadow: number;
  birds: number;
  wind: number;
  fire: number;
  rain: number;
  lightning: number;
  creation: number;
  ruin: number;
  stars: number;
  rise: number;
  set: number;
  waves: number;
  sandstorm: number;
};

export type NumericWorldKey = {
  [K in keyof WorldState]: WorldState[K] extends number ? K : never;
}[keyof WorldState];

export type ActorArchetype =
  | "default"
  | "shepherd"
  | "monarch"
  | "merchant"
  | "elder"
  | "child"
  | "ancientNoble"
  | "laborer"
  | "elderlyCitizen"
  | "youth"
  | "jinnArtisan";

export type ActorState = {
  x: number;
  y?: number;
  scale: number;
  visible: number;
  pose: PuppetPose;
  flip: boolean;
  talking: number;
  chestGlow?: number;
  kneel?: number;
  holdingBaby?: boolean;
  isIblis?: boolean;
  isJinn?: boolean;
  floating?: boolean;
  prop?: PuppetPropKind;
  isPharaoh?: boolean;
  isNimrod?: boolean;
  isBilqis?: boolean;
  isHoopoe?: boolean;
  isJibreel?: boolean;
  isProphetMuhammad?: boolean;
  fullBodyLight?: boolean;
  noRug?: boolean;
  archetype?: ActorArchetype;
  wardrobe?: WardrobePreset;
  accent?: string;
  turban?: string;
  facialHair?: string;
  beardColor?: string;
  motion?: MotionLevel;
};

export type ActorCue = Partial<ActorState>;

export type BubbleWord = { text: string; startMs: number; endMs: number };

export type BubbleTone =
  | "boast"
  | "denial"
  | "rebuke"
  | "sad"
  | "faith"
  | "divine"
  | "calm"
  | "warning";

export type ActorDef = {
  id: string;
  name?: string;
  skin?: string;
  robe?: string;
  sash?: string;
  wrap?: string;
  headwear?: "hood" | "turban" | "hijab" | "kufi" | "nemes";
  faceLight?: boolean;
  wings?: boolean;
  x: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  chestGlow?: number;
  holdingBaby?: boolean;
  isIblis?: boolean;
  isJinn?: boolean;
  floating?: boolean;
  prop?: PuppetPropKind;
  isPharaoh?: boolean;
  isNimrod?: boolean;
  isBilqis?: boolean;
  isHoopoe?: boolean;
  isJibreel?: boolean;
  isProphetMuhammad?: boolean;
  fullBodyLight?: boolean;
  noRug?: boolean;
  archetype?: ActorArchetype;
  wardrobe?: WardrobePreset;
  accent?: string;
  turban?: string;
  facialHair?: string;
  beardColor?: string;
  motion?: MotionLevel;
};

export type BeatTrack = {
  key: NumericWorldKey;
  fromSec: number;
  toSec: number;
  value: number;
  fromValue?: number;
  timing?: "beat" | "chapter";
};

export type BubbleCue = {
  actor: string;
  speaker?: "character" | "narrator";
  text: string;
  fromSec?: number;
  toSec?: number;
  fromPos?: number;
  toPos?: number;
  endMs?: number;
  tone?: BubbleTone;
  left?: number;
  top?: number;
};

export type GiftCue = {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  fromSec: number;
  toSec: number;
};

export type CameraMode =
  | "static"
  | "drift"
  | "pushIn"
  | "pullOut"
  | "panLeft"
  | "panRight"
  | "pan";

export type CameraEasing = "linear" | "easeIn" | "easeOut" | "easeInOut" | "cubicBezier";

export type TransitionKind =
  | "cut"
  | "crossfade"
  | "noorIris"
  | "solarFlare"
  | "sandWipe"
  | "inkWash"
  | "cloudPart"
  | "whipPan"
  | "parallaxDive"
  | "archReveal"
  | "horizonWipe"
  | "lanternIris";

export type TransitionDef = {
  kind: TransitionKind;
  durationMs?: number;
  color?: string;
};

export type CameraKeyframe = {
  at?: number;
  zoom?: number;
  x?: number;
  y?: number;
  roll?: number;
  shake?: number;
};

export type CameraDef = {
  zoom: number;
  x: number;
  y: number;
  roll?: number;
  dof?: number;
  mode?: CameraMode;
  shake?: number;
  easing?: CameraEasing;
  start?: CameraKeyframe;
  end?: CameraKeyframe;
  keyframes?: CameraKeyframe[];
  focusX?: number;
  focusY?: number;
};

export type BeatDirection = {
  v?: number;
  p?: number;
  atMs?: number;
  label?: string;
  mood: Mood;
  scene?: SceneKind;
  biome?: BiomeKind;
  autoAtmosphere?: boolean;
  backdrop?: "outdoor" | "indoor";
  light?: LightConfig;
  motion?: MotionLevel;
  weather?: WeatherConfig;
  framing?: FramingKind;
  fgBlur?: number;
  splitScreen?: SplitScreenConfig;
  spotlight?: SpotlightConfig;
  transition?: TransitionDef;
  world?: Partial<WorldState>;
  cam?: CameraDef;
  actors?: Record<string, ActorCue>;
  bubbles?: BubbleCue[];
  gift?: GiftCue;
  props?: PropCue[];
  fx?: ("bismillah-illumination" | (string & {}))[];
  bubble?: {
    actor: string;
    from: number;
    to: number;
    tone?: BubbleTone;
    text?: string;
  };
  tracks?: BeatTrack[];
};

export type StoryDirection = {
  scene: SceneKind;
  style?: StyleId;
  puppetStyle?: PuppetStyleId;
  format?: VideoFormat;
  biome?: BiomeKind;
  autoAtmosphere?: boolean;
  backdrop?: "outdoor" | "indoor";
  light?: LightConfig;
  motion?: MotionLevel;
  weather?: WeatherConfig;
  framing?: FramingKind;
  fgBlur?: number;
  ambience?: AmbienceConfig;
  splitScreen?: SplitScreenConfig;
  spotlight?: SpotlightConfig;
  textDisplay?: TextDisplayConfig;
  introCard?: ReflectionCardConfig;
  outroCard?: ReflectionCardConfig;
  layout?: "classic" | "reels-safe";
  palette?: Partial<Palette>;
  props?: PropCue[];
  actors: ActorDef[];
  beats: BeatDirection[];
};

export type PropCue = {
  id?: string;
  kind: string;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  opacity?: number;
  pass?: "bg" | "mid" | "fg";
  depth?: number;
  params?: Record<string, unknown>;
};

export const SCENE_WORLDS: Record<string, Partial<WorldState>> = {
  garden: {},
  desert: {
    trees: 0.14,
    palms: 0.3,
    garden: 0,
    walls: 0,
    grapes: 0,
    crops: 0,
    river: 0,
    wealth: 0,
  },
  sea: {
    trees: 0,
    palms: 0.08,
    garden: 0,
    walls: 0,
    grapes: 0,
    crops: 0,
    river: 1,
    wealth: 0,
  },
  cave: {
    trees: 0,
    palms: 0,
    garden: 0,
    walls: 0,
    grapes: 0,
    crops: 0,
    river: 0,
    wealth: 0,
  },
  city: {
    trees: 0.28,
    palms: 0.2,
    garden: 0,
    walls: 0.55,
    grapes: 0,
    crops: 0,
    river: 0,
    wealth: 0.4,
  },
  night: {
    trees: 0.65,
    palms: 0.18,
    garden: 0,
    walls: 0,
    grapes: 0,
    crops: 0,
    river: 0,
    wealth: 0,
  },
  court: {
    trees: 0,
    palms: 0,
    garden: 0,
    walls: 0,
    grapes: 0,
    crops: 0,
    river: 0,
    wealth: 0.3,
    birds: 0.04,
    wind: 0,
    glow: 0.35,
  },
  courtyard: {
    trees: 0,
    palms: 0,
    garden: 0,
    walls: 0,
    grapes: 0,
    crops: 0,
    river: 0,
    wealth: 0,
    crowd: 0,
    birds: 0.08,
    wind: 0.1,
    glow: 0,
  },
  sanctuary: {
    trees: 0,
    palms: 0.1,
    garden: 0,
    walls: 0.8,
    grapes: 0,
    crops: 0,
    river: 0,
    wealth: 0.2,
    crowd: 0,
    birds: 0,
    wind: 0.05,
    glow: 0.4,
    stars: 0.8,
  },
};

export const DEFAULT_WORLD: WorldState = {
  mood: "dawn",
  trees: 1,
  walls: 0,
  garden: 0,
  grapes: 0,
  palms: 0,
  crops: 0,
  river: 0,
  wealth: 0,
  crowd: 0,
  clock: 0,
  glow: 0,
  shadow: 0,
  birds: 0.35,
  wind: 0.22,
  fire: 0,
  rain: 0,
  lightning: 0,
  creation: 0,
  ruin: 0,
  stars: 0,
  rise: 0,
  set: 0,
  waves: 0,
  sandstorm: 0,
};
