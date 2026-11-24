---
name: islamic-video-pipeline
description: >-
  End-to-end 4-stage workflow for producing, verifying, and rendering
  copyright-safe Islamic motion videos with selectable visual styles, with
  optional social publishing in extras/social. Use whenever the user proposes
  a Quranic verse, audio file, or story idea to produce.
---

# Islamic Motion Video Pipeline (End-to-End 4-Stage Workflow)

Follow these four stages strictly in order whenever producing a new Islamic motion video. Do not use exclamation marks anywhere in plans, metadata, or responses, and link referenced files cleanly.

## Stage 1: Copyright-Safe Intake & Verse Alignment

1. **Zero-Copyright Audio Rule & Local Priority**:
   - Never use commercial/Content-ID reciters (`safe: false`, such as reciter IDs `2`, `3`, `7`, `97`) without explicit user override.
   - If the user provides a local audio file (with no background music), prioritize it directly and transcode it to `public/audio/<id>.mp3`. Otherwise, use `safe: true` API reciters (default `6` Mahmoud Khalil Al-Husary).
   - All visuals are 100% original procedural SVG artwork + SIL OFL 1.1 fonts (`Amiri`, `Amiri Quran`, `Cairo`).
2. **Run Intake**:
   - By verses: `npm run prepare:story -- --surah <S> --from <A> --to <B> --id <slug> [--reciter 6]`
   - By local audio (unknown verses): `npm run prepare:story -- --audio <path> --id <slug> --detect-only` -> identify verses -> re-run with `--surah <S> --from <A> --to <B>`.
   - Inspect generated `data.json` under `src/stories/<slug>/data.json` to confirm vocalized Uthmani words (`text_uthmani`), Saheeh International English, Tafsir Al-Muyassar, and millisecond-accurate word-segment timestamps.
3. **Unified Timing Sync Contract**:
   - The audio voice, live highlighted words, whole-verse scripture card, and Tafsir/dialogue bubbles must all synchronize their timing with each other from this single verified word-segment timeline.

## Stage 2: Creative Interview, Style Choice & Blueprint (Pause for Approval)

**Mandatory Pre-Plan Reading**: Before interviewing or drafting the plan, read:
- `references/theology-and-tafsir.md` (or `docs/theology-and-tafsir.md`)
- `references/stage-environment-and-assets.md`
- `references/camera-transitions-and-qa.md`
- `docs/styles.md`

1. **Mandatory Pre-Plan Creative Interview (Ask Before Drafting)**:
   - Ask the user focused creative questions about:
     - **Visual Style Preset**: Which of the 5 built-in styles (`parchment-storybook`, `illuminated-manuscript`, `celestial-nocturne`, `archival-woodblock`, `desert-fresco`) fits best.
     - **Aliveness & Special Perspectives**: Subterranean/architectural cutaways, vertical cranes, flashback contrasts, close-ups on hands/props, and character micro-acting.
     - **Camera Pacing & Rhythm**: Fast 4-7s cinematic cuts with close-ups vs. long continuous glides.
     - **Lighting & Color Mood**: Time of day per scene, chiaroscuro, high-contrast night/day shifts, or soft painterly light.
     - **Signature Assets & Theological Decisions**: Specific props/animals/transitions to highlight, crowd scale, and any figures whose prophetic status needs confirmation.
2. **Present the Shot-by-Shot Blueprint** (following `references/camera-transitions-and-qa.md`):
   - First 2-second visual retention hook (`cam` push-in + hero asset).
   - Beat-by-beat `scene`, `style`, bespoke floor, 5+ 2.5D parallax planes (`pass="fg"`), Mute Test + `Setup -> Action -> Result` micro-arc, motivated transitions, faceless Noor-silhouette prophets, `tone: "divine"` verbatim Ayah vs. Tafsir Al-Muyassar bubbles (`speaker: "narrator"` for narration, synced `fromPos`/`toPos` or beat-relative timing), and `layout: "reels-safe"`.
3. **Wait for explicit user confirmation before building Stage 3.**

## Stage 3: Build, Strict Still Review & Confirmed Render

**Mandatory Pre-Build Reading**: Read `references/puppet-and-motion.md` before authoring scene/puppet code.

1. Implement bespoke sets/props (if needed) and `src/stories/<slug>/direction.ts` (`style`, `layout: "reels-safe"`, explicit `visible: 0` on all inactive actors per beat, deterministic `mulberry32` + normalized `0..1` world state, audio/live-words/whole-verse/Tafsir timing lockstep), and register in `src/stories/index.ts`.
2. Run mandatory gates:
   - `npm run lint` (0 errors)
   - `npm run validate -- --id <slug>` (0 errors)
3. Render verification stills in one bundle via `npm run stills -- --id <slug> --beats [--style <styleId>]` and inspect every still critically against `references/camera-transitions-and-qa.md`:
   - Never rubber-stamp stills: critique bare backgrounds, boxy architecture, off-screen `pass="fg"` framing, unclear poses, weak contrast, or style mismatches, and iterate until every still is crisp.
   - Present the audited stills to the user and **wait for explicit user confirmation before rendering the final video**.
4. **Mandatory User Gate — Render Final MP4 Only After Approval**:
   - Do not execute `remotion render` until the user explicitly approves the stills and requests the final MP4.
   - When approved, render via `npm run cli -- render --id <slug> [--style <styleId>] --yes` (or `npx remotion render src/index.ts <CompId> out/<CompId>.mp4 --codec=h264 --pixel-format=yuv420p`).

## Stage 4: Optional Social Publishing (`extras/social/`)

Only if the user explicitly asks to publish to YouTube Shorts, Instagram Reels, or TikTok:
1. Run `npm run social:export -- --id <CompId>` and `npm run social:publish -- --id <CompId> --dry-run`.
2. Upload in `--mode draft` first, then track performance via `npm run social:growth -- --summary`.
