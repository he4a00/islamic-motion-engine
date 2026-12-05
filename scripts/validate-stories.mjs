#!/usr/bin/env node
/**
 * Automated quality gate and Scene Craft & Richness Linter for stories in src/stories/.
 * Usage:
 *   node scripts/validate-stories.mjs [--id <slug>] [--skip-audio] [--strict-craft]
 */
import fs from "node:fs";
import path from "node:path";
import {
  BIOME_KINDS,
  parseArgs,
  PUPPET_STYLE_IDS,
  STYLE_IDS,
  VIDEO_FORMATS,
} from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));
const skipAudio = args["skip-audio"] === "true";
const strictCraft = args["strict-craft"] === "true";
const onlyId = args.id ? String(args.id).trim().toLowerCase() : null;

const storiesDir = "src/stories";
const indexTs = fs.readFileSync(path.join(storiesDir, "index.ts"), "utf8");
const setsIdx = fs.readFileSync("src/scenes/sets/index.ts", "utf8");
const propsIdx = fs.readFileSync("src/scenes/props/index.tsx", "utf8");

const registeredProps = new Set(
  [...propsIdx.matchAll(/^\s+(\w+):/gm)].map((m) => m[1]),
);
const registeredScenes = new Set(
  [...setsIdx.matchAll(/^\s+"?([a-zA-Z0-9-]+)"?:/gm)].map((m) => m[1]),
);

/**
 * Map every registered scene key -> source file under src/scenes/sets/.
 */
const buildSceneFileMap = (idxSrc) => {
  const compToFile = new Map();
  const importRe = /import\s+\{([^}]+)\}\s+from\s+["']\.\/([^"']+)["'];/g;
  for (const m of idxSrc.matchAll(importRe)) {
    const names = m[1]
      .split(",")
      .map((s) => s.trim().split(/\s+as\s+/).pop()?.trim())
      .filter(Boolean);
    const relMod = m[2];
    const tsxPath = path.join("src/scenes/sets", `${relMod}.tsx`);
    const tsPath = path.join("src/scenes/sets", `${relMod}.ts`);
    const resolved = fs.existsSync(tsxPath)
      ? tsxPath
      : fs.existsSync(tsPath)
        ? tsPath
        : null;
    if (resolved) {
      for (const name of names) {
        compToFile.set(name, resolved);
      }
    }
  }

  const sceneToFile = new Map();
  const mapBlockMatch = idxSrc.match(
    /export const SCENE_SETS[\s\S]*?=\s*\{([\s\S]*?)\n\};/,
  );
  if (mapBlockMatch) {
    const entryRe = /^\s*"?([a-zA-Z0-9-]+)"?:\s*([A-Za-z0-9_]+)\s*,?/gm;
    for (const m of mapBlockMatch[1].matchAll(entryRe)) {
      const file = compToFile.get(m[2]);
      if (file) sceneToFile.set(m[1], file);
    }
  }
  return sceneToFile;
};

const sceneFileMap = buildSceneFileMap(setsIdx);

/**
 * Brace/bracket balanced extractor skipping strings and comments.
 */
const extractBalanced = (src, openIndex, openChar = "{", closeChar = "}") => {
  let depth = 0;
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = openIndex; i < src.length; i++) {
    const ch = src[i];
    const next = src[i + 1];

    if (inLineComment) {
      if (ch === "\n") inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inSingle) {
      if (ch === "\\") {
        i++;
      } else if (ch === "'") {
        inSingle = false;
      }
      continue;
    }
    if (inDouble) {
      if (ch === "\\") {
        i++;
      } else if (ch === '"') {
        inDouble = false;
      }
      continue;
    }
    if (inTemplate) {
      if (ch === "\\") {
        i++;
      } else if (ch === "`") {
        inTemplate = false;
      }
      continue;
    }

    if (ch === "/" && next === "/") {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === "`") {
      inTemplate = true;
      continue;
    }

    if (ch === openChar) depth++;
    else if (ch === closeChar) {
      depth--;
      if (depth === 0) {
        return { text: src.slice(openIndex, i + 1), start: openIndex, end: i + 1 };
      }
    }
  }
  return null;
};

