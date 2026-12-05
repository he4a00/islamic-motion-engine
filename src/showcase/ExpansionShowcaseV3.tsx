import { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  DEFAULT_WORLD,
  type PuppetPropKind,
  type WeatherConfig,
} from "../engine/story";
import {
  VisualStyleProvider,
  useVisualStyle,
  type StyleId,
} from "../engine/styles";
import { tokenizeTajweed, type TajweedRule } from "../engine/tajweed";
import { HORIZON } from "../engine/theme";
import {
  CaravanHorizonRig,
  DivingWhaleRig,
  FlyingHoopoeRig,
  MarchingAntColumnRig,
  SoaringRavenRig,
  WalkingSheCamelRig,
} from "../scenes/creatures";
import {
  AtmosphereBackdrop,
  LightRigProvider,
  WeatherOverlay,
  resolveLight,
} from "../scenes/kit";
import { type Mood } from "../scenes/palette";
import { SevenEarWheatSheaf } from "../scenes/props/expansionPropsV2";
import { Puppet } from "../scenes/puppet";
import { type PuppetPose } from "../scenes/puppets/poses";
import { type WardrobePreset } from "../scenes/puppets/wardrobes";
import { sceneSetFor } from "../scenes/sets";
import { SceneSetComponent } from "../scenes/sets/types";

type CreatureSpec = {
  kind:
    | "flyingHoopoeRig"
    | "divingWhaleRig"
    | "walkingSheCamelRig"
    | "marchingAntColumnRig"
    | "soaringRavenRig"
    | "caravanHorizonRig";
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
};

type FrameSpecV3 = {
  title: string;
  subtitle: string;
  badge: string;
  setKind: string;
  styleId: StyleId;
  mood: Mood;
  backdrop: "outdoor" | "indoor";
  biome:
    | "desert"
    | "oasis"
    | "court"
    | "night-city"
    | "cave"
    | "sea"
    | "cosmic"
    | "mountain";
  garden?: number;
  spotlight?: { x: number; y: number; radius: number; strength: number };
  weather?: WeatherConfig;
  ribbon?: string;
  progress?: number;
  tajweedSample?: string;
  arabicOnlyLabel?: string;
  splitRightSet?: string;
  splitRightBiome?: FrameSpecV3["biome"];
  creatures?: CreatureSpec[];
  actors?: {
    wardrobe: WardrobePreset;
    archetype?: "default" | "child" | "elder";
    faceLight?: boolean;
    x: number;
    y: number;
    scale: number;
    flip?: boolean;
    turnScaleX?: number;
    pose?: PuppetPose;
    prop?: PuppetPropKind;
  }[];
  extraWheat?: boolean;
};

const TAJWEED_COLORS: Record<Exclude<TajweedRule, "none">, string> = {
  madd: "#C87D20",
  ghunnah: "#1E847F",
  qalqalah: "#2B6CB0",
};

