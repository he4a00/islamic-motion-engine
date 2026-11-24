# Islamic Motion Engine

Open-source deterministic Islamic motion video engine built on [Remotion](https://www.remotion.dev/). Supply a Quranic recitation audio file (or fetch a copyright-safe recitation on demand) together with creative instructions, preview and compare verification stills across 8 visual styles, 5 puppet styles, and 3 aspect ratios (`9:16`, `16:9`, `1:1`), confirm, and render a broadcast-ready H.264 MP4.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20.19%2B%20%7C%2022%2B%20%7C%2024%2B-339933.svg)](package.json)
[![Remotion](https://img.shields.io/badge/Remotion-4.0.541-0b84f3.svg)](https://www.remotion.dev/)
[![CI](https://github.com/he4a00/islamic-motion-engine/actions/workflows/ci.yml/badge.svg)](https://github.com/he4a00/islamic-motion-engine/actions/workflows/ci.yml)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

[Core Workflow](#core-workflow) · [Visual Styles](#selectable-visual-styles-8-presets) · [Multi-Format](#multi-format-output-916-169-11) · [Installation](#installation--quick-preview) · [CLI Reference](#interactive-cli-reference) · [Architecture](#project-architecture) · [Documentation](#documentation) · [Contribute](#contribute-fork--good-first-prs)

---

## Core Workflow

```mermaid
flowchart LR
  S1["1. Prepare & Align"] --> S2["2. Direct & Style"] --> S3["3. Validate & Stills"] --> S4["4. Confirm & Render"]
```

| Stage | Command / File | Outcome |
|---|---|---|
| 1. Prepare & Align | `npm run new` / `npm run prepare:story` | Transcodes local audio or fetches safe Quran.com audio + word timings into `data.json` |
| 2. Direct & Style | `src/stories/<slug>/direction.ts` | Configures beats, 8 visual styles, 5 puppet styles, 8 wardrobes, and 3 formats |
| 3. Validate & Stills | `npm run lint && npm run validate -- --strict-craft && npm run stills -- --id <slug> --beats` | Verifies craft rules and renders mid-beat PNGs for inspection |
| 4. Confirm & Render | `npm run cli -- render --id <slug> [--format vertical\|landscape\|square]` | Exports H.264 `yuv420p` MP4 after explicit still approval |

---

## Selectable Visual Styles (8 Presets)

Switch styles per story in `direction.ts` (`style: "andalusian-mosaic"`) or override at still/compare/render time with `--style <styleId>` without editing TypeScript files.

| `parchment-storybook` (Default) | `illuminated-manuscript` | `celestial-nocturne` | `archival-woodblock` |
| :---: | :---: | :---: | :---: |
| ![Parchment Storybook](docs/assets/styles/parchment-storybook.png) | ![Illuminated Manuscript](docs/assets/styles/illuminated-manuscript.png) | ![Celestial Nocturne](docs/assets/styles/celestial-nocturne.png) | ![Archival Woodblock](docs/assets/styles/archival-woodblock.png) |
| Warm parchment, torn-paper card, papercut bubbles | Lapis & gold leaf, gilded arch, double-rule frame | Obsidian-indigo sky, luminous gold rim, dark card | Rag paper, carved sumi ink, flat two-tone shading |

| `desert-fresco` | `andalusian-mosaic` | `cinematic-dusk` | `minimal-calligraphy` |
| :---: | :---: | :---: | :---: |
| ![Desert Fresco](docs/assets/styles/desert-fresco.png) | ![Andalusian Mosaic](docs/assets/styles/andalusian-mosaic.png) | ![Cinematic Dusk](docs/assets/styles/cinematic-dusk.png) | ![Minimal Calligraphy](docs/assets/styles/minimal-calligraphy.png) |
| Sunlit mineral plaster, sandstone ochre, stone plaque | Ivory stucco, emerald zellige, cobalt horseshoe arch | Warm amber key light, cool slate shadows, editorial bar | Museum alabaster, hairline divider, minimal-pill bubbles |

### 5 Independent Puppet Styles & 8 Era Wardrobes

Override character rendering independently via `puppetStyle` in `direction.ts` or `--puppet-style`:
- `storybook` — Classic warm illustrated proportions with soft gradients and hand-inked contours
- `miniature-folio` — Slender regal proportions, fine reed-pen strokes, and gilded hem trim
- `shadow-silhouette` — Deep atmospheric ink silhouette with luminous gold rim lighting and radiant `CelestialFaceLight`
- `woodcut-carved` — Heavy ink outlines, hard-stepped flat two-tone fills, and graphic shadow hatching
- `paper-cutout` — Layered paper-diorama drop shadows with crisp matte edges

Assign era-authentic actor presets with `wardrobe` (`hijazi`, `levantine`, `ancient-egypt`, `babylonian`, `bedouin`, `scholar`, `traveler`, `royal`). See [docs/styles.md](docs/styles.md) for full details.

---

## Multi-Format Output (`9:16`, `16:9`, `1:1`)

Every story adapts dynamically through Remotion `calculateMetadata` with zero scene rewrites:

| Format | Resolution | Layout |
|---|---|---|
| `vertical` (Default) | `1080 x 1920` (`9:16`) | Upper 2.5D stage + lower Reels-safe scripture & Tafsir card |
| `landscape` | `1920 x 1080` (`16:9`) | Left `1140 x 1080` 2.5D stage + right `780 x 1080` scripture side panel |
| `square` | `1080 x 1080` (`1:1`) | Upper `1080 x 640` stage + compact `1080 x 440` lower scripture card |

```bash
npm run stills -- --id luqman-wisdom --beats --format landscape --style celestial-nocturne
npm run stills -- --id luqman-wisdom --beats --format square --style andalusian-mosaic
```

---

## Key Features

- **Reverent Prophetic & Angelic Representation**: Prophets of Allah are always rendered as dignified faceless silhouettes with radiant `CelestialFaceLight` halos, and angels with multi-tiered `AngelWings`.
- **Unified Audio-Word-Tafsir Sync**: Audio playback, live word highlighting, whole-verse Uthmani scripture, and Arabic Tafsir Al-Muyassar bubbles derive from a single millisecond segment timeline.
- **8 Visual Styles + 5 Puppet Styles + 8 Era Wardrobes**: Mix and match visual aesthetics, character illustration styles, and era wardrobes per story or via CLI overrides.
- **Engine-Baked Atmosphere & Scene Building Kit (`src/scenes/kit/`)**: 9 `pal.*`-tokenized scenic primitives plus automatic biome-aware `AtmosphereBackdrop` and `AtmosphereForeground` framing across 8 biomes (`desert`, `oasis`, `court`, `night-city`, `cave`, `sea`, `cosmic`, `mountain`).
- **2.5D Multi-Plane Parallax Stage**: 80 reusable SVG sets and 87 era-authentic props (167 indexed assets), articulated puppet poses, camera keyframing (`pushIn`, `pullOut`, `panLeft`, `panRight`, `static`), and motivated transitions (`noorIris`, `solarFlare`, `sandWipe`, `inkWash`, `cloudPart`, `whipPan`, `parallaxDive`).
- **Scene Craft & Richness Linter**: `npm run validate -- --strict-craft` checks `reels-safe` layout, actor depth variety, inactive visibility, unique SVG gradient IDs, and deterministic rendering (`mulberry32`).
- **AI-Agent Native**: Canonical [AGENTS.md](AGENTS.md), portable rules for Claude Code, Cursor, Antigravity, Codex, and GitHub Copilot, plus an 8-tool stdio MCP server (`mcp/engine/server.mjs`).

---

## Prerequisites

- **Node.js**: `20.19+`, `22.13+`, or `24+`
- **FFmpeg / FFprobe**: Bundled automatically via `ffmpeg-ffprobe-static` (or system FFmpeg)
- **Disk Space**: ~500 MB for dependencies and Chromium; ~1 GB additional cache if using optional local Whisper transcription (`@huggingface/transformers`)

---

## Installation & Quick Preview

### Fast Bootstrap (`npx create-islamic-motion`)

```bash
npx create-islamic-motion my-islamic-studio
cd my-islamic-studio
npm run setup
```

### Or Clone Directly

1. **Clone and install dependencies**:
   ```bash
   git clone https://github.com/he4a00/islamic-motion-engine.git
   cd islamic-motion-engine
   npm install
   ```
2. **Run the interactive setup wizard** (verifies environment, showcases styles, optionally fetches demo audio and renders a test still):
   ```bash
   npm run setup
   ```
3. **Compare styles side by side or inspect verification stills**:
   ```bash
   npm run lint
   npm run validate -- --strict-craft
   npm run compare -- --id luqman-wisdom --frame 60
   npm run stills -- --id luqman-wisdom --beats --style celestial-nocturne
   ```
4. **Open Remotion Studio or render the confirmed MP4**:
   ```bash
   npm run dev
   # After inspecting and confirming the stills:
   npm run cli -- render --id luqman-wisdom --style celestial-nocturne
   ```

---

## Quickstart: Producing Your Own Video

### Option A: Interactive Story Creator (`npm run new`)

```bash
npm run new
# Or pass flags directly:
npm run new -- --id my-story --surah 103 --from 1 --to 3 --style illuminated-manuscript --puppet-style miniature-folio --format vertical
```

### Option B: Using Your Own Recitation Audio + Instructions

1. **Detect verses (optional if you already know surah/ayah numbers)**:
   ```bash
   npm run prepare:story -- --audio path/to/recitation.mp3 --id my-story --detect-only
   ```
2. **Transcode audio (`48 kHz`, `-16 LUFS`) and generate aligned `data.json`**:
   ```bash
   npm run prepare:story -- --audio path/to/recitation.mp3 --surah 93 --from 1 --to 11 --id my-story
   ```
   For non-Quranic Arabic/English narration audio, use:
   ```bash
   npm run ingest:audio -- --file path/to/narration.mp3 --id my-narration --title "My Story" --lang ar
   ```
3. **Direct beats in `src/stories/my-story/direction.ts`** and register in `src/stories/index.ts` (see [docs/architecture.md](docs/architecture.md)).
4. **Verify, compare styles, render stills, confirm, and render MP4**:
   ```bash
   npm run lint
   npm run validate -- --id my-story --strict-craft
   npm run stills -- --id my-story --beats --style andalusian-mosaic
   # Inspect PNGs in out/stills-MyStory-andalusian-mosaic/, then confirm:
   npm run cli -- render --id my-story --style andalusian-mosaic
   ```

Safe built-in Quran.com reciters (`safe: true`): `6` (Al-Husary, default), `1` (AbdulBaset Mujawwad), `4` (Al-Shatri), `5` (Al-Rifai), `9` (Al-Minshawi), `10` (Al-Shuraim), `12` (Al-Husary Muallim), `161` (Al-Tunaiji). Commercial/Content-ID reciters (`2`, `3`, `7`, `97`) are blocked unless explicitly overridden with `--allow-unsafe-reciter`.

---

## Interactive CLI Reference

| Command | Purpose |
|---|---|
| `npm run setup` | Interactive onboarding wizard (environment check, style picker, demo audio, test still) |
| `npm run new -- [flags]` | Interactive or flag-driven story creator (`prepare:story` + craft-clean `direction.ts` + auto-register) |
| `npm run doctor` | Check Node.js, FFmpeg, Arabic fonts, stories, and demo audio |
| `npm run styles` | List all 8 visual styles, 5 puppet styles, 3 formats, and 8 biomes |
| `npm run assets -- [--search q] [--type set\|prop] [--biome b]` | Search the indexed library of reusable SVG sets and props |
| `npm run new-asset -- --type set\|prop --name slug [--biome b] [--register]` | Scaffold a `pal.*`-tokenized, `useId()`-safe, deterministic set or prop using `src/scenes/kit` |
| `npm run compare -- --id <slug> [--frame N] [--styles a,b,c,d]` | Render a side-by-side multi-style comparison contact sheet (`out/compare-<CompId>.png`) |
| `npm run fetch:demo-audio` | Download safe Al-Husary audio for the 4 showcase stories |
| `npm run prepare:story -- ...` | Intake local audio or Quran.com verses/timings/Tafsir into `data.json` |
| `npm run ingest:audio -- ...` | Transcribe & ingest non-Quran narration audio |
| `npm run lint` | Run ESLint and TypeScript typechecking (`eslint src && tsc`) |
| `npm run validate -- [--id <slug>] [--strict-craft]` | Validate schemas, audio, glyphs, keys, and 2.5D craft rules |
| `npm run stills -- --id <slug> [--beats] [--style s] [--puppet-style p] [--format f]` | Render PNG verification stills in one Remotion bundle |
| `npm run cli -- render --id <slug> [--style s] [--puppet-style p] [--format f] [--yes]` | Validate, confirm stills, and render H.264 `yuv420p` MP4 |
| `npm run dev` | Launch Remotion Studio for interactive timeline preview |
| `npm run mcp:engine` | Start the core 8-tool stdio MCP server (`mcp/engine/server.mjs`) |

---

## Project Architecture

```text
islamic-motion-engine/
├── src/
│   ├── engine/               # Timeline, beat compiler, format metrics, fonts, validation, styles/
│   ├── scenes/               # Stage.tsx, puppet.tsx, puppets/wardrobes.ts, kit/, sets/, props/
│   ├── ui/                   # TextOverlay.tsx, Bubble.tsx, PaperTexture.tsx
│   ├── stories/              # Curated showcase stories (ghafir-believer-warning, imran-reflection, kahf-khidr-ship, luqman-wisdom)
│   ├── Composition.tsx       # VisualStyleProvider + Stage + TextOverlay + Audio
│   └── Root.tsx              # Remotion compositions registry with dynamic calculateMetadata
├── scripts/                  # Unified CLI (cli.mjs), setup, new, assets, new-asset, compare, stills, validate
├── packages/
│   └── create-islamic-motion/# Zero-dependency npx create-islamic-motion bootstrapper
├── mcp/engine/               # Core 8-tool stdio MCP server for AI agents
├── extras/social/            # Optional social export, multi-platform upload, growth analytics
├── docs/                     # Modular guides (styles, theology, visual craft, architecture, publishing)
├── AGENTS.md                 # Canonical instructions for AI coding agents
├── LICENSE                   # MIT License
└── NOTICE                    # Remotion, SIL OFL 1.1 font, and Quran.com attributions
```

---

## AI Coding Agent & MCP Support

This repository ships portable instructions for AI coding tools:

- **Canonical Guide**: [AGENTS.md](AGENTS.md)
- **Tool Entrypoints**: [CLAUDE.md](CLAUDE.md) (Claude Code), [.cursor/rules/islamic-motion.mdc](.cursor/rules/islamic-motion.mdc) (Cursor), [.github/copilot-instructions.md](.github/copilot-instructions.md) (GitHub Copilot), and [.agents/skills/islamic-video-pipeline/SKILL.md](.agents/skills/islamic-video-pipeline/SKILL.md) (Antigravity / Codex).
- **Core MCP Server**: Register `node mcp/engine/server.mjs` in your MCP client (see [mcp/engine/README.md](mcp/engine/README.md)) to expose `list_styles`, `list_assets`, `scaffold_asset`, `compare_styles`, `prepare_story`, `validate_story`, `render_stills`, and `render_video`.

### Example Agent Prompt

```text
Create a vertical 9:16 video for Surah Al-Asr (103:1-3) using copyright-safe Al-Husary audio in the andalusian-mosaic visual style with miniature-folio puppets. Ground every beat in Tafsir Al-Muyassar, run lint and strict-craft validation, render mid-beat verification stills, and pause for my approval before rendering the final MP4.
```

---

## Optional Social Publishing (`extras/social/`)

The core engine requires no API keys or social accounts. Optional helpers for social re-encoding, draft publishing, reel splitting, and growth tracking live under `extras/social/` and are documented in [docs/publishing.md](docs/publishing.md).

---

## Built-In Showcase Stories

All 4 curated showcase stories use on-demand copyright-safe Al-Husary audio (`npm run fetch:demo-audio`):

| Story ID | Slug | Surah & Verses | Default Style | Theme / Setting |
|---|---|---|---|---|
| `GhafirBelieverWarning` | `ghafir-believer-warning` | Ghafir 40:30-33 | `cinematic-dusk` | Believer of Pharaoh's court warning his people |
| `ImranReflection` | `imran-reflection` | Aal-Imran 3:191 | `celestial-nocturne` | Contemplation of creation from dawn canyon to starlit sky |
| `KahfKhidrShip` | `kahf-khidr-ship` | Al-Kahf 18:79-81 | `illuminated-manuscript` | Al-Khidr and the ship of the poor fishermen |
| `LuqmanWisdom` | `luqman-wisdom` | Luqman 31:17-19 | `desert-fresco` | Luqman's counsel to his son |

```bash
npm run fetch:demo-audio && npm run compare -- --id luqman-wisdom --frame 60
```

---

## Documentation

| Guide | Focus |
|---|---|
| [docs/styles.md](docs/styles.md) | 8 visual styles, 5 puppet styles, 8 wardrobes, and multi-format layouts |
| [docs/theology-and-tafsir.md](docs/theology-and-tafsir.md) | Prophetic reverence, Tafsir Al-Muyassar rules, and era authenticity |
| [docs/visual-craft.md](docs/visual-craft.md) | 2.5D parallax staging, auto-atmosphere biomes, and still QA standards |
| [docs/architecture.md](docs/architecture.md) | Engine pipeline, beat compiler, and adding custom stories |
| [docs/publishing.md](docs/publishing.md) | Optional social re-encoding, draft upload, and growth analytics (`extras/social/`) |
| [AGENTS.md](AGENTS.md) | Canonical instructions for AI coding agents |
| [ROADMAP.md](ROADMAP.md) | Modular tracks and Good First PR ideas |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Step-by-step PR recipes and review checklist |

---

## Contribute, Fork & Good First PRs

Forks and pull requests are welcome across visual styles, puppet styles, scenic assets, and alignment tooling:

1. Browse [ROADMAP.md](ROADMAP.md) for tagged **Good First PR** ideas (new `StyleTokens` presets, tokenizing legacy sets/props to `pal.*`, new `src/scenes/kit` primitives, or new showcase stories).
2. Follow the 3 step-by-step PR recipes in [CONTRIBUTING.md](CONTRIBUTING.md) (`npm run new-asset`, `npm run new`, `npm run compare`).
3. Open a discussion or issue using our [New Style](.github/ISSUE_TEMPLATE/new_style.md) or [New Asset](.github/ISSUE_TEMPLATE/new_asset.md) templates.

---

## Theological & Copyright Guidelines

- Never add facial features to any Prophet of Allah; use `CelestialFaceLight` and `AngelWings`.
- Anchor every narrative detail in authentic Tafsir (Al-Muyassar, Ibn Kathir, Al-Tabari) and historically accurate era details.
- Never commit copyrighted recitations or third-party media to git. See [docs/theology-and-tafsir.md](docs/theology-and-tafsir.md) and [CONTRIBUTING.md](CONTRIBUTING.md).

---

## License & Attributions

- **Engine Code**: Licensed under the [MIT License](LICENSE).
- **Remotion**: Built on [Remotion](https://www.remotion.dev/), which is governed by the [Remotion License](https://www.remotion.dev/docs/license) (free for individuals and teams up to 3 people; commercial license required for larger organizations).
- **Fonts**: Bundles `Amiri`, `Amiri Quran` ([OFL-Amiri.txt](public/fonts/OFL-Amiri.txt)), and `Cairo` ([OFL-Cairo.txt](public/fonts/OFL-Cairo.txt)) under the SIL Open Font License 1.1.
- **Scripture & Tafsir**: Fetched on demand from the Quran.com API v4 and Tafsir Al-Muyassar. See [NOTICE](NOTICE) for full notices.
