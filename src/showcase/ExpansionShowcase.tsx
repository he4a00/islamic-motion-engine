import { useId } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DEFAULT_WORLD, type FramingKind, type WeatherConfig } from "../engine/story";
import {
  STYLES,
  VisualStyleProvider,
  useVisualStyle,
  type StyleId,
} from "../engine/styles";
import { HORIZON } from "../engine/theme";
import {
  AtmosphereBackdrop,
  CrowdBand,
  LightRigProvider,
  WeatherOverlay,
  resolveLight,
} from "../scenes/kit";
import { type Mood } from "../scenes/palette";
import {
  BrassAstrolabe,
  BrassOilLampStand,
  CaravanCamelRig,
  LateenDhow,
  MizanBeamScale,
  QuillScrollDesk,
  ReedRiverCradle,
  SandHourglass,
} from "../scenes/props/expansionProps";
import { Puppet } from "../scenes/puppet";
import { WARDROBE_DEFAULTS, type WardrobePreset } from "../scenes/puppets/wardrobes";
import { sceneSetFor, type SceneSetProps } from "../scenes/sets";
import { SceneSetComponent } from "../scenes/sets/types";

type ShowcaseFrameSpec = {
  title: string;
  subtitle: string;
  badge: string;
  setKind: string;
  styleId: StyleId;
  mood: Mood;
  backdrop: "outdoor" | "indoor";
  biome: "desert" | "oasis" | "court" | "night-city" | "cave" | "sea" | "cosmic" | "mountain";
  weather?: WeatherConfig;
  framing?: FramingKind;
  wardrobes?: { wardrobe: WardrobePreset; x: number; y: number; scale: number; flip?: boolean }[];
  props?: { kind: string; x: number; y: number; scale: number; flip?: boolean }[];
};

