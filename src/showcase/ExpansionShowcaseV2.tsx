import { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DEFAULT_WORLD, type PuppetPropKind, type WeatherConfig } from "../engine/story";
import {
  STYLES,
  VisualStyleProvider,
  useVisualStyle,
  type StyleId,
} from "../engine/styles";
import { HORIZON } from "../engine/theme";
import {
  AtmosphereBackdrop,
  CampfireGlow,
  CrescentHorizon,
  CypressTree,
  LightRigProvider,
  StoneColonade,
  VineTrellis,
  WeatherOverlay,
  WheatField,
  resolveLight,
} from "../scenes/kit";
import { type Mood } from "../scenes/palette";
import {
  BrassIncenseCenser,
  CarvedWellPulley,
  CrescentCompassDial,
  HarborBeaconBrazier,
  MihrabStoneNiche,
  PalmDateHarvestBasket,
  ScrollShelfBay,
  SevenEarWheatSheaf,
  StoneMilestones,
  WoodenArkProw,
} from "../scenes/props/expansionPropsV2";
import { Puppet } from "../scenes/puppet";
import { type PuppetPose } from "../scenes/puppets/poses";
import { WARDROBE_DEFAULTS, type WardrobePreset } from "../scenes/puppets/wardrobes";
import { sceneSetFor, type SceneSetProps } from "../scenes/sets";
import { SceneSetComponent } from "../scenes/sets/types";

type FrameSpecV2 = {
  title: string;
  subtitle: string;
  badge: string;
  setKind: string;
  styleId: StyleId;
  mood: Mood;
  backdrop: "outdoor" | "indoor";
  biome: "desert" | "oasis" | "court" | "night-city" | "cave" | "sea" | "cosmic" | "mountain";
  weather?: WeatherConfig;
  wardrobes?: { wardrobe: WardrobePreset; x: number; y: number; scale: number; flip?: boolean; pose?: PuppetPose; prop?: PuppetPropKind }[];
  props?: { kind: string; x: number; y: number; scale: number; flip?: boolean }[];
};

