#!/usr/bin/env node
/**
 * Stage 3: Social Compliance Video Exporter & Cover Frame Generator
 * Ensures 1080x1920 H.264 High@L4.1 yuv420p 30fps, AAC 48kHz -16 LUFS, faststart.
 *
 * Usage:
 *   node scripts/export-social.mjs --id <StoryIdOrSlug> [--cover-frame 45] [--skip-render]
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { getFfmpegBinaries, loadEnv, parseArgs, resolveStory } from "../../scripts/lib/pipeline-utils.mjs";

loadEnv();

const args = parseArgs(process.argv.slice(2));
if (args.help === "true" || !args.id) {
  console.log("Usage: node scripts/export-social.mjs --id <StoryIdOrSlug> [--cover-frame N] [--skip-render]");
  process.exit(args.help === "true" ? 0 : 1);
}

const story = resolveStory(args.id);
const bins = await getFfmpegBinaries();

const runFfmpeg = (ffArgs) => {
  const cmd = bins.ffmpegPath ?? process.execPath;
  const fullArgs = bins.ffmpegPath ? ffArgs : [bins.remotionCli, "ffmpeg", ...ffArgs];
  const res = spawnSync(cmd, fullArgs, { stdio: "inherit" });
  if (res.status !== 0) {
    throw new Error(`FFmpeg failed with exit code ${res.status}`);
  }
};

const runFfprobe = (filePath) => {
  const cmd = bins.ffprobePath ?? process.execPath;
  const probeArgs = [
    "-v",
    "error",
    "-show_entries",
    "format=duration:stream=codec_type,codec_name,width,height,pix_fmt,r_frame_rate,sample_rate",
    "-of",
    "json",
    filePath,
  ];
  const fullArgs = bins.ffprobePath ? probeArgs : [bins.remotionCli, "ffprobe", ...probeArgs];
  const res = spawnSync(cmd, fullArgs, { encoding: "utf8" });
  if (res.status !== 0) {
    throw new Error(`FFprobe failed on ${filePath}: ${res.stderr}`);
  }
  return JSON.parse(res.stdout);
};

if (args["skip-render"] !== "true") {
  console.log(`Rendering Remotion composition "${story.id}" -> ${story.outVideoPath}...`);
  fs.mkdirSync(path.dirname(story.outVideoPath), { recursive: true });
  const remotionCli = path.resolve("node_modules/@remotion/cli/remotion-cli.js");
  const renderRes = spawnSync(
    process.execPath,
    [remotionCli, "render", "src/index.ts", story.id, story.outVideoPath],
    { stdio: "inherit" },
  );
  if (renderRes.status !== 0) {
    process.exit(renderRes.status ?? 1);
  }
}

const sourceVideo = fs.existsSync(story.outVideoPath) ? story.outVideoPath : story.videoPath;
if (!sourceVideo || !fs.existsSync(sourceVideo)) {
  console.error(`Error: Rendered source MP4 not found for "${story.id}". Run without --skip-render first.`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(story.socialVideoPath), { recursive: true });
console.log(`Encoding platform-compliant social master -> ${story.socialVideoPath}...`);
runFfmpeg([
  "-y",
  "-i",
  sourceVideo,
  "-c:v",
  "libx264",
  "-pix_fmt",
  "yuv420p",
  "-r",
  "30",
  "-profile:v",
  "high",
  "-level",
  "4.1",
  "-crf",
  "18",
  "-c:a",
  "aac",
  "-ar",
  "48000",
  "-ac",
  "2",
  "-b:a",
  "192k",
  "-af",
  "loudnorm=I=-16:TP=-1.5:LRA=11",
  "-movflags",
  "+faststart",
  story.socialVideoPath,
]);

const probe = runFfprobe(story.socialVideoPath);
const vStream = (probe.streams ?? []).find((s) => s.codec_type === "video");
const aStream = (probe.streams ?? []).find((s) => s.codec_type === "audio");
const durationSec = Number(probe.format?.duration ?? 0);

const issues = [];
if (!vStream || vStream.width !== 1080 || vStream.height !== 1920) {
  issues.push(`Expected 1080x1920 video, got ${vStream?.width}x${vStream?.height}`);
}
if (vStream?.codec_name !== "h264" || vStream?.pix_fmt !== "yuv420p") {
  issues.push(`Expected h264 yuv420p, got ${vStream?.codec_name} ${vStream?.pix_fmt}`);
}
if (!aStream || aStream.codec_name !== "aac" || Number(aStream.sample_rate) !== 48000) {
  issues.push(`Expected aac 48000Hz, got ${aStream?.codec_name} ${aStream?.sample_rate}Hz`);
}
if (durationSec > 180) {
  issues.push(`Duration ${durationSec.toFixed(1)}s exceeds 180s vertical short limit`);
}

if (issues.length > 0) {
  console.error("Compliance check failed:\n  - " + issues.join("\n  - "));
  process.exit(1);
}

const totalFrames = Math.max(1, Math.round(durationSec * 30));
const coverFrame = args["cover-frame"]
  ? Math.max(0, Math.min(totalFrames - 1, Number(args["cover-frame"])))
  : Math.min(totalFrames - 1, Math.max(45, Math.round(totalFrames * 0.2)));
const coverSec = (coverFrame / 30).toFixed(3);

console.log(`Extracting cover image at frame ${coverFrame} (${coverSec}s) -> ${story.coverPath}...`);
runFfmpeg([
  "-y",
  "-ss",
  coverSec,
  "-i",
  story.socialVideoPath,
  "-frames:v",
  "1",
  "-q:v",
  "2",
  "-update",
  "1",
  story.coverPath,
]);

console.log("\nPlatform Compliance Verified:");
console.log(`  Video   : ${vStream.width}x${vStream.height} ${vStream.codec_name} (${vStream.pix_fmt}) @ ${vStream.r_frame_rate}`);
console.log(`  Audio   : ${aStream.codec_name} ${aStream.sample_rate} Hz (loudnorm -16 LUFS)`);
console.log(`  Duration: ${durationSec.toFixed(2)}s`);
if (durationSec > 60) {
  console.log("  Note    : Duration exceeds 60s; YouTube Shorts allows up to 3 min for 9:16 videos, while <60s often maximizes completion rate.");
}
console.log(`  Output  : ${story.socialVideoPath}`);
console.log(`  Cover   : ${story.coverPath}`);
