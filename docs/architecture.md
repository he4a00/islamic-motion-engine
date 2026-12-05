# Engine Architecture & Extending Stories

## Directory Layout

- `src/engine/` — Core runtime:
  - `data.ts`: `VideoData` schema and `parseVideoData` runtime check.
  - `story.ts`: `StoryDirection`, `BeatDirection`, `ActorDef`, `BeatTrack`, `BubbleCue`, and `SCENE_WORLDS`.
  - `beats.ts`: Compiles `VideoData` + `StoryDirection` into millisecond-accurate `Beat[]` timelines while preserving `biome`, `autoAtmosphere`, and actor `wardrobe`.
  - `format.ts`: Multi-format layout metrics (`vertical` `1080x1920`, `landscape` `1920x1080`, `square` `1080x1080`) and 8-biome inference (`inferBiome`).
  - `timeline.ts`: Word-level frame/millisecond binary lookup (`buildWords`, `wordAtFrame`).
  - `fonts.ts`: Cached local TTF loader (`Amiri Quran`, `Amiri`, `Cairo`).
  - `styles/`: 8 visual styles and 5 puppet styles (`types.ts`, `presets.ts`, `context.tsx`, `index.ts`).
- `src/scenes/` — Visual stage & procedural SVG library:
  - `Stage.tsx`: Multi-plane 2.5D camera rig, world blending, transitions, split-screen beats, spotlight vignette, auto-atmosphere rig, multi-format viewport mapping, and bubble layers.
  - `puppet.tsx`: Articulated faceless/Noor-lit character rig with pose blending, 5 puppet rendering styles, child/elder archetype proportions, smooth `turnScaleX` flips, and wardrobe resolution.
  - `creatures.tsx`: 6 animated Quranic creature rigs (`FlyingHoopoeRig`, `DivingWhaleRig`, `WalkingSheCamelRig`, `MarchingAntColumnRig`, `SoaringRavenRig`, `CaravanHorizonRig`).
  - `puppets/wardrobes.ts`: 16 era-authentic `WardrobePreset` definitions.
  - `kit/`: Reusable scenic building-block kit (`primitives.tsx` with 22 `pal.*`-tokenized SVG primitives, `AtmosphereRig.tsx`, `LightRig.tsx`, `WeatherRig.tsx`, `catalog.ts`).
  - `sets/`: 95+ reusable SVG environment sets (`src/scenes/sets/index.ts`).
  - `props/`: 100+ reusable SVG props & creature rigs (`src/scenes/props/index.tsx`).
  - `flora.tsx`, `motifs.tsx`, `effects.tsx`, `palette.ts`, `random.ts`.
- `src/ui/` — Multi-format scripture card (`TextOverlay.tsx` with 8 dividers and vertical/landscape/square layouts), speech/Tafsir bubbles (`Bubble.tsx` with 7 frame styles), and procedural surface grain (`PaperTexture.tsx`).
- `src/Root.tsx` — Remotion composition registry using dynamic `calculateMetadata` to switch canvas dimensions (`1080x1920`, `1920x1080`, `1080x1080`) from `formatOverride` or `direction.format`.
- `src/stories/` — Self-contained story directories (`data.json` + `direction.ts`) registered in `src/stories/index.ts`.
- `scripts/` — Unified CLI (`cli.mjs`) powering `setup`, `new` (with `--template`), `doctor`, `styles`, `assets`, `new-asset`, `compare`, `prepare`, `validate`, `stills`, `captions`, `thumb`, `diff-stills`, and `render`, plus `generate-ambience.mjs` and `showcase-assets.mjs`.
- `packages/create-islamic-motion/` — Zero-dependency `npx create-islamic-motion` project bootstrapper.
- `mcp/engine/` — Core stdio MCP server exposing 8 tools for AI agents.
- `extras/social/` — Optional social export, multi-platform upload, and analytics tools.

## Browsing & Scaffolding Reusable Assets

Inspect the built-in scene sets and props by keyword, type, or biome:

```bash
npm run assets -- --search desert
npm run assets -- --type set --biome court
```

Scaffold a new `pal.*`-tokenized, `useId()`-safe, `mulberry32`-deterministic set or prop that imports matching primitives from `src/scenes/kit`:

```bash
npm run new-asset -- --type set --name andalusian-fountain --biome oasis --register
npm run new-asset -- --type prop --name brass-lantern --biome night-city --register
```

Use `--dry-run` first to preview generated code before writing files.

## Creating a New Story

1. Use the interactive story creator (or run `prepare:story` directly):
   ```bash
   npm run new -- --id my-story --surah 93 --from 1 --to 11 --style andalusian-mosaic --puppet-style miniature-folio --format vertical
   ```
   Or supply local audio:
   ```bash
   npm run prepare:story -- --audio path/to/recitation.mp3 --surah 93 --from 1 --to 11 --id my-story
   ```
2. Refine `src/stories/my-story/direction.ts` (`style`, `puppetStyle`, `format`, `biome`, `actors` with optional `wardrobe`, and `beats`).
3. Validate with strict craft checks, compare styles, and render verification stills:
   ```bash
   npm run lint
   npm run validate -- --id my-story --strict-craft
   npm run compare -- --id my-story --frame 120
   npm run stills -- --id my-story --beats --format vertical
   ```
4. After inspecting and confirming the stills, render the final MP4:
   ```bash
   npm run cli -- render --id my-story --format vertical
   ```
