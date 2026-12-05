export type VideoFormat = "vertical" | "landscape" | "square";

export const VIDEO_FORMATS: VideoFormat[] = [
  "vertical",
  "landscape",
  "square",
];

export const DEFAULT_VIDEO_FORMAT: VideoFormat = "vertical";

export const isValidVideoFormat = (value: unknown): value is VideoFormat =>
  typeof value === "string" &&
  (VIDEO_FORMATS as readonly string[]).includes(value);

export type LayoutMode = "classic" | "reels-safe";

export type FormatMetrics = {
  format: VideoFormat;
  width: number;
  height: number;
  stageX: number;
  stageY: number;
  stageWidth: number;
  stageHeight: number;
  /** Inner 1080-wide coordinate viewport mapped cleanly inside the stage rect */
  stageViewBox: string;
  innerStageX: number;
  innerStageY: number;
  innerStageWidth: number;
  innerStageHeight: number;
  cardX: number;
  cardY: number;
  cardWidth: number;
  cardHeight: number;
  isSidePanel: boolean;
};

export const getFormatMetrics = (
  format: VideoFormat = DEFAULT_VIDEO_FORMAT,
  layout: LayoutMode = "reels-safe",
): FormatMetrics => {
  if (format === "landscape") {
    return {
      format: "landscape",
      width: 1920,
      height: 1080,
      stageX: 0,
      stageY: 0,
      stageWidth: 1140,
      stageHeight: 1080,
      stageViewBox: "-30 0 1140 1080",
      innerStageX: 30,
      innerStageY: 0,
      innerStageWidth: 1080,
      innerStageHeight: 1080,
      cardX: 1140,
      cardY: 0,
      cardWidth: 780,
      cardHeight: 1080,
      isSidePanel: true,
    };
  }

  if (format === "square") {
    return {
      format: "square",
      width: 1080,
      height: 1080,
      stageX: 0,
      stageY: 0,
      stageWidth: 1080,
      stageHeight: 640,
      stageViewBox: "-120 160 1320 782",
      innerStageX: 0,
      innerStageY: 0,
      innerStageWidth: 1080,
      innerStageHeight: 640,
      cardX: 0,
      cardY: 640,
      cardWidth: 1080,
      cardHeight: 440,
      isSidePanel: false,
    };
  }

  const stageHeight = layout === "classic" ? 976 : 1116;
  return {
    format: "vertical",
    width: 1080,
    height: 1920,
    stageX: 0,
    stageY: 0,
    stageWidth: 1080,
    stageHeight,
    stageViewBox: "0 0 1080 1920",
    innerStageX: 0,
    innerStageY: 0,
    innerStageWidth: 1080,
    innerStageHeight: stageHeight,
    cardX: 0,
    cardY: stageHeight,
    cardWidth: 1080,
    cardHeight: 1920 - stageHeight,
    isSidePanel: false,
  };
};

export type BiomeKind =
  | "desert"
  | "oasis"
  | "court"
  | "night-city"
  | "cave"
  | "sea"
  | "cosmic"
  | "mountain";

export const BIOME_KINDS: BiomeKind[] = [
  "desert",
  "oasis",
  "court",
  "night-city",
  "cave",
  "sea",
  "cosmic",
  "mountain",
];

export const isValidBiomeKind = (value: unknown): value is BiomeKind =>
  typeof value === "string" &&
  (BIOME_KINDS as readonly string[]).includes(value);

const BIOME_RULES: ReadonlyArray<{ biome: BiomeKind; pattern: RegExp }> = [
  {
    biome: "cave",
    pattern: /\b(cave|hira|ashab-kahf|prison)\b/i,
  },
  {
    biome: "sea",
    pattern: /(sea|ocean|deluge|whale|ship|shore|flood|ark|fleet|nile|harbor|quay)/i,
  },
  {
    biome: "oasis",
    pattern: /(garden|oasis|palm|luqman|good-tree|ibrahim-tree|date-harvest|olive|jannah|vineyard|wheat|harvest|madyan|marib)/i,
  },
  {
    biome: "court",
    pattern: /(court|palace|throne|sheba|pharaoh|babylon|solomon|banquet|sun-temple|moon-temple|council-plaza|temple|marble|souq|bazaar|madinah-courtyard|masjid|mihrab|library|wisdom|aqsa|granary)/i,
  },
  {
    biome: "cosmic",
    pattern: /(cosmic|celestial|sky|stars|imran|barzakh|qiyamah|hereafter|galaxy|heavens|orbit|eclipse|hellfire|jahannam|sirat|abasa|naziat|shams|unseen|malakut|void|resurrection|judgment|reckoning|angels|soul|revelation|descent|horizon|dukhan|mizan)/i,
  },
  {
    biome: "night-city",
    pattern: /(makkah|mecca|city)/i,
  },
  {
    biome: "mountain",
    pattern: /(mountain|mount-|canyon|ridge|crag|cliff|summit|steep-pass|sinai-sacred)/i,
  },
  {
    biome: "desert",
    pattern: /(kaaba|night-desert-camp)/i,
  },
  {
    biome: "night-city",
    pattern: /(night|slumber|moonlit|twilight)/i,
  },
  {
    biome: "desert",
    pattern: /(duha|desert|sinai|thamud|caravan|well|sandstorm|aad|canaan|wilderness|bone-valley|famine|plain|ruins|fire|furnace|hijazi|kaaba|camp|barren-cracked-earth)/i,
  },
  {
    biome: "cave",
    pattern: /(sanctuary|interior|chamber|doorway|workshop|shelter|tent|mushaf|portrait)/i,
  },
];

export const inferBiome = (
  scene: string,
  backdrop?: "outdoor" | "indoor",
): BiomeKind => {
  const normalized = (scene ?? "").trim().toLowerCase();
  if (normalized) {
    for (const rule of BIOME_RULES) {
      if (rule.pattern.test(normalized)) {
        return rule.biome;
      }
    }
  }
  return backdrop === "indoor" ? "court" : "desert";
};
