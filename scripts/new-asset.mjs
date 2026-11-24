#!/usr/bin/env node
/**
 * Tokenized Scene Set & Prop Scaffolder for Islamic Motion Engine.
 * Generates high-craft, pal.*-tokenized, useVisualStyle(), useId()-safe,
 * deterministic (mulberry32) TypeScript components importing primitives from src/scenes/kit.
 *
 * Usage:
 *   node scripts/cli.mjs new-asset --type set --name demo-courtyard --biome court [--register] [--dry-run] [--force]
 *   node scripts/cli.mjs new-asset --type prop --name brass-brazier --biome court [--register] [--dry-run] [--force]
 */
import fs from "node:fs";
import path from "node:path";
import {
  assertSafeSlug,
  BIOME_KINDS,
  parseArgs,
  toCamelCase,
  toPascalCase,
} from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));

if (args.help === "true" || args.h === "true" || !args.type || !args.name) {
  console.log(`Islamic Motion Engine - Asset Scaffolder

Usage:
  node scripts/cli.mjs new-asset --type <set|prop> --name <kebab-name> --biome <biome> [--register] [--dry-run] [--force]

Options:
  --type <set|prop>   Asset kind to generate
  --name <kebab>      Kebab-case asset name (e.g. demo-courtyard, brass-brazier)
  --biome <biome>     Biome (${BIOME_KINDS.join(", ")})
  --register          Register the asset in src/scenes/sets/index.ts or src/scenes/props/index.tsx
  --dry-run           Print target paths and generated TypeScript code without writing files
  --force             Overwrite existing component file if it already exists
`);
  process.exit(args.help === "true" || args.h === "true" ? 0 : 1);
}

const assetType = String(args.type).trim().toLowerCase();
if (assetType !== "set" && assetType !== "prop") {
  console.error(`Invalid --type "${args.type}". Expected "set" or "prop".`);
  process.exit(1);
}

const rawName = assertSafeSlug(args.name).toLowerCase();
const biome = String(args.biome || "desert").trim().toLowerCase();
if (!BIOME_KINDS.includes(biome)) {
  console.error(
    `Unknown --biome "${biome}". Valid biomes: ${BIOME_KINDS.join(", ")}`,
  );
  process.exit(1);
}

const doRegister = args.register === "true";
const dryRun = args["dry-run"] === "true";
const force = args.force === "true";

const pascal = toPascalCase(rawName);
const camel = toCamelCase(rawName);

/**
 * Deterministic numeric seed from asset name so every scaffolded asset is reproducible.
 */
const hashSeed = (str) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 90000 + 1000;
};

const seed = hashSeed(`${assetType}:${rawName}:${biome}`);

