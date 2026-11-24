#!/usr/bin/env node
/**
 * Stage 4: Pluggable Multi-Platform Video Publisher (YouTube Shorts, Instagram Reels, TikTok)
 * Supports direct official APIs (free) and unified pre-audited adapters (upload-post, postiz).
 *
 * Usage:
 *   node scripts/publish.mjs --id <StoryIdOrSlug> [--platforms youtube,instagram,tiktok] [--mode draft|unlisted|public] [--provider direct|upload-post|postiz] [--dry-run]
 *   node scripts/publish.mjs --auth-youtube
 *   node scripts/publish.mjs --auth-tiktok
 *   node scripts/publish.mjs --publish-ig-container <containerId>
 */
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import { loadEnv, parseArgs, readLedger, resolveStory, writeLedger } from "../../scripts/lib/pipeline-utils.mjs";

loadEnv();

const args = parseArgs(process.argv.slice(2));

if (args.help === "true") {
  console.log(`Usage:
  node scripts/publish.mjs --id <StoryIdOrSlug> [--platforms youtube,instagram,tiktok] [--mode draft|unlisted|public] [--provider direct|upload-post|postiz] [--dry-run]
  node scripts/publish.mjs --auth-youtube
  node scripts/publish.mjs --auth-tiktok
  node scripts/publish.mjs --publish-ig-container <containerId>
`);
  process.exit(0);
}

// -------------------------------------------------------------------------
// Utility: Print credential status safely (never leaks secret values)
// -------------------------------------------------------------------------
const maskStatus = (envKeys) =>
  envKeys.map((k) => `${k}=${process.env[k] ? "configured" : "missing"}`).join(", ");

// -------------------------------------------------------------------------
// Special Action 1: YouTube OAuth 2.0 Loopback Helper (--auth-youtube)
// -------------------------------------------------------------------------
if (args["auth-youtube"] === "true") {
  const clientId = process.env.YOUTUBE_CLIENT_ID;
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    console.error("Error: Set YOUTUBE_CLIENT_ID and YOUTUBE_CLIENT_SECRET in .env before running --auth-youtube.");
    process.exit(1);
  }
  const redirectUri = "http://127.0.0.1:48291/callback";
  const scope = [
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube.readonly",
  ].join(" ");
  const authUrl =
    "https://accounts.google.com/o/oauth2/v2/auth?" +
    new URLSearchParams({
      client_id: clientId,
      redirect_uri: redirectUri,
      response_type: "code",
      scope,
      access_type: "offline",
      prompt: "consent",
    }).toString();

  console.log("Open this URL in your browser and authorize your YouTube channel:\n");
  console.log(authUrl);
  console.log("\nListening on http://127.0.0.1:48291/callback ...");

  const server = http.createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url || "/", redirectUri);
      if (reqUrl.pathname !== "/callback") {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const code = reqUrl.searchParams.get("code");
      if (!code) {
        res.writeHead(400);
        res.end("Missing code parameter");
        return;
      }
      const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          code,
          client_id: clientId,
          client_secret: clientSecret,
          redirect_uri: redirectUri,
          grant_type: "authorization_code",
        }),
      });
      const json = await tokenRes.json();
      if (!json.refresh_token) {
        res.writeHead(500);
        res.end("Failed to obtain refresh token. Revoke app access in Google Account and try again.");
        console.error("Token response missing refresh_token:", json);
        server.close();
        process.exit(1);
      }
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("YouTube authorization complete. Check your terminal for YOUTUBE_REFRESH_TOKEN.");
      console.log("\nAdd this line to your .env file:\n");
      console.log(`YOUTUBE_REFRESH_TOKEN=${json.refresh_token}`);
      server.close();
      process.exit(0);
    } catch (err) {
      res.writeHead(500);
      res.end(String(err));
      server.close();
      process.exit(1);
    }
  });
  server.listen(48291, "127.0.0.1");
  // Wait indefinitely for loopback callback
  await new Promise(() => {});
}

