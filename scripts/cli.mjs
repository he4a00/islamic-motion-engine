#!/usr/bin/env node
/**
 * Unified CLI for Islamic Motion Engine.
 * Commands: setup, new, doctor, styles, assets, new-asset, compare, prepare, validate, stills, render
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { spawnSync } from "node:child_process";
import {
  BIOME_KINDS,
  FORMAT_DETAILS,
  getFfmpegBinaries,
  parseArgs,
  PUPPET_STYLE_DETAILS,
  PUPPET_STYLE_IDS,
  resolveStory,
  STYLE_DETAILS,
  STYLE_IDS,
  VIDEO_FORMATS,
} from "./lib/pipeline-utils.mjs";

const [, , cmd = "help", ...rest] = process.argv;
const args = parseArgs(rest);

const runNode = (scriptPath, argv) => {
  const res = spawnSync(process.execPath, [scriptPath, ...argv], {
    stdio: "inherit",
  });
  process.exit(res.status ?? 1);
};

if (cmd === "setup") {
  runNode("scripts/setup-wizard.mjs", rest);
}

if (cmd === "new") {
  runNode("scripts/new-story.mjs", rest);
}

if (cmd === "assets") {
  runNode("scripts/assets-cli.mjs", rest);
}

if (cmd === "new-asset") {
  runNode("scripts/new-asset.mjs", rest);
}

if (cmd === "compare") {
  runNode("scripts/compare-styles.mjs", rest);
}

if (cmd === "styles") {
  console.log(`Available visual styles (${STYLE_IDS.length}):\n`);
  for (const id of STYLE_IDS) {
    console.log(`  - ${id.padEnd(24)} ${STYLE_DETAILS[id] ?? ""}`);
  }

  console.log(`\nAvailable puppet styles (${PUPPET_STYLE_IDS.length}):\n`);
  for (const id of PUPPET_STYLE_IDS) {
    console.log(`  - ${id.padEnd(24)} ${PUPPET_STYLE_DETAILS[id] ?? ""}`);
  }

  console.log(`\nAvailable video formats (${VIDEO_FORMATS.length}):\n`);
  for (const id of VIDEO_FORMATS) {
    console.log(`  - ${id.padEnd(24)} ${FORMAT_DETAILS[id] ?? ""}`);
  }

  console.log(`\nAvailable biomes (${BIOME_KINDS.length}): ${BIOME_KINDS.join(", ")}`);
  console.log(
    '\nSelect in direction.ts (`style`, `puppetStyle`, `format`, `biome`) or override via CLI (`--style`, `--puppet-style`, `--format`).',
  );
  process.exit(0);
}

if (cmd === "doctor") {
  console.log("Islamic Motion Engine - Environment Check\n");
  const nodeVer = process.versions.node;
  const major = Number(nodeVer.split(".")[0]);
  console.log(`  Node.js:      v${nodeVer} ${major >= 20 ? "(OK)" : "(Need >= 20.19)"}`);

  const ff = await getFfmpegBinaries();
  console.log(
    `  FFmpeg:       ${ff.ffmpegPath ? `OK (${ff.ffmpegPath})` : "Using Remotion fallback"}`,
  );

  const requiredFonts = [
    "KFGQPC-Uthmanic-Script-HAFS.ttf",
    "Amiri-Regular.ttf",
    "Amiri-Bold.ttf",
    "AmiriQuran-Regular.ttf",
    "Cairo-Variable.ttf",
  ];
  const missingFonts = requiredFonts.filter(
    (f) => !fs.existsSync(path.join("public/fonts", f)),
  );
  console.log(
    `  Arabic Fonts: ${missingFonts.length === 0 ? `OK (${requiredFonts.length}/${requiredFonts.length} fonts present)` : `MISSING (${missingFonts.join(", ")})`}`,
  );

  const stories = fs
    .readdirSync("src/stories", { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join("src/stories", d.name, "data.json")));
  console.log(`  Stories:      ${stories.length} (${stories.map((s) => s.name).join(", ")})`);

  const missingAudio = stories.filter((s) => {
    const d = JSON.parse(fs.readFileSync(path.join("src/stories", s.name, "data.json"), "utf8"));
    return !d.audio?.file || !fs.existsSync(path.join("public", d.audio.file));
  });
  if (missingAudio.length > 0) {
    console.log(
      `  Demo Audio:   Not downloaded yet (${missingAudio.map((s) => s.name).join(", ")}). Run: npm run fetch:demo-audio`,
    );
  } else {
    console.log("  Demo Audio:   OK (all showcase audio files present)");
  }

  console.log(
    `  Optional .env:${fs.existsSync(".env") ? " present (social publishing)" : " not configured (core engine needs no .env)"}`,
  );
  process.exit(missingFonts.length > 0 ? 1 : 0);
}

if (cmd === "prepare") {
  if (args.narration === "true") {
    runNode("scripts/ingest-audio.mjs", rest);
  }
  runNode("scripts/prepare-story.mjs", rest);
}

if (cmd === "validate") {
  runNode("scripts/validate-stories.mjs", rest);
}

if (cmd === "stills") {
  runNode("scripts/render-stills.mjs", rest);
}

if (cmd === "captions") {
  runNode("scripts/export-captions.mjs", rest);
}

if (cmd === "thumb") {
  runNode("scripts/render-thumbnail.mjs", rest);
}

if (cmd === "diff-stills") {
  runNode("scripts/diff-stills.mjs", rest);
}

if (cmd === "render") {
  const idArg = args.id;
  if (!idArg || args.help === "true") {
    console.error(
      "Usage: node scripts/cli.mjs render --id <slugOrCompId> [--style <styleId>] [--puppet-style <puppetStyleId>] [--format <vertical|landscape|square>] [--out <path>] [--yes]",
    );
    process.exit(args.help === "true" ? 0 : 1);
  }
  const story = resolveStory(idArg);
  const styleOverride = args.style;
  const puppetStyleOverride = args["puppet-style"] ?? args.puppetStyle;
  const formatOverride = args.format;

  if (styleOverride && !STYLE_IDS.includes(styleOverride)) {
    console.error(`Unknown style "${styleOverride}". Valid styles: ${STYLE_IDS.join(", ")}`);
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

  const val = spawnSync(
    process.execPath,
    ["scripts/validate-stories.mjs", "--id", story.slug],
    { stdio: "inherit" },
  );
  if (val.status !== 0) {
    process.exit(val.status ?? 1);
  }

  const overrideSummary = [
    styleOverride ? `style: ${styleOverride}` : null,
    puppetStyleOverride ? `puppetStyle: ${puppetStyleOverride}` : null,
    formatOverride ? `format: ${formatOverride}` : null,
  ]
    .filter(Boolean)
    .join(", ");

  if (args.yes !== "true") {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    const ans = await rl.question(
      `Confirm final H.264 render for ${story.id}${overrideSummary ? ` (${overrideSummary})` : ""}? Have you inspected the stills? [y/N] `,
    );
    rl.close();
    if (!/^y(es)?$/i.test(ans.trim())) {
      console.log(
        "Render cancelled. Inspect stills first with: npm run stills -- --id " +
          story.slug,
      );
      process.exit(0);
    }
  }

  const outFile = args.out ?? path.join("out", `${story.id}.mp4`);
  const remotionCli = path.resolve("node_modules/@remotion/cli/remotion-cli.js");
  const renderArgs = [
    remotionCli,
    "render",
    "src/index.ts",
    story.id,
    outFile,
    "--codec=h264",
    "--pixel-format=yuv420p",
  ];

  const propsPayload = {};
  if (styleOverride) propsPayload.styleOverride = styleOverride;
  if (puppetStyleOverride) propsPayload.puppetStyleOverride = puppetStyleOverride;
  if (formatOverride) propsPayload.formatOverride = formatOverride;

  if (Object.keys(propsPayload).length > 0) {
    renderArgs.push(`--props=${JSON.stringify(propsPayload)}`);
  }
  const res = spawnSync(process.execPath, renderArgs, { stdio: "inherit" });
  process.exit(res.status ?? 1);
}

console.log(`Islamic Motion Engine CLI

Usage:
  node scripts/cli.mjs <command> [options]

Commands:
  setup                           Interactive onboarding wizard (doctor, styles, demo audio)
  new [options]                   Create a new story (audio/API, starter direction, index registration)
  doctor                          Check Node, FFmpeg, fonts, and showcase audio
  styles                          List selectable visual styles, puppet styles, formats, and biomes
  assets [options]                Search reusable scene sets and props (--search, --type, --biome)
  new-asset [options]             Scaffold a tokenized set or prop (--type, --name, --biome, --register)
  compare --id <slug> [options]   Render a side-by-side contact sheet comparing visual styles
  prepare [options]               Prepare Quranic or narration story data & audio
  validate [--id <slug>]          Validate story schemas, audio, craft rules, and scene/prop keys
  stills --id <slug> [--beats]    Render verification stills (--style, --puppet-style, --format)
  captions --id <slug> [--out]    Export time-synced SRT and WebVTT caption tracks
  thumb --id <slug> [options]     Render 1280x720 thumbnail cover card
  diff-stills --before A --after B  Generate side-by-side FFmpeg pixel diff strips
  render --id <slug> [options]    Validate, confirm stills, and render H.264 MP4
`);
