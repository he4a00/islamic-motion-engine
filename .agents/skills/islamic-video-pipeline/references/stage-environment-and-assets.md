# Stage, Environment, Parallax & Visual Asset Standards

## 1. Living Stage & 2.5D Multi-Plane Depth
* **Bespoke Floor & Stage**: Every new scene must have a freshly designed, context-appropriate floor, ground plane, and architectural stage with readable perspective converging on a consistent vanishing point. Never recycle generic flat ground planes or generic mountain/hill templates across stories or modes.
* **Anti-1D Flat Lineup & Multi-Plane Parallax**: Never place characters/props along a single flat horizontal line. Establish 5+ parallax planes:
  * Sky plane (`layer(0.08–0.14)`): 3+ stop gradient, sun/moon glow, multi-puff painterly clouds, stars, Noor bands.
  * Far plane (`layer(0.14–0.25)`): Distant mountain massifs/skylines with atmospheric perspective and sun-lit rims.
  * Mid-far plane (`layer(0.35–0.55)`): Receding architecture, hills, trees, crowds, ships, camps.
  * Stage plane (`layer(0.75–1.0)`): Hero ground, main architecture, main props, characters.
  * Near plane (`layer(1.0–1.15)`): Close side framing elements.
  * Foreground framing plane (`layer(1.22–1.35)`, `pass="fg"`): High-contrast silhouettes, blurred grass, leaves, rocks, ropes, hanging lamps, smoke.
  * Atmosphere plane(s): Particles, haze, god rays, dust, light leaks spanning depths.
* **Depth Cues Checklist (Use 5+ per scene)**: Parallax speed difference, atmospheric perspective, scale diminution, overlap/occlusion, contact and cast shadows, vertical position toward horizon, texture density falloff, depth-of-field blur, multi-plane light shafts/haze.
* **Wide Panoramic Worlds**: Design wide virtual canvases (`x: -900..2000`, `y: -250..1350`) for genuine cinema camera moves.
* **Massive Scale & Purposeful Assets**: Depict armies/nations/flocks with receding perspective phalanxes and multi-depth legions, never 2–3 isolated figures. Every character, animal, and prop must tie directly to the Ayah at that timestamp. Vessels and monumental structures (e.g., Prophet Nuh's Ark) must be built at colossal, era-authentic scale with characters placed directly on deck.
* **Zero Geometric Shortcuts**: Never use crude pawns, boxes, flat L-shapes, or pointed-triangle cartoon flames. Always use articulated `<Puppet />`, `<JinnArtisanPuppet />`, Gen-2 organic creatures, sculpted multi-pass landscapes, and multi-layered organic fire/smoke/water.

## 2. Visual Comprehension & Beat Structure
* **The Mute Test**: Every beat must communicate its core Quranic meaning on mute without reading the Tafsir bubble, through action, props, lighting, and body language.
* **Mandatory Beat Micro-Arc**: Every 4–7s beat must have a mini-story arc: `Setup` (who/where) -> `Trigger/Action` (verse's core verb/command performed visibly) -> `Result/Reaction` (character/environment response).
* **Concrete Visual Examples & Metaphors**: Every verse must have a concrete, unmistakable real-world visual example or tangible visual parallel for abstract spiritual states (lantern lighting a dark path, rain reviving cracked earth, single grain sprouting seven ears).
* **Dynamic Scene Shifting**: Never lock a story to one static location. Shift `beat.scene` with motivated transitions whenever dialogue, speaker, location, or theme evolves.
* **Motion Density & Living Ecosystem**: Every parallax plane must contain independent motion at any frame, with 3+ distinct motion frequencies visible simultaneously (slow clouds/drift, medium breathing/sway/flames, fast sparks/wingbeats/feet). Obey directional physics propagation (wind hits left palms 8–12 frames before right tents), off-screen world continuity, and persistent world memory (shattered fragments, footprints, scorch marks, dropped props remain across consecutive beats).

## 3. Visual Asset Library & Surface Craft
* **Component Location & Format**: Independent, scalable SVG components under `src/scenes/props/`, targeting 9:16 vertical video (`1080 x 1920`) at 30 fps.
* **Asset Requirements**: Every asset ships with a seeded variation parameter, named sub-layers (`base`, `shade`, `highlight`, `detail`, optional `pass="fg"`), built-in idle animation and reaction states, interaction anchor points (`grip`, `sit`, `lean`, `climb`, `lift`, `door`, `hinge`), and depth-switched LOD. Reused assets must vary tint, scale, flip, seeded detail, and re-lighting.
* **Surface Detail Standards**: No flat fills on large areas. Build significant objects in 4+ passes: base multi-stop gradient, directional shadow, highlight/rim light, fine detail/texture (stone courses/cracks, mud-brick plaster, wood grain, sand ripples, rock strata, water reflections, foliage fronds, cloth folds, metal speculars, multi-layered organic fire/smoke), plus ambient occlusion at contact points.
* **Multi-Pass Environmental Assets**: Clouds, mountains, canyon walls, cliffs, hills, and rocks must have sculpted multi-pass detail (base shadow, lit body, rim highlight, internal organic puffs/strata/crevices). Single flat silhouette paths are forbidden.
* **Full-Frame Elemental Forces**: Torrential rain, erupting springs, and rising oceans must span the entire frame with dense multi-layered streaks, splash rings, and organic surges.
* **Architectural Cutaways**: Use sectional cutaway views with vertical camera movement when verses traverse vertical/hidden spaces (well, pit, prison, whale's belly, sea depths, cave, furnace interior, heavens).
* **Lighting, Color & Illustration Discipline**: Unified time-of-day light direction per scene, emotional color arc across the video, strongest contrast on the hero, cubic-bezier organic forms over primitives, variable stroke weights, silhouette clarity in pure black, era-appropriate ornament (never place Arabic calligraphy/verses on floors or under feet), and restrained bloom restricted to light sources and sacred light.
