#!/usr/bin/env node
/**
 * Searchable asset inventory CLI for reusable scene sets and props.
 * Usage:
 *   node scripts/assets-cli.mjs [--search <term>] [--type set|prop] [--biome <biome>] [--json]
 */
import fs from "node:fs";
import path from "node:path";
import {
  BIOME_KINDS,
  inferBiomeFromName,
  parseArgs,
} from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));

if (args.help === "true" || args.h === "true") {
  console.log(`Islamic Motion Engine - Asset Inventory

Usage:
  node scripts/cli.mjs assets [--search <term>] [--type set|prop] [--biome <biome>] [--json]

Options:
  --search <term>     Filter by name, biome, era, component, or tag
  --type <set|prop>   Restrict output to scene sets or props
  --biome <biome>     Filter by biome (${BIOME_KINDS.join(", ")})
  --json              Emit machine-readable JSON
`);
  process.exit(0);
}

const typeFilter = args.type ? String(args.type).trim().toLowerCase() : null;
if (typeFilter && typeFilter !== "set" && typeFilter !== "prop") {
  console.error(`Invalid --type "${args.type}". Expected "set" or "prop".`);
  process.exit(1);
}

const biomeFilter = args.biome ? String(args.biome).trim().toLowerCase() : null;
if (biomeFilter && !BIOME_KINDS.includes(biomeFilter)) {
  console.error(
    `Unknown --biome "${args.biome}". Valid biomes: ${BIOME_KINDS.join(", ")}`,
  );
  process.exit(1);
}

const searchTerm = args.search ? String(args.search).trim().toLowerCase() : null;
const asJson = args.json === "true";

const tokenizeTags = (kind, componentName, moduleName) => {
  const raw = [kind, componentName, moduleName]
    .filter(Boolean)
    .join(" ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase();
  const stop = new Set(["set", "prop", "the", "and", "of", "for"]);
  const tags = new Set();
  for (const tok of raw.split(/[^a-z0-9]+/)) {
    if (tok.length >= 2 && !stop.has(tok)) {
      tags.add(tok);
    }
  }
  return [...tags].slice(0, 8);
};

const parseImportsMap = (src) => {
  const compToMod = new Map();
  const re = /import\s+\{([^}]+)\}\s+from\s+["']\.\/([^"']+)["'];/g;
  for (const m of src.matchAll(re)) {
    const names = m[1]
      .split(",")
      .map((s) => s.trim().split(/\s+as\s+/).pop()?.trim())
      .filter(Boolean);
    const mod = m[2];
    for (const name of names) {
      compToMod.set(name, mod);
    }
  }
  return compToMod;
};

