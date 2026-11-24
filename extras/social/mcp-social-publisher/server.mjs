#!/usr/bin/env node
/**
 * Optional Stdio MCP Server: islamic-motion-social
 * Exposes optional social export, metadata, upload, and growth analytics tools.
 */
import readline from "node:readline";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

const assertSafeSlug = (slug) => {
  const clean = String(slug || "").trim();
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(clean)) {
    throw new Error(`Invalid story slug or ID: "${slug}"`);
  }
  return clean;
};

const runNodeScript = (scriptRel, argv = []) =>
  new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(REPO_ROOT, scriptRel), ...argv], {
      cwd: REPO_ROOT,
      stdio: ["ignore", "pipe", "pipe"],
    });
    const out = [];
    child.stdout.on("data", (d) => out.push(d.toString("utf8")));
    child.stderr.on("data", (d) => out.push(d.toString("utf8")));
    child.on("error", reject);
    child.on("close", (code) => {
      const output = out.join("").trim();
      if (code !== 0) {
        reject(new Error(`Command failed (${code}): ${output || scriptRel}`));
      } else {
        resolve(output);
      }
    });
  });

const TOOLS = [
  {
    name: "export_social_video",
    description:
      "Export a platform-compliant 1080x1920 H.264/AAC (-16 LUFS, faststart) MP4 and extract a cover image.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Composition ID or story slug" },
        skipRender: { type: "boolean", description: "Reuse already-rendered MP4" },
        coverFrame: { type: "number", description: "Frame index to extract as cover JPEG" },
      },
      required: ["id"],
    },
  },
  {
    name: "prepare_publish_metadata",
    description: "Read or write src/stories/<slug>/publish.json metadata.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "Story folder name under src/stories/" },
        title: { type: "string" },
        description: { type: "string" },
        surah: { type: "number" },
        verses: { type: "string" },
        hookType: { type: "string" },
        tags: { type: "array", items: { type: "string" } },
        hashtags: { type: "object" },
        cta: { type: "string" },
      },
      required: ["slug"],
    },
  },
  {
    name: "publish_video",
    description: "Dry-run or upload a social-ready video to YouTube Shorts, Instagram Reels, or TikTok.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Story ID or slug" },
        platforms: { type: "string", description: "Comma-separated: youtube,instagram,tiktok" },
        mode: { type: "string", enum: ["draft", "unlisted", "public"] },
        provider: { type: "string", enum: ["direct", "upload-post", "postiz"] },
        dryRun: { type: "boolean" },
      },
      required: ["id"],
    },
  },
  {
    name: "growth_insights",
    description: "View account growth analytics from growth/ledger.json or log metrics.",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["summary", "log", "sync-youtube"] },
        id: { type: "string" },
        platform: { type: "string", enum: ["youtube", "instagram", "tiktok"] },
        views: { type: "number" },
        watchPct: { type: "number" },
        likes: { type: "number" },
        comments: { type: "number" },
        shares: { type: "number" },
        saves: { type: "number" },
        postId: { type: "string" },
      },
    },
  },
];

const handleToolCall = async (name, args = {}) => {
  if (name === "export_social_video") {
    const argv = ["--id", assertSafeSlug(args.id)];
    if (args.skipRender) argv.push("--skip-render", "true");
    if (args.coverFrame !== undefined) argv.push("--cover-frame", String(args.coverFrame));
    return runNodeScript("extras/social/export-social.mjs", argv);
  }

  if (name === "prepare_publish_metadata") {
    const slug = assertSafeSlug(args.slug);
    const pubPath = path.join(REPO_ROOT, "src/stories", slug, "publish.json");
    const existing = fs.existsSync(pubPath) ? JSON.parse(fs.readFileSync(pubPath, "utf8")) : {};
    if (args.title || args.description || args.tags || args.hashtags || args.cta || args.hookType) {
      const updated = {
        ...existing,
        ...(args.title ? { title: args.title } : {}),
        ...(args.description ? { description: args.description } : {}),
        ...(args.surah !== undefined ? { surah: args.surah } : {}),
        ...(args.verses ? { verses: args.verses } : {}),
        ...(args.hookType ? { hookType: args.hookType } : {}),
        ...(args.tags ? { tags: args.tags } : {}),
        ...(args.hashtags ? { hashtags: args.hashtags } : {}),
        ...(args.cta ? { cta: args.cta } : {}),
      };
      fs.mkdirSync(path.dirname(pubPath), { recursive: true });
      fs.writeFileSync(pubPath, `${JSON.stringify(updated, null, 2)}\n`);
      return JSON.stringify({ updated: pubPath, metadata: updated }, null, 2);
    }
    return JSON.stringify({ path: pubPath, metadata: existing }, null, 2);
  }

  if (name === "publish_video") {
    const argv = ["--id", assertSafeSlug(args.id)];
    if (args.platforms) argv.push("--platforms", String(args.platforms));
    argv.push("--mode", String(args.mode || "draft"));
    if (args.provider) argv.push("--provider", String(args.provider));
    if (args.dryRun !== false) argv.push("--dry-run");
    return runNodeScript("extras/social/publish.mjs", argv);
  }

  if (name === "growth_insights") {
    const action = args.action || "summary";
    if (action === "log") {
      const argv = ["--log", "--id", assertSafeSlug(args.id), "--platform", String(args.platform || "")];
      for (const k of ["views", "watchPct", "likes", "comments", "shares", "saves", "postId"]) {
        if (args[k] !== undefined) argv.push(`--${k}`, String(args[k]));
      }
      return runNodeScript("extras/social/growth-report.mjs", argv);
    }
    if (action === "sync-youtube") {
      return runNodeScript("extras/social/growth-report.mjs", ["--sync-youtube", "--summary"]);
    }
    return runNodeScript("extras/social/growth-report.mjs", ["--summary"]);
  }

  throw new Error(`Unknown tool: ${name}`);
};

const send = (obj) => {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
};

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  const { id, method, params } = req;
  if (method === "notifications/initialized" || id === undefined) return;
  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "islamic-motion-social", version: "1.0.0" },
        },
      });
      return;
    }
    if (method === "ping") {
      send({ jsonrpc: "2.0", id, result: {} });
      return;
    }
    if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
      return;
    }
    if (method === "tools/call") {
      const text = await handleToolCall(params?.name, params?.arguments);
      send({ jsonrpc: "2.0", id, result: { content: [{ type: "text", text }] } });
      return;
    }
    send({ jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } });
  } catch (err) {
    send({
      jsonrpc: "2.0",
      id,
      result: { isError: true, content: [{ type: "text", text: String(err.message || err) }] },
    });
  }
});
