# GitHub Copilot Instructions

Follow `AGENTS.md` in the repository root for all code, documentation, and Remotion scene work in Islamic Motion Engine:
- Keep prophets faceless (`CelestialFaceLight`) and use verified Tafsir Al-Muyassar for narration/dialogue bubbles.
- Never use `Math.random()` inside render paths; use `mulberry32` from `src/scenes/random.ts`.
- Never use exclamation marks in comments, docs, or generated responses.
- Always validate (`npm run lint && npm run validate`) and inspect rendered stills (`npm run stills`) before rendering final MP4 output.
