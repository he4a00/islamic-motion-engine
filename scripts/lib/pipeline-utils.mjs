import fs from "node:fs";
import path from "node:path";

export const STYLE_IDS = [
  "parchment-storybook",
  "illuminated-manuscript",
  "celestial-nocturne",
  "archival-woodblock",
  "desert-fresco",
  "andalusian-mosaic",
  "cinematic-dusk",
  "minimal-calligraphy",
  "ottoman-iznik",
  "oceanic-ink",
  "saharan-gold",
  "mamluk-brass",
  "persian-lapis",
  "damascus-stone",
];

export const PUPPET_STYLE_IDS = [
  "storybook",
  "miniature-folio",
  "shadow-silhouette",
  "woodcut-carved",
  "paper-cutout",
];

export const VIDEO_FORMATS = ["vertical", "landscape", "square"];

export const LIGHT_DIRS = [
  "left",
  "right",
  "front",
  "back",
  "top",
  "bottom-left",
  "bottom-right",
];

export const BIOME_KINDS = [
  "desert",
  "oasis",
  "court",
  "night-city",
  "cave",
  "sea",
  "cosmic",
  "mountain",
];

export const STYLE_DETAILS = {
  "parchment-storybook":
    "Warm heritage parchment, charcoal-teal ink, torn-paper divider",
  "illuminated-manuscript":
    "Lapis lazuli, burnished gold leaf, gilded arch, double-rule frame",
  "celestial-nocturne":
    "Deep obsidian-indigo sky, luminous gold rim lighting, dark card",
  "archival-woodblock":
    "Museum rag paper, bold carved sumi ink, flat two-tone shading",
  "desert-fresco":
    "Sun-baked limestone plaster, sandstone ochre, faded turquoise",
  "andalusian-mosaic":
    "Ivory stucco, deep emerald and cobalt tilework, horseshoe arch divider",
  "cinematic-dusk":
    "Warm amber key light, cool slate shadows, high-contrast editorial card",
  "minimal-calligraphy":
    "Clean museum alabaster, whisper-quiet accents, hairline divider",
  "ottoman-iznik":
    "Iznik cobalt and turquoise glazes on ivory quartz with gilded rim",
  "oceanic-ink":
    "Deep maritime indigo ink wash, seafoam highlights, dark luminous card",
  "saharan-gold":
    "Sun-drenched Sahara amber, burnished bronze, warm sand fresco card",
  "mamluk-brass":
    "Damascus bronze, deep obsidian-slate, hammered gold rim & dark bronze card",
  "persian-lapis":
    "Ultramarine lapis lazuli, turquoise accents, warm cream vellum folio",
  "damascus-stone":
    "Levantine ablaq limestone & basalt tones with muted olive-ochre plaques",
};

export const PUPPET_STYLE_DETAILS = {
  storybook: "Balanced illustrated proportions with soft warm outlines",
  "miniature-folio": "Slender regal silhouette with fine ink and gilded trim",
  "shadow-silhouette": "Atmospheric dark silhouette with luminous rim highlight",
  "woodcut-carved": "Bold carved outlines with flat two-tone ink shading",
  "paper-cutout": "Crisp matte layered diorama cutouts with offset drop shadow",
};

export const FORMAT_DETAILS = {
  vertical: "1080x1920 (9:16 Reels, Shorts, TikTok)",
  landscape: "1920x1080 (16:9 YouTube widescreen with side scripture panel)",
  square: "1080x1080 (1:1 feed post with compact lower scripture card)",
};

export const RECITERS = {
  1: { name: "عبد الباسط عبد الصمد (مجود)", slug: "abdulbaset-mujawwad", safe: true },
  2: { name: "عبد الباسط عبد الصمد (مرتل)", slug: "abdulbaset", safe: false },
  3: { name: "عبد الرحمن السديس", slug: "sudais", safe: false },
  4: { name: "أبو بكر الشاطري", slug: "shatri", safe: true },
  5: { name: "هاني الرفاعي", slug: "rifai", safe: true },
  6: { name: "محمود خليل الحصري (مرتل)", slug: "husary", safe: true },
  7: { name: "مشاري راشد العفاسي", slug: "alafasy", safe: false },
  9: { name: "محمد صديق المنشاوي", slug: "minshawi", safe: true },
  10: { name: "سعود الشريم", slug: "shuraim", safe: true },
  12: { name: "محمود خليل الحصري (المصحف المعلم)", slug: "husary-muallim", safe: true },
  97: { name: "ياسر الدوسري", slug: "dussary", safe: false },
  161: { name: "خليفة الطنيجي", slug: "tunaiji", safe: true },
};

export const SAFE_RECITERS = Object.fromEntries(
  Object.entries(RECITERS).filter(([, meta]) => meta.safe),
);

