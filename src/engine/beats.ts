import type { Segment, Verse, VideoData } from "./data";
import type { BiomeKind } from "./format";
import {
  DEFAULT_WORLD,
  SCENE_WORLDS,
  type ActorDef,
  type ActorState,
  type BubbleTone,
  type BubbleWord,
  type CameraDef,
  type FramingKind,
  type LightConfig,
  type MotionLevel,
  type NumericWorldKey,
  type PropCue,
  type SplitScreenConfig,
  type SpotlightConfig,
  type StoryDirection,
  type TransitionDef,
  type WeatherConfig,
  type WorldState,
} from "./story";
import { FPS } from "./theme";
import { msToFrames } from "./timeline";

export type {
  ActorState,
  AmbienceConfig,
  AmbienceKind,
  BubbleTone,
  BubbleWord,
  CameraDef,
  FramingKind,
  LightConfig,
  LightDir,
  MotionLevel,
  NumericWorldKey,
  ReflectionCardConfig,
  SplitScreenConfig,
  SpotlightConfig,
  StoryDirection,
  TextDisplayConfig,
  WeatherConfig,
  WeatherKind,
  WorldState,
} from "./story";

export type Beat = {
  key: string;
  label: string;
  startMs: number;
  endMs: number;
  startFrame: number;
  endFrame: number;
  verseKey: string;
  scene: string;
  biome?: BiomeKind;
  autoAtmosphere?: boolean;
  backdrop: "outdoor" | "indoor";
  light?: LightConfig;
  motion?: MotionLevel;
  weather?: WeatherConfig;
  framing?: FramingKind;
  fgBlur?: number;
  splitScreen?: SplitScreenConfig;
  spotlight?: SpotlightConfig;
  sceneTransition?: TransitionDef;
  world: WorldState;
  cam: CameraDef;
  actors: Record<string, ActorState>;
  bubbles: {
    actor: string;
    speaker?: "character" | "narrator";
    tone: BubbleTone;
    startMs: number;
    endMs: number;
    words: BubbleWord[];
    left?: number;
    top?: number;
  }[];
  gift?: {
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
    fromMs: number;
    toMs: number;
  };
  props?: PropCue[];
  fx?: string[];
  bubble?: { actor: string; words: BubbleWord[] };
  tone: BubbleTone;
  tracks: {
    key: NumericWorldKey;
    fromMs: number;
    toMs: number;
    value: number;
    fromValue?: number;
  }[];
};

const baseActor = (def: ActorDef): ActorState => ({
  x: def.x,
  y: def.y,
  scale: def.scale ?? 1,
  visible: 1,
  pose: "stand",
  flip: def.flip ?? false,
  talking: 0,
  chestGlow: def.chestGlow ?? 0,
  holdingBaby: def.holdingBaby ?? false,
  floating: def.floating ?? false,
  noRug: def.noRug ?? false,
  wardrobe: def.wardrobe,
  accent: def.accent,
  turban: def.turban,
  facialHair: def.facialHair,
  beardColor: def.beardColor,
  motion: def.motion,
});

