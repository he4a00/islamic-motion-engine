# Selectable Visual Styles, Puppet Styles & Era Wardrobes

Islamic Motion Engine supports fourteen built-in visual styles, five independent puppet rendering styles, and sixteen era-authentic wardrobe presets. Visual styles are defined in `src/engine/styles/presets.ts`, puppet styles are exposed via `VisualStyleProvider` (`src/engine/styles/context.tsx`), and wardrobes are defined in `src/scenes/puppets/wardrobes.ts`.

## Built-In Visual Style Presets (14)

| Style ID | Default Puppet Style | Mood & Surface | Typography & Chrome | Best For |
|---|---|---|---|---|
| `parchment-storybook` | `storybook` | Warm parchment paper (`#f0e6ce`), sepia vignette | Torn-paper edge, corner brackets, playful papercut bubbles | General Quranic parables and family storytelling (Default) |
| `illuminated-manuscript` | `miniature-folio` | Lapis lazuli, burnished gold leaf, malachite, warm vellum | Gilded arch divider, double-rule frame, cartouche bubbles, fine reed-pen lines | Royal courts, wisdom counsels, classical manuscript feel |
| `celestial-nocturne` | `shadow-silhouette` | Deep obsidian-indigo sky, luminous gold rim lighting, dark grain | Soft mist divider, double-rule frame, dark frosted lower card and bubbles | Night journeys, cosmic reflection, revelation, eschatology |
| `archival-woodblock` | `woodcut-carved` | Museum rag paper, bold carved sumi ink, restrained ochre wash | Stepped frieze divider, double-rule frame, flat two-tone shading, rectangular box bubbles | High-contrast editorial print and austere prophetic warnings |
| `desert-fresco` | `paper-cutout` | Sun-baked limestone plaster, sandstone ochre, faded turquoise | Clean rule divider, subtle stone plaque bubbles, warm mineral wash | Ancient desert prophets, Hijaz, Thamud, and courtyard stories |
| `andalusian-mosaic` | `miniature-folio` | Ivory courtyard stucco, emerald zellige, cobalt ceramic tile | Horseshoe-arch divider, double-rule frame, chamfered mosaic-tile bubbles | Andalusian courtyards, gardens, architectural storytelling |
| `cinematic-dusk` | `shadow-silhouette` | Warm amber key light, cool slate shadows, subtle dark grain | Editorial-bar divider, double-rule frame, high-contrast dark card and frosted bubbles | Documentary reflections, dusk narratives, wide 16:9 releases |
| `minimal-calligraphy` | `shadow-silhouette` | Ultra-clean museum alabaster (`#f7f4ec`), warm stone accents | Hairline-minimal divider, frameless card, sleek minimal-pill bubbles | Contemplative recitation, typography-forward minimalist videos |
| `ottoman-iznik` | `miniature-folio` | Cobalt-and-turquoise Iznik glazes over ivory quartz tilework | Horseshoe-arch divider, double-rule frame, mosaic-tile bubbles | Classical scholarly tales, coastal voyages, tiled architecture |
| `oceanic-ink` | `shadow-silhouette` | Deep maritime indigo ink washes, seafoam rim highlights, dark grain | Soft-mist divider, double-rule frame, dark frosted lower card and bubbles | Night oceans, Prophet Yunus, Musa sea narratives, cosmic balance |
| `saharan-gold` | `storybook` | Sun-drenched Sahara amber (`#f7ecd2`), burnished bronze trim, warm vellum | Gilded-arch divider, brackets frame, stone fresco plaque bubbles | Desert caravans, Hijazi courtyards, golden-hour prophetic counsel |
| `mamluk-brass` | `miniature-folio` | Damascus bronze and deep obsidian-slate, hammered gold highlights | Gilded-arch divider, double-rule frame, dark frosted bubbles & dark bronze card | Night desert reflections, Masjid lamps, Mamluk historical tales |
| `persian-lapis` | `miniature-folio` | Rich ultramarine lapis lazuli skies, turquoise tile accents, cream vellum | Gilded-arch divider, double-rule frame, cartouche bubbles | Oasis springs, coastal voyages, royal counsel, manuscript tales |
| `damascus-stone` | `paper-cutout` | Levantine ablaq alternating limestone and basalt tones, muted olive-ochre | Clean-rule divider, brackets frame, fresco plaque bubbles | Classical libraries, hillside stone villages, quiet historical scenes |

## Independent Puppet Rendering Styles (5)

Every visual style sets a matching default `puppetStyle`, which you can override independently per story (`puppetStyle` in `StoryDirection`) or per still/render (`--puppet-style`).