const FRAME_SPECS_V2: FrameSpecV2[] = [
  {
    title: "Masjid Mihrab Dawn Set",
    subtitle: "masjid-mihrab-dawn | Qibla prayer hall, horseshoe mihrab, sun-motes & MihrabStoneNiche",
    badge: "SET 01 / 10",
    setKind: "masjid-mihrab-dawn",
    styleId: "ottoman-iznik",
    mood: "dawn",
    backdrop: "indoor",
    biome: "court",
    weather: { kind: "sun-motes", intensity: 0.72 },
    wardrobes: [{ wardrobe: "ottoman", x: 640, y: 895, scale: 0.76, flip: true, pose: "reading", prop: "mushaf" }],
    props: [{ kind: "brassIncenseCenser", x: 375, y: 902, scale: 0.9 }],
  },
  {
    title: "Kaaba Valley Dawn Set",
    subtitle: "kaaba-valley-dawn | Valley of Bakkah colonnade, pilgrimage stillness & Dawn sky",
    badge: "SET 02 / 10",
    setKind: "kaaba-valley-dawn",
    styleId: "saharan-gold",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "desert",
    wardrobes: [
      { wardrobe: "maghrebi", x: 390, y: 896, scale: 0.76, pose: "gratitude" },
      { wardrobe: "hijazi", x: 690, y: 898, scale: 0.74, flip: true, pose: "pray" },
    ],
  },
  {
    title: "Sinai Sacred Valley Set",
    subtitle: "sinai-sacred-valley | Starlit Valley of Tuwa & Sacred Fire with stoneMilestones",
    badge: "SET 03 / 10",
    setKind: "sinai-sacred-valley",
    styleId: "mamluk-brass",
    mood: "night",
    backdrop: "outdoor",
    biome: "mountain",
    weather: { kind: "fireflies", intensity: 0.75 },
    wardrobes: [{ wardrobe: "ascetic", x: 430, y: 892, scale: 0.76, pose: "listening", prop: "crook" }],
    props: [{ kind: "stoneMilestones", x: 255, y: 904, scale: 0.95 }],
  },
  {
    title: "Desert Oasis Palms Set",
    subtitle: "desert-oasis-palms | Lagoon, date palms & PalmDateHarvestBasket + CarvedWellPulley",
    badge: "SET 04 / 10",
    setKind: "desert-oasis-palms",
    styleId: "persian-lapis",
    mood: "gold",
    backdrop: "outdoor",
    biome: "oasis",
    wardrobes: [{ wardrobe: "khorasani", x: 540, y: 896, scale: 0.76, pose: "present", prop: "waterskin" }],
    props: [
      { kind: "palmDateHarvestBasket", x: 365, y: 902, scale: 1.05 },
      { kind: "carvedWellPulley", x: 745, y: 900, scale: 0.85, flip: true },
    ],
  },
  {
    title: "Ship Open Sea Storm Set",
    subtitle: "ship-open-sea-storm | Ocean swells, timber deck & rowing mariner + WoodenArkProw",
    badge: "SET 05 / 10",
    setKind: "ship-open-sea-storm",
    styleId: "oceanic-ink",
    mood: "storm",
    backdrop: "outdoor",
    biome: "sea",
    weather: { kind: "rain", intensity: 0.85 },
    wardrobes: [{ wardrobe: "mariner", x: 420, y: 890, scale: 0.78, pose: "rowing" }],
    props: [{ kind: "crescentCompassDial", x: 675, y: 896, scale: 1.0 }],
  },
  {
    title: "House of Wisdom Library Set",
    subtitle: "house-of-wisdom-library | Abbasid library arches, scroll bookcases & ScrollShelfBay",
    badge: "SET 06 / 10",
    setKind: "house-of-wisdom-library",
    styleId: "damascus-stone",
    mood: "dawn",
    backdrop: "indoor",
    biome: "court",
    weather: { kind: "sun-motes", intensity: 0.65 },
    wardrobes: [{ wardrobe: "mamluk", x: 455, y: 895, scale: 0.78, pose: "reading", prop: "mushaf" }],
    props: [{ kind: "scrollShelfBay", x: 685, y: 898, scale: 0.9 }],
  },
  {
    title: "Vineyard Two Gardens Set",
    subtitle: "vineyard-two-gardens | Surah Al-Kahf arbors, VineTrellis & fireflies twilight",
    badge: "SET 07 / 10",
    setKind: "vineyard-two-gardens",
    styleId: "andalusian-mosaic",
    mood: "gold",
    backdrop: "outdoor",
    biome: "oasis",
    weather: { kind: "fireflies", intensity: 0.7 },
    wardrobes: [
      { wardrobe: "andalusian", x: 410, y: 896, scale: 0.76, pose: "present", prop: "oliveBranch" },
      { wardrobe: "levantine", x: 670, y: 898, scale: 0.74, flip: true, pose: "listening" },
    ],
  },
  {
    title: "Harvest Wheat Field Set",
    subtitle: "harvest-wheat-field | Golden WheatField waves, sowing pose & SevenEarWheatSheaf",
    badge: "SET 08 / 10",
    setKind: "harvest-wheat-field",
    styleId: "parchment-storybook",
    mood: "gold",
    backdrop: "outdoor",
    biome: "oasis",
    wardrobes: [{ wardrobe: "sabaean", x: 445, y: 895, scale: 0.78, pose: "sowing" }],
    props: [{ kind: "sevenEarWheatSheaf", x: 670, y: 904, scale: 1.08 }],
  },
  {
    title: "Night Desert Camp Set",
    subtitle: "night-desert-camp | CrescentHorizon, CampfireGlow & traveler holdingLantern",
    badge: "SET 09 / 10",
    setKind: "night-desert-camp",
    styleId: "mamluk-brass",
    mood: "night",
    backdrop: "outdoor",
    biome: "desert",
    weather: { kind: "embers", intensity: 0.65 },
    wardrobes: [
      { wardrobe: "bedouin", x: 355, y: 896, scale: 0.76, pose: "holdingLantern", prop: "lantern" },
      { wardrobe: "khorasani", x: 725, y: 896, scale: 0.75, flip: true, pose: "listening" },
    ],
  },
  {
    title: "Ancient Harbor Quayside Set",
    subtitle: "ancient-harbor-quayside | Stone lighthouse, harbor quay & HarborBeaconBrazier + WoodenArkProw",
    badge: "SET 10 / 10",
    setKind: "ancient-harbor-quayside",
    styleId: "persian-lapis",
    mood: "gold",
    backdrop: "outdoor",
    biome: "sea",
    wardrobes: [{ wardrobe: "mariner", x: 430, y: 894, scale: 0.76, pose: "gratitude" }],
    props: [
      { kind: "harborBeaconBrazier", x: 265, y: 898, scale: 0.92 },
      { kind: "woodenArkProw", x: 595, y: 742, scale: 0.72, flip: true },
    ],
  },
  {
    title: "10 New Animated Props (Wave 2)",
    subtitle: "sevenEarWheatSheaf | mihrabStoneNiche | woodenArkProw | carvedWellPulley | stoneMilestones | brassIncenseCenser | palmDateHarvestBasket | scrollShelfBay | harborBeaconBrazier | crescentCompassDial",
    badge: "PROPS GALLERY V2",
    setKind: "courtyard",
    styleId: "persian-lapis",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "court",
  },
  {
    title: "4 Era Wardrobes & 5 Held Props",
    subtitle: "mamluk (mushaf) | ottoman (lantern) | maghrebi (waterskin) | khorasani (crook / oliveBranch)",
    badge: "WARDROBES & HELD PROPS",
    setKind: "madinah-courtyard",
    styleId: "damascus-stone",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "court",
  },
  {
    title: "6 New Puppet Poses",
    subtitle: "reading | sowing | rowing | listening | gratitude | holdingLantern",
    badge: "POSES GALLERY",
    setKind: "harvest-wheat-field",
    styleId: "parchment-storybook",
    mood: "gold",
    backdrop: "outdoor",
    biome: "oasis",
  },
  {
    title: "6 New Kit Primitives",
    subtitle: "CypressTree | WheatField | VineTrellis | CrescentHorizon | StoneColonade | CampfireGlow",
    badge: "KIT PRIMITIVES V2",
    setKind: "night-desert-camp",
    styleId: "saharan-gold",
    mood: "dusk",
    backdrop: "outdoor",
    biome: "desert",
  },
  {
    title: "3 New Weather Modes",
    subtitle: "snow | fireflies | sun-motes — deterministic WeatherOverlay triptych",
    badge: "WEATHER MODES V2",
    setKind: "desert-oasis-palms",
    styleId: "oceanic-ink",
    mood: "night",
    backdrop: "outdoor",
    biome: "oasis",
  },
  {
    title: "3 New Visual Styles (Total 14)",
    subtitle: "mamluk-brass | persian-lapis | damascus-stone",
    badge: "STYLE PRESETS V2",
    setKind: "masjid-mihrab-dawn",
    styleId: "mamluk-brass",
    mood: "gold",
    backdrop: "indoor",
    biome: "court",
  },
];

