#!/usr/bin/env node
/**
 * Growth Tracking Ledger & Account Analytics CLI
 *
 * Usage:
 *   node scripts/growth-report.mjs --summary
 *   node scripts/growth-report.mjs --log --id SurahShams --platform youtube --views 1500 --watchPct 78 --likes 140 --shares 22 --saves 65
 *   node scripts/growth-report.mjs --sync-youtube
 */
import { loadEnv, parseArgs, readLedger, resolveStory, writeLedger } from "../../scripts/lib/pipeline-utils.mjs";

loadEnv();

const args = parseArgs(process.argv.slice(2));
const ledger = readLedger();

if (args.help === "true") {
  console.log(`Usage:
  node scripts/growth-report.mjs --summary
  node scripts/growth-report.mjs --log --id <StoryId> --platform <youtube|instagram|tiktok> [--views N] [--watchPct N] [--likes N] [--comments N] [--shares N] [--saves N] [--postId ID] [--url URL]
  node scripts/growth-report.mjs --sync-youtube
`);
  process.exit(0);
}

const upsertEntry = (idOrSlug) => {
  let id = idOrSlug;
  let slug = idOrSlug;
  let hookType = "unspecified";
  let surah = null;
  let durationSec = null;
  try {
    const resolved = resolveStory(idOrSlug);
    id = resolved.id;
    slug = resolved.slug;
    if (resolved.publishPath) {
      try {
        // Optional publish metadata enrichment
      } catch {
        // ignore
      }
    }
  } catch {
    // Allow logging even if story dir was renamed
  }

  let entry = ledger.entries.find((e) => e.id === id || e.slug === slug);
  if (!entry) {
    entry = {
      id,
      slug,
      hookType,
      surah,
      durationSec,
      createdAt: new Date().toISOString(),
      platforms: {},
    };
    ledger.entries.push(entry);
  }
  return entry;
};

if (args.log === "true") {
  if (!args.id || !args.platform) {
    console.error("Error: --log requires --id <StoryId> and --platform <youtube|instagram|tiktok>");
    process.exit(1);
  }
  const platform = String(args.platform).toLowerCase();
  const entry = upsertEntry(args.id);
  const prev = entry.platforms[platform] ?? {};
  entry.platforms[platform] = {
    ...prev,
    ...(args.postId ? { postId: args.postId } : {}),
    ...(args.url ? { url: args.url } : {}),
    ...(args.views !== undefined ? { views: Number(args.views) } : {}),
    ...(args.watchPct !== undefined ? { watchPct: Number(args.watchPct) } : {}),
    ...(args.likes !== undefined ? { likes: Number(args.likes) } : {}),
    ...(args.comments !== undefined ? { comments: Number(args.comments) } : {}),
    ...(args.shares !== undefined ? { shares: Number(args.shares) } : {}),
    ...(args.saves !== undefined ? { saves: Number(args.saves) } : {}),
    updatedAt: new Date().toISOString(),
  };
  writeLedger(ledger);
  console.log(`Updated ${platform} metrics for ${entry.id} in growth/ledger.json.`);
  process.exit(0);
}

if (args["sync-youtube"] === "true") {
  const { YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REFRESH_TOKEN } = process.env;
  if (!YOUTUBE_CLIENT_ID || !YOUTUBE_CLIENT_SECRET || !YOUTUBE_REFRESH_TOKEN) {
    console.log("YouTube credentials not configured; skipped live sync.");
    process.exit(0);
  }
  const ytEntries = ledger.entries.filter((e) => e.platforms?.youtube?.postId);
  if (ytEntries.length === 0) {
    console.log("No YouTube postIds recorded in growth/ledger.json yet.");
    process.exit(0);
  }

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: YOUTUBE_CLIENT_ID,
      client_secret: YOUTUBE_CLIENT_SECRET,
      refresh_token: YOUTUBE_REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  const tokenJson = await tokenRes.json();
  if (!tokenJson.access_token) {
    throw new Error(`YouTube token refresh failed: ${JSON.stringify(tokenJson)}`);
  }

  const ids = ytEntries.map((e) => e.platforms.youtube.postId).join(",");
  const statsRes = await fetch(
    `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${encodeURIComponent(ids)}`,
    { headers: { Authorization: `Bearer ${tokenJson.access_token}` } },
  );
  const statsJson = await statsRes.json();
  for (const item of statsJson.items ?? []) {
    const match = ytEntries.find((e) => e.platforms.youtube.postId === item.id);
    if (!match) continue;
    match.platforms.youtube.views = Number(item.statistics?.viewCount ?? 0);
    match.platforms.youtube.likes = Number(item.statistics?.likeCount ?? 0);
    match.platforms.youtube.comments = Number(item.statistics?.commentCount ?? 0);
    match.platforms.youtube.updatedAt = new Date().toISOString();
  }
  writeLedger(ledger);
  console.log(`Synced YouTube statistics for ${(statsJson.items ?? []).length} video(s).`);
}

