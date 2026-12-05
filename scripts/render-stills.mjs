#!/usr/bin/env node
/**
 * Unified, single-bundle still renderer for any story composition.
 * Usage:
 *   node scripts/render-stills.mjs --id luqman-wisdom [--beats | --frames 45,130] [--style celestial-nocturne] [--puppet-style shadow-silhouette] [--format vertical] [--out out/stills-LuqmanWisdom] [--scale 1]
 */
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import {
  openBrowser,
  renderStill,
  selectComposition,
} from "@remotion/renderer";
import {
  LIGHT_DIRS,
  parseArgs,
  PUPPET_STYLE_IDS,
  resolveStory,
  STYLE_IDS,
  VIDEO_FORMATS,
} from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));
const rawId = args.id;
if (!rawId || args.help === "true") {
  console.error(
    "Usage: node scripts/render-stills.mjs --id <StorySlugOrCompId> [--beats | --frames 45,130,...] [--style <styleId>] [--puppet-style <puppetStyleId>] [--format <vertical|landscape|square>] [--light-dir <dir>] [--light-elevation <deg>] [--light-warmth <0..1>] [--light-intensity <0..1>] [--out <dir>] [--scale 1]",
  );
  process.exit(args.help === "true" ? 0 : 1);
}

const story = resolveStory(rawId);
const id = story.id;
const styleOverride = args.style;
const puppetStyleOverride = args["puppet-style"] ?? args.puppetStyle;
const formatOverride = args.format;
const lightDirOverride = args["light-dir"] ?? args.lightDir;
const lightElevOverride = args["light-elevation"] ?? args.lightElevation;
const lightWarmthOverride = args["light-warmth"] ?? args.lightWarmth;
const lightIntensityOverride = args["light-intensity"] ?? args.lightIntensity;

if (styleOverride && !STYLE_IDS.includes(styleOverride)) {
  console.error(
    `Unknown style "${styleOverride}". Valid styles: ${STYLE_IDS.join(", ")}`,
  );
  process.exit(1);
}

if (puppetStyleOverride && !PUPPET_STYLE_IDS.includes(puppetStyleOverride)) {
  console.error(
    `Unknown puppet style "${puppetStyleOverride}". Valid puppet styles: ${PUPPET_STYLE_IDS.join(", ")}`,
  );
  process.exit(1);
}

if (formatOverride && !VIDEO_FORMATS.includes(formatOverride)) {
  console.error(
    `Unknown format "${formatOverride}". Valid formats: ${VIDEO_FORMATS.join(", ")}`,
  );
  process.exit(1);
}

if (lightDirOverride && !LIGHT_DIRS.includes(lightDirOverride)) {
  console.error(
    `Unknown light-dir "${lightDirOverride}". Valid directions: ${LIGHT_DIRS.join(", ")}`,
  );
  process.exit(1);
}

const lightOverride = {};
if (lightDirOverride) lightOverride.dir = lightDirOverride;
if (lightElevOverride !== undefined) {
  const n = Number(lightElevOverride);
  if (Number.isFinite(n)) lightOverride.elevation = n;
}
if (lightWarmthOverride !== undefined) {
  const n = Number(lightWarmthOverride);
  if (Number.isFinite(n)) lightOverride.warmth = n;
}
if (lightIntensityOverride !== undefined) {
  const n = Number(lightIntensityOverride);
  if (Number.isFinite(n)) lightOverride.intensity = n;
}

const suffixParts = [
  styleOverride,
  puppetStyleOverride,
  formatOverride,
  lightDirOverride ? `light-${lightDirOverride}` : null,
].filter(Boolean);

const outDir =
  args.out ??
  path.join(
    "out",
    suffixParts.length > 0
      ? `stills-${id}-${suffixParts.join("-")}`
      : `stills-${id}`,
  );
const scale = Number(args.scale ?? 1);
fs.mkdirSync(outDir, { recursive: true });

const inputProps = {};
if (styleOverride) inputProps.styleOverride = styleOverride;
if (puppetStyleOverride) inputProps.puppetStyleOverride = puppetStyleOverride;
if (formatOverride) inputProps.formatOverride = formatOverride;
if (Object.keys(lightOverride).length > 0) inputProps.lightOverride = lightOverride;

const overrideSummary = [
  styleOverride ? `style: ${styleOverride}` : null,
  puppetStyleOverride ? `puppetStyle: ${puppetStyleOverride}` : null,
  formatOverride ? `format: ${formatOverride}` : null,
  lightDirOverride ? `light: ${lightDirOverride}` : null,
]
  .filter(Boolean)
  .join(", ");

console.log(
  `Bundling project once for ${id}${overrideSummary ? ` (${overrideSummary})` : ""}...`,
);
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  webpackOverride: (config) => config,
});

const browser = await openBrowser("chrome");

try {
  const composition = await selectComposition({
    serveUrl,
    id,
    inputProps,
    puppeteerInstance: browser,
  });

  const totalFrames = composition.durationInFrames;
  const fps = composition.fps || 30;
  let frames;

  if (args.frames) {
    frames = args.frames
      .split(",")
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isFinite(n) && n >= 0 && n < totalFrames);
  } else if (args.beats === "true") {
    const data = JSON.parse(fs.readFileSync(story.dataPath, "utf8"));
    const chapterStart = data.audio?.chapterStartMs ?? 0;
    const verses = data.verses ?? [];
    if (verses.length > 0) {
      frames = verses.map((v) => {
        const midMs = (v.startMs + v.endMs) / 2;
        return Math.min(
          totalFrames - 1,
          Math.max(0, Math.round(((midMs - chapterStart) / 1000) * fps)),
        );
      });
    } else {
      frames = [Math.floor(totalFrames / 2)];
    }
  } else {
    const count = Math.min(12, Math.max(4, Math.round(totalFrames / 120)));
    frames = Array.from({ length: count }, (_, i) =>
      Math.min(totalFrames - 1, Math.round(((i + 0.5) / count) * totalFrames)),
    );
  }

  console.log(
    `Rendering ${frames.length} stills for ${id} (${totalFrames} total frames, ${composition.width}x${composition.height})...`,
  );
  for (const frame of frames) {
    const output = path.join(
      outDir,
      `frame_${String(frame).padStart(4, "0")}.png`,
    );
    await renderStill({
      composition,
      serveUrl,
      frame,
      output,
      imageFormat: "png",
      scale,
      inputProps: { ...composition.props, ...inputProps },
      puppeteerInstance: browser,
    });
    console.log(`  + ${path.resolve(output)}`);
  }

  console.log(
    `\nDone: ${frames.length} stills in ${path.resolve(outDir)}\nReview the stills, then run: npm run cli -- render --id ${story.slug}`,
  );
} finally {
  await browser.close({ silent: true });
}
