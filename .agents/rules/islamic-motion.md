---
trigger: always_on
---

# Islamic Motion Engine - Always-On Core Rules

These rules apply in every session in this repository, regardless of whether the `islamic-video-pipeline` skill is explicitly invoked.

## 1. Communication & Approval Gates
* **Zero Exclamation Marks**: Never use exclamation marks in any response, plan, documentation, markdown artifact, or code comment.
* **Clickable File Links**: Link all referenced files, assets, and artifacts using `file://` URI formatting with forward slashes.
* **Advance Plan for Major Changes**: Major structural changes, architectural expansions, and multi-file rewrites require an advance plan before execution.
* **Mandatory Approval Before Final Render**: Never run `remotion render`, `npm run social:export`, or `npm run cli -- render` without explicit user confirmation after `npm run lint`, `npm run validate`, and visual inspection of `npm run stills`. When approved, render ONLY the main MP4 (`npx remotion render <CompId> out/<CompId>.mp4 --codec=h264 --pixel-format=yuv420p`).

## 2. Theological & Quranic Integrity
* **Prophetic Reverence (Faceless)**: Prophets of Allah must never have drawn facial features (no eyes, nose, or mouth). Depict them as dignified silhouettes adorned with `CelestialFaceLight` (radiant Noor halos, luminous veils, or glowing heart light). Angels are depicted with multi-tiered feathered `AngelWings` and divine light. Uncertain figures default to the faceless Noor-silhouette treatment and are flagged to the user.
* **No 8-Pointed Star Ornaments**: Never use 8-pointed overlapping-square stars (octagrams / Rub El Hizb / corner star rosettes) in any UI card, corner motif, frame, or scene.
* **Verified Tafseer & Era Authenticity**: Every visual beat must be grounded in verified Tafseer (Al-Muyassar, Ibn Kathir, Al-Tabari). Architecture, clothing, ornament, and flora must match the exact era and geography (never place Islamic-era geometric ornament in pre-Islamic settings).
* **Divine vs. Character/Narrator Bubbles**:
  * Reserve `tone: "divine"` and verbatim Quranic text strictly for direct first-person speech or commands of Allah (for example `قُلْنَا`, `قَالَ اللَّهُ`).
  * Human, prophetic, and narrator bubbles must display clear, faithful Arabic Tafsir Al-Muyassar meaning (full meaningful sentences, max 2 lines, split across consecutive synced bubbles for long verses). Use `speaker: "narrator"` when text is narration rather than spoken by an on-screen character.

## 3. Audio, Live Words, Whole Verse & Tafsir Timing Sync
* **Unified Timing Lockstep**: The audio voice, live highlighted words, whole-verse scripture card, and Tafsir/dialogue bubbles must synchronize their timing with each other.
* **Single Source of Truth**: Prioritize user-supplied local audio transcoded to `public/audio/<id>.mp3` over API fallback. Derive live word highlights, whole-verse display windows, and every `BubbleCue` (`fromPos`/`toPos` or beat-relative timing) from the exact same millisecond word-segment timeline of the active audio so voice, live words, whole verse, and Tafsir never drift, lag, or cut off early.

## 4. Engineering & Visual Non-Negotiables
* **Deterministic & State-Driven**: Never use `Math.random()` in render paths; use seeded randomness (`mulberry32`). Drive continuous visual effects via normalized `0..1` world state, not hardcoded timestamps.
* **Multi-Plane 2.5D Craft**: Every scene requires 5+ parallax planes including `pass="fg"`, bespoke ground planes, `layout: "reels-safe"`, no 1D flat lineups, explicit `visible: 0` on all inactive actors, and every beat must pass the Mute Test with a clear Setup -> Action -> Result micro-arc.
* **Selectable Visual Styles**: Support `style` in `StoryDirection` and `--style` CLI overrides across all 5 built-in presets (`parchment-storybook`, `illuminated-manuscript`, `celestial-nocturne`, `archival-woodblock`, `desert-fresco`).
* **Strict Self-Critical Still Review**: Never rubber-stamp rendered stills. Inspect every still critically for flat or bare sky/background areas, boxy architecture, off-screen `pass="fg"` framing, unclear actor poses/silhouettes, weak lighting contrast, or any mismatch with the Stage 2 blueprint, and iterate until every frame is richly detailed before asking for final render approval.
