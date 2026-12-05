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

## 2B. Unified Lighting Rig (`src/scenes/kit/LightRig.tsx`)

Every beat resolves a single directional light rig (`{ azimuthDeg, elevation, color, intensity }`) shared by `Stage.tsx`, all `Puppet` variants, and the scene kit primitives (`StoneArch`, `PalmCluster`, `SandDunes`, `ArchitecturalWall`, `LanternGlow`).

- **Beat & Direction Field**: Set `light?: { dir?: "left" | "right" | "front" | "back" | "top" | "bottom-left" | "bottom-right"; elevation?: number; warmth?: number; intensity?: number }` on a `BeatDirection` or `StoryDirection`.
- **Resolution Precedence**:
  1. CLI override (`--light-dir`, `--light-elevation`, `--light-warmth`, `--light-intensity`)
  2. `beat.light`
  3. `direction.light`
  4. Inferred from the scene's own sun/moon position, backdrop, mood, and world state (`inferSceneLight`)
  5. Per-style default (`STYLE_DEFAULT_LIGHTS`)
- **Shadow & Rim Model**:
  - **Contact Shadow**: Ground-plane ellipse on the actor's `y` baseline, scaled with actor `scale`, offset along the light azimuth, and sized/softened from `elevation` (high sun gives a tight crisp shadow, low sun gives a long soft shadow), tinted from the active style's `shadowTint` token.
  - **Directional Cast Shadow**: SVG `<feDropShadow>` filter offset and blurred along the light azimuth in world coordinates (independent of actor `flip`), tinted from `shadowTint`.
  - **Rim Light**: Low-opacity leading-edge highlight along the silhouette facing the light, derived from the style accent token and restrained on `faceLight` prophets so `CelestialFaceLight` always dominates.
- **Reviewing Light Directions**: Compare one beat frame under opposite light directions side by side:

```bash
npm run compare -- --id luqman-wisdom --frame 45 --lights left,right
npm run stills -- --id luqman-wisdom --beats --light-dir left
```

## 2C. Puppet Secondary Motion (`src/scenes/puppet.tsx`)

All motion on puppets is a pure deterministic function of `frame` and a seeded per-actor phase from `mulberry32` (zero timers, state, or `Math.random()`, and zero shift to audio/verse/bubble timing):

- **Idle Layer**: ~0.2 Hz sub-percent chest/shoulder breathing scale, ~0.185 Hz robe hem sway, offset-phase sash tail and head-wrap drift, and gentle 1–2° head sway.
- **Critically Damped Cloth Settle**: When a beat changes an actor's `pose` (`pose !== prevPose`), the robe hem and sash lag behind the body over the opening frames on an analytical critically damped spring so cloth settles naturally without modifying authored pose angles.
- **Speaker Head-Turn**: In beats with two or more visible actors, silent listeners gently turn their heads toward the active speaker (derived automatically from beat dialogue/bubbles or `talking` state) over ~12 eased frames and return cleanly when the beat ends. `CelestialFaceLight` remains centered and reverent on prophets.
- **Motion Amplitude Control**: Set `motion?: "still" | "calm" | "normal" | "lively"` on an actor (`ActorDef` / `ActorState`), beat (`BeatDirection`), or story (`StoryDirection`), defaulting to `"calm"` so solemn beats stay dignified and quiet.

## 2D. Expanded Primitives, WeatherRig, Flagship Sets & Framing

