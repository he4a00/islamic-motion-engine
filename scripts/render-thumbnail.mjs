#!/usr/bin/env node
/**
 * Render a 1280x720 YouTube/Shorts cover thumbnail card for a story.
 *
 * Usage:
 *   node scripts/render-thumbnail.mjs --id luqman-wisdom [--style parchment-storybook] [--out out/thumb-luqman-wisdom.png]
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import {
  parseArgs,
  resolveStory,
  STYLE_IDS,
} from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));

if (args.help === "true" || !args.id) {
  console.log(
    "Usage: node scripts/render-thumbnail.mjs --id <slugOrCompId> [--style <styleId>] [--title <text>] [--subtitle <text>] [--out <path>]",
  );
  process.exit(args.help === "true" ? 0 : 1);
}

if (args.style && !STYLE_IDS.includes(args.style)) {
  console.error(`Unknown style "${args.style}". Valid styles: ${STYLE_IDS.join(", ")}`);
  process.exit(1);
}

const story = resolveStory(args.id);
const outFile = path.resolve(args.out ?? path.join("out", `thumb-${story.slug}.png`));
fs.mkdirSync(path.dirname(outFile), { recursive: true });

const propsPayload = { storyId: story.slug };
if (args.style) propsPayload.style = args.style;
if (args.title) propsPayload.title = args.title;
if (args.subtitle) propsPayload.subtitle = args.subtitle;

const remotionCli = path.resolve("node_modules/@remotion/cli/remotion-cli.js");
const res = spawnSync(
  process.execPath,
  [
    remotionCli,
    "still",
    "src/index.ts",
    "ThumbnailCard",
    outFile,
    "--frame=0",
    `--props=${JSON.stringify(propsPayload)}`,
  ],
  { stdio: "inherit" },
);

if (res.status !== 0) {
  process.exit(res.status ?? 1);
}

console.log(`Thumbnail written to ${outFile}`);
