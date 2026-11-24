# Character, Puppet & Movement Standards (`Puppet.tsx`)

## 1. Character Archetypes & Articulation
* **Starting Archetypes**:
  * `default`: Base versatile nomadic or townsperson figure.
  * `shepherd`: Woven tunic, diagonal leather satchel strap, hip pouch, agal cord, wooden crook staff.
  * `monarch`: Imperial purple robe, gold-embroidered collar, jeweled 5-point crown, royal sceptre.
  * `elder`: Flowing outer abaya with golden edge piping, dignified silver beard, scroll.
  * `merchant`: Traveling turban wrap, satchel with ledger pouch, folded travel parchment.
  * `child`: Scaled to 0.78x proportions, short tunic, energetic posture.
* **Archetype Expansion**: New archetypes (soldier, priest, sorcerer, farmer, fisherman, builder, queen, noblewoman, servant, scribe, traveler, hunter, blacksmith, healer, etc.) are encouraged. Each must define a distinct black silhouette, signature garment layers, headwear, signature props with grip points, default idle personality, and gait signature.
* **Crowd Individuality**: Vary seeded parameters (height 0.92x–1.08x, build, era-appropriate dye palette, beard style, headwear fold, skin tone, posture habit) so no two figures are clones.
* **Articulation Model**: Every `<Puppet />` is a layered, jointed 2D rig, never a flat sprite. Minimum joints: root (pelvis), spine (2 segments), neck, head, and per side: shoulder, elbow, wrist, hand (thumb-vs-fingers separation), hip, knee, ankle, foot. Draw order supports turning (far-side limbs behind torso, near-side in front, swapping cleanly). Garments are separate lagging layers. Hands carry props through named grip anchors.

## 2. Seated Praying Pose (`sitPray` / `seatedPray`)
* **Default Direction**: Must face camera (`facing="camera"` / `"front"`).
* **Posture & Attire**: Symmetrical Tashahhud / Jalsah posture, horizontal thighs, folded shins, continuous white thobe lap drapery with contour creases. Forearms angled upward with cupped palms at chest level and soft golden Divine radiance pulsing between palms. Crisp white thobe with center placket buttons/collar, sleeveless golden ochre vest (`Sadriyah`) with side slits, dark trimmed beard, white prayer Kufi skullcap with teal base trim.
* **Multi-Directional Support**: `front`/`camera`, `threeQuarter`, `side`, `back` (via `facing`, `orientation`, `direction`, or pose aliases `sitPrayFront`, `sitPrayThreeQuarter`, `sitPraySide`, `sitPrayBack`).
* **Prayer Rug (`noRug`) & Prop Z-Order**: Pass `noRug={true}` when an external `<PrayerRug />` exists on stage. Accompanying prayer props (such as `<QuranStand />` / Rihal) must be positioned in front of the folded knees (higher Y, foreground Z-order via `pass="fg"` or foreground props).
* **Living Prayer Micro-Motion**: Breathing (0.25–0.35 Hz), barely perceptible sway, slow cupped-hand lift/lower cycles, gentle robe settle, out-of-phase palm radiance pulse. Closed eyes stay closed except rare narrative openings toward heaven.

## 3. Depth-Aware Placement & Scale
* **Perspective Scale**: Scale is a continuous function of `y` between horizon and foreground (`scale = lerp(0.55, 1.25, normalizedY)`). Never contradict ground perspective.
* **Draw Order & Shadows**: Lower `y` renders in front; overlaps sell depth. Screen-space walking speed scales with depth scale. Each character casts a depth-scaled contact shadow plus a directional cast shadow.

## 4. Locomotion, Pose Blending & Secondary Motion
* **Locomotion Library**: Walk, brisk walk, stride, run, limp, stumble, tiptoe, crawl, climb, descend, wade, ride (camel, horse). Feet must plant in sync with root movement (no foot skating). Pelvis bobs twice per walk cycle, shoulders counter-rotate, torso leans into acceleration/deceleration. Respect archetype gaits, terrain response (stairs, slopes, sand, water, mud, rock), carried loads, Bezier path-driven movement with banking, and contact FX (dust puffs, ripples, footprints).
* **Pose Blending & Secondary Motion**: Blend pose changes over 8–16 frames with easing, anticipation, fast core, overshoot, and settle. Sleeves, robe hem, sash, beard, turban tail, and props lag behind parent joints. Robes respond to wind, speed, and turns with layer stiffness. Breathing continues under every pose. Restrained squash/stretch (a few percent) only, never cartoonish.
* **Anti-Robotic Motion**: Never use linear interpolation for living beings, cloth, camera moves, or organic weather. Use `spring()` or asymmetric easing curves, and stagger simultaneous animations by 2–6 frames.

## 5. Idle Micro-Acting, Gestures & Interaction
* **Idle Micro-Acting**: Non-focus characters still live (breathing, weight shifts, head turns toward speaker, irregular blinks for non-prophetic figures, hand adjustments). Desynchronize crowd phases.
* **Gesture & Emotion Vocabulary**: Distinct body language for humility/reverence, pride/arrogance, fear/panic, grief, anger/confrontation, joy/relief, counsel/mercy, contemplation/wonder, supplication, and rejection/denial. For faceless prophets, craft open palms, calm gestures, and heavenward pointing with extra care.
* **Gaze, Head & Reactions**: Listeners turn toward speakers with a short delay. Use reaction shots when lines land. Crowd reaction waves propagate from near to far depth.
* **Prop & Character Interaction**: Real hand grip at defined anchors, staged handoffs/exchanges, physical dialogue (proximity, turning, embrace, pointing, shielding), multi-role group action, and reactive animals.
* **Choreography & Blocking**: Triangular/diagonal composition, continuity across beats (no teleporting), contrast pairing for opposing roles, tiered crowds (near unique, mid simplified seeded, far instanced silhouettes), believable entries/exits, and explicit `visible: 0` on all inactive actors in every beat/sub-beat.

## 6. Active Speaking, Cadence & Listening Mechanics
* **Zero Idle Lineups**: Every character on stage must visibly perform or react to the exact phrase being recited. Never stand characters in static poses while a verse describes an action or interaction.
* **Non-Prophetic Lip/Jaw Cadence**: Driven by word timestamps—stylized mouth shapes (closed, half-open, open) with jaw/beard movement and slight head nods on emphasized syllables.
* **Prophetic Speaking Cadence**: Spoken phrases drive rhythmic expansion and warmth pulse in `CelestialFaceLight`, paired with deliberate hand-beats and slight forward torso lean on key words.
* **Active Listening & Flow**: Listeners react in real time (leaning, nodding, flinching, glancing). Incoming speakers begin anticipation (inhale, weight shift, raising hand) 6–10 frames before their speech bubble appears.
