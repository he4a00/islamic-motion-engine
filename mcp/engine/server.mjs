#!/usr/bin/env node
/**
 * Core Stdio MCP Server: islamic-motion-engine
 * Exposes the core audio -> validate -> stills -> style comparison -> asset scaffolding -> confirmed render workflow
 * and selectable visual/puppet styles without any social platform credentials.
 */
import readline from "node:readline";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import {
  assertSafeSlug,
  BIOME_KINDS,
  PUPPET_STYLE_IDS,
  STYLE_IDS,
  VIDEO_FORMATS,
} from "../../scripts/lib/pipeline-utils.mjs";

const REPO_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

const assertEnum = (label, value, allowed) => {
  const clean = String(value || "").trim();
  if (!allowed.includes(clean)) {
    throw new Error(
      `Invalid ${label} "${value}". Expected one of: ${allowed.join(", ")}`,
    );
  }
  return clean;
};

const runNodeScript = (scriptRel, argv = []) =>
  new Promise((resolve, reject) => {
    const child = spawn(
      process.execPath,
      [path.join(REPO_ROOT, scriptRel), ...argv],
      {
        cwd: REPO_ROOT,
        stdio: ["ignore", "pipe", "pipe"],
      },
    );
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
    name: "list_styles",
    description:
      "List all built-in selectable visual styles, puppet styles, video formats, and biomes.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "list_assets",
    description:
      "Search and list registered scene sets and props by keyword, asset type, or biome.",
    inputSchema: {
      type: "object",
      properties: {
        search: {
          type: "string",
          description: "Optional keyword filter across names, tags, and biomes",
        },
        type: {
          type: "string",
          enum: ["set", "prop"],
          description: "Restrict results to sets or props",
        },
        biome: {
          type: "string",
          enum: BIOME_KINDS,
          description: "Filter by biome",
        },
        json: {
          type: "boolean",
          description: "Return structured JSON output",
        },
      },
    },
  },
  {
    name: "scaffold_asset",
    description:
      "Generate a tokenized, deterministic (mulberry32), useId-safe scene set or prop component importing primitives from src/scenes/kit.",
    inputSchema: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: ["set", "prop"],
          description: "Whether to scaffold a scene set or a prop",
        },
        name: {
          type: "string",
          description: "Kebab-case asset name (e.g. desert-courtyard)",
        },
        biome: {
          type: "string",
          enum: BIOME_KINDS,
          description: "Biome determining starter kit primitives and atmosphere",
        },
        register: {
          type: "boolean",
          description: "Register the generated asset in sets/index.ts or props/index.tsx",
        },
        dryRun: {
          type: "boolean",
          description: "Preview generated source without writing files",
        },
      },
      required: ["type", "name", "biome"],
    },
  },
  {
    name: "compare_styles",
    description:
      "Render a single story frame across multiple visual styles in one bundle and assemble a side-by-side PNG contact sheet using FFmpeg hstack.",
    inputSchema: {
      type: "object",
      properties: {
        id: {
          type: "string",
          description: "Story slug or Composition ID",
        },
        frame: {
          type: "number",
          description: "Optional frame index to render (defaults to mid-beat 1)",
        },
        styles: {
          type: "array",
          items: { type: "string", enum: STYLE_IDS },
          description:
            "2 or more visual style IDs to compare (defaults to 4 diverse presets)",
        },
        puppetStyle: {
          type: "string",
          enum: PUPPET_STYLE_IDS,
          description: "Optional puppet style override",
        },
        format: {
          type: "string",
          enum: VIDEO_FORMATS,
          description: "Optional video format override",
        },
        out: {
          type: "string",
          description: "Optional output PNG path",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "prepare_story",
    description:
      "Prepare copyright-safe Quranic story data (Uthmani words, translations, Tafsir Al-Muyassar, and -16 LUFS audio) from Quran.com API or a local audio file.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Story slug (e.g. luqman-wisdom)" },
        surah: { type: "number", description: "Surah number (1-114)" },
        from: { type: "number", description: "Starting ayah number" },
        to: { type: "number", description: "Ending ayah number" },
        reciter: {
          type: "number",
          description: "Safe reciter ID (default 6: Al-Husary)",
        },
        audio: { type: "string", description: "Optional local audio file path" },
        title: { type: "string", description: "Story title" },
        remaster: {
          type: "boolean",
          description: "Apply subtle acoustic reverb + loudnorm",
        },
      },
      required: ["id"],
    },
  },
  {
    name: "validate_story",
    description:
      "Run schema, audio, Uthmani glyph, scene/prop registry, and Scene Craft & Richness Linter validation.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Optional story slug or CompId" },
        skipAudio: {
          type: "boolean",
          description: "Skip checking public/audio/<slug>.mp3",
        },
        strictCraft: {
          type: "boolean",
          description: "Treat craft linter findings as errors",
        },
      },
    },
  },
  {
    name: "render_stills",
    description:
      "Render verification stills for a story in any selectable visual style, puppet style, and video format.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Story slug or Composition ID" },
        style: {
          type: "string",
          enum: STYLE_IDS,
        },
        puppetStyle: {
          type: "string",
          enum: PUPPET_STYLE_IDS,
        },
        format: {
          type: "string",
          enum: VIDEO_FORMATS,
        },
        beats: {
          type: "boolean",
          description: "Sample 1 mid-beat frame per verse/beat",
        },
        frames: {
          type: "string",
          description: "Comma-separated frame numbers",
        },
        out: { type: "string", description: "Optional output directory" },
      },
      required: ["id"],
    },
  },
  {
    name: "render_video",
    description:
      "Render the final H.264 yuv420p MP4 after the user has inspected and confirmed the stills.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Story slug or Composition ID" },
        style: {
          type: "string",
          enum: STYLE_IDS,
        },
        puppetStyle: {
          type: "string",
          enum: PUPPET_STYLE_IDS,
        },
        format: {
          type: "string",
          enum: VIDEO_FORMATS,
        },
        confirmRenderedStills: {
          type: "boolean",
          description: "Must be true after user confirms rendered stills",
        },
      },
      required: ["id", "confirmRenderedStills"],
    },
  },
];

