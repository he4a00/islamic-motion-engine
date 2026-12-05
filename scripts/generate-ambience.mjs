#!/usr/bin/env node
/**
 * Synthesizes 6 seamless 12-second pure-nature ambient soundscape MP3 loops
 * (zero musical instruments) into public/audio/ambience/ via bundled FFmpeg.
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { getFfmpegBinaries } from "./lib/pipeline-utils.mjs";

const outDir = path.resolve("public/audio/ambience");
fs.mkdirSync(outDir, { recursive: true });

const PRESETS = [
  {
    name: "desert-wind",
    filter:
      "anoisesrc=d=12:c=brown:r=44100:a=0.18,lowpass=f=420,highpass=f=60,tremolo=f=0.16:d=0.45,afade=t=in:ss=0:d=0.6,afade=t=out:st=11.4:d=0.6",
  },
  {
    name: "ocean-waves",
    filter:
      "anoisesrc=d=12:c=pink:r=44100:a=0.22,lowpass=f=760,highpass=f=50,tremolo=f=0.16:d=0.68,afade=t=in:ss=0:d=0.6,afade=t=out:st=11.4:d=0.6",
  },
  {
    name: "gentle-rain",
    filter:
      "anoisesrc=d=12:c=pink:r=44100:a=0.16,bandpass=f=1800:w=2200,lowpass=f=4800,afade=t=in:ss=0:d=0.6,afade=t=out:st=11.4:d=0.6",
  },
  {
    name: "night-crickets",
    filter:
      "anoisesrc=d=12:c=brown:r=44100:a=0.08,lowpass=f=360,tremolo=f=2.4:d=0.35,afade=t=in:ss=0:d=0.6,afade=t=out:st=11.4:d=0.6",
  },
  {
    name: "courtyard-birds",
    filter:
      "anoisesrc=d=12:c=pink:r=44100:a=0.07,bandpass=f=1200:w=900,tremolo=f=0.35:d=0.4,afade=t=in:ss=0:d=0.6,afade=t=out:st=11.4:d=0.6",
  },
  {
    name: "campfire-crackle",
    filter:
      "anoisesrc=d=12:c=brown:r=44100:a=0.15,lowpass=f=620,tremolo=f=3.8:d=0.42,afade=t=in:ss=0:d=0.6,afade=t=out:st=11.4:d=0.6",
  },
];

const bins = await getFfmpegBinaries();
const cmd = bins.ffmpegPath ?? process.execPath;

for (const preset of PRESETS) {
  const outFile = path.join(outDir, `${preset.name}.mp3`);
  const ffArgs = [
    "-y",
    "-f",
    "lavfi",
    "-i",
    preset.filter,
    "-ac",
    "1",
    "-b:a",
    "64k",
    outFile,
  ];
  const fullArgs = bins.ffmpegPath
    ? ffArgs
    : [bins.remotionCli, "ffmpeg", ...ffArgs];
  const res = spawnSync(cmd, fullArgs, { encoding: "utf8" });
  if (res.status !== 0) {
    if (res.stderr) console.error(res.stderr);
    throw new Error(`FFmpeg failed generating ${preset.name}.mp3`);
  }
  console.log(`  + ${outFile}`);
}

console.log(`Generated ${PRESETS.length} ambient soundscape loops in ${outDir}`);
