/* eslint-disable @remotion/non-pure-animation */
import type { ActorCue, ActorDef, StoryDirection } from "../../engine/story";
import rawData from "./data.json";

const v17 = rawData.verses[0];
const v18 = rawData.verses[1];
const v19 = rawData.verses[2];

const segAt = (verse: typeof v17, idx: number): number =>
  verse.segments[idx]?.startMs ?? verse.startMs;

const segEnd = (verse: typeof v17, idx: number): number =>
  verse.segments[idx]?.endMs ?? verse.endMs;

const durSec = (startMs: number, endMs: number, padEnd = 0.15): number =>
  Math.max(0.8, (endMs - startMs) / 1000 - padEnd);

export const luqmanWisdomCast: ActorDef[] = [
  {
    id: "luqman",
    name: "لُقْمَانُ الْحَكِيمُ",
    robe: "#2F3629",
    sash: "#B45309",
    wrap: "#1E241B",
    headwear: "turban",
    turban: "#E6DFD3",
    prop: "staff",
    faceLight: true,
    archetype: "elder",
    x: 380,
    y: 855,
    scale: 0.78,
    flip: false,
    noRug: true,
  },
  {
    id: "son",
    name: "ابْنُ لُقْمَانَ",
    robe: "#E6DFD3",
    sash: "#8C7A65",
    wrap: "#C6B8A3",
    headwear: "kufi",
    prop: "none",
    archetype: "default",
    x: 630,
    y: 865,
    scale: 0.7,
    flip: true,
    noRug: true,
  },
  {
    id: "helper",
    name: "عَابِرُ سَبِيلٍ مُحْسِنٌ",
    robe: "#2B5B4E",
    sash: "#D97706",
    wrap: "#1E3A34",
    headwear: "turban",
    prop: "none",
    archetype: "default",
    x: 745,
    y: 862,
    scale: 0.72,
    flip: true,
    noRug: true,
  },
  {
    id: "traveler",
    name: "الْمُسَافِرُ",
    robe: "#8D7B68",
    sash: "#5C5346",
    wrap: "#4A3F35",
    headwear: "kufi",
    prop: "none",
    archetype: "elderlyCitizen",
    x: 860,
    y: 874,
    scale: 0.7,
    flip: true,
    noRug: true,
  },
  {
    id: "wrongdoer",
    name: "الْمُعْرِضُ عَنِ الْحَقِّ",
    robe: "#1E293B",
    sash: "#475569",
    wrap: "#0F172A",
    headwear: "hood",
    prop: "none",
    archetype: "default",
    x: 245,
    y: 852,
    scale: 0.72,
    flip: true,
    noRug: true,
  },
  {
    id: "arrogant",
    name: "الْمُخْتَالُ الْفَخُورُ",
    robe: "#7F1D1D",
    sash: "#F59E0B",
    wrap: "#450A0A",
    headwear: "turban",
    turban: "#991B1B",
    prop: "none",
    archetype: "ancientNoble",
    x: 540,
    y: 868,
    scale: 0.84,
    flip: false,
    noRug: true,
  },
  {
    id: "humble1",
    name: "عَابِرٌ",
    robe: "#475569",
    sash: "#94A3B8",
    wrap: "#334155",
    headwear: "kufi",
    archetype: "default",
    x: 165,
    y: 805,
    scale: 0.56,
    flip: false,
    noRug: true,
  },
  {
    id: "humble2",
    name: "عَابِرٌ",
    robe: "#57534E",
    sash: "#A8A29E",
    wrap: "#44403C",
    headwear: "turban",
    archetype: "elderlyCitizen",
    x: 285,
    y: 814,
    scale: 0.58,
    flip: false,
    noRug: true,
  },
  {
    id: "humble3",
    name: "عَابِرٌ",
    robe: "#334155",
    sash: "#64748B",
    wrap: "#1E293B",
    headwear: "hood",
    archetype: "default",
    x: 785,
    y: 812,
    scale: 0.58,
    flip: true,
    noRug: true,
  },
  {
    id: "humble4",
    name: "عَابِرٌ",
    robe: "#6B5B4B",
    sash: "#A8977D",
    wrap: "#4A3F35",
    headwear: "kufi",
    archetype: "default",
    x: 890,
    y: 802,
    scale: 0.55,
    flip: true,
    noRug: true,
  },
  {
    id: "humble5",
    name: "عَابِرٌ",
    robe: "#3F3F46",
    sash: "#71717A",
    wrap: "#27272A",
    headwear: "turban",
    archetype: "default",
    x: 965,
    y: 818,
    scale: 0.57,
    flip: true,
    noRug: true,
  },
];

