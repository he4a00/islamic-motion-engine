#!/usr/bin/env node
/**
 * Renders an asset/expansion showcase composition at phone width and stitches
 * 4-column horizontal rows plus a full contact sheet via FFmpeg.
 *
 * Usage:
 *   node scripts/showcase-assets.mjs [--comp ExpansionShowcase] [--scale 0.5] [--out out/expansion-showcase]
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import {
  openBrowser,
  renderStill,
  selectComposition,
} from "@remotion/renderer";
import { getFfmpegBinaries, parseArgs } from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));
const compId = args.comp ?? "ExpansionShowcase";
const defaultOut =
  compId === "ExpansionShowcaseV3"
    ? "out/expansion-showcase-v3"
    : compId === "ExpansionShowcaseV2"
      ? "out/expansion-showcase-v2"
      : "out/expansion-showcase";
const outDir = path.resolve(args.out ?? defaultOut);
const scale = Number(args.scale ?? 0.5);

fs.mkdirSync(outDir, { recursive: true });

console.log(`Bundling project once for ${compId}...`);
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  webpackOverride: (config) => config,
});

const browser = await openBrowser("chrome");
const rendered = [];

try {
  const composition = await selectComposition({
    serveUrl,
    id: compId,
    puppeteerInstance: browser,
  });

  const total = composition.durationInFrames;
  console.log(
    `Rendering ${total} ${compId} frames (${composition.width}x${composition.height}, scale ${scale})...`,
  );

  for (let frame = 0; frame < total; frame++) {
    const outFile = path.join(outDir, `frame_${String(frame).padStart(4, "0")}.png`);
    await renderStill({
      composition,
      serveUrl,
      frame,
      output: outFile,
      imageFormat: "png",
      scale,
      puppeteerInstance: browser,
    });
    rendered.push(outFile);
    console.log(`  + ${outFile}`);
  }
} finally {
  await browser.close({ silent: true });
}

const bins = await getFfmpegBinaries();
const runFfmpeg = (inputs, filterComplex, outPath) => {
  const argsList = [
    "-y",
    ...inputs.flatMap((p) => ["-i", p]),
    "-filter_complex",
    filterComplex,
    "-map",
    "[outv]",
    outPath,
  ];
  const cmd = bins.ffmpegPath ?? process.execPath;
  const fullArgs = bins.ffmpegPath
    ? argsList
    : [bins.remotionCli, "ffmpeg", ...argsList];
  const res = spawnSync(cmd, fullArgs, { encoding: "utf8" });
  if (res.status !== 0) {
    if (res.stderr) console.error(res.stderr);
    throw new Error(`FFmpeg exited with code ${res.status} for ${outPath}`);
  }
};

const cols = 4;
const rowPaths = [];
for (let r = 0; r * cols < rendered.length; r++) {
  const slice = rendered.slice(r * cols, (r + 1) * cols);
  const rowFileName =
    compId === "ExpansionShowcase"
      ? r === 0
        ? "sets-row-1.png"
        : r === 1
          ? "sets-row-2.png"
          : r === 2
            ? "assets-row-3.png"
            : `row-${r + 1}.png`
      : `row-${r + 1}.png`;
  const rowPath = path.join(outDir, rowFileName);
  if (slice.length === 1) {
    fs.copyFileSync(slice[0], rowPath);
  } else {
    const inputsFilter = slice.map((_, idx) => `[${idx}:v]`).join("");
    runFfmpeg(slice, `${inputsFilter}hstack=inputs=${slice.length}[outv]`, rowPath);
  }
  rowPaths.push(rowPath);
}

const contactSheet = path.join(outDir, "contact-sheet.png");
if (rowPaths.length === 1) {
  fs.copyFileSync(rowPaths[0], contactSheet);
} else {
  const rowsFilter = rowPaths.map((_, idx) => `[${idx}:v]`).join("");
  runFfmpeg(rowPaths, `${rowsFilter}vstack=inputs=${rowPaths.length}[outv]`, contactSheet);
}

console.log(
  `\nShowcase complete:\n${rowPaths.map((p) => `  - ${p}`).join("\n")}\n  - ${contactSheet}`,
);