export const buildBeats = (
  data: VideoData,
  direction: StoryDirection,
  fps = FPS,
): Beat[] => {
  const chapterStart = data.audio.chapterStartMs;
  const byKey = new Map(data.verses.map((verse) => [verse.key, verse]));

  const verseForBeat = (def: StoryDirection["beats"][number]) => {
    if (def.v != null && data.surah != null) {
      return byKey.get(`${data.surah}:${def.v}`);
    }
    const rawAt = def.atMs ?? 0;
    const at = rawAt < chapterStart ? chapterStart + rawAt : rawAt;
    return (
      data.verses.find((verse) => at >= verse.startMs && at < verse.endMs) ??
      data.verses[data.verses.length - 1]
    );
  };

  const startMsOf = (def: StoryDirection["beats"][number]): number => {
    if (def.atMs != null) {
      return def.atMs < chapterStart ? chapterStart + def.atMs : def.atMs;
    }
    if (def.v == null) {
      throw new Error("Beat needs either atMs or v");
    }
    const key = data.surah != null ? `${data.surah}:${def.v}` : String(def.v);
    const verse = byKey.get(key) ?? data.verses.find((v) => v.number === def.v);
    if (!verse) {
      throw new Error(`Missing verse ${key}`);
    }
    if (def.p != null && verse.segments) {
      const segment = verse.segments.find(
        (item: Segment) => item.pos === def.p,
      );
      if (segment) return segment.startMs;
    }
    return verse.startMs;
  };

  const beats: Beat[] = direction.beats.map((def, index) => {
    const startMs = startMsOf(def);
    const verse = verseForBeat(def);
    const verseKey = verse?.key ?? "";

    const actors: Record<string, ActorState> = {};
    for (const actor of direction.actors) {
      actors[actor.id] = baseActor(actor);
    }
    for (const [id, cue] of Object.entries(def.actors ?? {})) {
      if (actors[id]) actors[id] = { ...actors[id], ...cue };
    }

    const scene = def.scene ?? direction.scene;
    const world: WorldState = {
      ...DEFAULT_WORLD,
      ...SCENE_WORLDS[scene],
      mood: def.mood,
      ...def.world,
    };

    let bubble: Beat["bubble"];
    if (def.bubble && verse) {
      const segs: Segment[] = (verse as Verse).segments ?? [];
      let filteredSegments = segs.filter(
        (segment) =>
          segment.pos >= def.bubble!.from && segment.pos <= def.bubble!.to,
      );
      if (filteredSegments.length === 0 && segs.length > 0) {
        filteredSegments = segs;
      }
      const bStart = filteredSegments[0]?.startMs ?? verse.startMs ?? startMs;
      const bEnd =
        filteredSegments[filteredSegments.length - 1]?.endMs ??
        verse.endMs ??
        startMs + 5000;

      let words: BubbleWord[];
      if (def.bubble.text) {
        const parts = def.bubble.text.split(/\s+/).filter(Boolean);
        const span = Math.max(1, bEnd - bStart);
        const typingSpan = Math.min(2200, span * 0.55);
        words = parts.map((part, idx) => ({
          text: part,
          startMs: bStart + (typingSpan * idx) / Math.max(1, parts.length - 1),
          endMs: bEnd,
        }));
      } else {
        words = filteredSegments.map((segment) => ({
          text:
            verse.words.find((word) => word.pos === segment.pos)?.text ?? "",
          startMs: segment.startMs,
          endMs: segment.endMs,
        }));
      }
      bubble = { actor: def.bubble.actor, words };
    }

    const bubbles = (def.bubbles ?? []).map((cue) => {
      const segs: Segment[] = (verse as Verse | undefined)?.segments ?? [];
      const fromSeg =
        cue.fromPos != null
          ? segs.find((s) => s.pos === cue.fromPos)
          : undefined;
      const toSeg =
        cue.toPos != null ? segs.find((s) => s.pos === cue.toPos) : undefined;
      const bubbleStart =
        fromSeg?.startMs ?? startMs + (cue.fromSec ?? 0) * 1000;
      const bubbleEnd =
        cue.endMs ??
        toSeg?.endMs ??
        startMs + (cue.toSec ?? (cue.fromSec ?? 0) + 3) * 1000;
      const parts = cue.text.split(/\s+/).filter(Boolean);
      const span = Math.max(1, bubbleEnd - bubbleStart);
      const typingSpan = Math.min(1800, span * 0.45);
      return {
        actor: cue.actor,
        speaker: cue.speaker ?? ("character" as const),
        tone: cue.tone ?? ("faith" as const),
        startMs: bubbleStart,
        endMs: Math.max(bubbleStart + 100, bubbleEnd),
        left: cue.left,
        top: cue.top,
        words: parts.map((text, idx) => ({
          text,
          startMs:
            bubbleStart + (typingSpan * idx) / Math.max(1, parts.length - 1),
          endMs: Math.max(bubbleStart + 100, bubbleEnd),
        })),
      };
    });

    const gift = def.gift
      ? {
          ...def.gift,
          fromMs: startMs + def.gift.fromSec * 1000,
          toMs: startMs + def.gift.toSec * 1000,
        }
      : undefined;

    return {
      key: `${index}-${verseKey}-${def.p ?? 0}`,
      label: def.label ?? "",
      startMs,
      endMs: data.audio.chapterEndMs,
      startFrame: msToFrames(startMs - chapterStart, fps),
      endFrame: msToFrames(data.audio.chapterEndMs - chapterStart, fps),
      verseKey,
      scene,
      biome: def.biome ?? direction.biome,
      autoAtmosphere: def.autoAtmosphere ?? direction.autoAtmosphere,
      backdrop: def.backdrop ?? direction.backdrop ?? "outdoor",
      light: def.light,
      motion: def.motion ?? direction.motion,
      weather: def.weather ?? direction.weather,
      framing: def.framing ?? direction.framing,
      fgBlur: def.fgBlur ?? direction.fgBlur,
      splitScreen: def.splitScreen ?? direction.splitScreen,
      spotlight: def.spotlight ?? direction.spotlight,
      sceneTransition: def.transition,
      world,
      props: def.props ?? direction.props,
      fx: def.fx,
      cam: def.cam ?? { zoom: 1, x: 0, y: 0 },
      actors,
      bubbles,
      gift,
      bubble,
      tone: def.bubble?.tone ?? "boast",
      tracks: (def.tracks ?? []).map((track) => {
        const origin = track.timing === "chapter" ? chapterStart : startMs;
        return {
          key: track.key,
          fromMs: origin + track.fromSec * 1000,
          toMs: origin + track.toSec * 1000,
          value: track.value,
          fromValue: track.fromValue,
        };
      }),
    };
  });

  beats.sort((a, b) => a.startMs - b.startMs);

  beats.forEach((beat, index) => {
    const next = beats[index + 1];
    const endMs = Math.max(
      beat.startMs,
      next ? next.startMs : data.audio.chapterEndMs,
    );
    beat.endMs = endMs;
    beat.endFrame = msToFrames(endMs - chapterStart, fps);
  });

  return beats;
};

export const beatIndexAt = (beats: Beat[], ms: number): number => {
  if (beats.length === 0) return -1;
  let low = 0;
  let high = beats.length - 1;
  let answer = 0;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (beats[mid].startMs <= ms) {
      answer = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return answer;
};