const INACTIVE: Record<string, ActorCue> = Object.fromEntries(
  luqmanWisdomCast.map((actor) => [actor.id, { visible: 0 }]),
);

const b1Start = segAt(v17, 0);
const b2aStart = segAt(v17, 3);
const b2bStart = segAt(v17, 5);
const b3aStart = segAt(v17, 8);
const b3bStart = segAt(v17, 12);
const b4Start = segAt(v17, 16);

const b5aStart = segAt(v18, 0);
const b5bStart = segAt(v18, 4);
const b5cStart = segAt(v18, 9);

const b6aStart = segAt(v19, 0);
const b6bStart = segAt(v19, 3);
const b7Start = segAt(v19, 6);
const b7bStart = Math.max(b7Start + 800, v19.endMs - 3650);

export const luqmanWisdomDirection: StoryDirection = {
  layout: "reels-safe",
  scene: "luqman-wisdom-prayer",
  style: "desert-fresco",
  backdrop: "indoor",
  actors: luqmanWisdomCast,
  beats: [
    // =========================================================================
    // SCENE 1 (0.0s - 3.45s): Establish Prayer — Dawn Stone Courtyard
    // =========================================================================
    {
      atMs: b1Start,
      label: "يَا بُنَيَّ أَقِمِ الصَّلَاةَ",
      mood: "dawn",
      scene: "luqman-wisdom-prayer",
      backdrop: "indoor",
      world: { wind: 0.14, glow: 0.72, shadow: 0.1 },
      tracks: [
        { key: "glow", fromSec: 0, toSec: 3.4, value: 0.92 },
      ],
      cam: {
        zoom: 1.04,
        x: 0,
        y: -8,
        focusX: 520,
        focusY: 740,
        start: { zoom: 1.0, x: -12, y: -18 },
        end: { zoom: 1.07, x: 8, y: -4 },
        easing: "easeInOut",
      },
      bubbles: [
        {
          actor: "luqman",
          fromSec: 0.15,
          toSec: durSec(b1Start, b2aStart, 0.15),
          text: "يَا بُنَيَّ أَقِمِ الصَّلَاةَ تَامَّةً بِأَرْكَانِهَا وَشُرُوطِهَا",
          tone: "calm",
          left: 540,
          top: 225,
        },
      ],
      actors: {
        ...INACTIVE,
        luqman: { visible: 1, x: 375, y: 855, scale: 0.78, flip: false, pose: "bless", talking: 1 },
        son: { visible: 1, x: 630, y: 868, scale: 0.7, flip: true, pose: "pray", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 2A (3.45s - 6.0s): Enjoin Good — Sunlit Market Side
    // =========================================================================
    {
      atMs: b2aStart,
      label: "وَأْمُرْ بِالْمَعْرُوفِ",
      mood: "gold",
      scene: "luqman-wisdom-market",
      backdrop: "indoor",
      transition: { kind: "solarFlare", durationMs: 450, color: "#FDE68A" },
      world: { wind: 0.22, glow: 0.85, shadow: 0.25 },
      tracks: [
        { key: "glow", fromSec: 0, toSec: 2.5, value: 0.95 },
      ],
      cam: {
        zoom: 1.08,
        x: 45,
        y: -6,
        focusX: 600,
        focusY: 740,
        start: { zoom: 1.06, x: 65, y: -8 },
        end: { zoom: 1.1, x: 20, y: -4 },
        easing: "easeInOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.15,
          toSec: durSec(b2aStart, b2bStart, 0.12),
          text: "وَأْمُرِ النَّاسَ بِفِعْلِ الْخَيْرِ وَالْمَعْرُوفِ",
          tone: "faith",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        son: { visible: 1, x: 525, y: 865, scale: 0.74, flip: false, pose: "present", talking: 0 },
        helper: { visible: 1, x: 695, y: 862, scale: 0.72, flip: false, pose: "bow", talking: 0 },
        traveler: { visible: 1, x: 845, y: 874, scale: 0.69, flip: true, pose: "receive", talking: 0 },
        wrongdoer: { visible: 1, x: 235, y: 852, scale: 0.72, flip: false, pose: "stand", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 2B (6.0s - 8.65s): Forbid Wrong — Shadowed Alleyway Barrier
    // =========================================================================
    {
      atMs: b2bStart,
      label: "وَانْهَ عَنِ الْمُنكَرِ",
      mood: "dusk",
      scene: "luqman-wisdom-market",
      backdrop: "indoor",
      world: { wind: 0.3, glow: 0.55, shadow: 0.55 },
      tracks: [
        { key: "glow", fromSec: 0, toSec: 2.5, value: 0.92 },
        { key: "shadow", fromSec: 0, toSec: 2.5, value: 0.38 },
      ],
      cam: {
        zoom: 1.1,
        x: -45,
        y: -4,
        focusX: 430,
        focusY: 740,
        start: { zoom: 1.09, x: 18, y: -4 },
        end: { zoom: 1.12, x: -58, y: -4 },
        easing: "easeInOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.12,
          toSec: durSec(b2bStart, b3aStart, 0.12),
          text: "وَانْهَهُمْ عَنِ الشَّرِّ وَالْمُنكَرِ بِحِكْمَةٍ وَثَبَاتٍ",
          tone: "rebuke",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        son: { visible: 1, x: 525, y: 865, scale: 0.74, flip: true, pose: "shield", talking: 0 },
        helper: { visible: 1, x: 705, y: 862, scale: 0.72, flip: false, pose: "comforting", talking: 0 },
        traveler: { visible: 1, x: 845, y: 874, scale: 0.69, flip: true, pose: "chest", talking: 0 },
        wrongdoer: { visible: 1, x: 205, y: 854, scale: 0.7, flip: true, pose: "expelled", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 3A (8.65s - 13.80s): Patience Through Storm — 1st Recitation
    // =========================================================================
    {
      atMs: b3aStart,
      label: "وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ (١)",
      mood: "storm",
      scene: "luqman-wisdom-storm",
      backdrop: "indoor",
      transition: { kind: "inkWash", durationMs: 450, color: "#0F172A" },
      world: { wind: 0.95, rain: 0.92, lightning: 0.55, glow: 0.05, shadow: 0.72 },
      tracks: [
        { key: "lightning", fromSec: 0.6, toSec: 3.4, value: 0.75 },
      ],
      cam: {
        zoom: 1.04,
        x: 0,
        y: -8,
        focusX: 540,
        focusY: 735,
        start: { zoom: 1.02, x: 0, y: -12 },
        end: { zoom: 1.08, x: 0, y: -6 },
        easing: "easeInOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.2,
          toSec: durSec(b3aStart, b3bStart, 0.15),
          text: "وَاصْبِرْ عَلَى مَا يُصِيبُكَ مِنَ الْأَذَى فِي سَبِيلِ الْحَقِّ",
          tone: "calm",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        son: { visible: 1, x: 545, y: 832, scale: 0.78, flip: false, pose: "stand", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 3B (13.80s - 19.00s): Patience Through Storm — 2nd Recitation + Horizon Light
    // =========================================================================
    {
      atMs: b3bStart,
      label: "وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ (٢)",
      mood: "storm",
      scene: "luqman-wisdom-storm",
      backdrop: "indoor",
      world: { wind: 0.88, rain: 0.78, lightning: 0.25, glow: 0.25, shadow: 0.52 },
      tracks: [
        { key: "glow", fromSec: 0.2, toSec: 4.8, value: 0.95 },
        { key: "shadow", fromSec: 0.2, toSec: 4.8, value: 0.28 },
      ],
      cam: {
        zoom: 1.12,
        x: 0,
        y: -4,
        focusX: 540,
        focusY: 730,
        start: { zoom: 1.08, x: 0, y: -6 },
        end: { zoom: 1.16, x: 0, y: 0 },
        easing: "easeOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.2,
          toSec: durSec(b3bStart, b4Start, 0.15),
          text: "وَاثْبُتْ عَلَى طَاعَةِ اللَّهِ مَهْمَا اشْتَدَّتِ الشَّدَائِدُ",
          tone: "faith",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        son: { visible: 1, x: 545, y: 832, scale: 0.78, flip: false, pose: "chest", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 4 (19.00s - 24.60s): Matters of True Determination — Cleared Summit
    // =========================================================================
    {
      atMs: b4Start,
      label: "إِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ",
      mood: "gold",
      scene: "luqman-wisdom-summit",
      backdrop: "indoor",
      transition: { kind: "cloudPart", durationMs: 480, color: "#FDE68A" },
      world: { wind: 0.18, rain: 0, glow: 0.96, shadow: 0.04 },
      cam: {
        zoom: 1.0,
        x: 0,
        y: -25,
        focusX: 540,
        focusY: 700,
        start: { zoom: 1.18, x: 0, y: 18 },
        end: { zoom: 0.96, x: 0, y: -32 },
        easing: "easeOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.2,
          toSec: durSec(b4Start, b5aStart, 0.18),
          text: "إِنَّ الصَّبْرَ وَالثَّبَاتَ مِنْ أَعْظَمِ مَا عَزَمَ اللَّهُ عَلَيْهِ وَأَمَرَ بِهِ",
          tone: "faith",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        son: { visible: 1, x: 545, y: 832, scale: 0.78, flip: false, pose: "lookUp", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 5A (24.60s - 29.35s): Warning Against Arrogance — Turning Cheek Away
    // =========================================================================
    {
      atMs: b5aStart,
      label: "وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ",
      mood: "grey",
      scene: "luqman-wisdom-marble",
      backdrop: "indoor",
      transition: { kind: "cut" },
      world: { wind: 0.08, glow: 0.25, shadow: 0.12, clock: 0 },
      cam: {
        zoom: 1.12,
        x: 0,
        y: -5,
        focusX: 540,
        focusY: 740,
        start: { zoom: 1.16, x: 25, y: 0, roll: 3.5 },
        end: { zoom: 1.08, x: -10, y: -8, roll: 5.0 },
        easing: "easeInOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.2,
          toSec: durSec(b5aStart, b5bStart, 0.15),
          text: "لَا تَتَكَبَّرْ وَتُعْرِضْ بِوَجْهِكَ عَنِ النَّاسِ احْتِقَارًا لَهُمْ",
          tone: "warning",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        arrogant: { visible: 1, x: 545, y: 868, scale: 0.84, flip: false, pose: "sneer", talking: 0 },
        humble1: { visible: 1, x: 165, y: 805, scale: 0.56, flip: false, pose: "stand", talking: 0 },
        humble2: { visible: 1, x: 285, y: 814, scale: 0.58, flip: false, pose: "chest", talking: 0 },
        humble3: { visible: 1, x: 785, y: 812, scale: 0.58, flip: true, pose: "stand", talking: 0 },
        humble4: { visible: 1, x: 890, y: 802, scale: 0.55, flip: true, pose: "stand", talking: 0 },
        humble5: { visible: 1, x: 965, y: 818, scale: 0.57, flip: true, pose: "chest", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 5B (29.35s - 33.25s): Strutting Exultantly — Hairline Marble Cracks
    // =========================================================================
    {
      atMs: b5bStart,
      label: "وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا",
      mood: "grey",
      scene: "luqman-wisdom-marble",
      backdrop: "indoor",
      world: { wind: 0.1, glow: 0.2, shadow: 0.25, clock: 0.25 },
      tracks: [
        { key: "clock", fromSec: 0.2, toSec: 3.6, value: 0.95 },
      ],
      cam: {
        zoom: 1.14,
        x: -10,
        y: 12,
        focusX: 540,
        focusY: 760,
        start: { zoom: 1.12, x: -10, y: 6, roll: 5.0 },
        end: { zoom: 1.18, x: -24, y: 18, roll: 5.8 },
        easing: "easeInOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.15,
          toSec: durSec(b5bStart, b5cStart, 0.15),
          text: "وَلَا تَمْشِ فِي الْأَرْضِ مُتَبَخْتِرًا مُعْجَبًا بِنَفْسِكَ",
          tone: "rebuke",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        arrogant: { visible: 1, x: 540, y: 874, scale: 0.86, flip: false, pose: "proud", talking: 0 },
        humble1: { visible: 1, x: 165, y: 805, scale: 0.56, flip: false, pose: "stand", talking: 0 },
        humble2: { visible: 1, x: 285, y: 814, scale: 0.58, flip: false, pose: "stand", talking: 0 },
        humble3: { visible: 1, x: 785, y: 812, scale: 0.58, flip: true, pose: "stand", talking: 0 },
        humble4: { visible: 1, x: 890, y: 802, scale: 0.55, flip: true, pose: "stand", talking: 0 },
        humble5: { visible: 1, x: 965, y: 818, scale: 0.57, flip: true, pose: "stand", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 5C (33.25s - 41.10s): Hollow Emptiness of Arrogance — Tarnished Mirrors
    // =========================================================================
    {
      atMs: b5cStart,
      label: "إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ",
      mood: "night",
      scene: "luqman-wisdom-marble",
      backdrop: "indoor",
      world: { wind: 0.05, glow: 0.15, shadow: 0.35, clock: 0.95 },
      tracks: [
        { key: "shadow", fromSec: 0.2, toSec: 7.4, value: 0.92 },
        { key: "glow", fromSec: 0.2, toSec: 7.4, value: 0.02 },
      ],
      cam: {
        zoom: 0.96,
        x: 0,
        y: -14,
        focusX: 540,
        focusY: 730,
        start: { zoom: 1.16, x: -20, y: 12, roll: 5.5 },
        end: { zoom: 0.94, x: 0, y: -18, roll: 0 },
        easing: "easeOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.25,
          toSec: durSec(b5cStart, b6aStart, 0.2),
          text: "إِنَّ اللَّهَ لَا يُحِبُّ كُلَّ مُتَكَبِّرٍ مُتَبَاهٍ فِي نَفْسِهِ وَهَيْئَتِهِ وَقَوْلِهِ",
          tone: "denial",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        arrogant: { visible: 1, x: 540, y: 868, scale: 0.78, flip: false, pose: "dismiss", talking: 0 },
        humble1: { visible: 1, x: 165, y: 805, scale: 0.56, flip: false, pose: "stand", talking: 0 },
        humble2: { visible: 1, x: 285, y: 814, scale: 0.58, flip: false, pose: "stand", talking: 0 },
        humble3: { visible: 1, x: 785, y: 812, scale: 0.58, flip: true, pose: "stand", talking: 0 },
        humble4: { visible: 1, x: 890, y: 802, scale: 0.55, flip: true, pose: "stand", talking: 0 },
        humble5: { visible: 1, x: 965, y: 818, scale: 0.57, flip: true, pose: "stand", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 6A (41.10s - 44.25s): Moderate Pace — Sunlit Olive Garden Path
    // =========================================================================
    {
      atMs: b6aStart,
      label: "وَاقْصِدْ فِي مَشْيِكَ",
      mood: "gold",
      scene: "luqman-wisdom-garden",
      backdrop: "indoor",
      transition: { kind: "crossfade", durationMs: 500 },
      world: { wind: 0.14, glow: 0.85, river: 0.6, shadow: 0.04 },
      cam: {
        zoom: 1.06,
        x: -20,
        y: -8,
        focusX: 520,
        focusY: 745,
        start: { zoom: 1.04, x: -45, y: -10, roll: 0 },
        end: { zoom: 1.08, x: 15, y: -6, roll: 0 },
        easing: "easeInOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.15,
          toSec: durSec(b6aStart, b6bStart, 0.1),
          text: "تَوَاضَعْ فِي مَشْيِكَ بَيْنَ النَّاسِ بِتَوَسُّطٍ وَسَكِينَةٍ",
          tone: "calm",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        son: { visible: 1, x: 485, y: 862, scale: 0.75, flip: false, pose: "walk", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 6B (44.25s - 47.75s): Lower Your Voice — Tranquil Water Channel Ripple
    // =========================================================================
    {
      atMs: b6bStart,
      label: "وَاغْضُضْ مِن صَوْتِكَ",
      mood: "gold",
      scene: "luqman-wisdom-garden",
      backdrop: "indoor",
      world: { wind: 0.08, glow: 0.9, river: 0.95, shadow: 0.04 },
      cam: {
        zoom: 1.14,
        x: 45,
        y: 8,
        focusX: 640,
        focusY: 775,
        start: { zoom: 1.08, x: 15, y: -6 },
        end: { zoom: 1.18, x: 65, y: 12 },
        easing: "easeInOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.15,
          toSec: durSec(b6bStart, b7Start, 0.12),
          text: "وَاخْفِضْ مِنْ صَوْتِكَ فَلَا تَرْفَعْهُ بِلَا حَاجَةٍ",
          tone: "calm",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
        son: { visible: 1, x: 545, y: 862, scale: 0.75, flip: false, pose: "chest", talking: 0 },
      },
    },

    // =========================================================================
    // SCENE 7A (47.75s - 51.50s): Disagreeable Sounds — Braying Donkey & Startled Birds
    // =========================================================================
    {
      atMs: b7Start,
      label: "إِنَّ أَنكَرَ الْأَصْوَاتِ",
      mood: "dusk",
      scene: "luqman-wisdom-dusk",
      backdrop: "indoor",
      transition: { kind: "whipPan", durationMs: 380 },
      world: { wind: 0.85, birds: 0.15, shadow: 0.35, glow: 0.2 },
      tracks: [
        { key: "birds", fromSec: 0.2, toSec: 3.6, value: 0.95 },
      ],
      cam: {
        zoom: 1.1,
        x: 0,
        y: -6,
        shake: 0.28,
        focusX: 540,
        focusY: 740,
        start: { zoom: 1.12, x: 15, y: -6 },
        end: { zoom: 1.08, x: 0, y: -8 },
        easing: "easeOut",
      },
      bubbles: [
        {
          actor: "luqman",
          speaker: "narrator",
          fromSec: 0.2,
          toSec: durSec(b7Start, segEnd(v19, 10), 0.35),
          text: "إِنَّ أَقْبَحَ الْأَصْوَاتِ وَأَبْغَضَهَا لَصَوْتُ الْحَمِيرِ الْمُرْتَفِعِ",
          tone: "warning",
          left: 540,
          top: 215,
        },
      ],
      actors: {
        ...INACTIVE,
      },
    },

    // =========================================================================
    // SCENE 7B (51.50s - 55.15s): Sobering Twilight Stillness & Pull-Back
    // =========================================================================
    {
      atMs: b7bStart,
      label: "لَصَوْتُ الْحَمِيرِ",
      mood: "night",
      scene: "luqman-wisdom-dusk",
      backdrop: "indoor",
      world: { wind: 0.08, birds: 0.98, shadow: 0.45, glow: 0.08 },
      tracks: [
        { key: "shadow", fromSec: 0.1, toSec: 3.4, value: 0.88 },
      ],
      cam: {
        zoom: 0.96,
        x: 0,
        y: -18,
        focusX: 540,
        focusY: 730,
        start: { zoom: 1.08, x: 0, y: -8 },
        end: { zoom: 0.95, x: 0, y: -22 },
        easing: "easeOut",
      },
      actors: {
        ...INACTIVE,
      },
    },
  ],
};