// -------------------------------------------------------------------------
// Special Action 1b: TikTok OAuth 2.0 Loopback Helper (--auth-tiktok)
// -------------------------------------------------------------------------
if (args["auth-tiktok"] === "true") {
  const clientKey = process.env.TIKTOK_CLIENT_KEY;
  const clientSecret = process.env.TIKTOK_CLIENT_SECRET;
  if (!clientKey || !clientSecret) {
    console.error("Error: Set TIKTOK_CLIENT_KEY and TIKTOK_CLIENT_SECRET in .env before running --auth-tiktok.");
    process.exit(1);
  }
  const redirectUri = args["redirect-uri"] || process.env.TIKTOK_PROFILE_URL || "http://127.0.0.1:48291/callback";
  const isLoopback = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(redirectUri);
  const csrfState = crypto.randomBytes(16).toString("hex");
  const pkceChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
  const pkceBytes = crypto.randomBytes(64);
  const codeVerifier = Array.from(pkceBytes, (b) => pkceChars[b % pkceChars.length]).join("");
  const codeChallenge = crypto.createHash("sha256").update(codeVerifier).digest("hex");

  const authUrl =
    "https://www.tiktok.com/v2/auth/authorize/?" +
    new URLSearchParams({
      client_key: clientKey,
      scope: "user.info.basic,video.upload",
      response_type: "code",
      redirect_uri: redirectUri,
      state: csrfState,
      code_challenge: codeChallenge,
      code_challenge_method: "S256",
    }).toString();

  console.log("Open this URL in your browser and authorize your TikTok account:\n");
  console.log(authUrl);

  const exchangeCode = async (rawCode) => {
    let code = String(rawCode || "").trim();
    if (code.includes("code=")) {
      const u = new URL(code.startsWith("http") ? code : `https://dummy.local/?${code}`);
      code = u.searchParams.get("code") || code;
    } else {
      if (code.includes("&")) code = code.split("&")[0];
      try {
        code = decodeURIComponent(code);
      } catch {
        // leave as-is if already decoded
      }
    }
    const tokenRes = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_key: clientKey,
        client_secret: clientSecret,
        code,
        grant_type: "authorization_code",
        redirect_uri: redirectUri,
        code_verifier: codeVerifier,
      }),
    });
    const json = await tokenRes.json();
    if (!json.access_token) {
      throw new Error("Failed to obtain TikTok access token: " + JSON.stringify(json));
    }
    console.log("\nAdd these lines to your .env file:\n");
    console.log(`TIKTOK_ACCESS_TOKEN=${json.access_token}`);
    if (json.refresh_token) console.log(`TIKTOK_REFRESH_TOKEN=${json.refresh_token}`);
  };

  if (!isLoopback) {
    console.log(`\nAfter authorizing, TikTok will redirect you to ${redirectUri}?code=...`);
    console.log("Copy the full redirected URL from your browser address bar, paste it below, and press Enter:\n");
    const rl = (await import("node:readline")).createInterface({ input: process.stdin, output: process.stdout });
    const answer = await new Promise((resolve) => rl.question("Redirected URL (or code): ", resolve));
    rl.close();
    await exchangeCode(answer);
    await new Promise((r) => setTimeout(r, 50));
    process.exit(0);
  } else {
    console.log(`\nListening on ${redirectUri} ...`);
    const server = http.createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url || "/", redirectUri);
        if (reqUrl.pathname !== "/callback") {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        const code = reqUrl.searchParams.get("code");
        if (!code) {
          res.writeHead(400);
          res.end("Missing code parameter");
          return;
        }
        await exchangeCode(code);
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("TikTok authorization complete. Check your terminal for TIKTOK_ACCESS_TOKEN.");
        server.close();
        process.exit(0);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
        server.close();
        process.exit(1);
      }
    });
    server.listen(48291, "127.0.0.1");
    await new Promise(() => {});
  }
}

// -------------------------------------------------------------------------
// Special Action 2: Finalize Staged Instagram Reels Container
// -------------------------------------------------------------------------
if (args["publish-ig-container"]) {
  const igUserId = process.env.IG_USER_ID;
  const igToken = process.env.IG_ACCESS_TOKEN;
  const ver = process.env.IG_GRAPH_VERSION || "v21.0";
  if (!igUserId || !igToken) {
    console.error("Error: IG_USER_ID and IG_ACCESS_TOKEN must be set in .env.");
    process.exit(1);
  }
  const containerId = String(args["publish-ig-container"]);
  const pubRes = await fetch(`https://graph.facebook.com/${ver}/${igUserId}/media_publish`, {
    method: "POST",
    body: new URLSearchParams({
      access_token: igToken,
      creation_id: containerId,
    }),
  });
  const pubJson = await pubRes.json();
  if (!pubRes.ok || pubJson.error) {
    console.error("Instagram publish failed:", JSON.stringify(pubJson));
    process.exit(1);
  }
  console.log("Instagram Reel published successfully:", JSON.stringify(pubJson));
  process.exit(0);
}