const FRAME_SPECS_V3: FrameSpecV3[] = [
  {
    title: "Ashab Al-Kahf Sun Arc Set",
    subtitle:
      "ashab-kahf-sun-arc | Vaulted cave mouth, oblique VolumetricBeam arc, and Surah ribbon badge",
    badge: "WAVE 3 | SET 01 / 12",
    setKind: "ashab-kahf-sun-arc",
    styleId: "damascus-stone",
    mood: "dawn",
    backdrop: "indoor",
    biome: "cave",
    ribbon: "سُورَةُ الْكَهْفِ · آيَة ١٧",
    progress: 0.18,
    creatures: [{ kind: "soaringRavenRig", x: 540, y: 270, scale: 0.9 }],
    actors: [
      {
        wardrobe: "traveler",
        archetype: "default",
        x: 420,
        y: 900,
        scale: 0.74,
        pose: "pray",
      },
      {
        wardrobe: "hijazi",
        archetype: "default",
        x: 685,
        y: 882,
        scale: 0.7,
        flip: true,
        pose: "lookUp",
      },
    ],
  },
  {
    title: "Barren Earth Morph (Garden = 0)",
    subtitle:
      "barren-cracked-earth | Parched fissured clay at world.garden = 0 before rainfall revival",
    badge: "WAVE 3 | SET 02 / 12",
    setKind: "barren-cracked-earth",
    styleId: "desert-fresco",
    mood: "gold",
    backdrop: "outdoor",
    biome: "desert",
    garden: 0,
    creatures: [{ kind: "walkingSheCamelRig", x: 640, y: 892, scale: 0.88 }],
    actors: [
      {
        wardrobe: "bedouin",
        archetype: "elder",
        x: 340,
        y: 900,
        scale: 0.74,
        pose: "leanCane",
        prop: "staff",
      },
    ],
  },
  {
    title: "Revived Earth Morph (Garden = 1)",
    subtitle:
      "barren-cracked-earth | Live world.garden = 1 meadow blooms, rain-light, and Tajweed tokens",
    badge: "WAVE 3 | SET 03 / 12",
    setKind: "barren-cracked-earth",
    styleId: "parchment-storybook",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "oasis",
    garden: 1,
    weather: { kind: "noor-petals", intensity: 0.75 },
    tajweedSample: "وَأَنزَلَ مِنَ السَّمَاءِ مَاءً فَأَخْرَجَ بِهِ مِنَ الثَّمَرَاتِ",
    creatures: [{ kind: "flyingHoopoeRig", x: 690, y: 390, scale: 1.0 }],
    actors: [
      {
        wardrobe: "levantine",
        archetype: "default",
        x: 450,
        y: 892,
        scale: 0.74,
        pose: "gratitude",
      },
    ],
  },
  {
    title: "Al-Aqsa Jerusalem Dawn Set",
    subtitle:
      "al-aqsa-jerusalem-dawn | Gilded terrace horizon, colonnade bays, olive/cypress, CaravanHorizonRig",
    badge: "WAVE 3 | SET 04 / 12",
    setKind: "al-aqsa-jerusalem-dawn",
    styleId: "ottoman-iznik",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "court",
    ribbon: "سُورَةُ الْإِسْرَاءِ · آيَة ١",
    progress: 0.34,
    creatures: [{ kind: "caravanHorizonRig", x: 250, y: 695, scale: 0.9 }],
    actors: [
      {
        wardrobe: "scholar",
        archetype: "elder",
        x: 395,
        y: 892,
        scale: 0.74,
        pose: "point",
        prop: "staff",
      },
      {
        wardrobe: "hijazi",
        archetype: "child",
        x: 615,
        y: 912,
        scale: 0.68,
        flip: true,
        pose: "chest",
      },
    ],
  },
  {
    title: "Madyan Watering Well & Spotlight",
    subtitle:
      "madyan-watering-well | Pre-Islamic stone wellhead, oasis shade, radial vignette & elder-child scale",
    badge: "WAVE 3 | SET 05 / 12",
    setKind: "madyan-watering-well",
    styleId: "saharan-gold",
    mood: "gold",
    backdrop: "outdoor",
    biome: "oasis",
    spotlight: { x: 430, y: 760, radius: 340, strength: 0.56 },
    actors: [
      {
        wardrobe: "traveler",
        archetype: "default",
        faceLight: true,
        x: 420,
        y: 892,
        scale: 0.74,
        pose: "stand",
      },
      {
        wardrobe: "levantine",
        archetype: "elder",
        x: 745,
        y: 882,
        scale: 0.7,
        flip: true,
        pose: "leanCane",
        prop: "crook",
      },
    ],
  },
  {
    title: "Egypt Prison Beam & Arabic-Only",
    subtitle:
      "egypt-prison-beam | Pre-Islamic dressed limestone chamber, high barred beam & Arabic-only focus",
    badge: "WAVE 3 | SET 06 / 12",
    setKind: "egypt-prison-beam",
    styleId: "mamluk-brass",
    mood: "dusk",
    backdrop: "indoor",
    biome: "cave",
    weather: { kind: "sun-motes", intensity: 0.8 },
    arabicOnlyLabel: "إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ",
    actors: [
      {
        wardrobe: "ancient-egypt",
        archetype: "default",
        faceLight: true,
        x: 540,
        y: 895,
        scale: 0.75,
        pose: "pray",
      },
    ],
  },
  {
    title: "Yusuf Royal Granary Set",
    subtitle:
      "yusuf-egypt-granary | Beehive mudbrick silos, flat-lintel colonnade, SevenEarWheatSheaf & AntColumn",
    badge: "WAVE 3 | SET 07 / 12",
    setKind: "yusuf-egypt-granary",
    styleId: "illuminated-manuscript",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "court",
    extraWheat: true,
    creatures: [{ kind: "marchingAntColumnRig", x: 540, y: 970, scale: 1.05 }],
    actors: [
      {
        wardrobe: "royal",
        archetype: "default",
        faceLight: true,
        x: 540,
        y: 890,
        scale: 0.75,
        pose: "present",
      },
    ],
  },
  {
    title: "Yemen Ma'rib Dam Twin Gardens",
    subtitle:
      "yemen-marib-dam | Stepped Himyarite sluice dam feeding left & right irrigated vineyards + FlyingHoopoeRig",
    badge: "WAVE 3 | SET 08 / 12",
    setKind: "yemen-marib-dam",
    styleId: "persian-lapis",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "oasis",
    creatures: [{ kind: "flyingHoopoeRig", x: 420, y: 360, scale: 1.05 }],
    actors: [
      {
        wardrobe: "hijazi",
        archetype: "default",
        x: 700,
        y: 896,
        scale: 0.72,
        flip: true,
        pose: "lookUp",
      },
    ],
  },
  {
    title: "Split-Screen Comparison Beat",
    subtitle:
      "Stage splitScreen engine | Left arid trial (barren-cracked-earth) vs right blessing (yemen-marib-dam)",
    badge: "WAVE 3 | ENGINE 09 / 12",
    setKind: "barren-cracked-earth",
    splitRightSet: "yemen-marib-dam",
    splitRightBiome: "oasis",
    styleId: "andalusian-mosaic",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "desert",
    garden: 0,
    actors: [
      {
        wardrobe: "bedouin",
        archetype: "default",
        x: 310,
        y: 895,
        scale: 0.68,
        pose: "despair",
      },
      {
        wardrobe: "andalusian",
        archetype: "default",
        x: 790,
        y: 895,
        scale: 0.68,
        flip: true,
        pose: "gratitude",
      },
    ],
  },
  {
    title: "Diving Whale Rig & Ocean Spotlight",
    subtitle:
      "DivingWhaleRig | Animated deep-sea whale silhouette with spray & radial spotlight in oceanic-ink",
    badge: "WAVE 3 | CREATURE 10 / 12",
    setKind: "ocean",
    styleId: "oceanic-ink",
    mood: "night",
    backdrop: "outdoor",
    biome: "sea",
    spotlight: { x: 540, y: 690, radius: 410, strength: 0.62 },
    creatures: [{ kind: "divingWhaleRig", x: 540, y: 740, scale: 1.08 }],
  },
  {
    title: "Elder, Child & Creature Lineup",
    subtitle:
      "Child vs elder proportions, staff lean, 10-frame turnScaleX turn, and 6 animated creature rigs",
    badge: "WAVE 3 | RIGS 11 / 12",
    setKind: "olive-grove-hillside",
    styleId: "cinematic-dusk",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "oasis",
    creatures: [
      { kind: "soaringRavenRig", x: 240, y: 280, scale: 0.85 },
      { kind: "flyingHoopoeRig", x: 830, y: 290, scale: 0.92, flip: true },
      { kind: "walkingSheCamelRig", x: 785, y: 898, scale: 0.72, flip: true },
      { kind: "marchingAntColumnRig", x: 540, y: 978, scale: 1.0 },
    ],
    actors: [
      {
        wardrobe: "scholar",
        archetype: "elder",
        x: 310,
        y: 892,
        scale: 0.76,
        pose: "leanCane",
        prop: "staff",
      },
      {
        wardrobe: "hijazi",
        archetype: "child",
        x: 475,
        y: 912,
        scale: 0.68,
        flip: true,
        turnScaleX: 0.72,
        pose: "chest",
      },
    ],
  },
  {
    title: "Tajweed, Surah Ribbon & Ambience",
    subtitle:
      "6 FFmpeg halal nature loops, Tajweed color rules, Arabic-only card mode, captions & thumbnails",
    badge: "WAVE 3 | UI & CLI 12 / 12",
    setKind: "night-desert-camp",
    styleId: "celestial-nocturne",
    mood: "night",
    backdrop: "outdoor",
    biome: "desert",
    ribbon: "سُورَةُ لُقْمَانَ · آيَة ١٢",
    progress: 0.78,
    tajweedSample: "وَلَقَدْ آتَيْنَا لُقْمَانَ الْحِكْمَةَ أَنِ اشْكُرْ لِلَّهِ",
    arabicOnlyLabel: "فَاصْبِرْ إِنَّ وَعْدَ اللَّهِ حَقٌّ",
    weather: { kind: "fireflies", intensity: 0.82 },
    creatures: [{ kind: "caravanHorizonRig", x: 780, y: 640, scale: 0.86 }],
    actors: [
      {
        wardrobe: "scholar",
        archetype: "elder",
        x: 430,
        y: 896,
        scale: 0.74,
        pose: "holdScroll",
        prop: "scroll",
      },
    ],
  },
];

