#!/usr/bin/env node
/**
 * Interactive & CLI Story Creator for Islamic Motion Engine.
 * Prepares audio + Uthmani/Tafsir data via prepare-story.mjs, scaffolds a craft-checked
 * src/stories/<slug>/direction.ts, and registers the story in src/stories/index.ts.
 *
 * Usage:
 *   Interactive:
 *     node scripts/cli.mjs new
 *   Non-interactive:
 *     node scripts/cli.mjs new --id surah-asr --surah 103 --from 1 --to 3 --style illuminated-manuscript --puppet-style miniature-folio --format vertical --biome desert [--dry-run]
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { spawnSync } from "node:child_process";
import {
  assertSafeSlug,
  BIOME_KINDS,
  FORMAT_DETAILS,
  parseArgs,
  PUPPET_STYLE_DETAILS,
  PUPPET_STYLE_IDS,
  registerStoryInIndex,
  SAFE_RECITERS,
  STYLE_DETAILS,
  STYLE_IDS,
  toCamelCase,
  toPascalCase,
  VIDEO_FORMATS,
} from "./lib/pipeline-utils.mjs";

const BIOME_DEFAULT_SCENE = {
  desert: { scene: "duha-dawn", backdrop: "outdoor", mood: "gold" },
  oasis: { scene: "garden", backdrop: "outdoor", mood: "dawn" },
  court: { scene: "courtyard", backdrop: "outdoor", mood: "dusk" },
  "night-city": { scene: "mecca-night", backdrop: "outdoor", mood: "night" },
  cave: { scene: "cave-sanctuary", backdrop: "indoor", mood: "night" },
  sea: { scene: "ocean", backdrop: "outdoor", mood: "dawn" },
  cosmic: { scene: "celestial", backdrop: "outdoor", mood: "night" },
  mountain: { scene: "mount-sinai-night", backdrop: "outdoor", mood: "night" },
};

const STORY_TEMPLATES = {
  parable: {
    style: "parchment-storybook",
    puppetStyle: "storybook",
    biome: "oasis",
    scene: "barren-cracked-earth",
    ambience: { kind: "courtyard-birds", volume: 0.14 },
    framing: "parable",
    pose: "present",
  },
  "prophet-story": {
    style: "illuminated-manuscript",
    puppetStyle: "miniature-folio",
    biome: "desert",
    scene: "madyan-watering-well",
    ambience: { kind: "desert-wind", volume: 0.15 },
    framing: "none",
    pose: "leanCane",
  },
  "cosmic-reflection": {
    style: "celestial-nocturne",
    puppetStyle: "shadow-silhouette",
    biome: "cosmic",
    scene: "mizan-scales-cosmos",
    ambience: { kind: "night-crickets", volume: 0.12 },
    framing: "none",
    pose: "lookUp",
  },
  dua: {
    style: "ottoman-iznik",
    puppetStyle: "storybook",
    biome: "court",
    scene: "masjid-mihrab-dawn",
    ambience: { kind: "courtyard-birds", volume: 0.11 },
    framing: "none",
    pose: "pray",
  },
};
const TEMPLATE_IDS = Object.keys(STORY_TEMPLATES);

const args = parseArgs(process.argv.slice(2));

if (args.help === "true" || args.h === "true") {
  console.log(`Islamic Motion Engine - New Story Creator

Usage:
  Interactive mode:
    node scripts/cli.mjs new

  Non-interactive mode:
    node scripts/cli.mjs new --id <slug> (--surah <N> --from <A> --to <B> [--reciter 6] | --audio <file>) [options]

Options:
  --id <slug>                Story directory slug (lowercase kebab-case, e.g. surah-asr)
  --surah <1-114>            Surah number
  --from <ayah>              Starting ayah
  --to <ayah>                Ending ayah (defaults to --from)
  --reciter <id>             Copyright-safe reciter ID (default: 6 Al-Husary)
  --audio <path>             Local audio file path (transcoded to -16 LUFS MP3)
  --title <text>             Custom story title
  --style <styleId>          Visual style (${STYLE_IDS.join(", ")})
  --puppet-style <id>        Puppet style (${PUPPET_STYLE_IDS.join(", ")})
  --format <format>          Video format (${VIDEO_FORMATS.join(", ")})
  --biome <biome>            Primary biome (${BIOME_KINDS.join(", ")})
  --template <name>          Starter template (${TEMPLATE_IDS.join(", ")})
  --scene <sceneKey>         Override default starter scene set key
  --force                    Overwrite existing direction.ts if present
  --dry-run                  Preview generated direction.ts and registration without writing files
`);
  process.exit(0);
}

const dryRun = args["dry-run"] === "true";
const force = args.force === "true";

const pickFromList = async (rl, title, items, detailsMap, defaultIndex = 0) => {
  console.log(`\n${title}:`);
  items.forEach((item, idx) => {
    const desc = detailsMap?.[item] ? ` - ${detailsMap[item]}` : "";
    console.log(`  ${idx + 1}. ${item}${desc}`);
  });
  const ans = (
    await rl.question(`Choose [1-${items.length}] (default ${defaultIndex + 1}): `)
  ).trim();
  if (!ans) return items[defaultIndex];
  const n = Number(ans) - 1;
  if (Number.isInteger(n) && n >= 0 && n < items.length) return items[n];
  if (items.includes(ans)) return ans;
  return items[defaultIndex];
};

let slug = args.id ? assertSafeSlug(args.id).toLowerCase() : null;
let audioPath = args.audio ? String(args.audio).trim() : null;
let surah = args.surah !== undefined ? Number(args.surah) : undefined;
let from = args.from !== undefined ? Number(args.from) : undefined;
let to = args.to !== undefined ? Number(args.to) : from;
let reciter = args.reciter !== undefined ? Number(args.reciter) : 6;
let title = args.title ? String(args.title).trim() : undefined;
let style = args.style ?? null;
let puppetStyle = args["puppet-style"] ?? args.puppetStyle ?? null;
let format = args.format ?? null;
let biome = args.biome ?? null;
const templateId = args.template ? String(args.template).trim() : null;
if (templateId && !STORY_TEMPLATES[templateId]) {
  console.error(
    `Unknown template "${templateId}". Valid templates: ${TEMPLATE_IDS.join(", ")}`,
  );
  process.exit(1);
}
const tpl = templateId ? STORY_TEMPLATES[templateId] : null;
if (tpl) {
  style = style ?? tpl.style;
  puppetStyle = puppetStyle ?? tpl.puppetStyle;
  biome = biome ?? tpl.biome;
}

const needsPrompts =
  !slug || (!audioPath && (!surah || !from));

if (needsPrompts) {
  if (!process.stdin.isTTY) {
    console.error(
      "Missing required flags for non-interactive mode. Provide --id and either (--surah S --from A --to B) or (--audio path). Use --help for options.",
    );
    process.exit(1);
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    console.log("Islamic Motion Engine - Create a New Story\n");

    if (!slug) {
      const rawSlug = (
        await rl.question("Story slug (kebab-case, e.g. surah-asr): ")
      ).trim();
      slug = assertSafeSlug(rawSlug).toLowerCase();
    }

    if (!audioPath && (!surah || !from)) {
      const modeAns = (
        await rl.question(
          "Audio source: [1] Quran.com safe reciter API (default)  [2] Local audio file: ",
        )
      ).trim();
      if (modeAns === "2") {
        audioPath = (await rl.question("Local audio file path: ")).trim();
        const sAns = (
          await rl.question("Surah number (1-114, required for Uthmani alignment): ")
        ).trim();
        const fAns = (await rl.question("Starting ayah: ")).trim();
        const tAns = (await rl.question("Ending ayah: ")).trim();
        surah = Number(sAns);
        from = Number(fAns);
        to = tAns ? Number(tAns) : from;
      } else {
        surah = Number((await rl.question("Surah number (1-114): ")).trim());
        from = Number((await rl.question("Starting ayah: ")).trim());
        const tAns = (await rl.question(`Ending ayah (default ${from}): `)).trim();
        to = tAns ? Number(tAns) : from;

        console.log("\nCopyright-safe reciters:");
        for (const [id, meta] of Object.entries(SAFE_RECITERS)) {
          console.log(`  ${id.padStart(3)}: ${meta.name} (${meta.slug})`);
        }
        const recAns = (
          await rl.question("Safe reciter ID (default 6 - Al-Husary): ")
        ).trim();
        reciter = recAns ? Number(recAns) : 6;
      }
    }

    if (!style) {
      style = await pickFromList(rl, "Visual style", STYLE_IDS, STYLE_DETAILS, 0);
    }
    if (!puppetStyle) {
      puppetStyle = await pickFromList(
        rl,
        "Puppet style",
        PUPPET_STYLE_IDS,
        PUPPET_STYLE_DETAILS,
        0,
      );
    }
    if (!format) {
      format = await pickFromList(
        rl,
        "Video format",
        VIDEO_FORMATS,
        FORMAT_DETAILS,
        0,
      );
    }
    if (!biome) {
      biome = await pickFromList(rl, "Primary biome", BIOME_KINDS, null, 0);
    }
  } finally {
    rl.close();
  }
}

style = style ?? "parchment-storybook";
puppetStyle = puppetStyle ?? "storybook";
format = format ?? "vertical";
biome = biome ?? "desert";

if (!STYLE_IDS.includes(style)) {
  console.error(`Unknown style "${style}". Valid styles: ${STYLE_IDS.join(", ")}`);
  process.exit(1);
}
if (!PUPPET_STYLE_IDS.includes(puppetStyle)) {
  console.error(
    `Unknown puppet style "${puppetStyle}". Valid puppet styles: ${PUPPET_STYLE_IDS.join(", ")}`,
  );
  process.exit(1);
}
if (!VIDEO_FORMATS.includes(format)) {
  console.error(
    `Unknown format "${format}". Valid formats: ${VIDEO_FORMATS.join(", ")}`,
  );
  process.exit(1);
}
if (!BIOME_KINDS.includes(biome)) {
  console.error(
    `Unknown biome "${biome}". Valid biomes: ${BIOME_KINDS.join(", ")}`,
  );
  process.exit(1);
}

const biomeDefaults = BIOME_DEFAULT_SCENE[biome] ?? BIOME_DEFAULT_SCENE.desert;
const sceneKey = args.scene
  ? String(args.scene).trim()
  : (tpl?.scene ?? biomeDefaults.scene);
const backdrop = biomeDefaults.backdrop;
const mood = biomeDefaults.mood;

const prepareArgv = ["scripts/prepare-story.mjs", "--id", slug];
if (audioPath) {
  prepareArgv.push("--audio", audioPath);
} else {
  prepareArgv.push("--reciter", String(reciter));
}
if (surah !== undefined && Number.isFinite(surah)) {
  prepareArgv.push("--surah", String(surah));
}
if (from !== undefined && Number.isFinite(from)) {
  prepareArgv.push("--from", String(from));
}
if (to !== undefined && Number.isFinite(to)) {
  prepareArgv.push("--to", String(to));
}
if (title) {
  prepareArgv.push("--title", title);
}

const compId = toPascalCase(slug);
const camel = toCamelCase(slug);
const castExport = `${camel}Cast`;
const directionExport = `${camel}Direction`;
const directionPath = path.resolve("src/stories", slug, "direction.ts");
const dataPath = path.resolve("src/stories", slug, "data.json");

const buildDirectionSource = (verses) => {
  const effectiveVerses =
    verses && verses.length > 0
      ? verses
      : [
          {
            number: from ?? 1,
            text: "بداية القصة",
            tafsir: "أضف معنى الآية من التفسير الميسر هنا.",
            startMs: 0,
            endMs: 4000,
          },
        ];

  const beatsBlocks = effectiveVerses.map((v, idx) => {
    const durSec = Math.max(
      1.2,
      Number((((v.endMs ?? 4000) - (v.startMs ?? 0)) / 1000 - 0.2).toFixed(2)),
    );
    const bubbleText =
      v.tafsir ||
      v.text ||
      "أضف معنى الآية من التفسير الميسر هنا.";
    const camMode = idx % 2 === 0 ? "pushIn" : "pullOut";
    const startZoom = idx % 2 === 0 ? 1.02 : 1.12;
    const endZoom = idx % 2 === 0 ? 1.14 : 1.02;

    return `    {
      v: ${Number(v.number ?? idx + 1)},
      p: 1,
      ${idx === 0 ? "atMs: 0," : ""}
      label: ${JSON.stringify(String(v.text ?? `Beat ${idx + 1}`).slice(0, 48))},
      scene: ${JSON.stringify(sceneKey)},
      backdrop: ${JSON.stringify(backdrop)},
      mood: ${JSON.stringify(mood)},
      world: { glow: 0.72, rise: 0.55, wind: 0.2 },
      cam: {
        zoom: 1.06,
        x: 0,
        y: -15,
        mode: ${JSON.stringify(camMode)},
        easing: "easeInOut",
        start: { zoom: ${startZoom}, x: -12, y: -15 },
        end: { zoom: ${endZoom}, x: 12, y: -25 },
      },
      bubbles: [
        {
          actor: "believer",
          speaker: "narrator",
          fromSec: 0.15,
          toSec: ${durSec},
          text: ${JSON.stringify(bubbleText)},
          tone: "calm",
        },
      ],
      actors: {
        ...ALL_HIDDEN,
        believer: {
          visible: 1,
          x: 540,
          y: 895,
          scale: 0.92,
          pose: ${idx === 0 ? JSON.stringify(tpl?.pose ?? "lookUp") : '"chest"'},
          flip: false,
          chestGlow: 0.45,
        },
      },
    },`.replace(/\n\s*\n/g, "\n");
  });

  return `/* eslint-disable @remotion/non-pure-animation */
