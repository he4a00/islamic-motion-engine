#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const parseArgs = (argv) => {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith("--")) continue;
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

const args = parseArgs(process.argv.slice(2));
const id = args.id;
if (!id) {
  console.error("Usage: node scripts/cut-reels.mjs --id <story> [--video out/<id>.mp4] [--out out/<id>-reels] [--max 90] [--min 45]");
  process.exit(1);
}

const dataFile = args.data ?? `src/stories/${id}/data.json`;
const data = JSON.parse(fs.readFileSync(dataFile, "utf8"));
const video = args.video ?? `out/${id}.mp4`;
const outDir = args.out ?? `out/${id}-reels`;
const minMs = Number(args.min ?? 45) * 1000;
const maxMs = Number(args.max ?? 90) * 1000;
const chapterStart = data.audio.chapterStartMs;
const chapterEnd = data.audio.chapterEndMs;

if (!fs.existsSync(video)) {
  console.error(`Missing video: ${video}`);
  process.exit(1);
}

const groups = [];
let current = [];
const flush = () => {
  if (!current.length) return;
  groups.push({
    verseKeys: current.map((verse) => verse.key),
    startMs: current[0].startMs,
    endMs: current[current.length - 1].endMs,
  });
  current = [];
};

for (const verse of data.verses) {
  const start = current.length ? current[0].startMs : verse.startMs;
  if (current.length && verse.endMs - start > maxMs) flush();
  current.push(verse);
}
flush();

if (groups.length > 1) {
  const last = groups[groups.length - 1];
  const prev = groups[groups.length - 2];
  if (
    last.endMs - last.startMs < minMs &&
    last.endMs - prev.startMs <= maxMs
  ) {
    prev.verseKeys.push(...last.verseKeys);
    prev.endMs = last.endMs;
    groups.pop();
  }
}

const totalMs = chapterEnd - chapterStart;
const reels =
  totalMs <= maxMs
    ? [
        {
          fromMs: chapterStart,
          toMs: chapterEnd,
          verseKeys: data.verses.map((verse) => verse.key),
        },
      ]
    : groups.map((group, index) => ({
        fromMs: index === 0 ? chapterStart : group.startMs,
        toMs:
          index === groups.length - 1
            ? chapterEnd
            : groups[index + 1].startMs,
        verseKeys: group.verseKeys,
      }));

console.log(
  `plan: ${reels.length} reel(s), ${(totalMs / 1000).toFixed(1)}s total`,
);
for (const [index, reel] of reels.entries()) {
  console.log(
    `  reel ${index + 1}: ${((reel.toMs - reel.fromMs) / 1000).toFixed(1)}s (${reel.verseKeys[0]}..${reel.verseKeys[reel.verseKeys.length - 1]})`,
  );
}

if (reels.length === 1) {
  console.log("single reel — nothing to cut");
  process.exit(0);
}

fs.mkdirSync(outDir, { recursive: true });
const ffmpeg = "node_modules/@remotion/cli/remotion-cli.js";

for (const [index, reel] of reels.entries()) {
  const startSec = Math.max(0, (reel.fromMs - chapterStart) / 1000);
  const durationSec = (reel.toMs - reel.fromMs) / 1000;
  const target = path.join(
    outDir,
    `${id}-reel-${String(index + 1).padStart(2, "0")}.mp4`,
  );
  const argv = [
    "ffmpeg",
    "-ss",
    startSec.toFixed(3),
    "-i",
    video,
    "-t",
    durationSec.toFixed(3),
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "20",
    "-c:a",
    "aac",
    "-b:a",
    "192k",
    "-movflags",
    "+faststart",
    "-y",
    target,
  ];
  console.log(`\n> reel ${index + 1} -> ${target}`);
  const result = spawnSync(process.execPath, [ffmpeg, ...argv], {
    stdio: "inherit",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

console.log(`\nDone: ${reels.length} reels in ${outDir}`);