// -------------------------------------------------------------------------
// Main Publishing Flow
// -------------------------------------------------------------------------
if (!args.id) {
  console.error("Error: Missing --id <StoryIdOrSlug>. Use --help for usage.");
  process.exit(1);
}

const story = resolveStory(args.id);
const provider = (args.provider || process.env.PUBLISH_PROVIDER || "direct").toLowerCase();
const mode = (args.mode || process.env.PUBLISH_DEFAULT_MODE || "draft").toLowerCase();
const dryRun = args["dry-run"] === "true";
const platforms = String(args.platforms || "youtube,instagram,tiktok")
  .split(",")
  .map((s) => s.trim().toLowerCase())
  .filter(Boolean);

if (!fs.existsSync(story.publishPath)) {
  console.error(
    `Error: Missing ${story.publishPath}. Create publish.json (title, description, tags, hashtags) before publishing.`,
  );
  process.exit(1);
}

const meta = JSON.parse(fs.readFileSync(story.publishPath, "utf8"));
const videoToUpload = fs.existsSync(story.socialVideoPath)
  ? story.socialVideoPath
  : fs.existsSync(story.videoPath)
    ? story.videoPath
    : null;

if (!videoToUpload) {
  console.error(
    `Error: No rendered video found for ${story.id}. Run "npm run export:social -- --id ${story.id}" first.`,
  );
  process.exit(1);
}

// Build tailored platform metadata payloads
const ytTags = [];
let ytTagChars = 0;
for (const tag of meta.tags ?? []) {
  const clean = String(tag).trim();
  if (!clean) continue;
  if (ytTagChars + clean.length + 1 <= 480) {
    ytTags.push(clean);
    ytTagChars += clean.length + 1;
  }
}

const ytHashtags = (meta.hashtags?.youtube ?? ["#Shorts", "#Quran", "#Tafsir"]).slice(0, 5).join(" ");
const igHashtags = (meta.hashtags?.instagram ?? ["#Quran", "#Tafsir", "#Reels"]).slice(0, 8).join(" ");
const ttHashtags = (meta.hashtags?.tiktok ?? ["#Quran", "#Tafsir", "#ForYou"]).slice(0, 6).join(" ");

const payloads = {
  youtube: {
    title: String(meta.title || story.id).slice(0, 100),
    description: `${meta.description || ""}\n\n${meta.cta || ""}\n\n${ytHashtags}`.trim().slice(0, 5000),
    tags: ytTags,
    categoryId: "27",
    privacyStatus: mode === "public" ? "public" : mode === "unlisted" ? "unlisted" : "private",
  },
  instagram: {
    caption: `${meta.title || story.id}\n\n${meta.description || ""}\n\n${meta.cta || ""}\n\n${igHashtags}`
      .trim()
      .slice(0, 2200),
    mode: mode === "public" ? "publish" : "staged-container",
  },
  tiktok: {
    caption: `${meta.title || story.id} — ${(meta.description || "").split("\n")[0]} ${ttHashtags}`
      .trim()
      .slice(0, 2200),
    postMode:
      mode === "public" && (process.env.TIKTOK_POST_MODE || "inbox") === "direct"
        ? "direct-public"
        : "inbox-draft",
  },
};

const fileStats = fs.statSync(videoToUpload);
console.log(`=== Publishing Plan for ${story.id} (${story.slug}) ===`);
console.log(`Provider  : ${provider}`);
console.log(`Mode      : ${mode}`);
console.log(`Platforms : ${platforms.join(", ")}`);
console.log(`Video     : ${videoToUpload} (${(fileStats.size / 1048576).toFixed(2)} MB)`);
console.log(`Cover     : ${fs.existsSync(story.coverPath) ? story.coverPath : "not generated yet"}`);

