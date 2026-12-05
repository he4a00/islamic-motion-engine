#!/usr/bin/env node
/**
 * Generate side-by-side amplified pixel difference strips between two still directories.
 *
 * Usage:
 *   node scripts/diff-stills.mjs --before <dirA> --after <dirB> [--out out/diff-report]
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { getFfmpegBinaries, parseArgs } from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));

if (args.help === "true" || !args.before || !args.after) {
  console.log(
    "Usage: node scripts/diff-stills.mjs --before <dirA> --after <dirB> [--out out/diff-report]",
  );
  process.exit(args.help === "true" ? 0 : 1);
}

const beforeDir = path.resolve(args.before);
const afterDir = path.resolve(args.after);
const outDir = path.resolve(args.out ?? "out/diff-report");

if (!fs.existsSync(beforeDir) || !fs.existsSync(afterDir)) {
  console.error("Both --before and --after directories must exist.");
  process.exit(1);
}

const listPngs = (dir) =>
  fs
    .readdirSync(dir)
    .filter((f) => f.toLowerCase().endsWith(".png"))
    .sort();

const beforeFiles = listPngs(beforeDir);
const afterSet = new Set(listPngs(afterDir));
const matched = beforeFiles.filter((f) => afterSet.has(f));
const beforeOnly = beforeFiles.filter((f) => !afterSet.has(f));
const afterOnly = [...afterSet].filter((f) => !beforeFiles.includes(f));

fs.mkdirSync(outDir, { recursive: true });

if (matched.length === 0) {
  console.error("No matching PNG filenames found between --before and --after directories.");
  process.exit(1);
}

const bins = await getFfmpegBinaries();
const outputs = [];

for (const file of matched) {
  const a = path.join(beforeDir, file);
  const b = path.join(afterDir, file);
  const out = path.join(outDir, `diff-${file}`);
  const res = spawnSync(
    bins.ffmpeg,
    [
      "-y",
      "-i",
      a,
      "-i",
      b,
      "-filter_complex",
      "[0:v][1:v]blend=all_mode=difference,lutrgb=r='min(255,val*4)':g='min(255,val*4)':b='min(255,val*4)'[diff];[0:v][1:v][diff]hstack=inputs=3",
      out,
    ],
    { stdio: "inherit" },
  );
  if (res.status !== 0) {
    console.error(`FFmpeg diff failed for ${file}`);
    process.exit(res.status ?? 1);
  }
  outputs.push(out);
}

const summaryPath = path.join(outDir, "summary.json");
fs.writeFileSync(
  summaryPath,
  `${JSON.stringify(
    {
      beforeDir,
      afterDir,
      matchedCount: matched.length,
      beforeOnly,
      afterOnly,
      outputs,
    },
    null,
    2,
  )}\n`,
  "utf8",
);

console.log(`Generated ${outputs.length} visual diff comparison(s) in ${outDir}`);
console.log(`Summary: ${summaryPath}`);