/**
 * Split top-level object literals inside an array literal string `[ { ... }, { ... } ]`.
 */
const extractTopLevelObjects = (arrayText) => {
  const objects = [];
  let inSingle = false;
  let inDouble = false;
  let inTemplate = false;
  let inLineComment = false;
  let inBlockComment = false;
  let bracketDepth = 0;

  for (let i = 0; i < arrayText.length; i++) {
    const ch = arrayText[i];
    const next = arrayText[i + 1];

    if (inLineComment) {
      if (ch === "\n") inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inSingle) {
      if (ch === "\\") i++;
      else if (ch === "'") inSingle = false;
      continue;
    }
    if (inDouble) {
      if (ch === "\\") i++;
      else if (ch === '"') inDouble = false;
      continue;
    }
    if (inTemplate) {
      if (ch === "\\") i++;
      else if (ch === "`") inTemplate = false;
      continue;
    }

    if (ch === "/" && next === "/") {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      continue;
    }
    if (ch === "`") {
      inTemplate = true;
      continue;
    }

    if (ch === "[") {
      bracketDepth++;
    } else if (ch === "]") {
      bracketDepth--;
    } else if (ch === "{" && bracketDepth === 1) {
      const obj = extractBalanced(arrayText, i, "{", "}");
      if (obj) {
        objects.push(obj.text);
        i = obj.end - 1;
      }
    }
  }
  return objects;
};

/**
 * Parse cast actors from `ActorDef[]` or inline `actors: [ ... ]`.
 */