export const parseArgs = (argv) => {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
    const eqIdx = token.indexOf("=");
    if (eqIdx !== -1) {
      args[token.slice(2, eqIdx)] = token.slice(eqIdx + 1);
      continue;
    }
    const key = token.slice(2);
    const next = argv[i + 1];
    if (next && !next.startsWith("--")) {
      args[key] = next;
      i++;
    } else {
      args[key] = "true";
    }
  }
  return args;
};

export const assertSafeSlug = (slug) => {
  const clean = String(slug || "").trim();
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(clean)) {
    throw new Error(`Invalid story slug or ID: "${slug}"`);
  }
  return clean;
};

export const toPascalCase = (value) =>
  String(value || "")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join("");

export const toCamelCase = (value) => {
  const pascal = toPascalCase(value);
  return pascal ? pascal[0].toLowerCase() + pascal.slice(1) : "";
};

export const inferBiomeFromName = (name, backdrop) => {
  const s = String(name || "").toLowerCase();
  if (/(sea|ocean|deluge|flood|whale|ship|shore|ark|water|geyser|spring)/.test(s)) {
    return "sea";
  }
  if (/(cosmic|celestial|sky|star|planet|eclipse|galaxy|heaven|horizon|barzakh|qiyamah|judgment|sirat|jahannam|hell|sur|sakhkhah|imran|shams|moon|sun|earth|void|abyss|hereafter|revelation|angel|soul)/.test(s)) {
    return "cosmic";
  }
  if (/(cave|hira|sanctuary|interior|chamber|tomb|cutaway|mushaf|workshop|doorway)/.test(s)) {
    return "cave";
  }
  if (/(court|palace|throne|sheba|pharaoh|babylon|solomon|council|banquet|temple|marble|pillar|column|dais|plaza|market|terrace|gate|banner|idol)/.test(s)) {
    return "court";
  }
  if (/(night|makkah|mecca|city|slumber|lantern|lamp|dusk|twilight|sleep)/.test(s)) {
    return "night-city";
  }
  if (/(garden|oasis|palm|olive|fig|tree|luqman|harvest|sprout|fruit|root|stream|canopy)/.test(s)) {
    return "oasis";
  }
  if (/(mountain|canyon|ridge|crag|cliff|summit|pass|sinai|valley|aqabah)/.test(s)) {
    return "mountain";
  }
  if (/(desert|duha|sand|thamud|camel|tent|caravan|well|hijazi|canaan|wilderness|plain|bone|ruin|fire|furnace|famine|road|path)/.test(s)) {
    return "desert";
  }
  return backdrop === "indoor" ? "cave" : "desert";
};

export const loadEnv = (envPath = ".env") => {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
};

export const getFfmpegBinaries = async () => {
  try {
    const mod = await import("ffmpeg-ffprobe-static");
    const ffmpegPath = mod.ffmpegPath || mod.default?.ffmpegPath;
    const ffprobePath = mod.ffprobePath || mod.default?.ffprobePath;
    if (
      ffmpegPath &&
      fs.existsSync(ffmpegPath) &&
      ffprobePath &&
      fs.existsSync(ffprobePath)
    ) {
      return { ffmpegPath, ffprobePath, usesRemotionFallback: false };
    }
  } catch {
    // Fallback handled below
  }
  return {
    ffmpegPath: null,
    ffprobePath: null,
    usesRemotionFallback: true,
    remotionCli: path.resolve("node_modules/@remotion/cli/remotion-cli.js"),
  };
};

