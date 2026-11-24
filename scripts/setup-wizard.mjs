#!/usr/bin/env node
/**
 * Interactive onboarding wizard for Islamic Motion Engine.
 * Runs environment diagnostics, introduces visual and puppet styles,
 * optionally fetches copyright-safe demo audio, and optionally renders a test still.
 *
 * Usage:
 *   node scripts/setup-wizard.mjs [--non-interactive] [--style <id>] [--puppet-style <id>]
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { spawnSync } from "node:child_process";
import {
  parseArgs,
  PUPPET_STYLE_DETAILS,
  PUPPET_STYLE_IDS,
  STYLE_DETAILS,
  STYLE_IDS,
} from "./lib/pipeline-utils.mjs";

const args = parseArgs(process.argv.slice(2));

if (args.help === "true" || args.h === "true") {
  console.log(`Islamic Motion Engine - Setup Wizard

Usage:
  node scripts/cli.mjs setup [--non-interactive] [--style <styleId>] [--puppet-style <puppetStyleId>]

Options:
  --non-interactive          Run doctor check and print quick-start summary without prompts
  --style <styleId>          Default visual style for test preview
  --puppet-style <id>        Default puppet style for test preview
`);
  process.exit(0);
}

const nonInteractive =
  args["non-interactive"] === "true" || !process.stdin.isTTY;

let selectedStyle = args.style ?? "parchment-storybook";
if (!STYLE_IDS.includes(selectedStyle)) {
  console.error(
    `Unknown style "${selectedStyle}". Valid styles: ${STYLE_IDS.join(", ")}`,
  );
  process.exit(1);
}

let selectedPuppetStyle =
  args["puppet-style"] ?? args.puppetStyle ?? "storybook";
if (!PUPPET_STYLE_IDS.includes(selectedPuppetStyle)) {
  console.error(
    `Unknown puppet style "${selectedPuppetStyle}". Valid puppet styles: ${PUPPET_STYLE_IDS.join(", ")}`,
  );
  process.exit(1);
}

console.log("Islamic Motion Engine - Interactive Setup\n");
console.log("Step 1/4: Checking environment (doctor)...\n");

const docRes = spawnSync(process.execPath, ["scripts/cli.mjs", "doctor"], {
  stdio: "inherit",
});
if (docRes.status !== 0) {
  console.warn(
    "\nEnvironment check reported missing requirements above. Resolve any missing fonts before rendering.",
  );
}

const hasDemoAudio = () =>
  fs.existsSync(path.resolve("public/audio/luqman-wisdom.mp3"));

if (nonInteractive) {
  console.log("\nStep 2/4: Visual and puppet styles\n");
  console.log(`  Visual style: ${selectedStyle}`);
  console.log(`  Puppet style: ${selectedPuppetStyle}`);
  console.log(`  Available visual styles (${STYLE_IDS.length}): ${STYLE_IDS.join(", ")}`);
  console.log(`  Available puppet styles (${PUPPET_STYLE_IDS.length}): ${PUPPET_STYLE_IDS.join(", ")}`);

  console.log("\nStep 3/4: Demo audio status\n");
  console.log(
    hasDemoAudio()
      ? "  Showcase audio already present (public/audio/luqman-wisdom.mp3)."
      : "  Demo audio not downloaded yet. Run: npm run fetch:demo-audio",
  );

  console.log("\nStep 4/4: Next steps\n");
  console.log("  - Preview in Remotion Studio:     npm run dev");
  console.log("  - Create a new story:             node scripts/cli.mjs new");
  console.log("  - Browse sets and props:          node scripts/cli.mjs assets");
  console.log(
    `  - Render verification stills:     node scripts/cli.mjs stills --id luqman-wisdom --beats --style ${selectedStyle} --puppet-style ${selectedPuppetStyle}`,
  );
  console.log(
    "  - Compare 4 styles side-by-side:  node scripts/cli.mjs compare --id luqman-wisdom",
  );
  process.exit(docRes.status === 0 ? 0 : 1);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

try {
  console.log("\nStep 2/4: Choose a default visual style and puppet style\n");
  STYLE_IDS.forEach((id, i) => {
    console.log(`  ${i + 1}. ${id.padEnd(24)} ${STYLE_DETAILS[id] ?? ""}`);
  });
  const styleAns = (
    await rl.question(`\nSelect visual style [1-${STYLE_IDS.length}] (default 1): `)
  ).trim();
  if (styleAns) {
    const idx = Number(styleAns) - 1;
    if (Number.isInteger(idx) && idx >= 0 && idx < STYLE_IDS.length) {
      selectedStyle = STYLE_IDS[idx];
    } else if (STYLE_IDS.includes(styleAns)) {
      selectedStyle = styleAns;
    }
  }

  console.log("\nPuppet rendering styles:\n");
  PUPPET_STYLE_IDS.forEach((id, i) => {
    console.log(
      `  ${i + 1}. ${id.padEnd(20)} ${PUPPET_STYLE_DETAILS[id] ?? ""}`,
    );
  });
  const puppetAns = (
    await rl.question(
      `\nSelect puppet style [1-${PUPPET_STYLE_IDS.length}] (default 1): `,
    )
  ).trim();
  if (puppetAns) {
    const idx = Number(puppetAns) - 1;
    if (Number.isInteger(idx) && idx >= 0 && idx < PUPPET_STYLE_IDS.length) {
      selectedPuppetStyle = PUPPET_STYLE_IDS[idx];
    } else if (PUPPET_STYLE_IDS.includes(puppetAns)) {
      selectedPuppetStyle = puppetAns;
    }
  }

  console.log(
    `\nSelected defaults: style="${selectedStyle}", puppetStyle="${selectedPuppetStyle}".`,
  );

  console.log("\nStep 3/4: Copyright-safe demo showcase audio (Al-Husary)\n");
  if (hasDemoAudio()) {
    console.log("  Showcase demo audio is already present.");
  } else {
    const fetchAns = (
      await rl.question(
        "Download copyright-safe Al-Husary audio for showcase stories now? [Y/n] ",
      )
    ).trim();
    if (!fetchAns || /^y(es)?$/i.test(fetchAns)) {
      const fetchRes = spawnSync(
        process.execPath,
        ["scripts/fetch-demo-audio.mjs"],
        { stdio: "inherit" },
      );
      if (fetchRes.status !== 0) {
        console.warn("Demo audio download failed. You can retry later with: npm run fetch:demo-audio");
      }
    }
  }

  console.log("\nStep 4/4: Optional test still verification\n");
  if (hasDemoAudio()) {
    const stillAns = (
      await rl.question(
        `Render 1 test still of luqman-wisdom in "${selectedStyle}" (${selectedPuppetStyle}) now? [y/N] `,
      )
    ).trim();
    if (/^y(es)?$/i.test(stillAns)) {
      spawnSync(
        process.execPath,
        [
          "scripts/render-stills.mjs",
          "--id",
          "luqman-wisdom",
          "--frames",
          "45",
          "--style",
          selectedStyle,
          "--puppet-style",
          selectedPuppetStyle,
        ],
        { stdio: "inherit" },
      );
    }
  } else {
    console.log("  Skipped test still (download demo audio first with: npm run fetch:demo-audio).");
  }

  console.log("\nSetup complete. Useful commands:");
  console.log("  npm run dev                                        Open Remotion Studio");
  console.log("  node scripts/cli.mjs new                           Create a new story");
  console.log("  node scripts/cli.mjs assets                        Browse reusable sets & props");
  console.log("  node scripts/cli.mjs compare --id luqman-wisdom       Compare visual styles side-by-side");
} finally {
  rl.close();
}
