#!/usr/bin/env node
/**
 * Renders the 12-frame ExpansionShowcase composition at phone width and stitches
 * horizontal strips plus a 4x3 contact sheet via FFmpeg.
 *
 * Usage:
 *   node scripts/showcase-assets.mjs [--scale 0.5] [--out out/expansion-showcase]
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
const outDir = path.resolve(args.out ?? "out/expansion-showcase");
const scale = Number(args.scale ?? 0.5);

fs.mkdirSync(outDir, { recursive: true });

console.log("Bundling project once for ExpansionShowcase...");
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  webpackOverride: (config) => config,
});

const browser = await openBrowser("chrome");
const rendered = [];

try {
  const composition = await selectComposition({
    serveUrl,
    id: "ExpansionShowcase",
    puppeteerInstance: browser,
  });

  const total = composition.durationInFrames;
  console.log(
    `Rendering ${total} ExpansionShowcase frames (${composition.width}x${composition.height}, scale ${scale})...`,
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

const row1 = path.join(outDir, "sets-row-1.png");
const row2 = path.join(outDir, "sets-row-2.png");
const row3 = path.join(outDir, "assets-row-3.png");
const contactSheet = path.join(outDir, "contact-sheet.png");

runFfmpeg(rendered.slice(0, 4), "[0:v][1:v][2:v][3:v]hstack=inputs=4[outv]", row1);
runFfmpeg(rendered.slice(4, 8), "[0:v][1:v][2:v][3:v]hstack=inputs=4[outv]", row2);
runFfmpeg(rendered.slice(8, 12), "[0:v][1:v][2:v][3:v]hstack=inputs=4[outv]", row3);
runFfmpeg([row1, row2, row3], "[0:v][1:v][2:v]vstack=inputs=3[outv]", contactSheet);

console.log(`\nShowcase complete:\n  - ${row1}\n  - ${row2}\n  - ${row3}\n  - ${contactSheet}`);
