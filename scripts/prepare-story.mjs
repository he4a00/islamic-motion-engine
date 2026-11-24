#!/usr/bin/env node
/**
 * Stage 1: Unified Copyright-Safe Story Intake CLI
 * Supports both Quran.com API recitations (copyright-screened) and local workspace audio.
 *
 * Usage:
 *   API Mode:
 *     node scripts/prepare-story.mjs --surah 91 --from 1 --to 15 --id surah-shams [--reciter 6] [--title "..."] [--remaster] [--allow-unsafe-reciter]
 *   Local Audio Mode:
 *     node scripts/prepare-story.mjs --audio audios/16.mpeg --id my-story [--surah 91 --from 1 --to 15] [--title "..."] [--detect-only]
 */
import { createWriteStream } from "node:fs";
import fs from "node:fs/promises";
import fsSync from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { spawnSync } from "node:child_process";
import {
  RECITERS,
  getFfmpegBinaries,
  loadEnv,
  parseArgs,
} from "./lib/pipeline-utils.mjs";

loadEnv();

const args = parseArgs(process.argv.slice(2));

if (args.help === "true" || args.h === "true") {
  console.log(`Usage:
  API Mode:
    node scripts/prepare-story.mjs --surah <num> --from <ayah> --to <ayah> --id <slug> [--reciter 6] [--title "..."] [--remaster] [--allow-unsafe-reciter]

  Local Audio Mode:
    node scripts/prepare-story.mjs --audio <path> --id <slug> [--surah <num> --from <ayah> --to <ayah>] [--title "..."] [--detect-only]

Copyright-Safe Reciters (safe: true):
${Object.entries(RECITERS)
  .filter(([, r]) => r.safe)
  .map(([id, r]) => `  ${id.padStart(3)}: ${r.name} (${r.slug})`)
  .join("\n")}
`);
  process.exit(0);
}

const bins = await getFfmpegBinaries();
const runFfmpeg = (ffArgs, captureStderr = false) => {
  const cmd = bins.ffmpegPath ?? process.execPath;
  const fullArgs = bins.ffmpegPath ? ffArgs : [bins.remotionCli, "ffmpeg", ...ffArgs];
  const res = spawnSync(cmd, fullArgs, {
    encoding: "utf8",
    stdio: captureStderr ? ["ignore", "pipe", "pipe"] : "inherit",
  });
  if (res.status !== 0) {
    if (captureStderr && res.stderr) console.error(res.stderr);
    throw new Error(`FFmpeg exited with code ${res.status}`);
  }
  return res;
};

const probeDurationMs = (filePath) => {
  const cmd = bins.ffprobePath ?? process.execPath;
  const fullArgs = bins.ffprobePath
    ? ["-v", "error", "-show_entries", "format=duration", "-of", "json", filePath]
    : [bins.remotionCli, "ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "json", filePath];
  const res = spawnSync(cmd, fullArgs, { encoding: "utf8" });
  if (res.status !== 0) return 0;
  const parsed = JSON.parse(res.stdout || "{}");
  return Math.round(Number(parsed.format?.duration ?? 0) * 1000);
};

const fetchJson = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} failed: ${res.status} ${res.statusText}`);
  return res.json();
};

const cleanWordText = (text) =>
  String(text ?? "")
    .replace(/\u06DE/g, "")
    .replace(/\s+/g, " ")
    .trim();

const cleanEnglish = (text) => {
  if (!text) return null;
  return String(text)
    .replace(/<sup[^>]*>.*?<\/sup>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
};

const cleanTafsir = (text) => {
  if (!text) return null;
  const value = String(text)
    .replace(/<[^>]+>/g, "")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
  const max = 210;
  if (value.length <= max) return value;
  const slice = value.slice(0, max);
  const sentence = slice.lastIndexOf(". ");
  if (sentence > 80) return slice.slice(0, sentence + 1);
  const word = slice.lastIndexOf(" ");
  return (word > 60 ? slice.slice(0, word) : slice) + "...";
};

const fetchQuranMetadata = async (surah, from, to) => {
  const collected = [];
  for (let page = 1; page < 40; page++) {
    const url =
      `https://api.quran.com/api/v4/verses/by_chapter/${surah}` +
      `?words=true&word_fields=text_uthmani,text_imlaei&fields=text_uthmani&translations=20&per_page=50&page=${page}`;
    const data = await fetchJson(url);
    const verses = data.verses ?? [];
    collected.push(...verses);
    if (verses.length === 0) break;
    if (Number(verses.at(-1).verse_number) >= to) break;
  }
  const filtered = collected.filter((v) => v.verse_number >= from && v.verse_number <= to);
  if (filtered.length === 0) {
    throw new Error(`No verses found for ${surah}:${from}-${to}`);
  }

  const chapterData = await fetchJson(`https://api.quran.com/api/v4/chapters/${surah}`);
  const surahName = chapterData.chapter?.name_arabic ?? `سورة ${surah}`;

  const tafsirs = new Map();
  await Promise.all(
    filtered.map(async (verse) => {
      try {
        const data = await fetchJson(
          `https://api.quran.com/api/v4/tafsirs/16/by_ayah/${verse.verse_key}`,
        );
        tafsirs.set(verse.verse_key, cleanTafsir(data.tafsir?.text));
      } catch {
        tafsirs.set(verse.verse_key, null);
      }
    }),
  );

  return { verses: filtered, surahName, tafsirs };
};

