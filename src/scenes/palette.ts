export type Mood = "dawn" | "gold" | "dusk" | "night" | "grey" | "storm";

export type Palette = {
  paper: string;
  paperDeep: string;
  ink: string;
  inkSoft: string;
  skyTop: string;
  skyBottom: string;
  sun: string;
  sunGlow: string;
  hillFar: string;
  hillNear: string;
  ground: string;
  groundDeep: string;
  teal: string;
  tealLight: string;
  olive: string;
  oliveLight: string;
  saffron: string;
  saffronLight: string;
  terracotta: string;
  wood: string;
  grape: string;
  grapeLight: string;
  date: string;
  water: string;
  waterDeep: string;
  skin: string;
  skinDeep: string;
  cream: string;
};

const DAWN: Palette = {
  paper: "#f0e6ce",
  paperDeep: "#e6d8b9",
  ink: "#24312f",
  inkSoft: "#5b6a64",
  skyTop: "#f8efdb",
  skyBottom: "#eee0c2",
  sun: "#e8b14c",
  sunGlow: "#f5d79a",
  hillFar: "#cbc69b",
  hillNear: "#a9b07c",
  ground: "#c8b780",
  groundDeep: "#af9a63",
  teal: "#2f6e66",
  tealLight: "#86b7a8",
  olive: "#6e7f4c",
  oliveLight: "#a7b77c",
  saffron: "#d9a13b",
  saffronLight: "#f0cb84",
  terracotta: "#b75d42",
  wood: "#8c6742",
  grape: "#7b3f58",
  grapeLight: "#a65d77",
  date: "#c0893c",
  water: "#7fb4ac",
  waterDeep: "#2f6e66",
  skin: "#e6c69e",
  skinDeep: "#d2ab7c",
  cream: "#fbf3e1",
};

const GOLD: Palette = {
  ...DAWN,
  skyTop: "#f8e6b8",
  skyBottom: "#ecc98f",
  sun: "#e9a63c",
  sunGlow: "#f6d79a",
  hillFar: "#cec294",
  hillNear: "#b0b07a",
  ground: "#cdb277",
  groundDeep: "#b39455",
  saffron: "#d59a2f",
  saffronLight: "#f2cd82",
};

const DUSK: Palette = {
  ...DAWN,
  paper: "#ecdbc0",
  paperDeep: "#dfcaa8",
  ink: "#2b2723",
  inkSoft: "#6a5f52",
  skyTop: "#e9c9a6",
  skyBottom: "#dda57f",
  sun: "#df8a4a",
  sunGlow: "#f3c08c",
  hillFar: "#b9a680",
  hillNear: "#8e8c62",
  ground: "#a88e5e",
  groundDeep: "#8b7349",
  olive: "#5f6c45",
  oliveLight: "#8f9d68",
  teal: "#2a5f5b",
  water: "#6f9f9a",
};

const NIGHT: Palette = {
  ...DAWN,
  paper: "#efe6d2",
  paperDeep: "#dfd4bd",
  ink: "#232830",
  inkSoft: "#5d6470",
  skyTop: "#243450",
  skyBottom: "#6f6874",
  sun: "#efe0b8",
  sunGlow: "#c9c2b2",
  hillFar: "#8d8f9c",
  hillNear: "#6c7180",
  ground: "#b3a488",
  groundDeep: "#8f8168",
  olive: "#5f6b56",
  oliveLight: "#8b967e",
  teal: "#2f6369",
  water: "#7f9aa4",
  saffron: "#d9b06a",
  saffronLight: "#efd7a8",
};

const GREY: Palette = {
  ...DAWN,
  paper: "#e5ddc9",
  paperDeep: "#d8cdb4",
  ink: "#2a2b26",
  inkSoft: "#63645a",
  skyTop: "#d9d4c4",
  skyBottom: "#c4bda9",
  sun: "#d8c79f",
  sunGlow: "#e5d9b8",
  hillFar: "#b4ad94",
  hillNear: "#989470",
  ground: "#a99d79",
  groundDeep: "#8c805f",
  olive: "#6c6c4d",
  oliveLight: "#91946b",
  teal: "#3f6a63",
  water: "#8fa39b",
  waterDeep: "#5c716c",
  saffron: "#c8a25a",
  saffronLight: "#ddc79a",
  grape: "#6d4a52",
  grapeLight: "#8d636b",
  date: "#a08a62",
};

const STORM: Palette = {
  ...DAWN,
  paper: "#dcd9cc",
  paperDeep: "#ccc9ba",
  ink: "#1d282c",
  inkSoft: "#54605d",
  skyTop: "#a9b2b7",
  skyBottom: "#8d9a9d",
  sun: "#9aa6a3",
  sunGlow: "#b7c0bd",
  hillFar: "#8f9a95",
  hillNear: "#707d78",
  ground: "#8c8b77",
  groundDeep: "#6f705e",
  olive: "#56624a",
  oliveLight: "#7c8a60",
  teal: "#335f5e",
  water: "#6c8b88",
  waterDeep: "#335f5e",
  saffron: "#c79a45",
  saffronLight: "#dcc188",
};

export const BASE_PALETTES: Record<Mood, Palette> = {
  dawn: DAWN,
  gold: GOLD,
  dusk: DUSK,
  night: NIGHT,
  grey: GREY,
  storm: STORM,
};

export const paletteFor = (mood: Mood): Palette => BASE_PALETTES[mood] ?? GOLD;
