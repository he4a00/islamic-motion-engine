# Engine, Camera, Transitions, Authoring Blueprint & QA Checklist

## 1. Engine Architecture & Performance
* **Decoupled World State**: Drive all continuous visual changes (fire, flood, dawn, storm, crowd size, light bloom, smoke, wind, dust) via normalized `0..1` world variables eased by named curves, consumed across all layers—never hardcoded timestamps.
* **Deterministic Rendering Contract**: Remotion renders frames independently/in parallel. All procedural variation must derive from seeded values (`random(seed)` + frame), never `Math.random()` or wall-clock time.
* **Performance Budget**: Keep heavy SVG filters (`feTurbulence`, `feDisplacementMap`, large blurs) in bounded regions and reusable symbols. Instance repeated elements via `<defs>` / `<use>` or memoized components, and skip off-screen elements. Simplify cost (filter area, instancing, distant particle counts) before compromising artistic intent.

## 2. Camera & Composition System
* **Camera Vocabulary**: Push-in/pull-out, lateral track/dolly, crane up/down, tilt up/down, orbit/arc (`cam.roll`), whip pan, rack focus, dolly zoom (sparingly), handheld micro-drift, seismic shake (impact-driven), follow shot, over-the-shoulder/POV.
* **Subject-Reactive Camera**: Camera behaves like a living observer—dipping/rebounding on heavy impacts, leaning in during whispers/dua, whipping along gaze lines, pulling back for awe.
* **Foreground Occlusion & Perspective**: Pass behind `layer(1.30+)` foreground elements during dollies for true 3D depth; combine parallax translation with scale differentials, horizon shifts, and subtle distortion-free CSS 3D perspective tilts.
* **Shot Rhythm & Safe Framing**: Alternate shot sizes (wide establishing, medium action, tight macro close-up, reaction close-up, wide reveal). Keep hero action in upper/central 9:16 region, clear of the bottom scripture card (`layout: "reels-safe"`) and platform overlays. Maintain screen direction continuity; peak camera motion on emphasized words/events.

## 3. Transition Library & Rules
* **Transitions**: `noorIris`, `solarFlare`, `sandWipe`, `parallaxDive`, `crossfade`, `smokeWipe`, `emberDissolve`, `rippleDissolve`, `petalSweep`, `lightCurtain`, `cloudPass`, `fireWall`, `shatter`, `whipPan`, `matchCut`, `objectIris`, `fadeThroughBlack`, `doorReveal` (and more as motivated).
* **Transition Rules**:
  * **Motivated & Varied**: Transition must match story physics/mood. Never repeat the same transition more than twice in a row; use 3+ distinct transitions per video.
  * **Timing & Motion Overlap**: 12–24 frames at 30 fps, midpoint on a verse or word boundary. Both outgoing and incoming scenes keep moving during the transition. Carry continuity elements (motion, light, particles, color) across cuts.
  * **Hard Cuts**: Only for sudden shock/strikes/shattering, paired with camera shake and world-state change.

## 4. Scene Authoring Blueprint (Per Beat)
For every beat in a Stage 2 plan, specify:
1. **Verse anchor**: Ayah, word range, and supporting Tafseer source.
2. **Concrete visual example & Mute Test**: Tangible real-world visual/metaphor structured as `Setup -> Action -> Result/Reaction`.
3. **Scene & stage**: `beat.scene`, bespoke floor, time of day, light direction, palette, persistent world-memory traces.
4. **Layer stack**: Sky to `pass="fg"` planes, directional physics propagation, driving world variables.
5. **Cast & blocking**: Archetypes, start/end `x, y`, depth scale, poses/timing, speaking/listening cadence, gestures, gaze targets, prop grip anchors, reactions, and `visible: 0` on inactive actors.
6. **Bubbles & Timing Sync**: Speaker (`"narrator"` for non-character narration), tone (`"divine"` only for Allah's direct speech), verbatim Ayah vs. Tafsir Al-Muyassar meaning, `pos` 1-indexed word anchor, and `endMs` synced to the exact audio/live-words/whole-verse timeline.
7. **Camera**: Start/end `cam.x, cam.y, cam.zoom, cam.roll`, move type, subject-reactive triggers, foreground occlusion passes, easing, shake.
8. **Atmosphere & FX**: Particles, weather, lighting, ambient creatures with off-screen entry/exit.
9. **Transition**: In/out transition, motivation, continuity carrier.
10. **Theology check**: Faceless prophet rule, `tone: "divine"` rule, Tafseer grounding, era authenticity.

## 5. Quality Gates & Audit Checklist (Stage 3)
Before requesting approval to render, verify all items on `npm run lint`, `npm run validate`, and `npm run stills`:
* **Theology**: No facial features on prophets; `CelestialFaceLight` / `AngelWings` applied; `tone: "divine"` + verbatim Ayah only for Allah's speech; Tafsir Al-Muyassar meaning for character/narrator bubbles; verified Tafseer source per beat; era-authentic culture.
* **Storytelling**: Mute Test passes on every beat; `Setup -> Trigger/Action -> Result/Reaction` micro-arc; concrete visual metaphors for abstract verses.
* **Depth & Richness**: 5+ parallax planes including `pass="fg"`; 5+ depth cues; 4-pass sculpted surfaces (no flat fills); bespoke floor; directional physics, off-screen continuity, persistent world memory; clear hero contrast and black-silhouette readability.
* **Movement & Life**: Continuous `x, y, scale` movement with pose blending, anticipation, follow-through; zero linear/robotic life motion (`spring()` / asymmetric easing + 2–6 frame stagger); active speakers visibly speak and listeners react; no idle lineups; independent motion on every plane with 3+ frequencies; tiered, desynchronized crowds; `visible: 0` on all inactive actors.
* **Camera & Transitions**: Purposeful subject-reactive camera; alternating shot sizes; foreground occlusion passes; motivated/varied transitions; safe-zone framing clear of bottom scripture card and waqf marks clear of torn paper edge.
* **Engineering & Sync**: Seeded deterministic rendering; normalized `0..1` world state; audio voice, live words, whole verse, and Tafsir bubbles synchronized to the same millisecond word-segment timeline with `pos` + safe fallbacks + `endMs`; lint/validate pass with 0 errors/warnings; main MP4 only upon explicit user approval.
* **Self-Critical Visual Audit**: Never approve stills passively. Critique every rendered still for architectural/environmental richness (roof beams, plaster cracks, rim-lit ridges, layered clouds, visible `pass="fg"` framing), unmistakable pose readability on mute, and exact alignment with the Stage 2 creative blueprint; refine and re-render stills before requesting final video render approval.