const extractCastDefaults = (dirSrc) => {
  const cast = new Map();
  const castDeclRe = /:\s*ActorDef\[\]\s*=\s*\[/g;
  for (const m of dirSrc.matchAll(castDeclRe)) {
    const arrStart = m.index + m[0].length - 1;
    const arr = extractBalanced(dirSrc, arrStart, "[", "]");
    if (!arr) continue;
    for (const objStr of extractTopLevelObjects(arr.text)) {
      const idM = objStr.match(/\bid:\s*["']([^"']+)["']/);
      if (!idM) continue;
      const yM = objStr.match(/\by:\s*(-?\d+(?:\.\d+)?)/);
      const scaleM = objStr.match(/\bscale:\s*(-?\d+(?:\.\d+)?)/);
      cast.set(idM[1], {
        y: yM ? Number(yM[1]) : null,
        scale: scaleM ? Number(scaleM[1]) : null,
      });
    }
  }

  // Fallback for inline `actors: [ { id: ... } ]` inside StoryDirection
  if (cast.size === 0) {
    const dirDecl = dirSrc.match(/:\s*StoryDirection\s*=\s*\{/);
    if (dirDecl) {
      const dirObj = extractBalanced(
        dirSrc,
        dirDecl.index + dirDecl[0].length - 1,
        "{",
        "}",
      );
      if (dirObj) {
        const inlineActors = dirObj.text.match(/\bactors:\s*\[/);
        if (inlineActors) {
          const arrStart = inlineActors.index + inlineActors[0].length - 1;
          const arr = extractBalanced(dirObj.text, arrStart, "[", "]");
          if (arr) {
            for (const objStr of extractTopLevelObjects(arr.text)) {
              const idM = objStr.match(/\bid:\s*["']([^"']+)["']/);
              if (!idM) continue;
              const yM = objStr.match(/\by:\s*(-?\d+(?:\.\d+)?)/);
              const scaleM = objStr.match(/\bscale:\s*(-?\d+(?:\.\d+)?)/);
              cast.set(idM[1], {
                y: yM ? Number(yM[1]) : null,
                scale: scaleM ? Number(scaleM[1]) : null,
              });
            }
          }
        }
      }
    }
  }

  return cast;
};

/**
 * Find identifiers defined as hide-all maps (e.g. ALL_HIDDEN, INACTIVE).
 */
const extractHiddenSpreadHelpers = (dirSrc, castIds) => {
  const helpers = new Set();

  // Pattern 1: Object.fromEntries(cast.map((...) => [..., { visible: 0 }]))
  const fromEntriesRe =
    /\bconst\s+([A-Za-z0-9_]+)(?:\s*:[^=]+)?\s*=\s*Object\.fromEntries\([\s\S]{0,240}?visible:\s*0/g;
  for (const m of dirSrc.matchAll(fromEntriesRe)) {
    helpers.add(m[1]);
  }

  // Pattern 2: const ALL_HIDDEN = { actor1: { visible: 0 }, ... }
  const objHelperRe = /\bconst\s+([A-Za-z0-9_]+)(?:\s*:[^=]+)?\s*=\s*\{/g;
  for (const m of dirSrc.matchAll(objHelperRe)) {
    const name = m[1];
    const obj = extractBalanced(dirSrc, m.index + m[0].length - 1, "{", "}");
    if (!obj) continue;
    const hiddenKeys = new Set();
    for (const km of obj.text.matchAll(
      /(?:["']?([A-Za-z0-9_-]+)["']?)\s*:\s*\{\s*visible:\s*0\s*,?\s*\}/g,
    )) {
      hiddenKeys.add(km[1]);
    }
    if (castIds.length > 0 && castIds.every((id) => hiddenKeys.has(id))) {
      helpers.add(name);
    }
  }

  return helpers;
};

/**
 * Extract top-level key -> object literal entries inside a beat's `actors: { ... }` block.
 */
const parseBeatActorsBlock = (actorsBlockText) => {
  const inner = actorsBlockText.slice(1, -1);
  const spreads = [...inner.matchAll(/\.\.\.([A-Za-z0-9_]+)/g)].map((m) => m[1]);
  const entries = new Map();

  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inLineComment = false;
  let inBlockComment = false;

  while (i < inner.length) {
    const ch = inner[i];
    const next = inner[i + 1];

    if (inLineComment) {
      if (ch === "\n") inLineComment = false;
      i++;
      continue;
    }
    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        inBlockComment = false;
        i += 2;
        continue;
      }
      i++;
      continue;
    }
    if (inSingle) {
      if (ch === "\\") i += 2;
      else {
        if (ch === "'") inSingle = false;
        i++;
      }
      continue;
    }
    if (inDouble) {
      if (ch === "\\") i += 2;
      else {
        if (ch === '"') inDouble = false;
        i++;
      }
      continue;
    }

    if (ch === "/" && next === "/") {
      inLineComment = true;
      i += 2;
      continue;
    }
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      i += 2;
      continue;
    }
    if (ch === "'") {
      inSingle = true;
      i++;
      continue;
    }
    if (ch === '"') {
      inDouble = true;
      i++;
      continue;
    }

    const slice = inner.slice(i);
    const keyMatch = slice.match(/^["']?([A-Za-z0-9_-]+)["']?\s*:\s*\{/);
    if (keyMatch) {
      const key = keyMatch[1];
      const braceStart = i + keyMatch[0].length - 1;
      const valObj = extractBalanced(inner, braceStart, "{", "}");
      if (valObj) {
        const visM = valObj.text.match(/\bvisible:\s*(-?\d+(?:\.\d+)?)/);
        const yM = valObj.text.match(/\by:\s*(-?\d+(?:\.\d+)?)/);
        const scaleM = valObj.text.match(/\bscale:\s*(-?\d+(?:\.\d+)?)/);
        entries.set(key, {
          visible: visM ? Number(visM[1]) : null,
          y: yM ? Number(yM[1]) : null,
          scale: scaleM ? Number(scaleM[1]) : null,
        });
        i = valObj.end;
        continue;
      }
    }
    i++;
  }

  return { spreads, entries };
};

const PUA_RE = /[\uF000-\uF8FF\uFB50-\uFDFF\uFE70-\uFEFF]/;
const AR_DIACRITICS_RE = /[\u064B-\u065F\u0670\u06D6-\u06ED]/g;

/**
 * Estimate whether a verse card's rendered text box fits inside its format safe area
 * under KFGQPC Uthmanic Script HAFS metrics.
 */
const estimateVerseCardOverflow = (verse, format, layout) => {
  const isSidePanel = format === "landscape";
  const isSquare = format === "square";
  const isReelsSafe = !isSidePanel && !isSquare && layout === "reels-safe";

  const safeHeight = isSidePanel
    ? 1080 - 56 - 48
    : isSquare
      ? 440 - 22 - 18
      : isReelsSafe
        ? 1920 - 1178 - 132
        : 1920 - 1098 - 56;

  const boxWidth = isSidePanel
    ? 780 - 104
    : isSquare
      ? 1080 - 104
      : isReelsSafe
        ? 896
        : 950;

  const verseText = verse.text ?? "";
  const verseLen = verseText.length;
  const baseVerseSize = verseLen > 160 ? 32 : verseLen > 105 ? 36 : 40;
  const adaptiveVerseSize = isSquare
    ? Math.round(baseVerseSize * 0.78)
    : isSidePanel
      ? Math.round(baseVerseSize * 0.88)
      : baseVerseSize;

  const tafsirText = verse.tafsir ?? "";
  const tafsirLen = tafsirText.length;
  const baseTafsirSize = tafsirLen > 180 ? 28 : tafsirLen > 120 ? 31 : 34;
  const adaptiveTafsirSize = isSquare
    ? Math.round(baseTafsirSize * 0.74)
    : isSidePanel
      ? Math.round(baseTafsirSize * 0.86)
      : baseTafsirSize;

  const liveWordSize = isSquare ? 40 : isSidePanel ? 48 : verseLen > 150 ? 48 : 56;
  const englishSize = isSquare ? 18 : isSidePanel ? 21 : verseLen > 150 ? 22 : 25;
  const tafsirLabelSize = isSquare ? 17 : isSidePanel ? 19 : 21;
  const footerSize = isSquare ? 16 : isSidePanel ? 17 : 19;

  const wrapLines = (text, fontSize, avgAdvanceRatio) => {
    const clean = String(text || "").trim();
    if (!clean) return 0;
    const baseLen = clean.replace(AR_DIACRITICS_RE, "").length;
    const charsPerLine = Math.max(8, Math.floor(boxWidth / (fontSize * avgAdvanceRatio)));
    return Math.max(1, Math.ceil(baseLen / charsPerLine));
  };

  const liveBlockH = Math.max(
    isSquare ? 58 : isSidePanel ? 84 : 102,
    liveWordSize * (isSquare ? 1.48 : 1.65) + (isSquare ? 21 : 28) + (isSquare ? 2 : 6),
  ) + (isSquare ? 4 : 8);

  const arLines = wrapLines(verseText, adaptiveVerseSize, 0.35);
  const arBlockH = arLines * adaptiveVerseSize * (isSquare ? 1.66 : 1.92);

  const enLines = wrapLines(verse.english, englishSize, 0.42);
  const enBlockH = enLines > 0 ? (isSquare ? 8 : 16) + enLines * englishSize * 1.45 : 0;

  const dividerH = (isSquare ? 8 : 18) + (isSquare ? 6 : 8);

  const tafsirLines = wrapLines(tafsirText, adaptiveTafsirSize, 0.36);
  const tafsirH =
    tafsirLines > 0
      ? tafsirLabelSize * 1.3 +
        (isSquare ? 2 : 6) +
        tafsirLines * adaptiveTafsirSize * (isSquare ? 1.5 : 1.68)
      : 0;

  const tafsirEnLines = wrapLines(verse.tafsirEnglish, englishSize, 0.42);
  const tafsirEnH =
    tafsirEnLines > 0 ? (isSquare ? 4 : 10) + tafsirEnLines * englishSize * 1.45 : 0;

  const footerH = (isSquare ? 6 : 14) + footerSize * 1.3;

  const estimatedHeight = Math.round(
    liveBlockH + arBlockH + enBlockH + dividerH + tafsirH + tafsirEnH + footerH,
  );
  return {
    estimatedHeight,
    safeHeight,
    overflowPx: estimatedHeight - safeHeight,
  };
};

let errors = 0;
let warnings = 0;
let craftIssues = 0;
let missingTafsirEn = 0;

const reportCraft = (message) => {
  craftIssues++;
  if (strictCraft) {
    console.error(`[ERROR] [CRAFT] ${message}`);
    errors++;
  } else {
    console.warn(`[WARN]  [CRAFT] ${message}`);
    warnings++;
  }
};

let dirs = fs
  .readdirSync(storiesDir)
  .filter((d) => fs.existsSync(path.join(storiesDir, d, "data.json")));

if (onlyId) {
  dirs = dirs.filter((d) => {
    const data = JSON.parse(
      fs.readFileSync(path.join(storiesDir, d, "data.json"), "utf8"),
    );
    return (
      d.toLowerCase() === onlyId ||
      String(data.id ?? "").toLowerCase() === onlyId
    );
  });
  if (dirs.length === 0) {
    console.error(`[ERROR] Story "${args.id}" not found in src/stories/.`);
    process.exit(1);
  }
}

for (const dir of dirs) {
  const dataPath = path.join(storiesDir, dir, "data.json");
  const dirPath = path.join(storiesDir, dir, "direction.ts");
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));

  if (!indexTs.includes(`./${dir}/data.json`)) {
    console.error(
      `[ERROR] ${dir}: story is not registered in src/stories/index.ts`,
    );
    errors++;
  }

  if (!skipAudio) {
    if (!data.audio?.file || !fs.existsSync(path.join("public", data.audio.file))) {
      console.error(
        `[ERROR] ${dir}: missing audio file public/${data.audio?.file}`,
      );
      errors++;
    }
  }

  let prevEnd = -1;
  for (const v of data.verses ?? []) {
    if (!v.english) {
      console.warn(`[WARN]  ${dir} (${v.key}): missing verse.english`);
      warnings++;
    }
    if (!v.tafsir) {
      console.warn(`[WARN]  ${dir} (${v.key}): missing verse.tafsir`);
      warnings++;
    }
    if (!v.tafsirEnglish) {
      missingTafsirEn++;
    }
    if (!v.segments?.length) {
      console.error(`[ERROR] ${dir} (${v.key}): empty segments`);
      errors++;
    }
    for (const w of v.words ?? []) {
      if (PUA_RE.test(w.text ?? "")) {
        console.error(
          `[ERROR] ${dir} (${v.key} pos:${w.pos}): PUA/QCF glyph detected in word "${w.text}"`,
        );
        errors++;
      }
    }
    for (const seg of v.segments ?? []) {
      if (seg.startMs > seg.endMs || seg.startMs < prevEnd - 50) {
        console.warn(
          `[WARN]  ${dir} (${v.key} pos:${seg.pos}): non-monotonic segment ${seg.startMs}..${seg.endMs} (prev ${prevEnd})`,
        );
        warnings++;
      }
      prevEnd = Math.max(prevEnd, seg.endMs);
    }
  }

  if (fs.existsSync(dirPath)) {
    const dirSrc = fs.readFileSync(dirPath, "utf8");

    // Enum checks for style, puppetStyle, format, biome
    const styleMatch = dirSrc.match(/\bstyle:\s*["']([^"']+)["']/);
    if (styleMatch && !STYLE_IDS.includes(styleMatch[1])) {
      console.error(
        `[ERROR] ${dir}/direction.ts: unknown style "${styleMatch[1]}" (expected one of ${STYLE_IDS.join(", ")})`,
      );
      errors++;
    }

    const puppetStyleMatch = dirSrc.match(/\bpuppetStyle:\s*["']([^"']+)["']/);
    if (puppetStyleMatch && !PUPPET_STYLE_IDS.includes(puppetStyleMatch[1])) {
      console.error(
        `[ERROR] ${dir}/direction.ts: unknown puppetStyle "${puppetStyleMatch[1]}" (expected one of ${PUPPET_STYLE_IDS.join(", ")})`,
      );
      errors++;
    }

    const formatMatch = dirSrc.match(/\bformat:\s*["']([^"']+)["']/);
    if (formatMatch && !VIDEO_FORMATS.includes(formatMatch[1])) {
      console.error(
        `[ERROR] ${dir}/direction.ts: unknown format "${formatMatch[1]}" (expected one of ${VIDEO_FORMATS.join(", ")})`,
      );
      errors++;
    }

    const biomeMatch = dirSrc.match(/\bbiome:\s*["']([^"']+)["']/);
    if (biomeMatch && !BIOME_KINDS.includes(biomeMatch[1])) {
      console.error(
        `[ERROR] ${dir}/direction.ts: unknown biome "${biomeMatch[1]}" (expected one of ${BIOME_KINDS.join(", ")})`,
      );
      errors++;
    }

    const referencedScenes = new Set();
    for (const m of dirSrc.matchAll(/\bscene:\s*["']([^"']+)["']/g)) {
      referencedScenes.add(m[1]);
      if (!registeredScenes.has(m[1])) {
        console.error(
          `[ERROR] ${dir}/direction.ts: unregistered scene "${m[1]}"`,
        );
        errors++;
      }
    }

    const transitionKinds = new Set([
      "cut",
      "crossfade",
      "noorIris",
      "solarFlare",
      "sandWipe",
      "inkWash",
      "cloudPart",
      "whipPan",
      "parallaxDive",
    ]);
    for (const m of dirSrc.matchAll(/\bkind:\s*["']([^"']+)["']/g)) {
      if (!transitionKinds.has(m[1]) && !registeredProps.has(m[1])) {
        console.error(
          `[ERROR] ${dir}/direction.ts: unregistered prop kind "${m[1]}"`,
        );
        errors++;
      }
    }

    let prevAt = -1;
    for (const m of dirSrc.matchAll(/^\s*atMs:\s*(\d+)/gm)) {
      const val = Number(m[1]);
      if (val < prevAt) {
        console.error(
          `[ERROR] ${dir}/direction.ts: non-monotonic atMs ${val} < ${prevAt}`,
        );
        errors++;
      }
      prevAt = val;
    }

    // ---------------------------------------------------------------------
    // Scene Craft & Richness Linter
    // ---------------------------------------------------------------------

    // 1. Vertical stories should declare layout: "reels-safe"
    const effectiveFormat = formatMatch ? formatMatch[1] : "vertical";
    if (
      effectiveFormat === "vertical" &&
      !/\blayout:\s*["']reels-safe["']/.test(dirSrc)
    ) {
      reportCraft(
        `${dir}/direction.ts: vertical story missing layout: "reels-safe"`,
      );
    }

    // 2. Beat-level actor craft checks (1D lineup + inactive actors)
    const castDefaults = extractCastDefaults(dirSrc);
    const castIds = [...castDefaults.keys()];
    const hiddenHelpers = extractHiddenSpreadHelpers(dirSrc, castIds);

    const beatsMatch = dirSrc.match(/\bbeats:\s*\[/);
    if (beatsMatch) {
      const beatsArr = extractBalanced(
        dirSrc,
        beatsMatch.index + beatsMatch[0].length - 1,
        "[",
        "]",
      );
      if (beatsArr) {
        const beatObjects = extractTopLevelObjects(beatsArr.text);
        beatObjects.forEach((beatSrc, beatIdx) => {
          const beatNum = beatIdx + 1;
          const actorsKeyMatch = beatSrc.match(/\bactors:\s*\{/);

          if (!actorsKeyMatch) {
            if (castIds.length > 0) {
              reportCraft(
                `${dir}/direction.ts (beat ${beatNum}): missing actors block; inactive actors must be explicitly hidden with visible: 0`,
              );
            }
            return;
          }

          const actorsBlock = extractBalanced(
            beatSrc,
            actorsKeyMatch.index + actorsKeyMatch[0].length - 1,
            "{",
            "}",
          );
          if (!actorsBlock) return;

          const { spreads, entries } = parseBeatActorsBlock(actorsBlock.text);
          const hasHideAllSpread = spreads.some((sp) => hiddenHelpers.has(sp));

          // Check inactive actors not explicitly set to visible: 0
          if (castIds.length > 0 && !hasHideAllSpread) {
            const missingActors = castIds.filter((id) => !entries.has(id));
            if (missingActors.length > 0) {
              reportCraft(
                `${dir}/direction.ts (beat ${beatNum}): inactive actor(s) not explicitly hidden (visible: 0): ${missingActors.join(", ")}`,
              );
            }
          }

          // Check 1D horizontal lineup: 2+ visible actors at identical y and scale
          const visibleActors = [];
          for (const [actorId, cue] of entries.entries()) {
            const isVisible =
              cue.visible === null ? true : Number(cue.visible) > 0;
            if (!isVisible) continue;
            const defaults = castDefaults.get(actorId) ?? { y: null, scale: null };
            const effY = cue.y ?? defaults.y;
            const effScale = cue.scale ?? defaults.scale;
            if (effY !== null && effScale !== null) {
              visibleActors.push({ id: actorId, y: effY, scale: effScale });
            }
          }

          const byDepth = new Map();
          for (const act of visibleActors) {
            const key = `${act.y}|${act.scale}`;
            const list = byDepth.get(key) ?? [];
            list.push(act.id);
            byDepth.set(key, list);
          }
          for (const [key, actorList] of byDepth.entries()) {
            if (actorList.length >= 2) {
              const [yVal, scaleVal] = key.split("|");
              reportCraft(
                `${dir}/direction.ts (beat ${beatNum}): 1D horizontal lineup detected (${actorList.join(", ")} share identical y=${yVal} and scale=${scaleVal})`,
              );
            }
          }
        });
      }
    }

    // 4. Verse-card safe-area overflow check (Hafs metrics)
    const effectiveLayout = /\blayout:\s*["']reels-safe["']/.test(dirSrc)
      ? "reels-safe"
      : "classic";
    for (const v of data.verses ?? []) {
      const box = estimateVerseCardOverflow(v, effectiveFormat, effectiveLayout);
      if (box.overflowPx > 0) {
        console.error(
          `[ERROR] ${dir} (${v.key}): verse card estimated height ${box.estimatedHeight}px exceeds ${effectiveFormat}/${effectiveLayout} safe area ${box.safeHeight}px (+${box.overflowPx}px)`,
        );
        errors++;
      }
    }

    // 3. Scan story-referenced set files for static <linearGradient id="..."> or Math.random()
    const scannedSetFiles = new Set();
    for (const sceneKey of referencedScenes) {
      const setFile = sceneFileMap.get(sceneKey);
      if (!setFile || scannedSetFiles.has(setFile) || !fs.existsSync(setFile)) {
        continue;
      }
      scannedSetFiles.add(setFile);
      const setSrc = fs.readFileSync(setFile, "utf8");
      const relFile = setFile.replace(/\\/g, "/");

      if (/\bMath\.random\s*\(/.test(setSrc)) {
        reportCraft(
          `${dir}: referenced set "${sceneKey}" (${relFile}) calls Math.random(); use mulberry32 from src/scenes/random.ts`,
        );
      }

      const staticGradIds = [
        ...setSrc.matchAll(/<linearGradient\b[^>]*\bid\s*=\s*["']([^"']+)["']/g),
      ].map((m) => m[1]);
      if (staticGradIds.length > 0) {
        const preview = staticGradIds.slice(0, 4).join(", ");
        const suffix =
          staticGradIds.length > 4 ? ` (+${staticGradIds.length - 4} more)` : "";
        reportCraft(
          `${dir}: referenced set "${sceneKey}" (${relFile}) has static un-prefixed <linearGradient id="..."> (${preview}${suffix}); prefix with uid or useId()`,
        );
      }
    }
  }
}

console.log(
  `\nValidated ${dirs.length} stories: ${errors} error(s), ${warnings} warning(s), ${craftIssues} craft finding(s) (${missingTafsirEn} verses without optional tafsirEnglish).`,
);
if (errors > 0) process.exit(1);