const handleToolCall = async (name, args = {}) => {
  if (name === "list_styles") {
    return runNodeScript("scripts/cli.mjs", ["styles"]);
  }

  if (name === "list_assets") {
    const argv = [];
    if (args.search) argv.push("--search", String(args.search));
    if (args.type) argv.push("--type", assertEnum("type", args.type, ["set", "prop"]));
    if (args.biome) argv.push("--biome", assertEnum("biome", args.biome, BIOME_KINDS));
    if (args.json) argv.push("--json");
    return runNodeScript("scripts/assets-cli.mjs", argv);
  }

  if (name === "scaffold_asset") {
    const assetType = assertEnum("type", args.type, ["set", "prop"]);
    const safeName = assertSafeSlug(args.name).toLowerCase();
    const biome = assertEnum("biome", args.biome, BIOME_KINDS);
    const argv = ["--type", assetType, "--name", safeName, "--biome", biome];
    if (args.register) argv.push("--register");
    if (args.dryRun) argv.push("--dry-run");
    return runNodeScript("scripts/new-asset.mjs", argv);
  }

  if (name === "compare_styles") {
    const argv = ["--id", assertSafeSlug(args.id)];
    if (args.frame !== undefined) {
      const frameNum = Number(args.frame);
      if (!Number.isFinite(frameNum) || frameNum < 0) {
        throw new Error(`Invalid frame number: "${args.frame}"`);
      }
      argv.push("--frame", String(Math.round(frameNum)));
    }
    if (args.styles !== undefined) {
      const list = Array.isArray(args.styles)
        ? args.styles
        : String(args.styles)
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);
      const validated = list.map((s) => assertEnum("style", s, STYLE_IDS));
      argv.push("--styles", validated.join(","));
    }
    if (args.puppetStyle) {
      argv.push(
        "--puppet-style",
        assertEnum("puppetStyle", args.puppetStyle, PUPPET_STYLE_IDS),
      );
    }
    if (args.format) {
      argv.push("--format", assertEnum("format", args.format, VIDEO_FORMATS));
    }
    if (args.out) argv.push("--out", String(args.out));
    return runNodeScript("scripts/compare-styles.mjs", argv);
  }

  if (name === "prepare_story") {
    const argv = ["--id", assertSafeSlug(args.id)];
    if (args.surah !== undefined) argv.push("--surah", String(args.surah));
    if (args.from !== undefined) argv.push("--from", String(args.from));
    if (args.to !== undefined) argv.push("--to", String(args.to));
    if (args.reciter !== undefined) argv.push("--reciter", String(args.reciter));
    if (args.audio) argv.push("--audio", String(args.audio));
    if (args.title) argv.push("--title", String(args.title));
    if (args.remaster) argv.push("--remaster", "true");
    return runNodeScript("scripts/prepare-story.mjs", argv);
  }

  if (name === "validate_story") {
    const argv = [];
    if (args.id) argv.push("--id", assertSafeSlug(args.id));
    if (args.skipAudio) argv.push("--skip-audio");
    if (args.strictCraft) argv.push("--strict-craft");
    return runNodeScript("scripts/validate-stories.mjs", argv);
  }

  if (name === "render_stills") {
    const argv = ["--id", assertSafeSlug(args.id)];
    if (args.style) argv.push("--style", assertEnum("style", args.style, STYLE_IDS));
    if (args.puppetStyle) {
      argv.push(
        "--puppet-style",
        assertEnum("puppetStyle", args.puppetStyle, PUPPET_STYLE_IDS),
      );
    }
    if (args.format) {
      argv.push("--format", assertEnum("format", args.format, VIDEO_FORMATS));
    }
    if (args.beats) argv.push("--beats");
    if (args.frames) argv.push("--frames", String(args.frames));
    if (args.out) argv.push("--out", String(args.out));
    return runNodeScript("scripts/render-stills.mjs", argv);
  }

  if (name === "render_video") {
    if (args.confirmRenderedStills !== true) {
      throw new Error(
        "Stills must be inspected and confirmed (confirmRenderedStills: true) before rendering the final MP4.",
      );
    }
    const argv = ["render", "--id", assertSafeSlug(args.id), "--yes"];
    if (args.style) argv.push("--style", assertEnum("style", args.style, STYLE_IDS));
    if (args.puppetStyle) {
      argv.push(
        "--puppet-style",
        assertEnum("puppetStyle", args.puppetStyle, PUPPET_STYLE_IDS),
      );
    }
    if (args.format) {
      argv.push("--format", assertEnum("format", args.format, VIDEO_FORMATS));
    }
    return runNodeScript("scripts/cli.mjs", argv);
  }

  throw new Error(`Unknown tool: ${name}`);
};

const send = (obj) => {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
};

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});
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
          serverInfo: { name: "islamic-motion-engine", version: "1.1.0" },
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
      send({
        jsonrpc: "2.0",
        id,
        result: { content: [{ type: "text", text }] },
      });
      return;
    }
    send({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch (err) {
    send({
      jsonrpc: "2.0",
      id,
      result: {
        isError: true,
        content: [{ type: "text", text: String(err.message || err) }],
      },
    });
  }
});