| Puppet Style ID | Visual Treatment |
|---|---|
| `storybook` | Classic warm illustrated proportions with soft gradients and hand-inked contours |
| `miniature-folio` | Slender regal proportions (`0.9x` width, `1.12x` height), refined reed-pen strokes, and gilded hem/collar trim |
| `shadow-silhouette` | Deep atmospheric ink silhouette with luminous gold rim lighting while keeping `CelestialFaceLight` and `AngelWings` blazingly bright |
| `woodcut-carved` | Heavy carved ink outlines, crisp flat two-tone relief fills, and graphic shadow hatching |
| `paper-cutout` | Layered paper-diorama offset drop shadows with crisp matte cardstock edges |

## Era-Authentic Wardrobe Presets (16)

Set `wardrobe` on any `ActorDef` or per-beat `ActorCue` (`src/scenes/puppets/wardrobes.ts`) to apply historically grounded robe, sash, wrap, headwear, and archetype defaults (explicit actor color fields still override preset values):

- `hijazi` — Classical Hijazi natural linen robe, woven crimson-ochre waist wrap, cotton turban
- `levantine` — Historic Bilad al-Sham indigo-dyed wool tunic, saffron sash, cream woven shawl
- `ancient-egypt` — Nile Valley bleached linen garment, lapis lazuli trim, Pharaonic nemes headdress
- `babylonian` — Mesopotamian plum-terracotta dyed wool mantle with burnished bronze trim
- `bedouin` — Desert pastoral earth-spun wool abaya with rust sash and sun-shielding hood
- `scholar` — Dignified dark sage jubbah, muted gold trim, full ivory scholar turban
- `traveler` — Weathered olive-umber wayfarer cloak, leather sash, hooded travel wrap
- `royal` — Sovereign court robe in deep burgundy with gold brocade sash and ceremonial headwear
- `mariner` — Red Sea and Indian Ocean seafarer tunic in deep slate-indigo with coarse ochre waist wrap
- `andalusian` — Classical Cordoban emerald-teal outer robe with saffron brocade sash and crisp ivory turban
- `sabaean` — Ancient South Arabian terracotta-bronze mantle with lapis sash and cream woven head wrap
- `ascetic` — Humble undyed camel-wool garment with simple knotted umber cord and hooded travel cloak
- `mamluk` — Cairene layered wool qaba robe in deep slate-teal with wide bronze brocade waistband
- `ottoman` — Classical Anatolian garnet kaftan coat with burnished gold trim and tall scholarly turban
- `maghrebi` — North African cream wool burnous cloak over indigo tunic with woven Fez-earth belt
- `khorasani` — Eastern Persian lapis-indigo outer mantle with saffron-ochre silk sash and folded cap wrap

## Selecting Styles, Puppet Styles & Formats

Precedence order:
- Visual style: `CLI --style / inputProps.styleOverride` -> `direction.style` -> `"parchment-storybook"`
- Puppet style: `CLI --puppet-style / inputProps.puppetStyleOverride` -> `direction.puppetStyle` -> active visual style's default `puppetStyle`
- Format: `CLI --format / inputProps.formatOverride` -> `direction.format` -> `"vertical"`

1. **In a story (`src/stories/<slug>/direction.ts`)**:
   ```ts
   export const myDirection: StoryDirection = {
     scene: "duha-dawn",
     style: "andalusian-mosaic",
     puppetStyle: "miniature-folio",
     format: "vertical",
     biome: "desert",
     layout: "reels-safe",
     actors: [
       { id: "elder", wardrobe: "hijazi", x: 340, y: 895, scale: 0.96 },
     ],
     beats: [],
   };
   ```
2. **At still preview, comparison, or render time (no code edits needed)**:
   ```bash
   npm run compare -- --id luqman-wisdom --frame 60 --styles parchment-storybook,illuminated-manuscript,celestial-nocturne,andalusian-mosaic
   npm run stills -- --id luqman-wisdom --beats --style cinematic-dusk --puppet-style shadow-silhouette --format landscape
   npm run cli -- render --id luqman-wisdom --style cinematic-dusk --format landscape
   ```
3. **Directly with Remotion CLI**:
   ```bash
   npx remotion render src/index.ts LuqmanWisdom out/LuqmanWisdom.mp4 --codec=h264 --pixel-format=yuv420p --props='{"styleOverride":"andalusian-mosaic","puppetStyleOverride":"paper-cutout","formatOverride":"square"}'
   ```

## Adding a New Style

1. Add the new ID to `StyleId` in `src/engine/styles/types.ts` and `STYLE_IDS` in `scripts/lib/pipeline-utils.mjs`.
2. Define a complete `StyleTokens` preset (including `puppetStyle`) in `src/engine/styles/presets.ts` and register it in `STYLES` (use `"brackets"`, `"double-rule"`, or `"none"` for `cornerMotif` — never 8-pointed star rosettes).
3. Verify contrast of live Arabic text, whole verse, Tafsir Al-Muyassar, and `Bubble` frames across moods and formats by rendering stills with `npm run stills -- --id luqman-wisdom --beats --style <your-style>` and `npm run compare`.
4. Ensure `CelestialFaceLight` remains faceless and radiant in every style.
