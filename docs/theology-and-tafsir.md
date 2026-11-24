# Theology, Prophetic Reverence & Tafsir Guidelines

Every story produced with Islamic Motion Engine must maintain strict Islamic reverence and textual fidelity.

## 1. Prophetic & Angelic Representation

- **Faceless Prophets**: Never draw facial features (eyes, eyebrows, nose, mouth, or expressions) on any Prophet of Allah.
- **Noor Radiance**: Set `faceLight: true` (and `fullBodyLight: true` when appropriate) on prophetic actors so `Puppet` renders `CelestialFaceLight`.
- **Angels**: Set `wings: true` (and `isJibreel: true` when depicting Jibreel) so `Puppet` renders multi-tiered feathered `AngelWings` with luminous reverence.
- **Uncertain Historical Figures**: If scholarly sources differ on whether a figure is a prophet (e.g., Luqman or Al-Khidr), default to the faceless `faceLight: true` Noor-silhouette treatment and confirm with the user.

## 2. Authentic Tafsir & Dialogue Rules

- **Verified Sources**: Ground every visual scene, beat action, and bubble in Tafsir Al-Muyassar, Tafsir Ibn Kathir, or Tafsir Al-Tabari. Never invent unverified miracles or apocryphal details.
- **Divine Speech (`tone: "divine"`)**: Reserve `tone: "divine"` strictly for direct first-person speech or commands of Allah in the Quran (such as `قُلْنَا` or `قَالَ اللَّهُ`), displaying verbatim Quranic words.
- **Narration & Character Bubbles**: Use clear, faithful Arabic Tafsir Al-Muyassar meaning for narrator (`speaker: "narrator"`) and character (`speaker: "character"`) bubbles, keeping each bubble concise (max 2 lines) and split across consecutive word-synced cues for long verses.

## 3. Historical & Geographical Era Accuracy

- Match architecture, garments, headgear, lighting fixtures, and vegetation to the exact historical period and region of the story.
- Never place Islamic-era geometric stars, minarets, or Ottoman/Mamluk arches inside pre-Islamic narratives (such as Ibrahim, Musa, Yusuf, Nuh, or Sulaiman).

## 4. Copyright-Safe Recitations

- Never bundle commercial or Content-ID recitations (`safe: false`, such as reciter IDs `2`, `3`, `7`, `97`).
- Use user-owned local audio without background music or `safe: true` API reciters (default `6`, Mahmoud Khalil Al-Husary).