const FRAME_SPECS: ShowcaseFrameSpec[] = [
  {
    title: "Jannah Rivers Set",
    subtitle: "jannah-rivers | Oasis 5-plane colonnade & twin converging rivers | andalusian-mosaic + noor-petals",
    badge: "SET 01 / 08",
    setKind: "jannah-rivers",
    styleId: "andalusian-mosaic",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "oasis",
    weather: { kind: "noor-petals", intensity: 0.72 },
    wardrobes: [{ wardrobe: "andalusian", x: 540, y: 895, scale: 0.78 }],
  },
  {
    title: "Cave Hira Dawn Set",
    subtitle: "cave-hira-dawn | Basalt mountain cavern & dawn ridges | desert-fresco + dawn-rays",
    badge: "SET 02 / 08",
    setKind: "cave-hira-dawn",
    styleId: "desert-fresco",
    mood: "dawn",
    backdrop: "indoor",
    biome: "cave",
    weather: { kind: "dawn-rays", intensity: 0.78 },
    wardrobes: [{ wardrobe: "ascetic", x: 515, y: 890, scale: 0.78 }],
  },
  {
    title: "Ancient Souq Bazaar Set",
    subtitle: "ancient-souq-bazaar | Flagstone market corridor, awnings, CrowdBand & Mizan scales | parchment-storybook",
    badge: "SET 03 / 08",
    setKind: "ancient-souq-bazaar",
    styleId: "parchment-storybook",
    mood: "gold",
    backdrop: "outdoor",
    biome: "court",
    wardrobes: [
      { wardrobe: "levantine", x: 405, y: 895, scale: 0.76 },
      { wardrobe: "andalusian", x: 675, y: 902, scale: 0.74, flip: true },
    ],
    props: [
      { kind: "mizanBeamScale", x: 540, y: 898, scale: 0.78 },
      { kind: "quillScrollDesk", x: 270, y: 905, scale: 0.75 },
    ],
  },
  {
    title: "Madinah Courtyard Set",
    subtitle: "madinah-courtyard | Hijazi pergola light bars & colonnade arches | saharan-gold + brassOilLampStand",
    badge: "SET 04 / 08",
    setKind: "madinah-courtyard",
    styleId: "saharan-gold",
    mood: "gold",
    backdrop: "outdoor",
    biome: "court",
    wardrobes: [
      { wardrobe: "hijazi", x: 430, y: 892, scale: 0.77 },
      { wardrobe: "ascetic", x: 650, y: 900, scale: 0.74, flip: true },
    ],
    props: [{ kind: "brassOilLampStand", x: 255, y: 902, scale: 0.9 }],
  },
  {
    title: "Nile Reeds Dawn Set",
    subtitle: "nile-reeds-dawn | Pre-Islamic riverbank, PapyrusReeds & valley-fog | ottoman-iznik + reedRiverCradle",
    badge: "SET 05 / 08",
    setKind: "nile-reeds-dawn",
    styleId: "ottoman-iznik",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "sea",
    weather: { kind: "valley-fog", intensity: 0.75 },
    props: [
      { kind: "reedRiverCradle", x: 355, y: 805, scale: 1.05 },
      { kind: "lateenDhow", x: 585, y: 790, scale: 0.85, flip: true },
    ],
  },
  {
    title: "Olive Grove Hillside Set",
    subtitle: "olive-grove-hillside | Terraced olive trees & BirdFlock | parchment-storybook + sandHourglass",
    badge: "SET 06 / 08",
    setKind: "olive-grove-hillside",
    styleId: "parchment-storybook",
    mood: "gold",
    backdrop: "outdoor",
    biome: "oasis",
    wardrobes: [
      { wardrobe: "sabaean", x: 420, y: 892, scale: 0.76 },
      { wardrobe: "mariner", x: 660, y: 902, scale: 0.73, flip: true },
    ],
    props: [{ kind: "sandHourglass", x: 540, y: 906, scale: 0.72 }],
  },
  {
    title: "Mountain Caravan Pass Set",
    subtitle: "mountain-caravan-pass | Steep canyon pass, caravan CrowdBand & TorchBrazier | cinematic-dusk + embers",
    badge: "SET 07 / 08",
    setKind: "mountain-caravan-pass",
    styleId: "cinematic-dusk",
    mood: "dusk",
    backdrop: "outdoor",
    biome: "mountain",
    weather: { kind: "embers", intensity: 0.75 },
    wardrobes: [{ wardrobe: "traveler", x: 420, y: 894, scale: 0.75 }],
    props: [{ kind: "caravanCamelRig", x: 640, y: 902, scale: 1.0, flip: true }],
  },
  {
    title: "Mizan Scales Cosmos Set",
    subtitle: "mizan-scales-cosmos | Cosmic Balance beam horizon & StarField | oceanic-ink + brassAstrolabe",
    badge: "SET 08 / 08",
    setKind: "mizan-scales-cosmos",
    styleId: "oceanic-ink",
    mood: "night",
    backdrop: "outdoor",
    biome: "cosmic",
    weather: { kind: "noor-petals", intensity: 0.55 },
    wardrobes: [{ wardrobe: "ascetic", x: 690, y: 890, scale: 0.75, flip: true }],
    props: [{ kind: "brassAstrolabe", x: 375, y: 892, scale: 1.1 }],
  },
  {
    title: "8 Unique Animated Props",
    subtitle: "mizanBeamScale | reedRiverCradle | brassAstrolabe | sandHourglass | lateenDhow | caravanCamelRig | brassOilLampStand | quillScrollDesk",
    badge: "PROPS GALLERY",
    setKind: "courtyard",
    styleId: "ottoman-iznik",
    mood: "gold",
    backdrop: "outdoor",
    biome: "court",
  },
  {
    title: "4 Era Wardrobes & CrowdBand",
    subtitle: "mariner | andalusian | sabaean | ascetic paired with staggered CrowdBand silhouette depth",
    badge: "WARDROBES & CROWD",
    setKind: "madinah-courtyard",
    styleId: "parchment-storybook",
    mood: "dawn",
    backdrop: "outdoor",
    biome: "court",
  },
  {
    title: "WeatherRig FX & Framing",
    subtitle: "WeatherOverlay (rain, embers, noor-petals) + FramingOverlay (parable)",
    badge: "WEATHER & FRAMING",
    setKind: "olive-grove-hillside",
    styleId: "cinematic-dusk",
    mood: "storm",
    backdrop: "outdoor",
    biome: "oasis",
    weather: { kind: "rain", intensity: 0.85 },
    framing: "parable",
  },
  {
    title: "3 New Visual Styles",
    subtitle: "ottoman-iznik | oceanic-ink | saharan-gold (11 total styles with KFGQPC Hafs scripture support)",
    badge: "STYLE PRESETS",
    setKind: "jannah-rivers",
    styleId: "saharan-gold",
    mood: "gold",
    backdrop: "outdoor",
    biome: "oasis",
  },
];

