# Visual Craft, 2.5D Parallax, Auto-Atmosphere & Still Review Checklist

## 1. Multi-Plane 2.5D Stage Composition

- Compose every scene with 5+ parallax planes: sky/celestial layer (`0.08`), far mountains/silhouettes (`0.35`), midground architecture/props (`0.55`–`0.70`), active actors (`1.0`), and foreground framing elements (`pass="fg"` at `1.06`+).
- Always use `layout: "reels-safe"` in vertical `StoryDirection` definitions so lower text cards and right-edge platform UI overlays never clip subtitles or key silhouettes.
- Avoid flat 1D horizontal character lineups; vary depth scale (`y` and `scale`), orientation, and foreground occlusion.
- Explicitly set `visible: 0` on every inactive actor in every beat so characters never linger accidentally across scene changes.

## 2. Engine-Baked Atmosphere Rig & Biome Framing (`src/scenes/kit/`)

`Stage.tsx` automatically enriches every beat with the engine-baked `AtmosphereRig` (`src/scenes/kit/AtmosphereRig.tsx`), driven by `beat.biome ?? direction.biome ?? inferBiome(beat.scene, beat.backdrop)` (`src/engine/format.ts`):

- **8 Biomes**: `desert`, `oasis`, `court`, `night-city`, `cave`, `sea`, `cosmic`, and `mountain`.
- **`AtmosphereBackdrop`**: Automatically renders subtle distant horizon glow (`0.18`), aerial-perspective depth mist separating background and midground (`0.45`), biome-tailored ground strata/pebbles/tiling/ripples (`0.76`), and gently drifting dust or Noor motes (`0.88`).
- **`AtmosphereForeground`**: Whenever a `SceneSet` does not define its own `hasForeground = true` layer, `Stage.tsx` automatically renders soft-focus biome-appropriate corner silhouettes at parallax depth `1.12` (palm fronds for `oasis`, rock ledges for `desert`/`cave`/`mountain`, arch spandrels for `court`, mist wisps for `cosmic`/`sea`, parapet merlons and corner lanterns for `night-city`), kept strictly outside the central `x: 240..840` actor zone.
- Opt out per story or per beat with `autoAtmosphere: false` if a scene demands a completely custom atmosphere.
- When authoring new sets or props, reuse the 9 `pal.*`-tokenized, `useId()`-safe, `mulberry32`-deterministic primitives in `src/scenes/kit/primitives.tsx` (`StoneArch`, `SandDunes`, `PalmCluster`, `VolumetricBeam`, `WaterRipple`, `CloudBank`, `LanternGlow`, `StarField`, `ArchitecturalWall`).

## 3. Motion, Camera & Multi-Format Discipline

- Every beat should pass the Mute Test with a clear `Setup -> Action -> Result` micro-arc.
- Use `BeatTrack` for smooth beat-relative world state ramps (`fromValue` -> `value` over `fromSec..toSec`).
- Use `cam.mode` (`pushIn`, `pullOut`, `panLeft`, `panRight`, `pan`, `drift`, `static`), `focusX`/`focusY`, and motivated transitions (`noorIris`, `solarFlare`, `sandWipe`, `inkWash`, `cloudPart`, `whipPan`, `parallaxDive`).
- Support all 3 aspect ratios seamlessly (`vertical` `1080x1920`, `landscape` `1920x1080` with side scripture panel, and `square` `1080x1080` with compact lower card).
- Never use 8-pointed overlapping-square star ornaments in UI cards, corners, or scene frames.
- Never call `Math.random()` inside render functions; use `mulberry32` from `src/scenes/random.ts`.

## 4. Automated Scene Craft & Richness Linter

Run the built-in craft linter before rendering stills:

```bash
npm run validate -- --strict-craft
```

The linter checks:
- `layout: "reels-safe"` on vertical stories.
- 1D horizontal actor lineups (2+ visible actors sharing identical `y` and `scale`).
- Inactive actors missing explicit `visible: 0`.
- Static un-prefixed SVG `<linearGradient id="...">` collisions or `Math.random()` inside story-referenced set files.
- Valid `style`, `puppetStyle`, `format`, and `biome` values.

## 5. Critical Still Review Gate

Before requesting or running a final MP4 render, inspect the rendered PNGs from `npm run stills` or `npm run compare`:

- Verify zero bare/flat sky regions, boxy placeholder architecture, or clipped `pass="fg"` silhouettes.
- Verify Arabic Uthmani diacritics are crisp and never touch the divider, side panel border, or frame edges.
- Verify `Bubble` contrast and positioning across light and dark styles (no overlap with faces/Noor halos or scripture card).
- Verify active visual style, puppet style, and format (`vertical`, `landscape`, `square`) consistency across stage, puppets, dialogue bubbles, and scripture card.
