export type WardrobePreset =
  | "hijazi"
  | "levantine"
  | "ancient-egypt"
  | "babylonian"
  | "bedouin"
  | "scholar"
  | "traveler"
  | "royal"
  | "mariner"
  | "andalusian"
  | "sabaean"
  | "ascetic"
  | "mamluk"
  | "ottoman"
  | "maghrebi"
  | "khorasani";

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
  mariner: {
    id: "mariner",
    label: "Mariner",
    eraNote: "Red Sea and Indian Ocean seafarer tunic in deep slate-indigo with coarse ochre waist wrap.",
    robe: "#284357",
    sash: "#b57c3b",
    wrap: "#dfd3bb",
    headwear: "turban",
    archetype: "laborer",
  },
  andalusian: {
    id: "andalusian",
    label: "Andalusian",
    eraNote: "Classical Cordoban emerald-teal outer robe with saffron brocade sash and crisp ivory turban.",
    robe: "#1e594f",
    sash: "#d19c38",
    wrap: "#f5efe1",
    headwear: "turban",
    archetype: "elder",
  },
  sabaean: {
    id: "sabaean",
    label: "Sabaean",
    eraNote: "Ancient South Arabian terracotta-bronze mantle with lapis sash and cream woven head wrap.",
    robe: "#7a3b2e",
    sash: "#224870",
    wrap: "#ede2c8",
    headwear: "turban",
    archetype: "ancientNoble",
  },
  ascetic: {
    id: "ascetic",
    label: "Ascetic",
    eraNote: "Humble undyed camel-wool garment with simple knotted umber cord and hooded travel cloak.",
    robe: "#9c876c",
    sash: "#5b4633",
    wrap: "#d8ccb4",
    headwear: "hood",
    archetype: "shepherd",
  },
  mamluk: {
    id: "mamluk",
    label: "Mamluk",
    eraNote: "Cairene layered wool qaba robe in deep slate-teal with wide bronze brocade waistband.",
    robe: "#1e4b52",
    sash: "#b45309",
    wrap: "#f3ead8",
    headwear: "turban",
    archetype: "ancientNoble",
  },
  ottoman: {
    id: "ottoman",
    label: "Ottoman",
    eraNote: "Classical Anatolian garnet kaftan coat with burnished gold trim and tall scholarly turban.",
    robe: "#6e2531",
    sash: "#c8962c",
    wrap: "#faf5ea",
    headwear: "turban",
    archetype: "elder",
  },
  maghrebi: {
    id: "maghrebi",
    label: "Maghrebi",
    eraNote: "North African cream wool burnous cloak over indigo tunic with woven Fez-earth belt.",
    robe: "#ebe4d4",
    sash: "#3b4f73",
    wrap: "#d9ccb4",
    headwear: "hood",
    archetype: "default",
  },
  khorasani: {
    id: "khorasani",
    label: "Khorasani",
    eraNote: "Eastern Persian lapis-indigo outer mantle with saffron-ochre silk sash and folded cap wrap.",
    robe: "#273b69",
    sash: "#d49b2a",
    wrap: "#efe4c8",
    headwear: "turban",
    archetype: "elder",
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