const scaffoldPublishJson = async ({ slug, title, surah, from, to, surahName, verses }) => {
  const publishPath = path.join("src/stories", slug, "publish.json");
  if (fsSync.existsSync(publishPath)) return publishPath;

  const firstEn = verses[0]?.english ?? "";
  const payload = {
    title: `${title} | ${surahName} (${from}-${to})`,
    description: `${firstEn}\n\n${surahName} (${surah}:${from}-${to}) — Tafsir Al-Muyassar visual reflection.`,
    surah,
    verses: from === to ? String(from) : `${from}-${to}`,
    hookType: "cosmic-opening",
    tags: [
      "Quran",
      "Islamic Motion",
      "Tafsir",
      "Quranic Reflection",
      surahName,
      "Islamic Reminder",
      "Shorts",
      "Reels",
    ],
    hashtags: {
      youtube: ["#Shorts", "#Quran", "#Tafsir", "#IslamicReminder"],
      instagram: ["#Quran", "#Tafsir", "#IslamicReels", "#QuranReflection", "#Islam", "#Reminder"],
      tiktok: ["#Quran", "#IslamicTikTok", "#Tafsir", "#QuranReminder", "#ForYou"],
    },
    cta: "Save this reflection and share which ayah touched your heart.",
  };

  await fs.mkdir(path.dirname(publishPath), { recursive: true });
  await fs.writeFile(publishPath, `${JSON.stringify(payload, null, 2)}\n`);
  return publishPath;
};

const weightOfWord = (text) => {
  const letters = String(text ?? "").replace(/[\u064B-\u065F\u0670\s]/g, "");
  const maddMatches = (text ?? "").match(/[اويآىٰٓ]/g) ?? [];
  const shaddaMatches = (text ?? "").match(/\u0651/g) ?? [];
  return Math.max(2, letters.length + maddMatches.length * 0.8 + shaddaMatches.length * 0.6);
};

// =========================================================================
// MAIN EXECUTION BRANCHES
// =========================================================================
const localAudioInput = args.audio;
const surah = args.surah ? Number(args.surah) : undefined;
const from = args.from ? Number(args.from) : undefined;
const to = args.to ? Number(args.to) : from;
const id = args.id ?? (surah && from ? `surah-${surah}-${from}-${to}` : undefined);

if (!localAudioInput && (!surah || !from)) {
  console.error("Error: Provide either (--surah S --from A --to B) or (--audio path/to/file). Use --help for details.");
  process.exit(1);
}

