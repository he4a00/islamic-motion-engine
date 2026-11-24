/* eslint-disable @remotion/non-pure-animation */
import type { ActorDef, StoryDirection } from "../../engine/story";

export const imranReflectionCast: ActorDef[] = [
  {
    id: "believer",
    name: "الْمُتَأَمِّلُ",
    robe: "#2b2927",
    sash: "#7f6a52",
    wrap: "#1c1a18",
    headwear: "hood",
    faceLight: true,
    archetype: "default",
    x: 730,
    y: 890,
    scale: 0.84,
    flip: true,
    noRug: true,
  },
];

export const imranReflectionDirection: StoryDirection = {
  scene: "imran-dawn-canyon",
  style: "celestial-nocturne",
  backdrop: "outdoor",
  layout: "reels-safe",
  actors: imranReflectionCast,
  beats: [
    // Scene 1a: 3:191 (0ms - 3475ms) — Dawn stillness on canyon ledge
    {
      v: 191,
      p: 1,
      label: "الذكر قيامًا عند الفجر",
      mood: "dawn",
      scene: "imran-dawn-canyon",
      backdrop: "outdoor",
      world: { rise: 0.18, wind: 0.35, glow: 0.45 },
      tracks: [
        { key: "rise", fromSec: 0, toSec: 3.475, value: 0.52 },
      ],
      cam: {
        zoom: 1.05,
        x: -18,
        y: -15,
        focusX: 600,
        focusY: 740,
        start: { zoom: 1.03, x: -24, y: -18 },
        end: { zoom: 1.06, x: 8, y: -14 },
        easing: "easeInOut",
      },
      actors: {
        believer: {
          visible: 1,
          x: 730,
          y: 890,
          scale: 0.84,
          pose: "chest",
          flip: true,
          talking: 0.65,
          chestGlow: 0.72,
        },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 3.475,
          text: "الذين يذكرون الله في جميع أحوالهم، فيبدأون بذكره قيامًا.",
          tone: "calm",
        },
        {
          actor: "believer",
          speaker: "character",
          fromSec: 0, toSec: 3.175,
          text: "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ",
          tone: "faith",
        },
      ],
    },

    // Scene 1b: 3:191 (3475ms - 6702ms) — First sunbeam breaks over sandstone ridge; dewdrop falls
    {
      v: 191,
      p: 3,
      label: "انبلاج شعاع الفجر",
      mood: "dawn",
      scene: "imran-dawn-canyon",
      backdrop: "outdoor",
      world: { rise: 0.55, wind: 0.4, glow: 0.78 },
      tracks: [
        { key: "rise", fromSec: 0, toSec: 3.227, value: 1.0 },
      ],
      cam: {
        zoom: 1.08,
        x: 34,
        y: -12,
        focusX: 640,
        focusY: 740,
        start: { zoom: 1.06, x: 8, y: -14 },
        end: { zoom: 1.09, x: 38, y: -10 },
        easing: "easeOut",
      },
      actors: {
        believer: {
          visible: 1,
          x: 730,
          y: 890,
          scale: 0.84,
          pose: "chest",
          flip: true,
          talking: 0.7,
          chestGlow: 0.88,
        },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 3.227,
          text: "يذكرون الله قيامًا في صلاتهم وحياتهم مع انبلاج الفجر.",
          tone: "calm",
        },
        {
          actor: "believer",
          speaker: "character",
          fromSec: 0, toSec: 3.227,
          text: "لَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",
          tone: "faith",
        },
      ],
    },

    // Scene 2: 3:191 (6702ms - 9035ms) — Seated beneath ancient olive tree beside stream
    {
      v: 191,
      p: 5,
      label: "الذكر قعودًا عند الجدول",
      mood: "gold",
      scene: "imran-olive-stream",
      backdrop: "outdoor",
      transition: { kind: "solarFlare", durationMs: 550, color: "#ffd166" },
      world: { wind: 0.4, river: 0.85, glow: 0.65 },
      tracks: [
        { key: "glow", fromSec: 0, toSec: 2.333, value: 0.95 },
      ],
      cam: {
        zoom: 1.1,
        x: -10,
        y: 0,
        roll: -1.4,
        focusX: 455,
        focusY: 780,
        start: { zoom: 1.04, x: 18, y: -8, roll: 0 },
        end: { zoom: 1.12, x: -16, y: 6, roll: -1.8 },
        easing: "easeInOut",
      },
      actors: {
        believer: {
          visible: 1,
          x: 455,
          y: 862,
          scale: 0.86,
          pose: "sitPray",
          flip: false,
          talking: 0.65,
          chestGlow: 0.78,
        },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 2.333,
          text: "ويذكرونه قعودًا على طمأنينة وسكينة وخشوع.",
          tone: "calm",
        },
        {
          actor: "believer",
          speaker: "character",
          fromSec: 0, toSec: 2.333,
          text: "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَٰهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",
          tone: "faith",
        },
      ],
    },

    // Scene 3: 3:191 (9035ms - 12312ms) — Resting on their right side beside moonlit arched window
    {
      v: 191,
      p: 6,
      label: "الذكر على جنوبهم تحت ضوء القمر",
      mood: "night",
      scene: "imran-moonlit-window",
      backdrop: "indoor",
      transition: { kind: "crossfade", durationMs: 550 },
      world: { wind: 0.35, glow: 0.75, stars: 1.0 },
      cam: {
        zoom: 1.14,
        x: -12,
        y: -15,
        focusX: 460,
        focusY: 660,
        start: { zoom: 1.0, x: 12, y: 12 },
        end: { zoom: 1.24, x: -28, y: -38 },
        easing: "easeIn",
      },
      actors: {
        believer: { visible: 0 },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 3.277,
          text: "وعلى جنوبهم حين يأوون إلى مضاجعهم، لا يغفلون عن ذكره.",
          tone: "calm",
        },
        {
          actor: "believer",
          speaker: "character",
          fromSec: 0, toSec: 3.127,
          left: 525,
          top: 705,
          text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
          tone: "faith",
        },
      ],
    },

    // Scene 4a: 3:191 (12312ms - 15737ms) — Macro dewdrop on cedar needle
    {
      v: 191,
      p: 8,
      label: "التفكر في أصغر آيات الأرض",
      mood: "night",
      scene: "imran-dewdrop-cosmos",
      backdrop: "outdoor",
      transition: { kind: "parallaxDive", durationMs: 520 },
      world: { creation: 0.05, stars: 0.9, glow: 0.6 },
      tracks: [
        { key: "creation", fromSec: 0, toSec: 3.425, value: 0.22 },
      ],
      cam: {
        zoom: 1.26,
        x: 10,
        y: -20,
        focusX: 555,
        focusY: 645,
        start: { zoom: 1.34, x: 18, y: -10 },
        end: { zoom: 1.16, x: 0, y: -25 },
        easing: "easeOut",
      },
      actors: {
        believer: { visible: 0 },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 3.425,
          text: "وهم يتدبرون في خلق السماوات والأرض ودلائل القدرة.",
          tone: "faith",
        },
      ],
    },

    // Scene 4b: 3:191 (15737ms - 18964ms) — Pull-back over alpine granite peaks & turquoise river
    {
      v: 191,
      p: 10,
      label: "الجبال الشاهقة والأنهار الجارية",
      mood: "night",
      scene: "imran-dewdrop-cosmos",
      backdrop: "outdoor",
      world: { creation: 0.42, stars: 0.95, wind: 0.7 },
      tracks: [
        { key: "creation", fromSec: 0, toSec: 3.227, value: 0.64 },
      ],
      cam: {
        zoom: 1.0,
        x: 0,
        y: 10,
        focusX: 540,
        focusY: 660,
        start: { zoom: 1.16, x: 0, y: -20 },
        end: { zoom: 0.96, x: 0, y: 20 },
        easing: "easeInOut",
      },
      actors: {
        believer: { visible: 0 },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 3.227,
          text: "في الجبال الراسية والأنهار الجارية وآفاق الأرض.",
          tone: "faith",
        },
      ],
    },

    // Scene 4c: 3:191 (18964ms - 20652ms) — Upward crane-tilt into deep space nebulae
    {
      v: 191,
      p: 12,
      label: "السماوات والسدم الكونية",
      mood: "night",
      scene: "imran-dewdrop-cosmos",
      backdrop: "outdoor",
      world: { creation: 0.85, stars: 1.0, glow: 0.85 },
      tracks: [
        { key: "creation", fromSec: 0, toSec: 1.688, value: 1.0 },
      ],
      cam: {
        zoom: 0.94,
        x: 0,
        y: -65,
        focusX: 540,
        focusY: 480,
        start: { zoom: 0.96, x: 0, y: 20 },
        end: { zoom: 0.92, x: 0, y: -85 },
        easing: "easeOut",
      },
      actors: {
        believer: { visible: 0 },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 1.688,
          text: "وفي اتساع السماوات والسدم الكونية المضيئة.",
          tone: "faith",
        },
      ],
    },

    // Scene 5a: 3:191 (20652ms - 25070ms) — Golden Fibonacci lattice over spiral galaxy
    {
      v: 191,
      p: 13,
      label: "ربنا ما خلقت هذا باطلًا",
      mood: "night",
      scene: "imran-cosmic-harmony",
      backdrop: "outdoor",
      transition: { kind: "noorIris", durationMs: 600, color: "#f4d35e" },
      world: { glow: 0.35, stars: 1.0 },
      tracks: [
        { key: "glow", fromSec: 0, toSec: 4.418, value: 0.72 },
      ],
      cam: {
        zoom: 1.05,
        x: 0,
        y: 0,
        roll: 1.8,
        focusX: 540,
        focusY: 620,
        start: { zoom: 1.12, x: 0, y: 0, roll: 0 },
        end: { zoom: 1.02, x: 0, y: 0, roll: 2.2 },
        easing: "easeInOut",
      },
      actors: {
        believer: { visible: 0 },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 4.418,
          text: "يا ربنا ما أوجدت هذا الخلق العظيم عبثًا بلا حكمة.",
          tone: "faith",
        },
      ],
    },

    // Scene 5b: 3:191 (25070ms - 28644ms) — Radiant golden bloom of cosmic order
    {
      v: 191,
      p: 17,
      label: "سبحانك رب العالمين",
      mood: "dawn",
      scene: "imran-cosmic-harmony",
      backdrop: "outdoor",
      world: { glow: 0.72, stars: 1.0 },
      tracks: [
        { key: "glow", fromSec: 0, toSec: 3.574, value: 1.0 },
      ],
      cam: {
        zoom: 0.97,
        x: 0,
        y: 0,
        roll: 3.4,
        focusX: 540,
        focusY: 620,
        start: { zoom: 1.02, x: 0, y: 0, roll: 2.2 },
        end: { zoom: 0.95, x: 0, y: 0, roll: 3.6 },
        easing: "easeOut",
      },
      actors: {
        believer: { visible: 0 },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0, toSec: 3.574,
          text: "بل لحكمة بالغة؛ فلك التنزيه الكامل عن كل نقص.",
          tone: "faith",
        },
      ],
    },

    // Scene 6a: 3:191 (28644ms - 31026ms) — Kneeling in du'a shielded by pearlescent veil
    {
      v: 191,
      p: 19,
      label: "فقنا عذاب النار",
      mood: "night",
      scene: "imran-sanctuary-abyss",
      backdrop: "outdoor",
      transition: { kind: "cloudPart", durationMs: 550, color: "#fff8e7" },
      world: { fire: 0.85, glow: 0.65, stars: 0.9 },
      tracks: [
        { key: "fire", fromSec: 0, toSec: 2.382, value: 0.45 },
        { key: "glow", fromSec: 0, toSec: 2.382, value: 0.92 },
      ],
      cam: {
        zoom: 1.06,
        x: 0,
        y: 6,
        focusX: 540,
        focusY: 720,
        start: { zoom: 1.0, x: 0, y: 16 },
        end: { zoom: 1.09, x: 0, y: 0 },
        easing: "easeInOut",
      },
      actors: {
        believer: {
          visible: 1,
          x: 540,
          y: 806,
          scale: 0.86,
          pose: "sitPray",
          flip: false,
          talking: 1,
          chestGlow: 0.95,
        },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "character",
          fromSec: 0, toSec: 2.382,
          text: "فاصرف عنا عذاب النار بفضلك ورحمتك.",
          tone: "faith",
        },
      ],
    },

    // Scene 6b: 3:191 (31026ms - 32616ms) — Abyss dims; believer bathed in safe starlight
    {
      v: 191,
      p: 21,
      label: "السكينة والأمان بنور الدعاء",
      mood: "night",
      scene: "imran-sanctuary-abyss",
      backdrop: "outdoor",
      world: { fire: 0.45, glow: 0.92, stars: 1.0 },
      tracks: [
        { key: "fire", fromSec: 0, toSec: 1.59, value: 0.15 },
        { key: "glow", fromSec: 0, toSec: 1.59, value: 1.0 },
      ],
      cam: {
        zoom: 1.12,
        x: 0,
        y: -22,
        focusX: 540,
        focusY: 700,
        start: { zoom: 1.09, x: 0, y: 0 },
        end: { zoom: 1.13, x: 0, y: -28 },
        easing: "easeOut",
      },
      actors: {
        believer: {
          visible: 1,
          x: 540,
          y: 806,
          scale: 0.86,
          pose: "sitPray",
          flip: false,
          talking: 0.4,
          chestGlow: 1.0,
        },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "character",
          fromSec: 0, toSec: 1.59,
          text: "واحفظنا برحمتك في أمان السكينة.",
          tone: "faith",
        },
      ],
    },
  ],
};