- **22 Reusable Kit Primitives (`src/scenes/kit/primitives.tsx`)**: Reuse `StoneArch`, `SandDunes`, `PalmCluster`, `VolumetricBeam`, `WaterRipple`, `CloudBank`, `LanternGlow`, `StarField`, `ArchitecturalWall`, `MountainRidge`, `OliveGroveTree`, `PapyrusReeds`, `MarketAwning`, `TorchBrazier`, `BirdFlock`, `CrowdBand`, `CypressTree`, `WheatField`, `VineTrellis`, `CrescentHorizon`, `StoneColonade`, and `CampfireGlow` — all `pal.*`-tokenized, `mulberry32`-deterministic, and `useLight()`-aware.
- **18 Flagship 5-Plane Sets (`src/scenes/sets/`)**: `jannah-rivers`, `cave-hira-dawn`, `ancient-souq-bazaar`, `madinah-courtyard`, `nile-reeds-dawn`, `olive-grove-hillside`, `mountain-caravan-pass`, `mizan-scales-cosmos`, `masjid-mihrab-dawn`, `kaaba-valley-dawn`, `sinai-sacred-valley`, `desert-oasis-palms`, `ship-open-sea-storm`, `house-of-wisdom-library`, `vineyard-two-gardens`, `harvest-wheat-field`, `night-desert-camp`, and `ancient-harbor-quayside` — each implementing 5+ parallax planes plus `pass="fg"`.
- **WeatherRig FX (`src/scenes/kit/WeatherRig.tsx`)**: Configure `weather?: { kind: "none" | "rain" | "sandstorm" | "embers" | "valley-fog" | "noor-petals" | "dawn-rays" | "snow" | "fireflies" | "sun-motes"; intensity?: number; speed?: number; color?: string }` per beat or story direction.
- **Framing, Transitions & Foreground Depth Blur (`src/scenes/Stage.tsx`)**: Set `framing?: "none" | "flashback" | "parable" | "dream" | "manuscript-border"`, `fgBlur?: number`, and transitions including `archReveal`, `horizonWipe`, and `lanternIris`.
- **Asset & Expansion Showcase CLI**: Run `npm run showcase` (Wave 1, 12 frames), `npm run showcase:v2` (Wave 2, 16 frames), or `npm run showcase:v3` (Wave 3, 12 frames) to render visual contact sheets under `out/`.

## 2E. Wave 3 Systems — Ambience, Split-Screen, Creatures, Tajweed & Tooling

- **Halal Nature Soundscape & Auto-Ducking (`src/engine/ambience.ts`, `scripts/generate-ambience.mjs`)**: Generate 6 pure-nature 12-second MP3 loops (`desert-wind`, `ocean-waves`, `gentle-rain`, `night-crickets`, `courtyard-birds`, `campfire-crackle`) into `public/audio/ambience/` via `npm run generate:ambience` and configure `ambience?: { kind, volume?, duckTo?, fadeInSec?, fadeOutSec? }` on `StoryDirection` or `BeatDirection`.
- **Split-Screen & Spotlight Vignette (`src/scenes/Stage.tsx`)**: Configure `splitScreen?: { rightScene, splitAt?, dividerWidth?, orientation? }` to juxtapose two live worlds side-by-side and `spotlight?: { x, y, radius?, strength? }` for radial visual focus.
- **6 Animated Creature Rigs (`src/scenes/creatures.tsx`) & Child/Elder Proportions (`src/scenes/puppet.tsx`)**: Use `flyingHoopoeRig`, `divingWhaleRig`, `walkingSheCamelRig`, `marchingAntColumnRig`, `soaringRavenRig`, and `caravanHorizonRig`, plus `archetype: "child" | "elder"` and smooth 10-frame facing flips (`turnScaleX`).
- **7 Wave 3 Flagship Quranic Sets (`src/scenes/sets/`)**: `ashab-kahf-sun-arc`, live `world.garden`-morphing `barren-cracked-earth`, `al-aqsa-jerusalem-dawn`, `madyan-watering-well`, `egypt-prison-beam`, `yusuf-egypt-granary`, and `yemen-marib-dam`.
- **Scripture Display Controls (`src/engine/tajweed.ts`, `src/ui/TextOverlay.tsx`)**: Toggle `textDisplay?: { arabicOnly?, tajweed?, showSurahRibbon?, showProgressBar? }` along with optional `introCard` / `outroCard` reflection plates.
- **Creator Tooling CLI**: Generate story templates (`--template parable|prophet-story|cosmic-reflection|dua`), SRT/VTT captions (`npm run captions -- --id <slug>`), `1280x720` cover thumbnails (`npm run thumb -- --id <slug>`), and amplified FFmpeg pixel diffs (`npm run diff:stills -- --before <dirA> --after <dirB>`).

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