const BIOME_SET_CONFIG = {
  desert: {
    imports: ["CloudBank", "SandDunes", "VolumetricBeam"],
    farLayer: `<CloudBank pal={pal} y={190} count={4} t={now} speed={6} seed={${seed + 1}} opacity={0.55} />`,
    midBackLayer: `<SandDunes pal={pal} yBase={horizon + 95} layers={3} height={210} windDrift={0.25 + world.wind * 0.4} t={now} seed={${seed + 2}} />`,
    midHeroLayer: `<VolumetricBeam pal={pal} x={720} y={-40} width={220} length={920} angle={-18} intensity={0.28 + world.glow * 0.35} t={now} seed={${seed + 3}} />`,
  },
  oasis: {
    imports: ["CloudBank", "PalmCluster", "WaterRipple"],
    farLayer: `<CloudBank pal={pal} y={170} count={3} t={now} speed={5} seed={${seed + 1}} opacity={0.5} />`,
    midBackLayer: `<PalmCluster pal={pal} x={230} y={base - 40} scale={0.92} count={3} t={now} wind={0.3 + world.wind * 0.5} seed={${seed + 2}} />
        <PalmCluster pal={pal} x={860} y={base - 30} scale={0.86} count={2} t={now} wind={0.3 + world.wind * 0.5} seed={${seed + 3}} />`,
    midHeroLayer: `<WaterRipple pal={pal} x={140} y={base - 18} width={800} height={115} t={now} speed={14} seed={${seed + 4}} opacity={0.78} />`,
  },
  court: {
    imports: ["ArchitecturalWall", "LanternGlow", "StoneArch", "VolumetricBeam"],
    farLayer: `<ArchitecturalWall pal={pal} x={-80} y={base - 60} width={1240} height={460} niches={4} courses={9} seed={${seed + 1}} />`,
    midBackLayer: `<StoneArch pal={pal} x={540} y={base - 24} width={380} height={430} variant="pointed" strokeWidth={strokeW} seed={${seed + 2}} />`,
    midHeroLayer: `<VolumetricBeam pal={pal} x={540} y={60} width={260} length={860} angle={-10} intensity={0.24 + world.glow * 0.34} t={now} seed={${seed + 3}} />
        <LanternGlow pal={pal} x={260} y={240} chainLength={110} t={now} variant="brass" seed={${seed + 4}} />
        <LanternGlow pal={pal} x={820} y={240} chainLength={110} t={now} variant="brass" seed={${seed + 5}} />`,
  },
  "night-city": {
    imports: ["ArchitecturalWall", "LanternGlow", "StarField"],
    farLayer: `<StarField pal={pal} count={48} t={now} intensity={0.75 + world.stars * 0.25} crescentMoon moonX={820} moonY={155} seed={${seed + 1}} />`,
    midBackLayer: `<ArchitecturalWall pal={pal} x={-80} y={base - 55} width={1240} height={390} niches={5} courses={8} seed={${seed + 2}} opacity={0.94} />`,
    midHeroLayer: `<LanternGlow pal={pal} x={290} y={320} chainLength={95} t={now} variant="clay" seed={${seed + 3}} />
        <LanternGlow pal={pal} x={790} y={310} chainLength={105} t={now} variant="brass" seed={${seed + 4}} />`,
  },
  cave: {
    imports: ["LanternGlow", "StoneArch", "VolumetricBeam"],
    farLayer: `<StoneArch pal={pal} x={540} y={base + 10} width={520} height={540} variant="round" spandrelPadding={180} strokeWidth={strokeW} shadowDepth={0.68} seed={${seed + 1}} />`,
    midBackLayer: `<VolumetricBeam pal={pal} x={560} y={80} width={240} length={820} angle={-14} intensity={0.32 + world.glow * 0.4} t={now} seed={${seed + 2}} />`,
    midHeroLayer: `<LanternGlow pal={pal} x={330} y={420} chainLength={80} t={now} variant="clay" seed={${seed + 3}} />`,
  },
  sea: {
    imports: ["CloudBank", "StarField", "WaterRipple"],
    farLayer: `<StarField pal={pal} count={28} height={360} t={now} intensity={0.35 + world.stars * 0.65} seed={${seed + 1}} />
        <CloudBank pal={pal} y={210} count={4} t={now} speed={8} seed={${seed + 2}} opacity={0.62} />`,
    midBackLayer: `<WaterRipple pal={pal} x={-120} y={horizon + 20} width={1320} height={240} t={now} speed={18} waveAmplitude={8} seed={${seed + 3}} opacity={0.9} />`,
    midHeroLayer: `<WaterRipple pal={pal} x={-120} y={base - 40} width={1320} height={190} t={now} speed={24} waveAmplitude={11} seed={${seed + 4}} opacity={0.96} />`,
  },
  cosmic: {
    imports: ["CloudBank", "StarField", "VolumetricBeam"],
    farLayer: `<StarField pal={pal} count={72} height={760} t={now} intensity={0.85 + world.stars * 0.15} crescentMoon moonX={790} moonY={165} seed={${seed + 1}} />`,
    midBackLayer: `<CloudBank pal={pal} y={540} count={4} t={now} speed={4} seed={${seed + 2}} opacity={0.36} />`,
    midHeroLayer: `<VolumetricBeam pal={pal} x={540} y={-40} width={300} length={980} angle={0} intensity={0.34 + world.glow * 0.42} t={now} seed={${seed + 3}} />`,
  },
  mountain: {
    imports: ["CloudBank", "SandDunes", "StarField", "VolumetricBeam"],
    farLayer: `<StarField pal={pal} count={36} height={420} t={now} intensity={0.3 + world.stars * 0.7} seed={${seed + 1}} />
        <CloudBank pal={pal} y={220} count={3} t={now} speed={5} seed={${seed + 2}} opacity={0.5} />`,
    midBackLayer: `<SandDunes pal={pal} yBase={horizon + 125} layers={4} height={290} windDrift={0.18 + world.wind * 0.35} t={now} seed={${seed + 3}} />`,
    midHeroLayer: `<VolumetricBeam pal={pal} x={680} y={-20} width={240} length={920} angle={-20} intensity={0.26 + world.glow * 0.38} t={now} seed={${seed + 4}} />`,
  },
};

