# Contributing to Islamic Motion Engine

Contributions are welcome across visual styles, puppet styles, reusable scene sets, props, engine reliability, and documentation. Check [ROADMAP.md](ROADMAP.md) for curated Good First PR ideas.

## Core Principles

1. **Theological Reverence**: Prophets of Allah must never have drawn facial features (no eyes, nose, or mouth). Depict prophets with dignified faceless silhouettes and `CelestialFaceLight`, and angels with `AngelWings`.
2. **No 8-Pointed Star Ornaments**: Never use 8-pointed overlapping-square stars (octagrams, Rub El Hizb, or corner star rosettes) in UI cards, corners, or scene frames.
3. **Verified Tafsir & Era Authenticity**: Visual scenes and Arabic bubbles must reflect authentic Tafsir (Al-Muyassar, Ibn Kathir, Al-Tabari) and match historical era details.
4. **Copyright Safety**: Never commit third-party MP3/MP4 recitations or unattributed assets to git. Use `scripts/fetch-demo-audio.mjs` or copyright-safe reciters on demand.
5. **Deterministic Rendering**: Never use `Math.random()` inside React components or render paths; use `mulberry32` from `src/scenes/random.ts`.
6. **Communication Style**: Follow `AGENTS.md` and keep documentation concise with zero exclamation marks.

## Development Setup

```bash
git clone https://github.com/he4a00/islamic-motion-engine.git
cd islamic-motion-engine
npm install
npm run doctor
npm run fetch:demo-audio -- --id luqman-wisdom
```

## 3 Ways to Open Your First PR

### Recipe 1: Fork & Add a New Visual Style (1–2 Files)

1. Add your kebab-case ID to `StyleId` in `src/engine/styles/types.ts` and `STYLE_IDS` in `scripts/lib/pipeline-utils.mjs`.
2. Define a `StyleTokens` preset in `src/engine/styles/presets.ts` (using `"brackets"`, `"double-rule"`, or `"none"` for `cornerMotif`) and register it in `STYLES`.
3. Render and inspect stills:
   ```bash
   npm run stills -- --id luqman-wisdom --frames 60 --style <your-style>
   npm run compare -- --id luqman-wisdom --frame 60
   ```
4. Attach your rendered PNG in `.github/PULL_REQUEST_TEMPLATE.md`.

### Recipe 2: Fork & Add a Reusable Set or Prop (`npm run new-asset`)

1. Browse existing assets first to avoid duplicates:
   ```bash
   npm run assets -- --search desert
   ```
2. Scaffold a `pal.*`-tokenized, `useId()`-safe component powered by `src/scenes/kit`:
   ```bash
   npm run new-asset -- --type prop --name brass-astrolabe --biome court --register
   ```
3. Verify `npm run lint` and `npm run validate -- --skip-audio --strict-craft`.

### Recipe 3: Fork & Contribute a Showcase Story (`npm run new`)

1. Generate aligned story data using a copyright-safe reciter (`safe: true`) and starter `direction.ts`:
   ```bash
   npm run new -- --id surah-asr --surah 103 --from 1 --to 3 --style andalusian-mosaic --puppet-style miniature-folio --format vertical
   ```
2. Direct your beats using `reels-safe` layout, explicit `visible: 0` on inactive actors, and Tafsir Al-Muyassar bubbles.
3. Run `npm run lint`, `npm run validate -- --strict-craft`, and `npm run stills -- --id surah-asr --beats`. Never commit `.mp3` audio binaries; keep only `data.json` and `direction.ts`.

## Pull Request Checklist

- `npm run lint` passes with 0 errors and 0 warnings.
- `npm run validate -- --skip-audio --strict-craft` passes with 0 errors and 0 craft findings.
- No `.mp3`, `.mp4`, `.mpeg`, or `.env` files are staged.
- Visual PRs include rendered verification stills (`npm run stills` or `npm run compare`).