// BRANCH A: LOCAL AUDIO MODE
if (localAudioInput) {
  if (!fsSync.existsSync(localAudioInput)) {
    console.error(`Error: Audio file not found: ${localAudioInput}`);
    process.exit(1);
  }
  console.log(
    "Copyright check: Ensure this local audio is your own recitation, licensed, or royalty-free with no copyrighted studio master or music.",
  );

  const storyId =
    id ??
    path
      .basename(localAudioInput, path.extname(localAudioInput))
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-");

  if (!surah || !from || args["detect-only"] === "true") {
    const durationMs = probeDurationMs(localAudioInput);
    const tmpWav = path.join(os.tmpdir(), `${storyId}-16k-${Date.now()}.wav`);
    console.log("Decoding temporary 16 kHz mono WAV for Arabic Whisper verse detection (read-only)...");
    try {
      runFfmpeg(["-y", "-i", localAudioInput, "-ac", "1", "-ar", "16000", "-f", "wav", tmpWav]);
      const wav = await fs.readFile(tmpWav);
      let dataOffset = 44;
      let dataSize = Math.max(0, wav.length - 44);
      let offset = 12;
      while (offset + 8 <= wav.length) {
        const chunkId = wav.toString("ascii", offset, offset + 4);
        const chunkSize = wav.readUInt32LE(offset + 4);
        if (chunkId === "data") {
          dataOffset = offset + 8;
          dataSize = chunkSize;
          break;
        }
        offset += 8 + chunkSize + (chunkSize % 2);
      }
      const count = Math.min(Math.floor(dataSize / 2), Math.floor((wav.length - dataOffset) / 2));
      const samples = new Float32Array(count);
    for (let i = 0; i < count; i++) samples[i] = wav.readInt16LE(dataOffset + i * 2) / 32768;

    const { pipeline: hfPipeline } = await import("@huggingface/transformers");
    const transcriber = await hfPipeline("automatic-speech-recognition", "onnx-community/whisper-small", {
      dtype: "q8",
    });
    const res = await transcriber(samples, {
      return_timestamps: true,
      chunk_length_s: 30,
      stride_length_s: 5,
      language: "ar",
      task: "transcribe",
    });
      console.log("\nDetected Arabic Transcript:");
      console.log(res.text ?? "");
      console.log(
        `\nDuration: ${(durationMs / 1000).toFixed(2)}s. Re-run with --surah <num> --from <ayah> --to <ayah> --id ${storyId} to fetch verified Uthmani text and align timings.`,
      );
    } finally {
      await fs.rm(tmpWav, { force: true });
    }
    process.exit(0);
  }

  const finalAudioPath = path.join("public/audio", `${storyId}.mp3`);
  await fs.mkdir("public/audio", { recursive: true });

  console.log(`Normalizing local audio (48 kHz stereo, -16 LUFS) -> ${finalAudioPath}...`);
  runFfmpeg([
    "-y",
    "-i",
    localAudioInput,
    "-ar",
    "48000",
    "-ac",
    "2",
    "-af",
    "loudnorm=I=-16:TP=-1.5:LRA=11",
    "-c:a",
    "libmp3lame",
    "-b:a",
    "192k",
    finalAudioPath,
  ]);
  const durationMs = probeDurationMs(finalAudioPath);

  // Silence-snapped + Arabic syllable-weighted alignment across verses
  console.log("Detecting pause boundaries in audio...");
  const silRes = runFfmpeg(
    ["-i", finalAudioPath, "-af", "silencedetect=noise=-32dB:d=0.25", "-f", "null", "-"],
    true,
  );
  const pauseMidpoints = [];
  let curStart = null;
  for (const line of (silRes.stderr || "").split(/\r?\n/)) {
    const s = line.match(/silence_start:\s*([\d.]+)/);
    const e = line.match(/silence_end:\s*([\d.]+)/);
    if (s) curStart = Number(s[1]) * 1000;
    if (e && curStart !== null) {
      const endMs = Number(e[1]) * 1000;
      if (curStart > 400 && endMs < durationMs - 400) {
        pauseMidpoints.push(Math.round((curStart + endMs) / 2));
      }
      curStart = null;
    }
  }

  const { verses: rawVerses, surahName, tafsirs } = await fetchQuranMetadata(surah, from, to);
  const verseWeights = rawVerses.map((v) => weightOfWord(v.text_uthmani));
  const totalWeight = verseWeights.reduce((a, b) => a + b, 0);

  let cursorMs = 0;
  const builtVerses = rawVerses.map((verse, idx) => {
    const isLast = idx === rawVerses.length - 1;
    let vEnd;
    if (isLast) {
      vEnd = durationMs;
    } else {
      const targetEnd = cursorMs + Math.round((verseWeights[idx] / totalWeight) * durationMs);
      const pauseCandidates = pauseMidpoints.filter((p) => Math.abs(p - targetEnd) < 1200 && p > cursorMs + 400);
      const nearestPause = pauseCandidates.sort((a, b) => Math.abs(a - targetEnd) - Math.abs(b - targetEnd))[0];
      vEnd = nearestPause ?? targetEnd;
    }

    const words = (verse.words ?? [])
      .filter((w) => w.char_type_name === "word")
      .map((w, wIdx) => ({
        pos: wIdx + 1,
        text: cleanWordText(w.text_uthmani || w.text_imlaei || w.text),
        translation: w.translation?.text ?? null,
      }))
      .filter((w) => w.text.length > 0);

    const wWeights = words.map((w) => weightOfWord(w.text));
    const wSum = wWeights.reduce((a, b) => a + b, 0) || 1;
    let wCursor = cursorMs;
    const segments = words.map((w, wIdx) => {
      const segStart = wCursor;
      const segEnd =
        wIdx === words.length - 1
          ? vEnd
          : Math.round(wCursor + (wWeights[wIdx] / wSum) * (vEnd - cursorMs));
      wCursor = segEnd;
      const clampedEnd = Math.min(vEnd, Math.max(segStart + 20, segEnd));
      wCursor = clampedEnd;
      return { pos: w.pos, startMs: segStart, endMs: clampedEnd };
    });

    const outVerse = {
      key: verse.verse_key,
      number: Number(verse.verse_number),
      text: cleanWordText(verse.text_uthmani),
      english: cleanEnglish(verse.translations?.[0]?.text),
      tafsir: tafsirs.get(verse.verse_key) ?? null,
      tafsirEnglish: null,
      startMs: cursorMs,
      endMs: vEnd,
      words,
      segments,
    };
    cursorMs = vEnd;
    return outVerse;
  });

  const outFile = args.out ?? path.join("src/stories", storyId, "data.json");
  const title = args.title ?? `${surahName} ${from}-${to}`;
  const compId = storyId
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join("");

  const output = {
    kind: "quran",
    id: compId,
    title,
    surah,
    surahName,
    from,
    to,
    audio: {
      file: `audio/${storyId}.mp3`,
      durationMs,
      chapterStartMs: 0,
      chapterEndMs: durationMs,
      remastered: true,
    },
    verses: builtVerses,
  };

  await fs.mkdir(path.dirname(outFile), { recursive: true });
  await fs.writeFile(outFile, `${JSON.stringify(output, null, 2)}\n`);
  console.log(`Prepared local-audio story: ${outFile} (${builtVerses.length} verses, ${(durationMs / 1000).toFixed(1)}s)`);
  if (args["with-publish"] === "true") {
    const pubPath = await scaffoldPublishJson({
      slug: storyId,
      title,
      surah,
      from,
      to,
      surahName,
      verses: builtVerses,
    });
    console.log(`Scaffolded publish metadata: ${pubPath}`);
  }
  process.exit(0);
}

