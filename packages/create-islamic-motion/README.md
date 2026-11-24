# create-islamic-motion

Zero-dependency bootstrapper CLI for **Islamic Motion Engine**. Clones the engine repository into a fresh workspace, installs dependencies, and launches the interactive setup wizard.

## Usage

```bash
npx create-islamic-motion my-studio
```

## Options

- `--repo <url>` — Clone from a custom fork or mirror URL (also configurable via `ISLAMIC_MOTION_REPO`).
- `--branch <name>` — Checkout a specific branch or release tag.
- `--skip-install` — Clone the repository without running `npm install`.
- `--skip-setup` — Skip launching `npm run cli -- setup` after installation.
- `--help` — Display CLI usage.

## Prerequisites

- Node.js `>= 20.19.0`
- Git