if (dryRun) {
  console.log("\n[DRY RUN] Credential Readiness:");
  if (provider === "direct") {
    console.log("  YouTube  :", maskStatus(["YOUTUBE_CLIENT_ID", "YOUTUBE_CLIENT_SECRET", "YOUTUBE_REFRESH_TOKEN"]));
    console.log("  Instagram:", maskStatus(["IG_USER_ID", "IG_ACCESS_TOKEN"]));
    console.log("  TikTok   :", maskStatus(["TIKTOK_ACCESS_TOKEN"]));
  } else if (provider === "upload-post") {
    console.log("  Upload-Post:", maskStatus(["UPLOAD_POST_API_KEY", "UPLOAD_POST_USER"]));
  } else if (provider === "postiz") {
    console.log("  Postiz     :", maskStatus(["POSTIZ_API_KEY", "POSTIZ_BASE_URL"]));
  }
  console.log("\n[DRY RUN] Formatted Platform Payloads:");
  for (const p of platforms) {
    console.log(`\n--- ${p.toUpperCase()} ---`);
    console.log(JSON.stringify(payloads[p], null, 2));
  }
  process.exit(0);
}

// -------------------------------------------------------------------------
// Direct Adapters
// -------------------------------------------------------------------------
const uploadYoutubeDirect = async () => {
  const { YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, YOUTUBE_REFRESH_TOKEN } = process.env;
  if (!YOUTUBE_CLIENT_ID || !YOUTUBE_CLIENT_SECRET || !YOUTUBE_REFRESH_TOKEN) {
    throw new Error("Missing YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, or YOUTUBE_REFRESH_TOKEN");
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
    throw new Error(`YouTube OAuth refresh failed: ${JSON.stringify(tokenJson)}`);
  }

  const videoBuf = fs.readFileSync(videoToUpload);
  const initRes = await fetch(
    "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenJson.access_token}`,
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Length": String(videoBuf.length),
        "X-Upload-Content-Type": "video/mp4",
      },
      body: JSON.stringify({
        snippet: {
          title: payloads.youtube.title,
          description: payloads.youtube.description,
          tags: payloads.youtube.tags,
          categoryId: payloads.youtube.categoryId,
        },
        status: {
          privacyStatus: payloads.youtube.privacyStatus,
          selfDeclaredMadeForKids: false,
        },
      }),
    },
  );
  if (!initRes.ok) {
    throw new Error(`YouTube resumable init failed (${initRes.status}): ${await initRes.text()}`);
  }
  const uploadUrl = initRes.headers.get("location");
  if (!uploadUrl) throw new Error("YouTube init response missing Location header");

  const putRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "video/mp4",
      "Content-Length": String(videoBuf.length),
    },
    body: videoBuf,
  });
  const putJson = await putRes.json();
  if (!putRes.ok || !putJson.id) {
    throw new Error(`YouTube binary upload failed (${putRes.status}): ${JSON.stringify(putJson)}`);
  }
  return {
    status: payloads.youtube.privacyStatus,
    postId: putJson.id,
    url: `https://youtube.com/shorts/${putJson.id}`,
    copyrightCheckUrl: `https://studio.youtube.com/video/${putJson.id}/copyright`,
  };
};

