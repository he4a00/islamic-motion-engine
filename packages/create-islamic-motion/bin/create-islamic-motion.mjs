#!/usr/bin/env node
/**
 * Zero-dependency project bootstrapper for Islamic Motion Engine.
 *
 * Usage:
 *   npx create-islamic-motion my-studio [--repo <git-url>] [--branch <name>] [--skip-install] [--skip-setup]
 */
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const DEFAULT_REPO =
  process.env.ISLAMIC_MOTION_REPO ||
  "https://github.com/he4a00/islamic-motion-engine.git";

const argv = process.argv.slice(2);
let targetDir = null;
let repoUrl = DEFAULT_REPO;
let branch = null;
let skipInstall = false;
let skipSetup = false;
let showHelp = false;

for (let i = 0; i < argv.length; i++) {
  const tok = argv[i];
  if (tok === "--help" || tok === "-h") {
    showHelp = true;
  } else if (tok === "--skip-install") {
    skipInstall = true;
  } else if (tok === "--skip-setup") {
    skipSetup = true;
  } else if (tok === "--repo" && argv[i + 1]) {
    repoUrl = argv[++i];
  } else if (tok.startsWith("--repo=")) {
    repoUrl = tok.slice("--repo=".length);
  } else if (tok === "--branch" && argv[i + 1]) {
    branch = argv[++i];
  } else if (tok.startsWith("--branch=")) {
    branch = tok.slice("--branch=".length);
  } else if (!tok.startsWith("-") && !targetDir) {
    targetDir = tok;
  }
}

if (showHelp || !targetDir) {
  console.log(`create-islamic-motion

Scaffold a new Islamic Motion Engine workspace.

Usage:
  npx create-islamic-motion <directory> [options]

Options:
  --repo <url>        Git repository URL to clone (or set ISLAMIC_MOTION_REPO)
  --branch <name>     Optional Git branch or tag to checkout
  --skip-install      Skip running npm install
  --skip-setup        Skip launching the interactive setup wizard
  --help, -h          Show this help message
`);
  process.exit(showHelp ? 0 : 1);
}

const resolvedTarget = path.resolve(process.cwd(), targetDir);
if (fs.existsSync(resolvedTarget)) {
  const entries = fs.readdirSync(resolvedTarget);
  if (entries.length > 0) {
    console.error(
      `Target directory "${resolvedTarget}" already exists and is not empty.`,
    );
    process.exit(1);
  }
}

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";

const runStep = (label, command, cmdArgs, cwd) => {
  console.log(`\n> ${label}`);
  const res = spawnSync(command, cmdArgs, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32" && command.endsWith(".cmd"),
  });
  if (res.error) {
    console.error(`Failed to start "${command}": ${res.error.message}`);
    process.exit(1);
  }
  if (res.status !== 0) {
    console.error(`Step failed with exit code ${res.status}: ${label}`);
    process.exit(res.status ?? 1);
  }
};

const cloneArgs = ["clone", "--depth", "1"];
if (branch) {
  cloneArgs.push("--branch", branch);
}
cloneArgs.push(repoUrl, resolvedTarget);

console.log(`Creating Islamic Motion Engine studio in ${resolvedTarget}...`);
runStep("Cloning Islamic Motion Engine repository", "git", cloneArgs, process.cwd());

if (!skipInstall) {
  runStep("Installing dependencies (npm install)", npmCmd, ["install"], resolvedTarget);
}

if (!skipSetup && !skipInstall) {
  runStep(
    "Launching interactive setup wizard (npm run cli -- setup)",
    npmCmd,
    ["run", "cli", "--", "setup"],
    resolvedTarget,
  );
} else {
  console.log("\nWorkspace ready. Next steps:");
  console.log(`  cd ${targetDir}`);
  if (skipInstall) console.log("  npm install");
  console.log("  npm run cli -- setup");
}