const parseCatalogMetadata = () => {
  const catalogPath = path.resolve("src/scenes/kit/catalog.ts");
  const metaMap = new Map();
  if (!fs.existsSync(catalogPath)) return metaMap;

  const src = fs.readFileSync(catalogPath, "utf8");
  const entryRe = /\{[^{}]*?kind:\s*["']([^"']+)["'][^{}]*?\}/g;
  for (const m of src.matchAll(entryRe)) {
    const block = m[0];
    const kind = m[1];
    const typeM = block.match(/type:\s*["'](set|prop)["']/);
    const biomeM = block.match(/biome:\s*["']([^"']+)["']/);
    const eraM = block.match(/era:\s*["']([^"']+)["']/);
    const tagsM = block.match(/tags:\s*\[([^\]]*)\]/);
    const tags = tagsM
      ? [...tagsM[1].matchAll(/["']([^"']+)["']/g)].map((t) => t[1])
      : [];
    const key = `${typeM ? typeM[1] : ""}:${kind}`;
    metaMap.set(key, {
      biome: biomeM ? biomeM[1] : null,
      era: eraM ? eraM[1] : null,
      tags,
    });
    // Also index by kind alone as fallback
    if (!metaMap.has(kind)) {
      metaMap.set(kind, {
        biome: biomeM ? biomeM[1] : null,
        era: eraM ? eraM[1] : null,
        tags,
      });
    }
  }
  return metaMap;
};

const parseRegistry = (filePath, mapConstName, type, catalogMeta) => {
  if (!fs.existsSync(filePath)) return [];
  const src = fs.readFileSync(filePath, "utf8");
  const compToMod = parseImportsMap(src);
  const blockRe = new RegExp(
    `export const ${mapConstName}[\\s\\S]*?=\\s*\\{([\\s\\S]*?)\\n\\};`,
  );
  const blockMatch = src.match(blockRe);
  if (!blockMatch) return [];

  const items = [];
  const entryRe = /^\s*["']?([a-zA-Z0-9-]+)["']?\s*:\s*([A-Za-z0-9_]+)/gm;
  for (const m of blockMatch[1].matchAll(entryRe)) {
    const kind = m[1];
    const component = m[2];
    const mod = compToMod.get(component) ?? null;
    const cat = catalogMeta.get(`${type}:${kind}`) ?? catalogMeta.get(kind) ?? null;
    const biome = cat?.biome || inferBiomeFromName(`${kind} ${mod ?? ""}`);
    const inferredTags = tokenizeTags(kind, component, mod);
    const mergedTags = [
      ...new Set([...(cat?.tags ?? []), ...inferredTags]),
    ].slice(0, 8);

    items.push({
      type,
      kind,
      component,
      biome,
      era: cat?.era || "universal",
      tags: mergedTags,
      source: mod
        ? `${type === "set" ? "src/scenes/sets" : "src/scenes/props"}/${mod}`
        : null,
    });
  }
  return items;
};

const catalogMeta = parseCatalogMetadata();
const allSets = parseRegistry(
  path.resolve("src/scenes/sets/index.ts"),
  "SCENE_SETS",
  "set",
  catalogMeta,
);
const allProps = parseRegistry(
  path.resolve("src/scenes/props/index.tsx"),
  "PROP_COMPONENTS",
  "prop",
  catalogMeta,
);

const allAssets = [...allSets, ...allProps];

const filtered = allAssets.filter((item) => {
  if (typeFilter && item.type !== typeFilter) return false;
  if (biomeFilter && item.biome !== biomeFilter) return false;
  if (searchTerm) {
    const haystack = [
      item.kind,
      item.component,
      item.biome,
      item.era,
      item.source ?? "",
      ...item.tags,
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(searchTerm)) return false;
  }
  return true;
});

if (asJson) {
  console.log(
    JSON.stringify(
      {
        total: allAssets.length,
        matched: filtered.length,
        sets: filtered.filter((a) => a.type === "set").length,
        props: filtered.filter((a) => a.type === "prop").length,
        assets: filtered,
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

const setMatches = filtered.filter((a) => a.type === "set");
const propMatches = filtered.filter((a) => a.type === "prop");

console.log(
  `Islamic Motion Engine - Asset Inventory (${filtered.length} of ${allAssets.length} assets: ${setMatches.length} sets, ${propMatches.length} props)\n`,
);

if (filtered.length === 0) {
  console.log("No matching assets found.");
  process.exit(0);
}

const kindWidth = Math.min(
  34,
  Math.max(18, ...filtered.map((a) => a.kind.length + 2)),
);
const header = `${"TYPE".padEnd(6)} ${"KIND".padEnd(kindWidth)} ${"BIOME".padEnd(12)} TAGS`;
console.log(header);
console.log("-".repeat(header.length + 28));

for (const item of filtered) {
  const tagPreview = item.tags.slice(0, 5).join(", ");
  console.log(
    `${item.type.padEnd(6)} ${item.kind.padEnd(kindWidth)} ${item.biome.padEnd(12)} ${tagPreview}`,
  );
}

console.log(
  "\nTip: Scaffold a new asset with `node scripts/cli.mjs new-asset --type set --name my-oasis --biome oasis --register`.",
);