const uploadInstagramDirect = async () => {
  const { IG_USER_ID, IG_ACCESS_TOKEN } = process.env;
  const ver = process.env.IG_GRAPH_VERSION || "v21.0";
  if (!IG_USER_ID || !IG_ACCESS_TOKEN) {
    throw new Error("Missing IG_USER_ID or IG_ACCESS_TOKEN");
  }

  // Step 1: Initialize Resumable Container
  const initRes = await fetch(`https://graph.facebook.com/${ver}/${IG_USER_ID}/media`, {
    method: "POST",
    body: new URLSearchParams({
      access_token: IG_ACCESS_TOKEN,
      upload_type: "resumable",
      media_type: "REELS",
      caption: payloads.instagram.caption,
    }),
  });
  const initJson = await initRes.json();
  if (!initRes.ok || !initJson.id || !initJson.uri) {
    throw new Error(`Instagram container init failed: ${JSON.stringify(initJson)}`);
  }

  // Step 2: Upload MP4 to rupload.facebook.com (CRITICAL: must use Authorization: OAuth <TOKEN>, NOT Bearer)
  const videoBuf = fs.readFileSync(videoToUpload);
  const upRes = await fetch(initJson.uri, {
    method: "POST",
    headers: {
      Authorization: `OAuth ${IG_ACCESS_TOKEN}`,
      offset: "0",
      file_size: String(videoBuf.length),
      "Content-Type": "video/mp4",
    },
    body: videoBuf,
  });
  const upJson = await upRes.json();
  if (!upRes.ok || upJson.success === false) {
    throw new Error(`Instagram rupload failed: ${JSON.stringify(upJson)}`);
  }

  // Step 3: Poll container status until FINISHED
  let statusCode = "IN_PROGRESS";
  for (let i = 0; i < 24; i++) {
    const stRes = await fetch(
      `https://graph.facebook.com/${ver}/${initJson.id}?fields=status_code,status&access_token=${encodeURIComponent(IG_ACCESS_TOKEN)}`,
    );
    const stJson = await stRes.json();
    statusCode = stJson.status_code || "UNKNOWN";
    if (statusCode === "FINISHED") break;
    if (statusCode === "ERROR" || statusCode === "EXPIRED") {
      throw new Error(`Instagram container failed: ${JSON.stringify(stJson)}`);
    }
    await new Promise((r) => setTimeout(r, 3000));
  }
  if (statusCode !== "FINISHED") {
    throw new Error(`Instagram container did not finish in time (last status: ${statusCode})`);
  }

  if (mode !== "public") {
    return {
      status: "staged_container",
      postId: initJson.id,
      note: `Run "node scripts/publish.mjs --publish-ig-container ${initJson.id}" to publish live.`,
    };
  }

  const pubRes = await fetch(`https://graph.facebook.com/${ver}/${IG_USER_ID}/media_publish`, {
    method: "POST",
    body: new URLSearchParams({
      access_token: IG_ACCESS_TOKEN,
      creation_id: initJson.id,
    }),
  });
  const pubJson = await pubRes.json();
  if (!pubRes.ok || !pubJson.id) {
    throw new Error(`Instagram publish failed: ${JSON.stringify(pubJson)}`);
  }
  return { status: "published", postId: pubJson.id };
};

const uploadTikTokDirect = async () => {
  const token = process.env.TIKTOK_ACCESS_TOKEN;
  if (!token) throw new Error("Missing TIKTOK_ACCESS_TOKEN");

  const videoBuf = fs.readFileSync(videoToUpload);
  const useDirect = payloads.tiktok.postMode === "direct-public";
  const initEndpoint = useDirect
    ? "https://open.tiktokapis.com/v2/post/publish/video/init/"
    : "https://open.tiktokapis.com/v2/post/publish/inbox/video/init/";

  const bodyPayload = useDirect
    ? {
        post_info: {
          title: payloads.tiktok.caption,
          privacy_level: mode === "public" ? "PUBLIC_TO_EVERYONE" : "SELF_ONLY",
          disable_duet: false,
          disable_comment: false,
          disable_stitch: false,
        },
        source_info: {
          source: "FILE_UPLOAD",
          video_size: videoBuf.length,
          chunk_size: videoBuf.length,
          total_chunk_count: 1,
        },
      }
    : {
        source_info: {
          source: "FILE_UPLOAD",
          video_size: videoBuf.length,
          chunk_size: videoBuf.length,
          total_chunk_count: 1,
        },
      };

  const initRes = await fetch(initEndpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json; charset=UTF-8",
    },
    body: JSON.stringify(bodyPayload),
  });
  const initJson = await initRes.json();
  if (!initRes.ok || initJson.error?.code !== "ok") {
    throw new Error(`TikTok init failed: ${JSON.stringify(initJson)}`);
  }

  const uploadUrl = initJson.data?.upload_url;
  const publishId = initJson.data?.publish_id;
  if (!uploadUrl) throw new Error("TikTok init response missing upload_url");

  const putRes = await fetch(uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "video/mp4",
      "Content-Range": `bytes 0-${videoBuf.length - 1}/${videoBuf.length}`,
      "Content-Length": String(videoBuf.length),
    },
    body: videoBuf,
  });
  if (!putRes.ok) {
    throw new Error(`TikTok binary upload failed (${putRes.status}): ${await putRes.text()}`);
  }
  return {
    status: useDirect ? "published" : "inbox_draft",
    postId: publishId,
  };
};