export const registerStoryInIndex = (slug, compId, meta = {}) => {
  const safeSlug = assertSafeSlug(slug).toLowerCase();
  const safeCompId = compId ? String(compId).trim() : toPascalCase(safeSlug);
  const indexPath = path.resolve("src/stories/index.ts");

  if (!fs.existsSync(indexPath)) {
    throw new Error(`Story registry not found at ${indexPath}`);
  }

  let src = fs.readFileSync(indexPath, "utf8");
  const dataImportNeedle = `./${safeSlug}/data.json`;
  if (src.includes(dataImportNeedle)) {
    return {
      registered: false,
      alreadyExists: true,
      indexPath,
      slug: safeSlug,
      compId: safeCompId,
    };
  }

  const camel = toCamelCase(safeSlug);
  const rawVar = `${camel}Raw`;
  const dirExport = meta.directionExport || `${camel}Direction`;

  const importBlock =
    `import ${rawVar} from "./${safeSlug}/data.json";\n` +
    `import { ${dirExport} } from "./${safeSlug}/direction";\n`;

  const lines = src.split(/\r?\n/);
  let lastImportIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("import ")) {
      lastImportIdx = i;
    }
  }

  if (lastImportIdx >= 0) {
    lines.splice(lastImportIdx + 1, 0, importBlock.trimEnd());
    src = lines.join("\n");
  } else {
    src = `${importBlock}\n${src}`;
  }

  const title = String(meta.title ?? safeCompId).replace(/"/g, '\\"');
  const kind = meta.kind === "narration" ? "narration" : "quran";
  const extraFields = [];
  if (meta.surah !== undefined && Number.isFinite(Number(meta.surah))) {
    extraFields.push(`      surah: ${Number(meta.surah)},`);
  }
  if (meta.surahName) {
    const cleanSurahName = String(meta.surahName).replace(/"/g, '\\"');
    extraFields.push(`      surahName: "${cleanSurahName}",`);
  }

  const entryLines = [
    "  {",
    "    data: {",
    `      ...parseVideoData(${rawVar}),`,
    `      id: "${safeCompId}",`,
    `      title: "${title}",`,
    `      kind: "${kind}",`,
    ...extraFields,
    "    },",
    `    direction: ${dirExport},`,
    "  },",
  ].join("\n");

  const closingRe = /\n\];\s*$/;
  if (!closingRe.test(src)) {
    throw new Error("Could not locate closing STORIES array bracket in src/stories/index.ts");
  }
  src = src.replace(closingRe, `\n${entryLines}\n];\n`);

  fs.writeFileSync(indexPath, src, "utf8");
  return {
    registered: true,
    alreadyExists: false,
    indexPath,
    slug: safeSlug,
    compId: safeCompId,
  };
};

export const resolveStory = (idOrSlug) => {
  if (!idOrSlug) {
    throw new Error("Missing story ID or slug");
  }
  const needle = String(idOrSlug).trim();
  const storiesRoot = path.resolve("src/stories");
  const indexSrc = fs.existsSync(path.join(storiesRoot, "index.ts"))
    ? fs.readFileSync(path.join(storiesRoot, "index.ts"), "utf8")
    : "";

  const dirs = fs
    .readdirSync(storiesRoot, { withFileTypes: true })
    .filter(
      (d) =>
        d.isDirectory() &&
        fs.existsSync(path.join(storiesRoot, d.name, "data.json")),
    )
    .map((d) => d.name);

  let matchedSlug = null;
  let matchedCompId = null;

  for (const slug of dirs) {
    const dataPath = path.join(storiesRoot, slug, "data.json");
    const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
    let compId = data.id || toPascalCase(slug);

    const varMatch = indexSrc.match(
      new RegExp(`import\\s+(\\w+)\\s+from\\s+["']\\./${slug}/data\\.json["']`),
    );
    if (varMatch) {
      const varName = varMatch[1];
      const overrideRe = new RegExp(
        `${varName}[\\s\\S]{0,180}?id:\\s*["']([^"']+)["']`,
      );
      const ov = indexSrc.match(overrideRe);
      if (ov) compId = ov[1];
    }

    if (
      slug.toLowerCase() === needle.toLowerCase() ||
      compId.toLowerCase() === needle.toLowerCase() ||
      String(data.id ?? "").toLowerCase() === needle.toLowerCase()
    ) {
      matchedSlug = slug;
      matchedCompId = compId;
      break;
    }
  }

  if (!matchedSlug) {
    throw new Error(`Story "${idOrSlug}" not found under src/stories/`);
  }

  const dir = path.join(storiesRoot, matchedSlug);
  const outputRoot = path.resolve(process.env.VIDEO_OUTPUT_DIR || "out");
  const outVideo = path.join(outputRoot, `${matchedCompId}.mp4`);
  const candidates = [
    outVideo,
    path.join(outputRoot, `${matchedSlug}.mp4`),
  ];
  const existingVideoPath = candidates.find((p) => fs.existsSync(p)) ?? null;

  return {
    id: matchedCompId,
    slug: matchedSlug,
    dir,
    dataPath: path.join(dir, "data.json"),
    directionPath: path.join(dir, "direction.ts"),
    publishPath: path.join(dir, "publish.json"),
    videoPath: existingVideoPath ?? outVideo,
    outVideoPath: outVideo,
    socialVideoPath: path.join(outputRoot, `${matchedCompId}-social.mp4`),
    coverPath: path.join(outputRoot, `${matchedCompId}-cover.jpg`),
  };
};

export const LEDGER_PATH = path.resolve("growth/ledger.json");

export const readLedger = () => {
  if (!fs.existsSync(LEDGER_PATH)) {
    return { version: 1, entries: [] };
  }
  return JSON.parse(fs.readFileSync(LEDGER_PATH, "utf8"));
};

export const writeLedger = (ledger) => {
  fs.mkdirSync(path.dirname(LEDGER_PATH), { recursive: true });
  fs.writeFileSync(LEDGER_PATH, `${JSON.stringify(ledger, null, 2)}\n`);
};