// BRANCH B: QURAN.COM API MODE WITH COPYRIGHT GUARDRAIL
const reciterId = Number(args.reciter ?? 6);
const reciter = RECITERS[reciterId];
if (!reciter) {
  console.error(`Error: Unknown reciter ID ${reciterId}. Valid IDs: ${Object.keys(RECITERS).join(", ")}`);
  process.exit(1);
}

if (!reciter.safe && args["allow-unsafe-reciter"] !== "true") {
  console.error(
    `Copyright Protection Block: Reciter ${reciterId} (${reciter.name}) is flagged safe:false due to Content ID claims.\n` +
      `Recommended safe reciters: 6 (Al-Husary), 9 (Al-Minshawi), 4 (Al-Shatri), 12 (Husary Muallim), 161 (Al-Tunaiji).\n` +
      `To override intentionally, pass --allow-unsafe-reciter.`,
  );
  process.exit(1);
}

const storyId = id;
const outFile = args.out ?? path.join("src/stories", storyId, "data.json");

console.log(`Fetching Quran.com metadata for ${surah}:${from}-${to} with reciter ${reciterId} (${reciter.slug})...`);
const { verses: rawVerses, surahName, tafsirs } = await fetchQuranMetadata(surah, from, to);

const audioData = await fetchJson(
  `https://api.qurancdn.com/api/qdc/audio/reciters/${reciterId}/audio_files?chapter=${surah}&segments=true`,
);
const audioFile = (audioData.audio_files ?? []).find((f) => Number(f.chapter_id) === surah);
if (!audioFile) {
  throw new Error(`No audio file returned for reciter ${reciterId} chapter ${surah}`);
}

const timings = new Map((audioFile.verse_timings ?? []).map((v) => [v.verse_key, v]));
const unshiftedVerses = rawVerses.map((verse) => {
  const timing = timings.get(verse.verse_key);
  if (!timing) throw new Error(`Reciter ${reciterId} lacks timing for ${verse.verse_key}`);
  const words = (verse.words ?? [])
    .filter((w) => w.char_type_name === "word")
    .map((w) => ({
      pos: Number(w.position),
      text: cleanWordText(w.text_uthmani || w.text_imlaei || w.text),
      translation: w.translation?.text ?? null,
    }))
    .filter((w) => w.text.length > 0);
  const byPos = new Map(words.map((w) => [w.pos, w]));
  const segments = (timing.segments ?? [])
    .map(([pos, s, e]) => ({ pos: Number(pos), startMs: Math.round(s), endMs: Math.round(e) }))
    .filter((seg) => byPos.has(seg.pos));

  return {
    key: verse.verse_key,
    number: Number(verse.verse_number),
    text: cleanWordText(verse.text_uthmani),
    english: cleanEnglish(verse.translations?.[0]?.text),
    tafsir: tafsirs.get(verse.verse_key) ?? null,
    tafsirEnglish: null,
    startMs: segments.length > 0 ? Math.min(...segments.map((s) => s.startMs)) : 0,
    endMs: segments.length > 0 ? Math.max(...segments.map((s) => s.endMs)) : 0,
    words,
    segments,
  };
});

