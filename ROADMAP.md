# Islamic Motion Engine Roadmap & Good First PRs

This roadmap highlights modular, high-impact areas where contributors can fork the repository and submit clean pull requests quickly.

## Track 1: Visual & Puppet Styles (Good First PRs)

- **New `StyleTokens` Presets** (`Small`, 1–2 files): Add culturally grounded visual styles in `src/engine/styles/presets.ts` (for example, `levantine-limestone`, `timurid-tilework`, `oceanic-indigo`) that work automatically across all stories and pass contrast checks.
- **New `DividerKind` & `BubbleFrameKind` Variants** (`Small`): Add calligraphic or architectural card dividers in `src/ui/TextOverlay.tsx` and frame shapes in `src/ui/Bubble.tsx` (without 8-pointed corner star ornaments).
- **Puppet Style Refinements & New Wardrobes** (`Small`–`Medium`): Expand `src/scenes/puppets/wardrobes.ts` with additional historical era outfits (`andalusi`, `abbasid-scholar`, `mariner`, `rural-levant`).

## Track 2: Reusable Scenic Assets & `src/scenes/kit/`

- **Tokenize Legacy Sets & Props** (`Small`, ideal first PR): Migrate hardcoded hex colors in any single file under `src/scenes/sets/` or `src/scenes/props/` to `pal.*` tokens so it adapts natively to all 8 visual styles.
- **New Scenic Primitives** (`Medium`): Add deterministic, `pal.*`-tokenized building blocks to `src/scenes/kit/primitives.tsx` (for example, `CaravanSilhouette`, `TerracedHills`, `RomanAqueduct`, `HarborPier`).
- **Era-Authentic Props** (`Small`): Scaffold new props with `npm run new-asset -- --type prop --name <slug> --biome <biome> --register` (oil lamps, astrolabes, clay amphorae, olive presses, sailboats).

## Track 3: Engine, Formats & Audio Alignment

- **Pluggable Forced Alignment Backends** (`Medium`–`Large`): Add optional WhisperX / CTC forced-alignment adapters in `scripts/prepare-story.mjs` for even tighter word-level sync on arbitrary local recordings.
- **Landscape & Square Scene Framing Polish** (`Medium`): Fine-tune camera focal framing and multi-bubble spacing for `16:9` (`landscape`) and `1:1` (`square`) across more sets.
- **Unit & Snapshot Regression Tests** (`Medium`): Add Vitest/Node tests for `buildBeats`, `wordAtFrame`, `getFormatMetrics`, and `validate-stories`.

## Track 4: Developer & Creator Ecosystem

- **Hosted / Local Web Gallery** (`Medium`): Build a static preview explorer displaying all 8 styles, 5 puppet styles, and the 345-asset catalog from `src/scenes/kit/catalog.ts`.
- **Interactive Story Editor / Previewer** (`Large`): Live browser form that edits `direction.ts` props (`style`, `puppetStyle`, `format`, `biome`) over Remotion Player.
