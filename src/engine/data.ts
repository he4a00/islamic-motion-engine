export type WordEntry = {
  pos: number;
  text: string;
  translation: string | null;
};

export type Segment = {
  pos: number;
  startMs: number;
  endMs: number;
};

export type Verse = {
  key: string;
  number: number;
  text: string;
  english: string | null;
  tafsir: string | null;
  tafsirEnglish: string | null;
  startMs: number;
  endMs: number;
  words: WordEntry[];
  segments: Segment[];
};

export type VideoKind = "quran" | "narration";

export type VideoData = {
  kind: VideoKind;
  id: string;
  title: string;
  lang?: "ar" | "en";
  surah?: number;
  surahName?: string;
  from?: number;
  to?: number;
  reciter?: { id: number; name: string; slug: string };
  narrator?: string;
  audio: {
    file: string;
    durationMs: number;
    chapterStartMs: number;
    chapterEndMs: number;
    remastered?: boolean;
  };
  verses: Verse[];
};

export const parseVideoData = (raw: unknown): VideoData => {
  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid story data: expected an object");
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.id !== "string" || !obj.id) {
    throw new Error("Invalid story data: missing id");
  }
  if (!obj.audio || typeof obj.audio !== "object") {
    throw new Error(`Invalid story data (${obj.id}): missing audio metadata`);
  }
  if (!Array.isArray(obj.verses)) {
    throw new Error(`Invalid story data (${obj.id}): missing verses array`);
  }
  return obj as unknown as VideoData;
};