// -------------------------------------------------------------------------
// Unified Provider Adapters (Upload-Post & Postiz)
// -------------------------------------------------------------------------
const uploadViaUploadPost = async () => {
  const apiKey = process.env.UPLOAD_POST_API_KEY;
  const user = process.env.UPLOAD_POST_USER;
  if (!apiKey || !user) throw new Error("Missing UPLOAD_POST_API_KEY or UPLOAD_POST_USER");

  const form = new FormData();
  form.append("user", user);
  form.append("title", payloads.youtube.title);
  form.append("description", payloads.instagram.caption);
  for (const p of platforms) form.append("platform[]", p);
  const videoBlob = new Blob([fs.readFileSync(videoToUpload)], { type: "video/mp4" });
  form.append("video", videoBlob, `${story.id}-social.mp4`);

  const res = await fetch("https://api.upload-post.com/api/upload", {
    method: "POST",
    headers: { Authorization: `Apikey ${apiKey}` },
    body: form,
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`Upload-Post failed (${res.status}): ${JSON.stringify(json)}`);
  return json;
};

const uploadViaPostiz = async () => {
  const apiKey = process.env.POSTIZ_API_KEY;
  const baseUrl = (process.env.POSTIZ_BASE_URL || "https://api.postiz.com/public/v1").replace(/\/+$/, "");
  if (!apiKey) throw new Error("Missing POSTIZ_API_KEY");

  const form = new FormData();
  form.append("file", new Blob([fs.readFileSync(videoToUpload)], { type: "video/mp4" }), `${story.id}-social.mp4`);

  const upRes = await fetch(`${baseUrl}/upload`, {
    method: "POST",
    headers: { Authorization: apiKey },
    body: form,
  });
  const upJson = await upRes.json();
  if (!upRes.ok || !upJson.id) {
    throw new Error(`Postiz upload failed (${upRes.status}): ${JSON.stringify(upJson)}`);
  }

  const postRes = await fetch(`${baseUrl}/posts`, {
    method: "POST",
    headers: {
      Authorization: apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: mode === "public" ? "now" : "draft",
      shortLink: false,
      posts: [
        {
          value: [
            {
              content: payloads.instagram.caption,
              image: [{ id: upJson.id, path: upJson.path }],
            },
          ],
        },
      ],
    }),
  });
  const postJson = await postRes.json();
  if (!postRes.ok) throw new Error(`Postiz post creation failed (${postRes.status}): ${JSON.stringify(postJson)}`);
  return postJson;
};

// -------------------------------------------------------------------------
// Dispatch & Record in Growth Ledger
// -------------------------------------------------------------------------
const results = {};
let anyFailed = false;

if (provider === "upload-post") {
  try {
    const out = await uploadViaUploadPost();
    for (const p of platforms) results[p] = { status: "dispatched", raw: out };
  } catch (err) {
    anyFailed = true;
    results["upload-post"] = { error: String(err.message || err) };
  }
} else if (provider === "postiz") {
  try {
    const out = await uploadViaPostiz();
    for (const p of platforms) results[p] = { status: mode === "public" ? "dispatched" : "draft", raw: out };
  } catch (err) {
    anyFailed = true;
    results.postiz = { error: String(err.message || err) };
  }
} else {
  for (const p of platforms) {
    try {
      if (p === "youtube") results.youtube = await uploadYoutubeDirect();
      else if (p === "instagram") results.instagram = await uploadInstagramDirect();
      else if (p === "tiktok") results.tiktok = await uploadTikTokDirect();
      else throw new Error(`Unsupported platform "${p}"`);
    } catch (err) {
      anyFailed = true;
      results[p] = { error: String(err.message || err) };
    }
  }
}

const ledger = readLedger();
let entry = ledger.entries.find((e) => e.id === story.id || e.slug === story.slug);
if (!entry) {
  entry = {
    id: story.id,
    slug: story.slug,
    hookType: meta.hookType || "unspecified",
    surah: meta.surah ?? null,
    durationSec: null,
    createdAt: new Date().toISOString(),
    platforms: {},
  };
  ledger.entries.push(entry);
}
for (const [p, res] of Object.entries(results)) {
  if (!res.error) {
    entry.platforms[p] = {
      ...(entry.platforms[p] ?? {}),
      postId: res.postId ?? entry.platforms[p]?.postId,
      url: res.url ?? entry.platforms[p]?.url,
      status: res.status,
      updatedAt: new Date().toISOString(),
    };
  }
}
writeLedger(ledger);

console.log("\n=== Publish Results ===");
console.log(JSON.stringify(results, null, 2));
if (anyFailed) process.exit(1);