const generateSetSource = (compName) => {
  const cfg = BIOME_SET_CONFIG[biome];
  const kitImports = [
    "AtmosphereBackdrop",
    "AtmosphereForeground",
    ...cfg.imports,
  ].sort();

  return `import React, { useId, useMemo } from "react";
import { useVisualStyle } from "../../engine/styles";
import {
  ${kitImports.join(",\n  ")},
} from "../kit";
import { mulberry32 } from "../random";
import type { SceneSetComponent } from "./types";

export const ${compName}: SceneSetComponent = ({
  pal,
  world,
  now,
  uid,
  base,
  horizon,
  layer,
  pass = "bg",
}) => {
  const visualStyle = useVisualStyle();
  const localId = useId().replace(/:/g, "");
  const gradPrefix = \`\${uid}-\${localId}\`;
  const strokeW = 2.4 * visualStyle.ink.strokeScale;

  const groundAccents = useMemo(() => {
    const rand = mulberry32(${seed});
    return Array.from({ length: 14 }, () => ({
      x: -40 + rand() * 1160,
      y: 12 + rand() * 118,
      rx: 6 + rand() * 24,
      ry: 2 + rand() * 5,
      opacity: 0.1 + rand() * 0.14,
    }));
  }, []);

  if (pass === "fg") {
    return (
      <g>
        <AtmosphereForeground
          biome="${biome}"
          pal={pal}
          world={world}
          now={now}
          uid={gradPrefix}
          layer={layer}
        />
        <g transform={layer(1.14)} opacity={0.85}>
          <path
            d={\`M -120 \${base + 140} Q 32 \${base - 18} 135 \${base + 140} Z\`}
            fill={pal.ink}
            opacity={0.28}
          />
          <path
            d={\`M 945 \${base + 140} Q 1048 \${base - 14} 1200 \${base + 140} Z\`}
            fill={pal.ink}
            opacity={0.28}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient
          id={\`\${gradPrefix}-sky\`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={pal.skyTop} />
          <stop offset="68%" stopColor={pal.skyBottom} />
          <stop offset="100%" stopColor={pal.paperDeep} />
        </linearGradient>
        <linearGradient
          id={\`\${gradPrefix}-ground\`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={pal.ground} />
          <stop offset="55%" stopColor={pal.groundDeep} />
          <stop offset="100%" stopColor={pal.inkSoft} />
        </linearGradient>
      </defs>

      {/* Plane 1: Sky wash & far horizon */}
      <g transform={layer(0.14)}>
        <rect
          x={-160}
          y={-120}
          width={1400}
          height={horizon + 260}
          fill={\`url(#\${gradPrefix}-sky)\`}
        />
        ${cfg.farLayer}
      </g>

      {/* Plane 2: Mid-far biome structures */}
      <g transform={layer(0.38)}>
        ${cfg.midBackLayer}
      </g>

      {/* Plane 3: Midground focal lighting & accents */}
      <g transform={layer(0.62)}>
        ${cfg.midHeroLayer}
      </g>

      {/* Plane 4: Bespoke textured ground stage */}
      <g transform={layer(0.84)}>
        <path
          d={\`M -160 \${base - 48} Q 540 \${base - 64} 1240 \${base - 48} L 1280 \${base + 240} L -200 \${base + 240} Z\`}
          fill={\`url(#\${gradPrefix}-ground)\`}
          stroke={pal.ink}
          strokeWidth={strokeW}
          strokeLinecap={visualStyle.ink.linecap}
        />
        <line
          x1={-160}
          y1={base - 48}
          x2={1240}
          y2={base - 48}
          stroke={pal.cream}
          strokeWidth={1.4}
          opacity={0.28}
        />
        {groundAccents.map((item, idx) => (
          <ellipse
            key={idx}
            cx={item.x}
            cy={base - 32 + item.y}
            rx={item.rx}
            ry={item.ry}
            fill={pal.ink}
            opacity={item.opacity}
          />
        ))}
      </g>

      {/* Plane 5: Engine atmosphere mist, strata & drifting motes */}
      <AtmosphereBackdrop
        biome="${biome}"
        pal={pal}
        world={world}
        now={now}
        uid={gradPrefix}
        layer={layer}
      />
    </g>
  );
};

${compName}.hasForeground = true;
`;
};