const rawStartMs = Math.max(0, Math.min(...unshiftedVerses.map((v) => v.startMs)) - 600);
const rawEndMs = Math.max(...unshiftedVerses.map((v) => v.endMs)) + 1200;

// Download full surah MP3 only to temp, trim + normalize, write compact clip to public/audio/<slug>.mp3
const tmpFullMp3 = path.join(os.tmpdir(), `surah-${surah}-reciter-${reciterId}.mp3`);
if (!fsSync.existsSync(tmpFullMp3) || args.force === "true") {
  console.log(`Downloading source audio to temp...`);
  const res = await fetch(audioFile.audio_url);
  if (!res.ok || !res.body) throw new Error(`Download failed: ${res.status}`);
  await pipeline(Readable.fromWeb(res.body), createWriteStream(tmpFullMp3));
}

await fs.mkdir("public/audio", { recursive: true });
const clippedPath = path.join("public/audio", `${storyId}.mp3`);
const startSec = (rawStartMs / 1000).toFixed(3);
const durSec = ((rawEndMs - rawStartMs) / 1000).toFixed(3);

const filterChain =
  args.remaster === "true"
    ? "[0:a]asplit=2[a0][a1];[a1]adelay=65|85,volume=0.28[echo];[a0][echo]amix=inputs=2:dropout_transition=0,loudnorm=I=-16:TP=-1.5:LRA=11"
    : "loudnorm=I=-16:TP=-1.5:LRA=11";

console.log(`Trimming and normalizing (${startSec}s + ${durSec}s) -> ${clippedPath}...`);
runFfmpeg([
  "-y",
  "-ss",
  startSec,
  "-t",
  durSec,
  "-i",
  tmpFullMp3,
  "-ar",
  "48000",
  "-ac",
  "2",
  ...(args.remaster === "true" ? ["-filter_complex", filterChain] : ["-af", filterChain]),
  "-c:a",
  "libmp3lame",
  "-b:a",
  "192k",
  clippedPath,
]);
await fs.rm(tmpFullMp3, { force: true });

const finalDurMs = probeDurationMs(clippedPath) || (rawEndMs - rawStartMs);
const builtVerses = unshiftedVerses.map((v) => ({
  ...v,
  startMs: Math.max(0, v.startMs - rawStartMs),
  endMs: Math.max(0, v.endMs - rawStartMs),
  segments: v.segments.map((s) => ({
    ...s,
    startMs: Math.max(0, s.startMs - rawStartMs),
    endMs: Math.max(0, s.endMs - rawStartMs),
  })),
}));

const title = args.title ?? `${surahName} ${from}-${to}`;
const compId = storyId
  .split(/[^a-zA-Z0-9]+/)
  .filter(Boolean)
  .map((p) => p[0].toUpperCase() + p.slice(1))
  .join("");

const output = {
  kind: "quran",
  id: compId,
  title,
  surah,
  surahName,
  from,
  to,
  reciter: { id: reciterId, name: reciter.name, slug: reciter.slug, safe: reciter.safe },
  audio: {
    file: `audio/${storyId}.mp3`,
    durationMs: finalDurMs,
    chapterStartMs: 0,
    chapterEndMs: finalDurMs,
    remastered: args.remaster === "true",
  },
  verses: builtVerses,
};

await fs.mkdir(path.dirname(outFile), { recursive: true });
await fs.writeFile(outFile, `${JSON.stringify(output, null, 2)}\n`);
console.log(`Prepared API story: ${outFile} (${builtVerses.length} verses, ${(finalDurMs / 1000).toFixed(1)}s)`);
if (args["with-publish"] === "true") {
  const pubPath = await scaffoldPublishJson({
    slug: storyId,
    title,
    surah,
    from,
    to,
    surahName,
    verses: builtVerses,
  });
  console.log(`Scaffolded publish metadata: ${pubPath}`);
}
