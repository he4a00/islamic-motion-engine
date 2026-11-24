import type { VideoData } from "./data";
import { FPS } from "./theme";

export const msToFrames = (ms: number, fps = FPS): number =>
  Math.round((ms / 1000) * fps);

export const framesToMs = (frames: number, fps = FPS): number =>
  (frames / fps) * 1000;

export type TimedWord = {
  index: number;
  verseKey: string;
  verseNumber: number;
  pos: number;
  text: string;
  translation: string | null;
  startMs: number;
  endMs: number;
  startFrame: number;
  endFrame: number;
};

export const buildWords = (data: VideoData, fps = FPS): TimedWord[] => {
  const words: TimedWord[] = [];
  for (const verse of data.verses) {
    const byPos = new Map(verse.words.map((word) => [word.pos, word]));
    for (const segment of verse.segments) {
      const word = byPos.get(segment.pos);
      if (!word) continue;
      words.push({
        index: words.length,
        verseKey: verse.key,
        verseNumber: verse.number,
        pos: segment.pos,
        text: word.text,
        translation: word.translation,
        startMs: segment.startMs,
        endMs: segment.endMs,
        startFrame: msToFrames(segment.startMs - data.audio.chapterStartMs, fps),
        endFrame: msToFrames(segment.endMs - data.audio.chapterStartMs, fps),
      });
    }
  }
  return words;
};

export const wordAtFrame = (
  words: TimedWord[],
  frame: number,
): TimedWord | null => {
  if (words.length === 0) return null;
  if (frame < words[0].startFrame) return null;
  let low = 0;
  let high = words.length - 1;
  let answer = 0;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (words[mid].startFrame <= frame) {
      answer = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return words[answer];
};