const renderPropByKind = (
  kind: string,
  pal: SceneSetProps["pal"],
  x: number,
  y: number,
  scale: number,
  flip: boolean,
  t: number,
) => {
  switch (kind) {
    case "mizanBeamScale":
      return <MizanBeamScale pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "reedRiverCradle":
      return <ReedRiverCradle pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "brassAstrolabe":
      return <BrassAstrolabe pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "sandHourglass":
      return <SandHourglass pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "lateenDhow":
      return <LateenDhow pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "caravanCamelRig":
      return <CaravanCamelRig pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "brassOilLampStand":
      return <BrassOilLampStand pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    case "quillScrollDesk":
      return <QuillScrollDesk pal={pal} x={x} y={y} scale={scale} flip={flip} t={t} />;
    default:
      return null;
  }
};

const ShowcaseFrameInner: React.FC<{ spec: ShowcaseFrameSpec; frameIdx: number }> = ({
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
    wind: 0.32,
  };
  const light = resolveLight({
    scene: spec.setKind,
    backdrop: spec.backdrop,
    mood: spec.mood,
    world,
    style,
    pal,
  });
  const now = (frameIdx + 1) * 0.65;
  const layer = () => "";
  const SceneSet = sceneSetFor(spec.setKind) as SceneSetComponent;
  const base = 900;
  const horizon = HORIZON;

  const isPropsGallery = frameIdx === 8;
  const isWardrobeGallery = frameIdx === 9;
  const isStylesTriptych = frameIdx === 11;

  return (
    <LightRigProvider value={light}>
      <AbsoluteFill style={{ background: style.chrome.cardBackground(pal), fontFamily: style.fonts.ui }}>
        {/* Upper Stage Viewport */}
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
              {(["ottoman-iznik", "oceanic-ink", "saharan-gold"] as StyleId[]).map((sid, sIdx) => {
                const st = STYLES[sid];
                const spal = st.palettes[sIdx === 1 ? "night" : "gold"];
                const sl = resolveLight({
                  scene: "jannah-rivers",
                  backdrop: "outdoor",
                  mood: sIdx === 1 ? "night" : "gold",
                  world,
                  style: st,
                  pal: spal,
                });
                const SetComp = sceneSetFor("jannah-rivers") as SceneSetComponent;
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
                          <SetComp pal={spal} world={world} now={now} uid={`${uid}-s${sIdx}`} base={base} horizon={horizon} layer={layer} pass="bg" />
                          <Puppet
                            pal={spal}
                            x={540}
                            y={895}
                            scale={0.82}
                            wardrobe={sIdx === 0 ? "andalusian" : sIdx === 1 ? "mariner" : "sabaean"}
                            pose="bless"
                            prevPose="bless"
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
          ) : (
            <svg width={1080} height={1116} viewBox="0 0 1080 1116">
              {!isPropsGallery && (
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
                  <AtmosphereBackdrop biome={spec.biome} pal={pal} world={world} now={now} uid={uid} layer={layer} />
                </>
              )}

              {isPropsGallery && (
                <>
                  <rect x="0" y="0" width="1080" height="1116" fill={pal.skyTop} />
                  <rect x="0" y="555" width="1080" height="561" fill={pal.paperDeep} />
                  <line x1="60" y1="555" x2="1020" y2="555" stroke={pal.inkSoft} strokeWidth={3} opacity={0.45} />
                  <line x1="60" y1="1005" x2="1020" y2="1005" stroke={pal.inkSoft} strokeWidth={3} opacity={0.45} />
                  {[
                    { kind: "mizanBeamScale", label: "MizanBeamScale", x: 165, y: 465, s: 1.05 },
                    { kind: "reedRiverCradle", label: "ReedRiverCradle", x: 415, y: 465, s: 1.1 },
                    { kind: "brassAstrolabe", label: "BrassAstrolabe", x: 665, y: 465, s: 1.05 },
                    { kind: "sandHourglass", label: "SandHourglass", x: 915, y: 465, s: 1.05 },
                    { kind: "lateenDhow", label: "LateenDhow", x: 165, y: 930, s: 0.88 },
                    { kind: "caravanCamelRig", label: "CaravanCamelRig", x: 415, y: 930, s: 0.96 },
                    { kind: "brassOilLampStand", label: "BrassOilLampStand", x: 665, y: 930, s: 0.98 },
                    { kind: "quillScrollDesk", label: "QuillScrollDesk", x: 915, y: 930, s: 1.05 },
                  ].map((item) => (
                    <g key={item.kind}>
                      {renderPropByKind(item.kind, pal, item.x, item.y, item.s, false, now)}
                      <text
                        x={item.x}
                        y={item.y + 48}
                        textAnchor="middle"
                        fontSize={22}
                        fontWeight={700}
                        fill={pal.ink}
                      >
                        {item.label}
                      </text>
                    </g>
                  ))}
                </>
              )}

              {isWardrobeGallery && (
                <>
                  <CrowdBand pal={pal} y={horizon + 45} count={8} minX={180} maxX={900} scale={0.44} variant="council" t={now} seed={701} opacity={0.78} />
                  {(["mariner", "andalusian", "sabaean", "ascetic"] as WardrobePreset[]).map((w, idx) => {
                    const px = 190 + idx * 232;
                    return (
                      <g key={w}>
                        <Puppet
                          pal={pal}
                          x={px}
                          y={885}
                          scale={0.78}
                          wardrobe={w}
                          pose={idx % 2 === 0 ? "stand" : "present"}
                          prevPose={idx % 2 === 0 ? "stand" : "present"}
                          blend={1}
                          flip={idx >= 2}
                          visible={1}
                          t={now + idx * 0.7}
                          frame={frameIdx * 10}
                        />
                        <text
                          x={px}
                          y={952}
                          textAnchor="middle"
                          fontSize={24}
                          fontWeight={700}
                          fill={pal.cream}
                          stroke={pal.ink}
                          strokeWidth={4}
                          paintOrder="stroke"
                        >
                          {WARDROBE_DEFAULTS[w].label}
                        </text>
                      </g>
                    );
                  })}
                </>
              )}

              {spec.props?.map((p, pIdx) => (
                <g key={pIdx}>
                  {renderPropByKind(p.kind, pal, p.x, p.y, p.scale, Boolean(p.flip), now)}
                </g>
              ))}

              {spec.wardrobes?.map((w, wIdx) => (
                <Puppet
                  key={wIdx}
                  pal={pal}
                  x={w.x}
                  y={w.y}
                  scale={w.scale}
                  wardrobe={w.wardrobe}
                  pose={wIdx % 2 === 0 ? "present" : "stand"}
                  prevPose={wIdx % 2 === 0 ? "present" : "stand"}
                  blend={1}
                  flip={Boolean(w.flip)}
                  visible={1}
                  t={now + wIdx}
                  frame={frameIdx * 12}
                />
              ))}

              {!isPropsGallery && SceneSet.hasForeground && (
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
                <WeatherOverlay weather={spec.weather} pal={pal} now={now} uid={uid} base={base} />
              )}
            </svg>
          )}

          {spec.framing === "parable" && (
            <div
              style={{
                position: "absolute",
                inset: 18,
                borderRadius: 12,
                pointerEvents: "none",
                border: `2px solid ${style.ink.highlightTint}`,
                boxShadow: `inset 0 0 0 7px rgba(0,0,0,0), inset 0 0 0 9px ${style.chrome.cardBorderColor(pal)}`,
                opacity: 0.72,
              }}
            />
          )}
        </div>

        {/* Lower Exhibition Card */}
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
            <div style={{ fontSize: 54, fontWeight: 700, lineHeight: 1.2, marginBottom: 22 }}>
              {spec.title}
            </div>
            <div style={{ fontSize: 28, lineHeight: 1.5, color: style.chrome.cardSubtextColor(pal) }}>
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
            <span>Islamic Motion Engine v2</span>
          </div>
        </div>
      </AbsoluteFill>
    </LightRigProvider>
  );
};

export const ExpansionShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const idx = ((frame % FRAME_SPECS.length) + FRAME_SPECS.length) % FRAME_SPECS.length;
  const spec = FRAME_SPECS[idx];

  return (
    <VisualStyleProvider styleId={spec.styleId}>
      <ShowcaseFrameInner spec={spec} frameIdx={idx} />
    </VisualStyleProvider>
  );
};
