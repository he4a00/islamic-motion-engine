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

## 4. Quranic Script & Uthmani Mushaf Typography

- **Default Scripture Face**: All Quranic verses, active-word displays, and `tone: "divine"` speech bubbles default to `style.fonts.scriptureFont` (`KFGQPC Uthmanic Script HAFS`, Version 0.18, `public/fonts/KFGQPC-Uthmanic-Script-HAFS.ttf`), while `Amiri Quran` remains selectable per style (`style.fonts.quran`). Non-Quranic Arabic dialogue and narration bubbles (`speaker: "character"` / `"narrator"`) use the UI face (`Cairo`) and Tafsir blocks use `Amiri`.
- **Quran.com Uthmani Comparison (`31:17`–`31:18`)**:
  - Compared against Quran.com's `text_uthmani` (`يَـٰبُنَىَّ أَقِمِ ٱلصَّلَوٰةَ وَأْمُرْ بِٱلْمَعْرُوفِ وَٱنْهَ عَنِ ٱلْمُنكَرِ وَٱصْبِرْ عَلَىٰ مَآ أَصَابَكَ ۖ إِنَّ ذَٰلِكَ مِنْ عَزْمِ ٱلْأُمُورِ`), every letterform, hamzat al-wasl (`ٱ`), dagger alif (`ٰ` in `ٱلصَّلَوٰةَ` and `ذَٰلِكَ`), maddah (`مَآ`), and small high waqf sign (`ۖ`, `ۚ`) renders faithfully in KFGQPC Uthmanic Script HAFS.
  - Observed difference vs. Quran.com's Mushaf page-glyph (QCF V2/V4) mode: Quran.com's page-glyph mode uses fixed per-page PUA fonts with line-justified kashida stretching and embedded ayah-number rosettes, whereas the engine renders standard Unicode Uthmanic text via KFGQPC Hafs v0.18 so individual words can be highlighted in lockstep with audio timings without PUA glyphs. In Hafs v0.18, small high waqf marks (`ۖ`) sit slightly taller above the ascender line and final descenders are tighter than in `Amiri Quran`, so `TextOverlay.tsx` reserves extra top clearance and `1.72` / `1.92` line heights on scripture blocks.

## 5. Copyright-Safe Recitations

- Never bundle commercial or Content-ID recitations (`safe: false`, such as reciter IDs `2`, `3`, `7`, `97`).
- Use user-owned local audio without background music or `safe: true` API reciters (default `6`, Mahmoud Khalil Al-Husary).