const renderCreature = (
  c: CreatureSpec,
  pal: ReturnType<typeof useVisualStyle>["palettes"][Mood],
  t: number,
  idx: number,
) => {
  const common = { pal, x: c.x, y: c.y, scale: c.scale ?? 1, flip: Boolean(c.flip), t };
  switch (c.kind) {
    case "flyingHoopoeRig":
      return <FlyingHoopoeRig key={idx} {...common} />;
    case "divingWhaleRig":
      return <DivingWhaleRig key={idx} {...common} />;
    case "walkingSheCamelRig":
      return <WalkingSheCamelRig key={idx} {...common} />;
    case "marchingAntColumnRig":
      return <MarchingAntColumnRig key={idx} {...common} />;
    case "soaringRavenRig":
      return <SoaringRavenRig key={idx} {...common} />;
    case "caravanHorizonRig":
      return <CaravanHorizonRig key={idx} {...common} />;
  }
};

const ShowcaseV3Inner: React.FC<{ spec: FrameSpecV3; frameIdx: number }> = ({
  spec,
  frameIdx,
}) => {
  const uid = useId().replace(/:/g, "");
  const style = useVisualStyle();
  const pal = style.palettes[spec.mood];
  const world = {
    ...DEFAULT_WORLD,
    mood: spec.mood,
    glow: 0.75,
    stars: spec.mood === "night" ? 0.88 : 0.22,
    wind: 0.35,
    garden: spec.garden ?? 0.35,
  };
  const light = resolveLight({
    scene: spec.setKind,
    backdrop: spec.backdrop,
    mood: spec.mood,
    world,
    style,
    pal,
  });
  const now = (frameIdx + 1) * 0.75;
  const layer = () => "";
  const SceneSet = sceneSetFor(spec.setKind) as SceneSetComponent;
  const RightSet = spec.splitRightSet
    ? (sceneSetFor(spec.splitRightSet) as SceneSetComponent)
    : null;
  const base = 900;
  const horizon = HORIZON;

  const tajweedTokens = spec.tajweedSample ? tokenizeTajweed(spec.tajweedSample) : null;

  return (
    <LightRigProvider value={light}>
      <AbsoluteFill
        style={{
          background: style.chrome.cardBackground(pal),
          fontFamily: style.fonts.ui,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 1080,
            height: 1116,
            overflow: "hidden",
            filter: style.stageGrade.cssFilter,
          }}
        >
          <svg width={1080} height={1116} viewBox="0 0 1080 1116">
            <defs>
              {RightSet && (
                <>
                  <clipPath id={`v3-split-l-${uid}`}>
                    <rect x="0" y="0" width="540" height="1116" />
                  </clipPath>
                  <clipPath id={`v3-split-r-${uid}`}>
                    <rect x="540" y="0" width="540" height="1116" />
                  </clipPath>
                </>
              )}
              {spec.spotlight && (
                <radialGradient id={`v3-spot-${uid}`} cx="50%" cy="50%" r="50%">
                  <stop offset="45%" stopColor="#050608" stopOpacity={0} />
                  <stop
                    offset="100%"
                    stopColor="#050608"
                    stopOpacity={spec.spotlight.strength}
                  />
                </radialGradient>
              )}
            </defs>

            {RightSet ? (
              <>
                <g clipPath={`url(#v3-split-l-${uid})`}>
                  <SceneSet
                    pal={pal}
                    world={world}
                    now={now}
                    uid={`${uid}-l`}
                    base={base}
                    horizon={horizon}
                    layer={layer}
                    pass="bg"
                  />
                  <AtmosphereBackdrop
                    biome={spec.biome}
                    pal={pal}
                    world={world}
                    now={now}
                    uid={`${uid}-al`}
                    layer={layer}
                  />
                </g>
                <g clipPath={`url(#v3-split-r-${uid})`}>
                  <RightSet
                    pal={pal}
                    world={{ ...world, garden: 1 }}
                    now={now}
                    uid={`${uid}-r`}
                    base={base}
                    horizon={horizon}
                    layer={layer}
                    pass="bg"
                  />
                  <AtmosphereBackdrop
                    biome={spec.splitRightBiome ?? "oasis"}
                    pal={pal}
                    world={{ ...world, garden: 1 }}
                    now={now}
                    uid={`${uid}-ar`}
                    layer={layer}
                  />
                </g>
                <line
                  x1={540}
                  y1={0}
                  x2={540}
                  y2={1116}
                  stroke={pal.sunGlow}
                  strokeWidth={5}
                  opacity={0.85}
                />
              </>
            ) : (
              <>
                <SceneSet
                  pal={pal}
                  world={world}
                  now={now}
                  uid={uid}
                  base={base}
                  horizon={horizon}
                  layer={layer}
                  pass="bg"
                />
                <AtmosphereBackdrop
                  biome={spec.biome}
                  pal={pal}
                  world={world}
                  now={now}
                  uid={`${uid}-atmo`}
                  layer={layer}
                />
              </>
            )}

            {spec.extraWheat && (
              <>
                <SevenEarWheatSheaf pal={pal} x={240} y={895} scale={0.95} t={now} />
                <SevenEarWheatSheaf pal={pal} x={840} y={895} scale={0.95} t={now} flip />
              </>
            )}

            {spec.creatures?.map((c, cIdx) => renderCreature(c, pal, now, cIdx))}

            {spec.actors?.map((w, aIdx) => (
              <Puppet
                key={aIdx}
                pal={pal}
                x={w.x}
                y={w.y}
                scale={w.scale}
                wardrobe={w.wardrobe}
                archetype={w.archetype}
                faceLight={Boolean(w.faceLight)}
                pose={w.pose ?? "stand"}
                prevPose={w.pose ?? "stand"}
                prop={w.prop ?? "none"}
                blend={1}
                flip={Boolean(w.flip)}
                turnScaleX={w.turnScaleX}
                visible={1}
                t={now + aIdx}
                frame={frameIdx * 10}
              />
            ))}

            {!RightSet && SceneSet.hasForeground && (
              <SceneSet
                pal={pal}
                world={world}
                now={now}
                uid={uid}
                base={base}
                horizon={horizon}
                layer={layer}
                pass="fg"
              />
            )}

            {spec.weather && (
              <WeatherOverlay
                weather={spec.weather}
                pal={pal}
                now={now}
                uid={uid}
                base={base}
              />
            )}

            {spec.spotlight && (
              <rect
                x="0"
                y="0"
                width="1080"
                height="1116"
                fill={`url(#v3-spot-${uid})`}
              />
            )}
          </svg>

          {spec.ribbon && (
            <div
              dir="rtl"
              style={{
                position: "absolute",
                top: 34,
                right: 40,
                padding: "10px 26px",
                borderRadius: 999,
                background: "rgba(18, 22, 30, 0.78)",
                border: `1.5px solid ${style.chrome.cardAccentColor(pal)}`,
                color: "#FFF9ED",
                fontFamily: style.fonts.scriptureFont,
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {spec.ribbon}
            </div>
          )}

          {typeof spec.progress === "number" && (
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: 8,
                background: "rgba(0,0,0,0.22)",
              }}
            >
              <div
                style={{
                  width: `${Math.round(spec.progress * 100)}%`,
                  height: "100%",
                  background: style.chrome.cardAccentColor(pal),
                }}
              />
            </div>
          )}
        </div>

        <div
          style={{
            height: 804,
            padding: "46px 72px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderTop: `4px solid ${style.chrome.cardBorderColor(pal)}`,
            color: style.chrome.cardTextColor(pal),
          }}
        >
          <div>
            <div
              style={{
                display: "inline-block",
                padding: "8px 18px",
                borderRadius: 999,
                border: `1.5px solid ${style.chrome.cardAccentColor(pal)}`,
                color: style.chrome.cardAccentColor(pal),
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "0.08em",
                marginBottom: 18,
              }}
            >
              {spec.badge}
            </div>
            <div style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.2, marginBottom: 16 }}>
              {spec.title}
            </div>
            <div style={{ fontSize: 24, lineHeight: 1.45, color: style.chrome.cardSubtextColor(pal) }}>
              {spec.subtitle}
            </div>

            {tajweedTokens && (
              <div
                dir="rtl"
                style={{
                  marginTop: 22,
                  padding: "16px 24px",
                  borderRadius: 14,
                  border: `1.5px solid ${style.chrome.cardBorderColor(pal)}`,
                  fontFamily: style.fonts.scriptureFont,
                  fontSize: 38,
                  lineHeight: 1.65,
                  textAlign: "right",
                }}
              >
                {tajweedTokens.map((tok, i) => (
                  <span
                    key={i}
                    style={{
                      color:
                        tok.rule === "none"
                          ? style.chrome.cardTextColor(pal)
                          : TAJWEED_COLORS[tok.rule],
                    }}
                  >
                    {tok.text}
                  </span>
                ))}
              </div>
            )}

            {spec.arabicOnlyLabel && (
              <div
                dir="rtl"
                style={{
                  marginTop: 18,
                  padding: "16px 24px",
                  borderRadius: 14,
                  border: `1.5px solid ${style.chrome.cardAccentColor(pal)}`,
                  fontFamily: style.fonts.scriptureFont,
                  fontSize: 40,
                  lineHeight: 1.6,
                  textAlign: "center",
                  color: style.chrome.cardTextColor(pal),
                }}
              >
                {spec.arabicOnlyLabel}
              </div>
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: 22,
              borderTop: `1.5px solid ${style.chrome.cardBorderColor(pal)}`,
              fontSize: 22,
              color: style.chrome.cardSubtextColor(pal),
            }}
          >
            <span>Style: {style.label}</span>
            <span>Biome: {spec.biome}</span>
            <span>Islamic Motion Engine v3 (Wave 3)</span>
          </div>
        </div>
      </AbsoluteFill>
    </LightRigProvider>
  );
};

export const ExpansionShowcaseV3: React.FC = () => {
  const frame = useCurrentFrame();
  const idx =
    ((frame % FRAME_SPECS_V3.length) + FRAME_SPECS_V3.length) %
    FRAME_SPECS_V3.length;
  const spec = FRAME_SPECS_V3[idx];

  return (
    <VisualStyleProvider styleId={spec.styleId}>
      <ShowcaseV3Inner spec={spec} frameIdx={idx} />
    </VisualStyleProvider>
  );
};
