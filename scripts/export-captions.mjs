#!/usr/bin/env node
/**
 * Export time-synced SRT and WebVTT captions from any story's data.json.
 *
 * Usage:
 *   node scripts/export-captions.mjs --id luqman-wisdom [--out out]
 */
import fs from "node:fs";
import path from "node:path";
import { parseArgs, resolveStory } from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));

if (args.help === "true" || !args.id) {
  console.log(
    "Usage: node scripts/export-captions.mjs --id <slugOrCompId> [--out <dir>]",
  );
  process.exit(args.help === "true" ? 0 : 1);
}

const story = resolveStory(args.id);
const outDir = path.resolve(args.out ?? "out");
const data = JSON.parse(fs.readFileSync(story.dataPath, "utf8"));
const verses = Array.isArray(data.verses) ? data.verses : [];

const pad2 = (n) => String(Math.floor(n)).padStart(2, "0");
const pad3 = (n) => String(Math.floor(n)).padStart(3, "0");

const formatTimestamp = (ms, decimalSep) => {
  const safe = Math.max(0, Math.round(ms));
  const hours = Math.floor(safe / 3600000);
  const mins = Math.floor((safe % 3600000) / 60000);
  const secs = Math.floor((safe % 60000) / 1000);
  const millis = safe % 1000;
  return `${pad2(hours)}:${pad2(mins)}:${pad2(secs)}${decimalSep}${pad3(millis)}`;
};

const cues = [];
let cursorMs = 0;

for (const v of verses) {
  const words = Array.isArray(v.words) ? v.words : [];
  const startMs =
    typeof v.startMs === "number"
      ? v.startMs
      : words.length > 0 && typeof words[0].startMs === "number"
        ? words[0].startMs
        : cursorMs;
  const endMs =
    typeof v.endMs === "number"
      ? v.endMs
      : words.length > 0 && typeof words[words.length - 1].endMs === "number"
        ? words[words.length - 1].endMs
        : startMs + 3500;
  cursorMs = Math.max(cursorMs, endMs);

  const lines = [String(v.text ?? "").trim()];
  const enLine = v.english ?? v.translation;
  if (enLine) {
    lines.push(String(enLine).trim());
  }
  const body = lines.filter(Boolean).join("\n");
  if (!body) continue;

  cues.push({ startMs, endMs: Math.max(startMs + 200, endMs), body });
}

fs.mkdirSync(outDir, { recursive: true });

const srtLines = cues.map(
  (c, i) =>
    `${i + 1}\n${formatTimestamp(c.startMs, ",")} --> ${formatTimestamp(c.endMs, ",")}\n${c.body}`,
);
const srtPath = path.join(outDir, `${story.slug}.srt`);
fs.writeFileSync(srtPath, `${srtLines.join("\n\n")}\n`, "utf8");

const vttLines = [
  "WEBVTT",
  "",
  ...cues.map(
    (c) =>
      `${formatTimestamp(c.startMs, ".")} --> ${formatTimestamp(c.endMs, ".")}\n${c.body}\n`,
  ),
];
const vttPath = path.join(outDir, `${story.slug}.vtt`);
fs.writeFileSync(vttPath, `${vttLines.join("\n")}\n`, "utf8");

console.log(`Exported ${cues.length} caption cues for ${story.id}:`);
console.log(`  SRT: ${srtPath}`);
console.log(`  VTT: ${vttPath}`);
