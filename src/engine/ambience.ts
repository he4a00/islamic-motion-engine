import type { AmbienceKind } from "./story";
import { clamp01 } from "./theme";
import type { TimedWord } from "./timeline";

export const AMBIENCE_FILES: Record<Exclude<AmbienceKind, "none">, string> = {
  "desert-wind": "audio/ambience/desert-wind.mp3",
  "ocean-waves": "audio/ambience/ocean-waves.mp3",
  "gentle-rain": "audio/ambience/gentle-rain.mp3",
  "night-crickets": "audio/ambience/night-crickets.mp3",
  "courtyard-birds": "audio/ambience/courtyard-birds.mp3",
  "campfire-crackle": "audio/ambience/campfire-crackle.mp3",
};

/**
 * Pure deterministic auto-ducking volume curve for ambient nature loops.
 * Ducks smoothly toward duckVolume whenever Quranic recitation words are active,
 * and fades cleanly in/out across chapter boundaries.
 */
export const computeAmbienceVolume = (
  frame: number,
  fps: number,
  durationInFrames: number,
  words: TimedWord[],
  baseVolume = 0.16,
  duckVolume = 0.05,
): number => {
  const safeFps = Math.max(1, fps);
  const fadeFrames = Math.max(6, Math.round(safeFps * 0.4));
  const fadeIn = clamp01(frame / fadeFrames);
  const fadeOut = clamp01((durationInFrames - frame) / fadeFrames);
  const envelope = Math.min(fadeIn, fadeOut);

  let activeFactor = 0;
  for (const w of words) {
    if (frame >= w.startFrame - 4 && frame <= w.endFrame + 6) {
      activeFactor = 1;
      break;
    }
  }

  const target = baseVolume + (duckVolume - baseVolume) * activeFactor;
  return Math.max(0, Math.min(1, target * envelope));
};
