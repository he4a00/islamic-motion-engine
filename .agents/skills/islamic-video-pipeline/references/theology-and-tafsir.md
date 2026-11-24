# Theology, Tafseer, Bubbles & Timing Sync Standards

## 1. Interpretation Principle
Every example in these references (a named scene, prop, verse, or transition) is an illustration of a principle, never the boundary of it. Extrapolate from the intent of the nearest rule and design at the same level of richness for every scene, story, biome, era, and character.

## 2. Theological & Quranic Integrity Standards

### Prophetic Reverence & Faceless Representation
* Prophets of Allah (such as Prophet Ibrahim, Prophet Muhammad, peace be upon them) must never be depicted with drawn facial features (no eyes, nose, or mouth).
* Prophets are represented through pure, dignified silhouettes adorned with `CelestialFaceLight` (radiant Noor halos, luminous veils of light, or serene glowing heart light).
* Angels (such as Jibreel) are represented with radiant multi-tiered feathered flight wings (`AngelWings`) and divine light.
* **Expressiveness Without a Face**: Faceless does not mean lifeless. A prophet's emotion is carried by posture, spine and shoulder carriage, hand gestures, head tilt, robe and sash motion, the pulse and color temperature of the Noor light, and the reactions of those around them. A faceless prophet must act at least as richly as any other character.
* **Uncertain Status Default**: When a figure's prophetic status or the scholarly position on depicting them is uncertain (for example Luqman, Dhul-Qarnayn, Al-Khidr, or the companions of a prophet), default to the faceless Noor-silhouette treatment and flag the decision to the user during the pre-plan interview.

