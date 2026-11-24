export type WardrobePreset =
  | "hijazi"
  | "levantine"
  | "ancient-egypt"
  | "babylonian"
  | "bedouin"
  | "scholar"
  | "traveler"
  | "royal";

export type PuppetHeadwear = "hood" | "turban" | "hijab" | "kufi" | "nemes";

export type PuppetArchetype =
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

export interface WardrobeDefaults {
  id: WardrobePreset;
  label: string;
  eraNote: string;
  robe: string;
  sash: string;
  wrap: string;
  headwear: PuppetHeadwear;
  archetype: PuppetArchetype;
}

export const WARDROBE_DEFAULTS: Record<WardrobePreset, WardrobeDefaults> = {
  hijazi: {
    id: "hijazi",
    label: "Hijazi",
    eraNote: "Classical Hijazi natural linen robe, woven crimson-ochre waist wrap, and cotton turban.",
    robe: "#e8dfd0",
    sash: "#8f4a2e",
    wrap: "#d8cbb2",
    headwear: "turban",
    archetype: "default",
  },
  levantine: {
    id: "levantine",
    label: "Levantine",
    eraNote: "Historic Bilad al-Sham indigo-dyed wool tunic, saffron sash, and cream woven shawl.",
    robe: "#2c515c",
    sash: "#c48f3a",
    wrap: "#ede3cf",
    headwear: "turban",
    archetype: "merchant",
  },
  "ancient-egypt": {
    id: "ancient-egypt",
    label: "Ancient Egypt",
    eraNote: "Nile Valley bleached linen garment with lapis lazuli trim and Pharaonic nemes headdress.",
    robe: "#efe6d2",
    sash: "#1e3a8a",
    wrap: "#d9a441",
    headwear: "nemes",
    archetype: "ancientNoble",
  },
  babylonian: {
    id: "babylonian",
    label: "Babylonian",
    eraNote: "Mesopotamian dyed wool mantle in deep plum-terracotta with burnished bronze trim.",
    robe: "#6b2d3e",
    sash: "#c78b2a",
    wrap: "#bfa06a",
    headwear: "turban",
    archetype: "ancientNoble",
  },
  bedouin: {
    id: "bedouin",
    label: "Bedouin",
    eraNote: "Desert pastoral earth-spun wool abaya with rust sash and sun-shielding headscarf.",
    robe: "#8a6848",
    sash: "#a84f32",
    wrap: "#dfd2b8",
    headwear: "hood",
    archetype: "shepherd",
  },
  scholar: {
    id: "scholar",
    label: "Scholar",
    eraNote: "Dignified dark sage jubbah, muted gold trim, and full ivory scholar turban.",
    robe: "#2b4942",
    sash: "#b8892a",
    wrap: "#f4efe2",
    headwear: "turban",
    archetype: "elder",
  },
  traveler: {
    id: "traveler",
    label: "Traveler",
    eraNote: "Weathered olive-umber wayfarer cloak with sturdy leather sash and hooded travel wrap.",
    robe: "#5c6348",
    sash: "#966238",
    wrap: "#cbbca0",
    headwear: "hood",
    archetype: "merchant",
  },
  royal: {
    id: "royal",
    label: "Royal",
    eraNote: "Sovereign court robe in deep burgundy with gold brocade sash and ceremonial headwear.",
    robe: "#6e2636",
    sash: "#d4a02c",
    wrap: "#efe0b9",
    headwear: "turban",
    archetype: "monarch",
  },
};

export const WARDROBE_PRESETS = Object.keys(
  WARDROBE_DEFAULTS,
) as WardrobePreset[];

export const isValidWardrobePreset = (
  value: unknown,
): value is WardrobePreset =>
  typeof value === "string" &&
  Object.prototype.hasOwnProperty.call(WARDROBE_DEFAULTS, value);