// Default: --summary (or empty invocation)
console.log("=== Islamic Motion Engine: Multi-Platform Growth Report ===");
console.log(`Tracked stories: ${ledger.entries.length}`);

if (ledger.entries.length === 0) {
  console.log("\nNo published entries logged yet.");
  console.log("Next actions:");
  console.log("  1. Export social video: npm run export:social -- --id SurahShams");
  console.log("  2. Publish or dry-run : npm run publish -- --id SurahShams --dry-run");
  console.log("  3. Log stats manually: node scripts/growth-report.mjs --log --id SurahShams --platform instagram --views 2400 --saves 110");
  process.exit(0);
}

const byPlatform = {};
const byHook = {};
const byDuration = { "<45s": [], "45-60s": [], ">60s": [] };

for (const e of ledger.entries) {
  let totalViews = 0;
  let totalEng = 0;
  for (const [plat, m] of Object.entries(e.platforms ?? {})) {
    byPlatform[plat] ??= { posts: 0, views: 0, likes: 0, shares: 0, saves: 0, watchSamples: [] };
    byPlatform[plat].posts++;
    byPlatform[plat].views += m.views ?? 0;
    byPlatform[plat].likes += m.likes ?? 0;
    byPlatform[plat].shares += m.shares ?? 0;
    byPlatform[plat].saves += m.saves ?? 0;
    if (typeof m.watchPct === "number") byPlatform[plat].watchSamples.push(m.watchPct);
    totalViews += m.views ?? 0;
    totalEng += (m.likes ?? 0) + (m.shares ?? 0) * 2 + (m.saves ?? 0) * 2;
  }

  const hook = e.hookType || "unspecified";
  byHook[hook] ??= { count: 0, views: 0, eng: 0 };
  byHook[hook].count++;
  byHook[hook].views += totalViews;
  byHook[hook].eng += totalEng;

  const d = e.durationSec ?? 50;
  const bucket = d < 45 ? "<45s" : d <= 60 ? "45-60s" : ">60s";
  byDuration[bucket].push(totalViews);
}

console.log("\nBy Platform:");
for (const [plat, s] of Object.entries(byPlatform)) {
  const avgWatch = s.watchSamples.length
    ? `${(s.watchSamples.reduce((a, b) => a + b, 0) / s.watchSamples.length).toFixed(1)}%`
    : "n/a";
  console.log(`  - ${plat.padEnd(10)}: posts=${s.posts}, views=${s.views}, likes=${s.likes}, shares=${s.shares}, saves=${s.saves}, avgWatch=${avgWatch}`);
}

console.log("\nBy Hook Type:");
for (const [hook, h] of Object.entries(byHook).sort((a, b) => b[1].views - a[1].views)) {
  console.log(`  - ${hook.padEnd(18)}: videos=${h.count}, avgViews=${Math.round(h.views / h.count)}`);
}

console.log("\nDuration Buckets:");
for (const [b, arr] of Object.entries(byDuration)) {
  const avg = arr.length ? Math.round(arr.reduce((x, y) => x + y, 0) / arr.length) : 0;
  console.log(`  - ${b.padEnd(7)}: videos=${arr.length}, avgViews=${avg}`);
}