### Stylized Representation for Other Figures
* Non-prophetic figures (believers, scholars, monarchs, priests, shepherds, commoners) are depicted with stylized 2D puppet features, expressive postures, beards, authentic period attire, and serene closed eyes during acts of worship (khushu').

### Authentic Tafseer Grounding
* Every visual beat, action, and staging must be grounded in verified Tafseer (such as Tafseer Al-Muyassar, Ibn Kathir, and Al-Tabari).
* Sparing the Big Idol (`إِلَّا كَبِيرًا لَّهُمْ` in 21:58) was Prophet Ibrahim's deliberate intellectual counter-challenge (`إقامة الحجة العقلية`). Idols stand intact initially, shatter at verse 58, and leave the Big Idol standing with the heavy iron axe hanging across its neck.
* The Babylonian fire (`بُنْيَانًا فَأَلْقُوهُ فِي الْجَحِيمِ` / `حَرِّقُوهُ`) is a gargantuan historical furnace requiring towering multi-tiered flame walls, cyclopean stone ramparts, and dark billowing smoke, not an ordinary campfire.
* The cool fire miracle (`قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا`) transforms the central sanctuary into a soothing oasis of emerald and jade light with floating petals while the outer perimeter continues to burn.
* **Embellishment Boundary**: Added richness (extra crowd members, background architecture, ambient creatures, weather, ornament) must never contradict, exaggerate beyond, or invent claims about what the Tafseer states. When a detail is not in the Tafseer, it must remain neutral, period-plausible, and non-doctrinal.
* **Era-Authentic Material Culture**: Architecture, ornament, clothing, tools, and flora must match the era and geography of the narrative (Mesopotamian ziggurat brick and cuneiform for Babylon, Egyptian stone and papyrus for Pharaoh's court, Arabian tents and date palms for Hijazi settings). Islamic geometric ornament (muqarnas, arabesque, girih, mashrabiya, zellige) belongs only to Islamic-era and Islamic-context scenes, never as generic decoration on ancient pre-Islamic settings.

## 3. Dialogue Speech Bubbles & Narrator Bubbles

### Verbatim Quranic Text for Divine Calls & Decrees
* Whenever a speech bubble represents direct first-person Divine speech, calls, or decrees from Allah (such as `قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ` or `يَا أَيُّهَا ٱلَّذِينَ ءَامَنُوا۟`), the bubble must NEVER display Tafseer paraphrase or substitute explanatory text. The exact Quranic Ayah text itself must ALWAYS be placed directly in the bubble.
* **Strict `tone: "divine"` Rule**: Never use `tone: "divine"` (`نِدَاءُ الْحَقِّ جَلَّ جَلَالُهُ`) for narration, third-person descriptions, or human/prophetic speech. Reserve `tone: "divine"` strictly for explicit direct first-person speech or command of Allah (e.g., `قُلْنَا`, `قَالَ اللَّهُ`). Use `"faith"`, `"calm"`, `"warning"`, `"rebuke"`, `"denial"`, `"boast"`, or `"sad"` for all other verses.

### Tafsir & Meaning for Character & Narrator Bubbles
* For spoken human/prophetic dialogue and Quranic narration, bubbles must display clear, faithful Arabic paraphrase drawn from Tafsir Al-Muyassar that tells the viewer what the verse means (who, what, why, consequence), not a near-copy of the verse wording.
* **Meaningful Full-Sentence Bubbles**: Speech and Tafsir bubbles must always contain clear, complete, meaningful Arabic sentences (never 1–2 word fragments), anchored close to the speaker. Keep each bubble to at most two lines; split long verses into consecutive bubbles synced to the recitation word timings.
* **Narrator Bubbles**: If a bubble's text is Quranic narration or description rather than words spoken by an on-screen character, set `speaker: "narrator"` on the `BubbleCue` so it renders centered near the top of the scene with no tail and does not trigger the actor's talking cadence. Use the default character bubble only when the verse quotes that character's speech.

### Bubble Styling, Motion & Placement
* **Open Extensibility**: Authors may introduce new bubble emotional tones, palettes, border treatments, gradients, typography, and tail geometries (`divine`, `faith`, `calm`, `rebuke`, `denial`, `boast`, `whisper`, `sorrow`, `triumph`, `cosmic`).
* **Emotional Tone Styling**:
  * `faith`: Radiant gold and emerald borders for sincere believers.
  * `calm`: Serene organic rounded borders in warm amber (`#b45309`) with tranquil typography.
  * `rebuke`: Bold amber and crimson borders with jagged edges.
  * `denial`: Cool slate and dark bronze.
  * `boast`: Fiery orange and crimson.
  * `divine`: Brilliant celestial azure and Noor gold.
* **Motion & Placement**: Enter with a short scale-and-fade (8–10 frames, slight overshoot), hold with a barely perceptible float, exit with a quicker fade. Tail points at the speaker's head/mouth and follows them across x, y, and depth scale. Never cover the speaker's face, hero prop, or listener's reaction. Stagger opposing speakers on opposite sides of the frame. Keep text legible on a phone screen even for distant speakers.

## 4. Audio Selection & Synchronization (Voice, Live Words, Whole Verse & Tafsir)
* **Local Workspace Audio Priority**: When the user specifies an audio file in the workspace (such as `audios/12.mpeg` or any file in `audios/`), prioritize and use that exact local audio file directly, transcoding it to `public/audio/<id>.mp3` and synchronizing word timestamps directly to that recording rather than substituting an online API recitation.
* **API Recitation Fallback**: When no local audio is provided, pull verses and safe recitations from authentic APIs (default `safe: true` reciter `6` Mahmoud Khalil Al-Husary) with millisecond-accurate verse timestamps and word-by-word segment mappings.
* **Audio, Live Words, Whole Verse & Tafsir Timing Sync**: The recitation audio voice, live highlighted words, whole-verse scripture card, and Tafsir/dialogue bubbles must all synchronize their timing with each other.
  * Every live word highlight, whole-verse display window, and `BubbleCue` (`pos` 1-indexed word anchor matching data API word segments, safe fallbacks in `src/engine/beats.ts`, and `endMs` exit timestamp) must derive from the same verified millisecond word-segment timeline of the active audio track so voice, live words, whole verse, and Tafsir advance and conclude in exact lockstep.
* **Recitation-Aware Motion**: Gestures, camera pushes, and transitions land on word boundaries and verse endings; pauses hold beats and ambient life; rising recitation drives faster cuts and stronger camera/world-state moves.
* **Caption Focus-Word Spacing**: The caption focus-word block must sit clearly below the torn paper edge so waqf marks (`ج`, `صلى`, `قلى`, `م`) never touch or overlap the tear.