const generatePropSource = (compName) => {
  const usesLantern =
    biome === "court" || biome === "night-city" || biome === "cave";
  const kitImport = usesLantern ? "LanternGlow" : "VolumetricBeam";
  const kitAccent = usesLantern
    ? `<LanternGlow pal={pal} x={0} y={-92} scale={0.55} chainLength={18} t={t} variant="brass" seed={${seed + 2}} />`
    : `<VolumetricBeam pal={pal} x={0} y={-140} width={56} length={160} angle={0} intensity={0.24} t={t} motes={false} seed={${seed + 2}} />`;

  return `import React, { useId, useMemo } from "react";
import { useVisualStyle } from "../../engine/styles";
import { ${kitImport} } from "../kit";
import { mulberry32 } from "../random";
import type { PropProps } from "./types";

export const ${compName}: React.FC<PropProps> = ({
  pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const visualStyle = useVisualStyle();
  const localId = useId().replace(/:/g, "");
  const strokeW = 2.4 * visualStyle.ink.strokeScale;
  const sway = Math.sin(t * 2.1) * 1.4;

  const surfaceMarks = useMemo(() => {
    const rand = mulberry32(${seed});
    return Array.from({ length: 6 }, (_, idx) => ({
      x: -22 + idx * 9 + (rand() - 0.5) * 3,
      y: -26 - rand() * 36,
      r: 1.4 + rand() * 2.1,
      o: 0.16 + rand() * 0.18,
    }));
  }, []);

  const flipScale = flip ? -1 : 1;

  return (
    <g
      transform={\`translate(\${x} \${y}) scale(\${scale * flipScale} \${scale})\`}
      opacity={opacity}
    >
      <defs>
        <linearGradient
          id={\`\${localId}-body\`}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={pal.cream} />
          <stop offset="48%" stopColor={pal.paperDeep} />
          <stop offset="100%" stopColor={pal.terracotta} />
        </linearGradient>
      </defs>

      {/* Ground contact shadow */}
      <ellipse cx={0} cy={2} rx={36} ry={9} fill={pal.ink} opacity={0.18} />

      {/* Subtle atmospheric accent from src/scenes/kit */}
      ${kitAccent}

      {/* Main sculpted silhouette */}
      <g transform={\`rotate(\${sway.toFixed(2)} 0 0)\`}>
        <path
          d="M -28 0 C -34 -30 -28 -68 -14 -82 L 14 -82 C 28 -68 34 -30 28 0 Z"
          fill={\`url(#\${localId}-body)\`}
          stroke={pal.ink}
          strokeWidth={strokeW}
          strokeLinejoin="round"
          strokeLinecap={visualStyle.ink.linecap}
        />
        <rect
          x={-18}
          y={-90}
          width={36}
          height={10}
          rx={3}
          fill={pal.saffron}
          stroke={pal.ink}
          strokeWidth={strokeW * 0.85}
        />
        <path
          d="M -24 -42 Q 0 -34 24 -42"
          fill="none"
          stroke={pal.ink}
          strokeWidth={strokeW * 0.7}
          opacity={0.35}
        />
        {surfaceMarks.map((mark, idx) => (
          <circle
            key={idx}
            cx={mark.x}
            cy={mark.y}
            r={mark.r}
            fill={pal.ink}
            opacity={mark.o}
          />
        ))}
      </g>
    </g>
  );
};
`;
};

