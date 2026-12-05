# Islamic Motion Engine — Agent & Developer Guide

Canonical instructions for AI coding agents (Claude Code, Cursor, Antigravity, Codex, OpenCode, GitHub Copilot) and human contributors working in this repository.

## Core Workflow (Audio + Instructions -> Stills -> Confirm -> Render)

1. **Intake (`new` or `prepare:story`)**:
   - Prioritize user-supplied local audio (`--audio <file>`) or copyright-safe Quran.com reciters (`safe: true`, default `6` Al-Husary). Never use `safe: false` reciters (`2`, `3`, `7`, `97`) without explicit user consent.
   - Run `npm run new -- --id <slug> --surah <S> --from <A> --to <B>` or `npm run prepare:story -- --surah <S> --from <A> --to <B> --id <slug>` (or `--audio <file> --id <slug> --detect-only` first to detect verses).
2. **Direction, Visual Style, Puppet Style & Format (`src/stories/<slug>/direction.ts`)**:
   - Design beats anchored to verse/word timings, selecting a visual style (`style?: StyleId`), optional puppet style (`puppetStyle?: PuppetStyleId`), format (`format?: VideoFormat`), biome (`biome?: BiomeKind`), and actor wardrobes (`wardrobe?: WardrobePreset`), or override via CLI (`--style`, `--puppet-style`, `--format`).
   - Available visual styles (14): `parchment-storybook`, `illuminated-manuscript`, `celestial-nocturne`, `archival-woodblock`, `desert-fresco`, `andalusian-mosaic`, `cinematic-dusk`, `minimal-calligraphy`, `ottoman-iznik`, `oceanic-ink`, `saharan-gold`, `mamluk-brass`, `persian-lapis`, `damascus-stone`.
   - Available puppet styles (5): `storybook`, `miniature-folio`, `shadow-silhouette`, `woodcut-carved`, `paper-cutout`.
   - Available video formats (3): `vertical` (`1080x1920`), `landscape` (`1920x1080`), `square` (`1080x1080`).
   - Available biomes (8): `desert`, `oasis`, `court`, `night-city`, `cave`, `sea`, `cosmic`, `mountain`.
3. **Verify & Render Stills (`lint`, `validate`, `compare`, `stills`)**:
   - Run `npm run lint` and `npm run validate -- --strict-craft`.
   - Compare styles side by side with `npm run compare -- --id <slug> --frame <N>` or render mid-beat stills with `npm run stills -- --id <slug> --beats [--style <styleId>] [--puppet-style <puppetStyleId>] [--format <format>]` and inspect every PNG carefully for framing, contrast, Arabic legibility, and pose clarity.
4. **User Confirmation Gate & Final Render**:
   - Never run `remotion render` or `npm run cli -- render` until the user explicitly inspects the rendered stills and confirms.
   - When approved, render H.264 `yuv420p` MP4 via `npm run cli -- render --id <slug> [--style <styleId>] [--puppet-style <puppetStyleId>] [--format <format>]`.

## Non-Negotiable Theological & Engineering Invariants

- **Prophetic Reverence (Faceless)**: Never draw facial features (eyes, nose, mouth) on any Prophet of Allah. Depict prophets as dignified silhouettes adorned with `CelestialFaceLight` (radiant Noor halos). Depict angels with `AngelWings`.
- **No 8-Pointed Star Ornaments**: Never use 8-pointed overlapping-square stars (octagrams / Rub El Hizb / corner star rosettes) in any UI card, corner motif, frame, or scene.
- **Verified Tafsir & Era Authenticity**: Ground every visual beat and Arabic bubble in authentic Tafsir (Al-Muyassar, Ibn Kathir, Al-Tabari). Match clothing, architecture, ornament, and flora to the exact era and geography.
- **Divine vs. Character/Narrator Bubbles**: Reserve `tone: "divine"` and verbatim Quranic words strictly for direct first-person speech or commands of Allah. Use clear Arabic Tafsir Al-Muyassar sentences for human/prophetic/narrator bubbles (`speaker: "narrator"` for narration).
- **Unified Timing Lockstep**: Voice audio, live word highlight, whole-verse scripture card, and dialogue/Tafsir bubbles derive from the same millisecond segment timeline.
- **Deterministic Rendering**: Never use `Math.random()` in React components or render paths; use `mulberry32` from `src/scenes/random.ts`.
- **Style & Communication**: Never use exclamation marks in any response, markdown doc, or code comment.

## Essential Commands

```bash
npm run setup                                    # Interactive onboarding wizard (doctor, styles, demo audio)
npm run doctor                                   # Verify Node, FFmpeg, fonts, showcase stories
npm run styles                                   # List all 14 visual styles, 5 puppet styles, 3 formats, 8 biomes
npm run assets -- --search desert                # Browse reusable SVG sets and props
npm run showcase                                 # Render 12-frame ExpansionShowcase contact sheet & strips
npm run showcase:v2                              # Render 16-frame ExpansionShowcaseV2 contact sheet & strips
npm run showcase:v3                              # Render 12-frame ExpansionShowcaseV3 contact sheet & strips
npm run generate:ambience                        # Synthesize 6 halal nature soundscape MP3 loops
npm run captions -- --id luqman-wisdom           # Export SRT & WebVTT caption tracks
npm run thumb -- --id luqman-wisdom              # Render 1280x720 thumbnail cover card
npm run diff:stills -- --before a --after b      # Generate side-by-side pixel difference strips
npm run new-asset -- --type set --name my-set    # Scaffold a pal.*-tokenized set or prop using src/scenes/kit
npm run new -- --id my-story --surah 103 ...     # Interactive or CLI story creator
npm run fetch:demo-audio                         # Download safe Al-Husary audio for showcase stories
npm run lint                                     # ESLint + TypeScript typecheck
npm run validate -- --strict-craft               # Validate schemas, audio, glyphs, keys, and 2.5D craft rules
npm run compare -- --id luqman-wisdom --frame 60    # Render a side-by-side multi-style comparison sheet
npm run stills -- --id luqman-wisdom --beats        # Render mid-beat verification stills
npm run dev                                      # Open Remotion Studio
```

## Detailed Documentation

- Visual Styles, Puppet Styles & Wardrobes: [docs/styles.md](docs/styles.md)
- Theology & Tafsir Rules: [docs/theology-and-tafsir.md](docs/theology-and-tafsir.md)
- Visual Craft, Auto-Atmosphere & QA: [docs/visual-craft.md](docs/visual-craft.md)
- Engine Architecture & Adding Stories: [docs/architecture.md](docs/architecture.md)
- Optional Social Publishing: [docs/publishing.md](docs/publishing.md)