const renderV2Prop = (
  kind: string,
  pal: SceneSetProps["pal"],
  x: number,
  y: number,
  scale: number,
  flip: boolean,
  t: number,
) => {
  switch (kind) {
    case "sevenEarWheatSheaf":
      return <SevenEarWheatSheaf pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "mihrabStoneNiche":
      return <MihrabStoneNiche pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "woodenArkProw":
      return <WoodenArkProw pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "carvedWellPulley":
      return <CarvedWellPulley pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "stoneMilestones":
      return <StoneMilestones pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "brassIncenseCenser":
      return <BrassIncenseCenser pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "palmDateHarvestBasket":
      return <PalmDateHarvestBasket pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "scrollShelfBay":
      return <ScrollShelfBay pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "harborBeaconBrazier":
      return <HarborBeaconBrazier pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "crescentCompassDial":
      return <CrescentCompassDial pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    default:
      return null;
  }
};

const ShowcaseV2Inner: React.FC<{ spec: FrameSpecV2; frameIdx: number }> = ({
  spec,
  frameIdx,
}) => {
  const uid = useId().replace(/:/g, "");
  const style = useVisualStyle();
  const pal = style.palettes[spec.mood];
  const world = {
    ...DEFAULT_WORLD,
    mood: spec.mood,
    glow: 0.72,
    stars: spec.mood === "night" ? 0.85 : 0.25,
    wind: 0.34,
  };
  const light = resolveLight({
    scene: spec.setKind,
    backdrop: spec.backdrop,
    mood: spec.mood,
    world,
    style,
    pal,
  });
  const now = (frameIdx + 1) * 0.7;
  const layer = () => "";
  const SceneSet = sceneSetFor(spec.setKind) as SceneSetComponent;
  const base = 900;
  const horizon = HORIZON;

  const isPropsGallery = frameIdx === 10;
  const isWardrobeGallery = frameIdx === 11;
  const isPosesGallery = frameIdx === 12;
  const isPrimitivesGallery = frameIdx === 13;
  const isWeatherTriptych = frameIdx === 14;
  const isStylesTriptych = frameIdx === 15;

  return (
    <LightRigProvider value={light}>
      <AbsoluteFill style={{ background: style.chrome.cardBackground(pal), fontFamily: style.fonts.ui }}>
        <div
          style={{
            position: "relative",
            width: 1080,
            height: 1116,
            overflow: "hidden",
            filter: style.stageGrade.cssFilter,
          }}
        >
          {isStylesTriptych ? (
            <div style={{ display: "flex", width: "100%", height: "100%" }}>
              {(["mamluk-brass", "persian-lapis", "damascus-stone"] as StyleId[]).map((sid, sIdx) => {
                const st = STYLES[sid];
                const spal = st.palettes[sIdx === 0 ? "dusk" : "dawn"];
                const sl = resolveLight({
                  scene: "masjid-mihrab-dawn",
                  backdrop: "indoor",
                  mood: sIdx === 0 ? "dusk" : "dawn",
                  world,
                  style: st,
                  pal: spal,
                });
                const SetComp = sceneSetFor("masjid-mihrab-dawn") as SceneSetComponent;
                return (
                  <div
                    key={sid}
                    style={{
                      flex: 1,
                      height: "100%",
                      position: "relative",
                      borderRight: sIdx < 2 ? `2px solid ${pal.ink}` : "none",
                      overflow: "hidden",
                    }}
                  >
                    <VisualStyleProvider styleId={sid}>
                      <LightRigProvider value={sl}>
                        <svg width="100%" height="100%" viewBox="220 120 640 940" preserveAspectRatio="xMidYMid slice">
                          <SetComp pal={spal} world={world} now={now} uid={`${uid}-v2s${sIdx}`} base={base} horizon={horizon} layer={layer} pass="bg" />
                          <Puppet
                            pal={spal}
                            x={540}
                            y={895}
                            scale={0.82}
                            wardrobe={sIdx === 0 ? "mamluk" : sIdx === 1 ? "khorasani" : "ottoman"}
                            pose="reading"
                            prevPose="reading"
                            prop="mushaf"
                            blend={1}
                            visible={1}
                            t={now}
                          />
                        </svg>
                      </LightRigProvider>
                    </VisualStyleProvider>
                    <div
                      style={{
                        position: "absolute",
                        bottom: 24,
                        left: 14,
                        right: 14,
                        padding: "10px 12px",
                        borderRadius: 10,
                        background: st.chrome.cardBackground(spal),
                        border: `2px solid ${st.chrome.cardBorderColor(spal)}`,
                        color: st.chrome.cardTextColor(spal),
                        textAlign: "center",
                        fontSize: 22,
                        fontWeight: 700,
                      }}
                    >
                      {st.label}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : isWeatherTriptych ? (
            <div style={{ display: "flex", width: "100%", height: "100%" }}>
              {(
                [
                  { label: "Snow", kind: "snow" as const, sid: "oceanic-ink" as StyleId, mood: "night" as Mood },
                  { label: "Fireflies", kind: "fireflies" as const, sid: "mamluk-brass" as StyleId, mood: "night" as Mood },
                  { label: "Sun Motes", kind: "sun-motes" as const, sid: "saharan-gold" as StyleId, mood: "gold" as Mood },
                ]
              ).map((wx, wIdx) => {
                const st = STYLES[wx.sid];
                const wpal = st.palettes[wx.mood];
                const wl = resolveLight({ scene: "desert-oasis-palms", backdrop: "outdoor", mood: wx.mood, world, style: st, pal: wpal });
                const SetComp = sceneSetFor("desert-oasis-palms") as SceneSetComponent;
                return (
                  <div
                    key={wx.kind}
                    style={{
                      flex: 1,
                      height: "100%",
                      position: "relative",
                      borderRight: wIdx < 2 ? `2px solid ${pal.ink}` : "none",
                      overflow: "hidden",
                    }}
                  >
                    <VisualStyleProvider styleId={wx.sid}>
                      <LightRigProvider value={wl}>
                        <svg width="100%" height="100%" viewBox="220 120 640 940" preserveAspectRatio="xMidYMid slice">
                          <SetComp pal={wpal} world={world} now={now} uid={`${uid}-wx${wIdx}`} base={base} horizon={horizon} layer={layer} pass="bg" />
                          <WeatherOverlay weather={{ kind: wx.kind, intensity: 0.95 }} pal={wpal} now={now} uid={`${uid}-w${wIdx}`} base={base} />
                        </svg>
                      </LightRigProvider>
                    </VisualStyleProvider>
                    <div
                      style={{
                        position: "absolute",
                        bottom: 24,
                        left: 18,
                        right: 18,
                        padding: "10px 12px",
                        borderRadius: 10,
                        background: st.chrome.cardBackground(wpal),
                        border: `2px solid ${st.chrome.cardBorderColor(wpal)}`,
                        color: st.chrome.cardTextColor(wpal),
                        textAlign: "center",
                        fontSize: 22,
                        fontWeight: 700,
                      }}
                    >
                      {wx.label}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <svg width={1080} height={1116} viewBox="0 0 1080 1116">
              {!isPropsGallery && !isPrimitivesGallery && (
                <>
                  <SceneSet pal={pal} world={world} now={now} uid={uid} base={base} horizon={horizon} layer={layer} pass="bg" />
                  <AtmosphereBackdrop biome={spec.biome} pal={pal} world={world} now={now} uid={uid} layer={layer} />
                </>
              )}

              {isPropsGallery && (
                <>
                  <rect x="0" y="0" width="1080" height="555" fill={pal.paper} />
                  <rect x="0" y="555" width="1080" height="561" fill={pal.paperDeep} />
                  <line x1="50" y1="530" x2="1030" y2="530" stroke={pal.inkSoft} strokeWidth={2.5} opacity={0.4} />
                  <line x1="50" y1="998" x2="1030" y2="998" stroke={pal.inkSoft} strokeWidth={2.5} opacity={0.4} />
                  {[
                    { kind: "sevenEarWheatSheaf", label: "WheatSheaf", x: 118, y: 470, s: 0.9 },
                    { kind: "mihrabStoneNiche", label: "MihrabNiche", x: 328, y: 470, s: 0.82 },
                    { kind: "woodenArkProw", label: "ArkProw", x: 540, y: 445, s: 0.76 },
                    { kind: "carvedWellPulley", label: "WellPulley", x: 752, y: 470, s: 0.82 },
                    { kind: "stoneMilestones", label: "Milestones", x: 962, y: 470, s: 0.9 },
                    { kind: "brassIncenseCenser", label: "Censer", x: 118, y: 945, s: 0.9 },
                    { kind: "palmDateHarvestBasket", label: "DateBasket", x: 328, y: 945, s: 0.98 },
                    { kind: "scrollShelfBay", label: "ScrollBay", x: 540, y: 945, s: 0.82 },
                    { kind: "harborBeaconBrazier", label: "Beacon", x: 752, y: 945, s: 0.8 },
                    { kind: "crescentCompassDial", label: "Compass", x: 962, y: 945, s: 0.92 },
                  ].map((item) => (
                    <g key={item.kind}>
                      {renderV2Prop(item.kind, pal, item.x, item.y, item.s, false, now)}
                      <text x={item.x} y={item.y + 42} textAnchor="middle" fontSize={19} fontWeight={700} fill={pal.ink}>
                        {item.label}
                      </text>
                    </g>
                  ))}
                </>
              )}

              {isWardrobeGallery && (
                <>
                  {(
                    [
                      { w: "mamluk" as WardrobePreset, p: "mushaf" as PuppetPropKind, pose: "reading" as PuppetPose },
                      { w: "ottoman" as WardrobePreset, p: "lantern" as PuppetPropKind, pose: "holdingLantern" as PuppetPose },
                      { w: "maghrebi" as WardrobePreset, p: "waterskin" as PuppetPropKind, pose: "present" as PuppetPose },
                      { w: "khorasani" as WardrobePreset, p: "crook" as PuppetPropKind, pose: "stand" as PuppetPose },
                    ]
                  ).map((item, idx) => {
                    const px = 190 + idx * 232;
                    return (
                      <g key={item.w}>
                        <Puppet
                          pal={pal}
                          x={px}
                          y={885}
                          scale={0.78}
                          wardrobe={item.w}
                          pose={item.pose}
                          prevPose={item.pose}
                          prop={item.p}
                          blend={1}
                          flip={idx >= 2}
                          visible={1}
                          t={now + idx * 0.6}
                          frame={frameIdx * 10}
                        />
                        <text
                          x={px}
                          y={952}
                          textAnchor="middle"
                          fontSize={23}
                          fontWeight={700}
                          fill={pal.cream}
                          stroke={pal.ink}
                          strokeWidth={4}
                          paintOrder="stroke"
                        >
                          {WARDROBE_DEFAULTS[item.w].label}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}

              {isPosesGallery && (
                <>
                  {(
                    [
                      { pose: "reading" as PuppetPose, prop: "mushaf" as PuppetPropKind },
                      { pose: "sowing" as PuppetPose, prop: "none" as PuppetPropKind },
                      { pose: "rowing" as PuppetPose, prop: "none" as PuppetPropKind },
                      { pose: "listening" as PuppetPose, prop: "none" as PuppetPropKind },
                      { pose: "gratitude" as PuppetPose, prop: "oliveBranch" as PuppetPropKind },
                      { pose: "holdingLantern" as PuppetPose, prop: "lantern" as PuppetPropKind },
                    ]
                  ).map((item, idx) => {
                    const px = 130 + idx * 164;
                    return (
                      <g key={item.pose}>
                        <Puppet
                          pal={pal}
                          x={px}
                          y={885}
                          scale={0.68}
                          wardrobe={idx % 2 === 0 ? "andalusian" : "mamluk"}
                          pose={item.pose}
                          prevPose={item.pose}
                          prop={item.prop}
                          blend={1}
                          flip={idx >= 3}
                          visible={1}
                          t={now + idx * 0.5}
                          frame={frameIdx * 8}
                        />
                        <text
                          x={px}
                          y={945}
                          textAnchor="middle"
                          fontSize={19}
                          fontWeight={700}
                          fill={pal.ink}
                          stroke={pal.cream}
                          strokeWidth={4}
                          paintOrder="stroke"
                        >
                          {item.pose}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}

              {isPrimitivesGallery && (
                <>
                  <defs>
                    <linearGradient id={`prim-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={pal.skyTop} />
                      <stop offset="100%" stopColor={pal.skyBottom} />
                    </linearGradient>
                  </defs>
                  <rect x="0" y="0" width="1080" height="1116" fill={`url(#prim-sky-${uid})`} />
                  <rect x="0" y="740" width="1080" height="376" fill={pal.ground} />
                  <CrescentHorizon pal={pal} x={820} y={175} radius={44} t={now} />
                  <StoneColonade pal={pal} x={540} y={760} count={3} archWidth={170} archHeight={230} variant="pointed" />
                  <CypressTree pal={pal} x={145} y={880} scale={1.1} t={now} />
                  <VineTrellis pal={pal} x={860} y={890} width={250} height={210} t={now} />
                  <WheatField pal={pal} y={965} width={440} count={14} height={115} t={now} />
                  <CampfireGlow pal={pal} x={540} y={935} scale={1.15} t={now} />
                </>
              )}

              {spec.props?.map((p, pIdx) => (
                <g key={pIdx}>{renderV2Prop(p.kind, pal, p.x, p.y, p.scale, Boolean(p.flip), now)}</g>
              ))}

              {spec.wardrobes?.map((w, wIdx) => (
                <Puppet
                  key={wIdx}
                  pal={pal}
                  x={w.x}
                  y={w.y}
                  scale={w.scale}
                  wardrobe={w.wardrobe}
                  pose={w.pose ?? "stand"}
                  prevPose={w.pose ?? "stand"}
                  prop={w.prop ?? "none"}
                  blend={1}
                  flip={Boolean(w.flip)}
                  visible={1}
                  t={now + wIdx}
                  frame={frameIdx * 10}
                />
              ))}

              {!isPropsGallery && !isPrimitivesGallery && SceneSet.hasForeground && (
                <SceneSet pal={pal} world={world} now={now} uid={uid} base={base} horizon={horizon} layer={layer} pass="fg" />
              )}

              {spec.weather && <WeatherOverlay weather={spec.weather} pal={pal} now={now} uid={uid} base={base} />}
            </svg>
          )}
        </div>

        <div
          style={{
            height: 804,
            padding: "58px 72px",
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
                marginBottom: 24,
              }}
            >
              {spec.badge}
            </div>
            <div style={{ fontSize: 52, fontWeight: 700, lineHeight: 1.2, marginBottom: 22 }}>
              {spec.title}
            </div>
            <div style={{ fontSize: 26, lineHeight: 1.5, color: style.chrome.cardSubtextColor(pal) }}>
              {spec.subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: 26,
              borderTop: `1.5px solid ${style.chrome.cardBorderColor(pal)}`,
              fontSize: 22,
              color: style.chrome.cardSubtextColor(pal),
            }}
          >
            <span>Style: {style.label}</span>
            <span>Biome: {spec.biome}</span>
            <span>Islamic Motion Engine v2 (Wave 2)</span>
          </div>
        </div>
      </AbsoluteFill>
    </LightRigProvider>
  );
};

export const ExpansionShowcaseV2: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = ((frame % FRAME_SPECS_V2.length) + FRAME_SPECS_V2.length) % FRAME_SPECS_V2.length;
  const spec = FRAME_SPECS_V2[idx];

  return (
    <VisualStyleProvider styleId={spec.styleId}>
      <ShowcaseV2Inner spec={spec} frameIdx={idx} />
    </VisualStyleProvider>
  );
};