const compName = assetType === "set" ? `${pascal}Set` : pascal;
const targetRelPath =
  assetType === "set"
    ? path.join("src/scenes/sets", `${rawName}.tsx`)
    : path.join("src/scenes/props", `${camel}.tsx`);
const targetAbsPath = path.resolve(targetRelPath);
const registryRelPath =
  assetType === "set" ? "src/scenes/sets/index.ts" : "src/scenes/props/index.tsx";
const registryKey = assetType === "set" ? rawName : camel;
const moduleImportName = assetType === "set" ? rawName : camel;

const source =
  assetType === "set"
    ? generateSetSource(compName)
    : generatePropSource(compName);

if (dryRun) {
  console.log(`[dry-run] Asset type:  ${assetType}`);
  console.log(`[dry-run] Biome:       ${biome}`);
  console.log(`[dry-run] Component:   ${compName}`);
  console.log(`[dry-run] Target file: ${targetRelPath.replace(/\\/g, "/")}`);
  if (doRegister) {
    console.log(
      `[dry-run] Registry:    ${registryRelPath} (key: "${registryKey}")`,
    );
  }
  console.log("\n--- Generated TypeScript Source ---\n");
  console.log(source);
  process.exit(0);
}

if (fs.existsSync(targetAbsPath) && !force) {
  console.error(
    `File already exists: ${targetRelPath.replace(/\\/g, "/")} (pass --force to overwrite)`,
  );
  process.exit(1);
}

fs.mkdirSync(path.dirname(targetAbsPath), { recursive: true });
fs.writeFileSync(targetAbsPath, source, "utf8");
console.log(`Created ${assetType}: ${targetRelPath.replace(/\\/g, "/")}`);

const registerAssetInIndex = () => {
  const regAbs = path.resolve(registryRelPath);
  let regSrc = fs.readFileSync(regAbs, "utf8");

  const importNeedle = `from "./${moduleImportName}"`;
  const formattedKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(registryKey)
    ? registryKey
    : `"${registryKey}"`;
  const mapEntryLine = `  ${formattedKey}: ${compName},`;

  let modified = false;

  if (!regSrc.includes(importNeedle)) {
    const importLine = `import { ${compName} } from "./${moduleImportName}";`;
    const lines = regSrc.split(/\r?\n/);
    let lastImportIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith("import ") || lines[i].startsWith("} from ")) {
        lastImportIdx = i;
      }
    }
    if (lastImportIdx >= 0) {
      lines.splice(lastImportIdx + 1, 0, importLine);
      regSrc = lines.join("\n");
      modified = true;
    }
  }

  const keyExistsRe = new RegExp(
    `^\\s*["']?${registryKey.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")}["']?\\s*:`,
    "m",
  );
  if (!keyExistsRe.test(regSrc)) {
    const mapAnchor =
      assetType === "set"
        ? /\n\};\s*\n\s*export const sceneSetFor/
        : /\n\};\s*\n\s*export type \{ PropProps \}/;
    if (!mapAnchor.test(regSrc)) {
      throw new Error(`Could not locate registry closing anchor in ${registryRelPath}`);
    }
    regSrc = regSrc.replace(mapAnchor, (match) => `\n${mapEntryLine}${match}`);
    modified = true;
  }

  if (modified) {
    fs.writeFileSync(regAbs, regSrc, "utf8");
    console.log(
      `Registered "${registryKey}" (${compName}) in ${registryRelPath}`,
    );
  } else {
    console.log(`"${registryKey}" is already registered in ${registryRelPath}`);
  }
};

if (doRegister) {
  registerAssetInIndex();
}
