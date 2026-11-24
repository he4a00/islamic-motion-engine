#!/usr/bin/env node
/**
 * Download copyright-safe Al-Husary (reciter 6) demo audio from Quran.com API
 * for the built-in showcase stories so contributors can preview and render
 * immediately without shipping third-party MP3 binaries in git.
 *
 * Usage:
 *   node scripts/fetch-demo-audio.mjs [--id luqman-wisdom] [--force]
 */
import { spawnSync } from "node:child_process";
import { parseArgs } from "./lib/pipeline-utils.mjs";

const SHOWCASES = [
  { id: "ghafir-believer-warning", surah: 40, from: 30, to: 33, title: "غافر 30-33" },
  { id: "imran-reflection", surah: 3, from: 191, to: 191, title: "آل عمران 191" },
  { id: "kahf-khidr-ship", surah: 18, from: 79, to: 81, title: "الكهف 79-81" },
  { id: "luqman-wisdom", surah: 31, from: 17, to: 19, title: "وصايا لقمان لابنه" },
];

const args = parseArgs(process.argv.slice(2));
const targets = args.id
  ? SHOWCASES.filter((s) => s.id === String(args.id).toLowerCase())
  : SHOWCASES;

if (targets.length === 0) {
  console.error(
    `Unknown showcase story "${args.id}". Available: ${SHOWCASES.map((s) => s.id).join(", ")}`,
  );
  process.exit(1);
}

for (const item of targets) {
  console.log(`\nFetching copyright-safe Al-Husary demo audio for ${item.id} (${item.surah}:${item.from}-${item.to})...`);
  const argv = [
    "scripts/prepare-story.mjs",
    "--id",
    item.id,
    "--surah",
    String(item.surah),
    "--from",
    String(item.from),
    "--to",
    String(item.to),
    "--reciter",
    "6",
    "--title",
    item.title,
  ];
  if (args.force === "true") argv.push("--force");
  const res = spawnSync(process.execPath, argv, { stdio: "inherit" });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

console.log("\nDemo showcase audio ready. Try: npm run stills -- --id luqman-wisdom --beats");
