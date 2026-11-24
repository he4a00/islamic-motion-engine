#!/usr/bin/env node
/**
 * Visual Style Comparison Contact Sheet Renderer.
 * Renders a single story frame across multiple visual styles in one Remotion bundle
 * with a shared Chromium instance, then assembles a side-by-side PNG using FFmpeg hstack.
 *
 * Usage:
 *   node scripts/compare-styles.mjs --id luqman-wisdom [--frame 45] [--styles parchment-storybook,illuminated-manuscript,celestial-nocturne,andalusian-mosaic] [--puppet-style storybook] [--format vertical] [--out out/compare-LuqmanWisdom.png] [--scale 0.5]
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import {
  openBrowser,
  renderStill,
  selectComposition,
} from "@remotion/renderer";
import {
  getFfmpegBinaries,
  parseArgs,
  PUPPET_STYLE_IDS,
  resolveStory,
  STYLE_IDS,
  VIDEO_FORMATS,
} from "./lib/pipeline-utils.mjs";

const DEFAULT_STYLES = [
  "parchment-storybook",
  "illuminated-manuscript",
  "celestial-nocturne",
  "andalusian-mosaic",
];

const args = parseArgs(process.argv.slice(2));

if (!args.id || args.help === "true" || args.h === "true") {
  console.log(`Islamic Motion Engine - Side-by-Side Style Comparator

Usage:
  node scripts/cli.mjs compare --id <slugOrCompId> [--frame <N>] [--styles s1,s2,s3,s4] [--puppet-style <id>] [--format <vertical|landscape|square>] [--scale <0.5>] [--out <path>]

Default styles:
  ${DEFAULT_STYLES.join(", ")}

Available styles:
  ${STYLE_IDS.join(", ")}
`);
  process.exit(args.help === "true" || args.h === "true" ? 0 : 1);
}

const story = resolveStory(args.id);
const compId = story.id;

const chosenStyles = args.styles
  ? String(args.styles)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  : DEFAULT_STYLES;

if (chosenStyles.length < 2) {
  console.error("Provide at least 2 styles to compare (comma-separated via --styles).");
  process.exit(1);
}

for (const st of chosenStyles) {
  if (!STYLE_IDS.includes(st)) {
    console.error(
      `Unknown style "${st}". Valid styles: ${STYLE_IDS.join(", ")}`,
    );
    process.exit(1);
  }
}

const puppetStyleOverride = args["puppet-style"] ?? args.puppetStyle;
if (puppetStyleOverride && !PUPPET_STYLE_IDS.includes(puppetStyleOverride)) {
  console.error(
    `Unknown puppet style "${puppetStyleOverride}". Valid puppet styles: ${PUPPET_STYLE_IDS.join(", ")}`,
  );
  process.exit(1);
}

const formatOverride = args.format;
if (formatOverride && !VIDEO_FORMATS.includes(formatOverride)) {
  console.error(
    `Unknown format "${formatOverride}". Valid formats: ${VIDEO_FORMATS.join(", ")}`,
  );
  process.exit(1);
}

const scale = Number(args.scale ?? 0.5);
const outFile = path.resolve(
  args.out ?? path.join("out", `compare-${compId}.png`),
);
fs.mkdirSync(path.dirname(outFile), { recursive: true });

console.log(
  `Bundling project once to compare ${chosenStyles.length} styles for ${compId}...`,
);
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  webpackOverride: (config) => config,
});

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "ime-compare-"));
const browser = await openBrowser("chrome");

try {
  const tilePaths = [];
  let chosenFrame = null;

  for (let i = 0; i < chosenStyles.length; i++) {
    const styleId = chosenStyles[i];
    const inputProps = { styleOverride: styleId };
    if (puppetStyleOverride) inputProps.puppetStyleOverride = puppetStyleOverride;
    if (formatOverride) inputProps.formatOverride = formatOverride;

    const composition = await selectComposition({
      serveUrl,
      id: compId,
      inputProps,
      puppeteerInstance: browser,
    });

    if (chosenFrame === null) {
      const totalFrames = composition.durationInFrames;
      const fps = composition.fps || 30;
      if (args.frame !== undefined) {
        const parsed = Number(args.frame);
        if (!Number.isFinite(parsed) || parsed < 0 || parsed >= totalFrames) {
          throw new Error(
            `Frame ${args.frame} is out of range (0..${totalFrames - 1})`,
          );
        }
        chosenFrame = Math.round(parsed);
      } else {
        const data = JSON.parse(fs.readFileSync(story.dataPath, "utf8"));
        const chapterStart = data.audio?.chapterStartMs ?? 0;
        const firstVerse = (data.verses ?? [])[0];
        if (firstVerse) {
          const midMs = (firstVerse.startMs + firstVerse.endMs) / 2;
          chosenFrame = Math.min(
            totalFrames - 1,
            Math.max(0, Math.round(((midMs - chapterStart) / 1000) * fps)),
          );
        } else {
          chosenFrame = Math.min(totalFrames - 1, Math.floor(totalFrames / 3));
        }
      }
      console.log(
        `Rendering frame ${chosenFrame} (${composition.width}x${composition.height}, scale ${scale}) across ${chosenStyles.length} styles...`,
      );
    }

    const tilePath = path.join(tmpDir, `tile_${i}_${styleId}.png`);
    await renderStill({
      composition,
      serveUrl,
      frame: chosenFrame,
      output: tilePath,
      imageFormat: "png",
      scale,
      inputProps: { ...composition.props, ...inputProps },
      puppeteerInstance: browser,
    });
    tilePaths.push(tilePath);
    console.log(`  [${i + 1}/${chosenStyles.length}] ${styleId}`);
  }

  const bins = await getFfmpegBinaries();
  const cmd = bins.ffmpegPath ?? process.execPath;
  const inputArgs = tilePaths.flatMap((p) => ["-i", p]);
  const filterGraph = `${tilePaths.map((_, idx) => `[${idx}:v]`).join("")}hstack=inputs=${tilePaths.length}[outv]`;
  const ffArgs = [
    "-y",
    ...inputArgs,
    "-filter_complex",
    filterGraph,
    "-map",
    "[outv]",
    outFile,
  ];
  const fullArgs = bins.ffmpegPath
    ? ffArgs
    : [bins.remotionCli, "ffmpeg", ...ffArgs];

  console.log(`Assembling side-by-side contact sheet -> ${outFile}...`);
  const res = spawnSync(cmd, fullArgs, { encoding: "utf8" });
  if (res.status !== 0) {
    if (res.stderr) console.error(res.stderr);
    throw new Error(`FFmpeg hstack exited with code ${res.status}`);
  }

  console.log(`\nContact sheet ready: ${outFile}`);
  console.log(`Order (left to right): ${chosenStyles.join(" | ")}`);
} finally {
  await browser.close({ silent: true });
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
