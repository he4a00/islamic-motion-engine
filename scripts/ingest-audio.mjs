#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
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
const input = args.file;
if (!input || !fs.existsSync(input)) {
  console.error(
    "Usage: node scripts/ingest-audio.mjs --file story.mp3 --id my-story [--title ...] [--lang ar] [--narrator ...] [--model onnx-community/whisper-small]",
  );
  process.exit(1);
}

const id =
  args.id ??
  path
    .basename(input, path.extname(input))
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-");
const title = args.title ?? id;
const lang = args.lang ?? "ar";
const model = args.model ?? "onnx-community/whisper-small";
const outFile = args.out ?? `src/stories/${id}/data.json`;

const ext = path.extname(input).toLowerCase() || ".mp3";
fs.mkdirSync("public/audio", { recursive: true });
const audioRel = `audio/${id}${ext}`;
fs.copyFileSync(input, path.join("public", audioRel));

const wavPath = path.join(os.tmpdir(), `${id}-16k.wav`);
const remotion = "node_modules/@remotion/cli/remotion-cli.js";
const ffmpeg = (argv) => {
  const result = spawnSync(process.execPath, [remotion, "ffmpeg", ...argv], {
    stdio: "inherit",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

console.log("decoding audio to 16 kHz mono...");
ffmpeg([
  "-i",
  input,
  "-ac",
  "1",
  "-ar",
  "16000",
  "-c:a",
  "pcm_s16le",
  "-f",
  "wav",
  "-y",
  wavPath,
]);
const wav = fs.readFileSync(wavPath);
let dataOffset = 44;
let dataLength = wav.length - 44;
let sampleRate = 16000;
let offset = 12;
while (offset + 8 <= wav.length) {
  const chunkId = wav.toString("ascii", offset, offset + 4);
  const chunkSize = wav.readUInt32LE(offset + 4);
  if (chunkId === "fmt ") sampleRate = wav.readUInt32LE(offset + 12);
  if (chunkId === "data") {
    dataOffset = offset + 8;
    dataLength = chunkSize;
    break;
  }
  offset += 8 + chunkSize + (chunkSize % 2);
}
const sampleCount = Math.floor(dataLength / 2);
const samples = new Float32Array(sampleCount);
for (let i = 0; i < sampleCount; i++) {
  samples[i] = wav.readInt16LE(dataOffset + i * 2) / 32768;
}
const durationMs = Math.round((sampleCount / sampleRate) * 1000);
console.log(`audio: ${(durationMs / 1000).toFixed(1)}s`);

console.log(
  `transcribing with ${model} — the first run downloads the model, this can take a while...`,
);
const { pipeline } = await import("@huggingface/transformers");
const transcriber = await pipeline("automatic-speech-recognition", model, {
  dtype: "q8",
});
let result;
try {
  result = await transcriber(samples, {
    return_timestamps: "word",
    chunk_length_s: 30,
    stride_length_s: 5,
    language: lang,
    task: "transcribe",
  });
} catch (error) {
  if (String(error?.message ?? "").includes("cross attentions")) {
    console.warn(
      "word timestamps are not supported by this ONNX export; using segment timestamps and distributing words inside each segment.",
    );
    result = await transcriber(samples, {
      return_timestamps: true,
      chunk_length_s: 30,
      stride_length_s: 5,
      language: lang,
      task: "transcribe",
    });
  } else {
    throw error;
  }
}
console.log(`transcript: ${result.text ?? ""}`);

const chunks = Array.isArray(result.chunks) ? result.chunks : [];
if (chunks.length === 0) {
  console.error("No timestamped chunks returned.");
  process.exit(1);
}

const words = [];
for (const chunk of chunks) {
  const startSec = chunk.timestamp?.[0] ?? 0;
  const endSec = chunk.timestamp?.[1] ?? startSec + 0.2;
  const text = String(chunk.text ?? "").trim();
  if (!text) continue;
  const parts = text.split(/\s+/);
  const startMs = Math.round(startSec * 1000);
  const endMs = Math.max(startMs + 40, Math.round(endSec * 1000));
  parts.forEach((part, index) => {
    words.push({
      text: part,
      startMs: Math.round(
        startMs + ((endMs - startMs) * index) / parts.length,
      ),
      endMs: Math.round(
        startMs + ((endMs - startMs) * (index + 1)) / parts.length,
      ),
    });
  });
}

const lineWords = [];
const lines = [];
let lastEnd = 0;
const flush = () => {
  if (lineWords.length) lines.push(lineWords.splice(0));
};
for (const word of words) {
  if (
    lineWords.length &&
    (word.startMs - lastEnd > 650 || lineWords.length >= 9)
  ) {
    flush();
  }
  lineWords.push(word);
  lastEnd = word.endMs;
}
flush();

const verses = lines.map((items, index) => {
  const startMs = items[0].startMs;
  const endMs = items[items.length - 1].endMs;
  return {
    key: `line:${index + 1}`,
    number: index + 1,
    text: items.map((word) => word.text).join(" "),
    english: null,
    tafsir: null,
    tafsirEnglish: null,
    startMs,
    endMs,
    words: items.map((word, position) => ({
      pos: position + 1,
      text: word.text,
      translation: null,
    })),
    segments: items.map((word, position) => ({
      pos: position + 1,
      startMs: word.startMs,
      endMs: word.endMs,
    })),
  };
});

const output = {
  kind: "narration",
  id,
  title,
  lang,
  ...(args.narrator ? { narrator: args.narrator } : {}),
  audio: {
    file: audioRel,
    durationMs,
    chapterStartMs: 0,
    chapterEndMs: durationMs,
  },
  verses,
};

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, `${JSON.stringify(output, null, 2)}\n`);
fs.rmSync(wavPath, { force: true });

console.log(
  `data: ${outFile} — ${verses.length} lines, ${words.length} words, ${(durationMs / 1000).toFixed(1)}s`,
);
console.log(
  `next: author src/stories/${id}/direction.ts (beats anchored by atMs), register it, then render.`,
);