import type { ActorDef, StoryDirection } from "../../engine/story";

export const ${castExport}: ActorDef[] = [
  {
    id: "believer",
    name: "الْمُتَأَمِّلُ",
    robe: "#1e3a5f",
    sash: "#d97706",
    wrap: "#f5f0e1",
    headwear: "turban",
    archetype: "default",
    noRug: true,
    x: 540,
    y: 895,
    scale: 0.92,
  },
];

const ALL_HIDDEN = {
  believer: { visible: 0 },
};

export const ${directionExport}: StoryDirection = {
  scene: ${JSON.stringify(sceneKey)},
  style: ${JSON.stringify(style)},
  puppetStyle: ${JSON.stringify(puppetStyle)},
  format: ${JSON.stringify(format)},
  biome: ${JSON.stringify(biome)},
  backdrop: ${JSON.stringify(backdrop)},
  layout: "reels-safe",${tpl?.ambience ? `\n  ambience: ${JSON.stringify(tpl.ambience)},` : ""}${tpl?.framing && tpl.framing !== "none" ? `\n  framing: ${JSON.stringify(tpl.framing)},` : ""}
  actors: ${castExport},
  beats: [
${beatsBlocks.join("\n")}
  ],
};
`;
};

if (dryRun) {
  console.log("[dry-run] Planned prepare command:");
  console.log(`  node ${prepareArgv.join(" ")}`);
  console.log(`\n[dry-run] Target direction file: ${directionPath}`);
  console.log(
    `[dry-run] Target registry update: src/stories/index.ts (id: "${compId}", export: "${directionExport}")\n`,
  );
  console.log(buildDirectionSource([]));
  process.exit(0);
}

console.log(`Preparing story data and audio for "${slug}"...`);
const prepRes = spawnSync(process.execPath, prepareArgv, { stdio: "inherit" });
if (prepRes.status !== 0) {
  process.exit(prepRes.status ?? 1);
}

const data = fs.existsSync(dataPath)
  ? JSON.parse(fs.readFileSync(dataPath, "utf8"))
  : { id: compId, title: title ?? compId, surah, surahName: undefined, verses: [] };

const effectiveCompId = data.id || compId;
const effectiveTitle = title || data.title || effectiveCompId;

if (!fs.existsSync(directionPath) || force) {
  fs.mkdirSync(path.dirname(directionPath), { recursive: true });
  fs.writeFileSync(directionPath, buildDirectionSource(data.verses), "utf8");
  console.log(`Created starter direction: ${directionPath}`);
} else {
  console.log(
    `Kept existing direction: ${directionPath} (pass --force to overwrite)`,
  );
}

const regResult = registerStoryInIndex(slug, effectiveCompId, {
  title: effectiveTitle,
  kind: data.kind || "quran",
  surah: data.surah ?? surah,
  surahName: data.surahName,
  directionExport,
});

if (regResult.registered) {
  console.log(
    `Registered "${effectiveCompId}" (${slug}) in src/stories/index.ts`,
  );
} else {
  console.log(`Story "${slug}" is already registered in src/stories/index.ts`);
}

console.log("\nNext steps:");
console.log(`  1. Customize beats & props in src/stories/${slug}/direction.ts`);
console.log(`  2. Validate:      node scripts/cli.mjs validate --id ${slug}`);
console.log(
  `  3. Render stills: node scripts/cli.mjs stills --id ${slug} --beats`,
);
console.log(
  `  4. Compare styles:node scripts/cli.mjs compare --id ${slug}`,
);
