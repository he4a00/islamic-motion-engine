import React, { useId } from "react";
import { AbsoluteFill } from "remotion";
import { DEFAULT_WORLD } from "../engine/story";
import {
  VisualStyleProvider,
  isValidStyleId,
  useVisualStyle,
  type StyleId,
} from "../engine/styles";
import { HORIZON } from "../engine/theme";
import {
  AtmosphereBackdrop,
  LightRigProvider,
  resolveLight,
} from "../scenes/kit";
import { type Mood } from "../scenes/palette";
import { sceneSetFor } from "../scenes/sets";
import { SceneSetComponent } from "../scenes/sets/types";
import { STORIES } from "../stories";

export type ThumbnailCardProps = {
  storyId?: string;
  style?: StyleId;
  title?: string;
  subtitle?: string;
};

const ThumbnailInner: React.FC<ThumbnailCardProps> = ({
  storyId,
  title,
  subtitle,
}) => {
  const uid = useId().replace(/:/g, "");
  const style = useVisualStyle();

  const entry =
    STORIES.find(
      (s) =>
        s.data.id.toLowerCase() === String(storyId ?? "").toLowerCase() ||
        s.data.title?.toLowerCase() === String(storyId ?? "").toLowerCase(),
    ) ??
    STORIES.find(
      (s) =>
        s.data.id.toLowerCase().replace(/[^a-z0-9]/g, "") ===
        String(storyId ?? "").toLowerCase().replace(/[^a-z0-9]/g, ""),
    ) ??
    STORIES[0];

  const heroBeat = entry.direction.beats?.[0];
  const sceneKind = heroBeat?.scene ?? entry.direction.scene ?? "garden";
  const backdrop = heroBeat?.backdrop ?? entry.direction.backdrop ?? "outdoor";
  const mood: Mood = heroBeat?.mood ?? "dawn";
  const pal = style.palettes[mood];
  const world = { ...DEFAULT_WORLD, mood, ...(heroBeat?.world ?? {}) };
  const SceneSet = sceneSetFor(sceneKind) as SceneSetComponent;

  const horizon = HORIZON;
  const base = 850;
  const layer = () => "";
  const light = resolveLight({
    beatLight: heroBeat?.light,
    directionLight: entry.direction.light,
    scene: sceneKind,
    backdrop,
    mood,
    world,
    style,
    pal,
  });

  const firstVerse = entry.data.verses?.[0];
  const arabicHeadline = title || firstVerse?.text || entry.data.title || "آيَةٌ وَعِبْرَة";
  const subLabel =
    subtitle ||
    firstVerse?.english ||
    entry.data.surahName ||
    entry.data.title ||
    "Quranic Motion";
  const surahBadge = entry.data.surahName
    ? `سُورَةُ ${entry.data.surahName}`
    : entry.data.title;

  return (
    <LightRigProvider value={light}>
      <AbsoluteFill
        style={{
          backgroundColor: pal.paper,
          fontFamily: style.fonts.ui,
          overflow: "hidden",
        }}
      >
        <svg
          width={1280}
          height={720}
          viewBox="85 265 910 511.875"
          preserveAspectRatio="xMidYMid slice"
          style={{ position: "absolute", inset: 0 }}
        >
          <SceneSet
            pal={pal}
            world={world}
            now={1.2}
            uid={uid}
            base={base}
            horizon={horizon}
            layer={layer}
            pass="bg"
          />
          <AtmosphereBackdrop
            biome={entry.direction.biome ?? "oasis"}
            pal={pal}
            world={world}
            now={1.2}
            uid={`${uid}-atmo`}
            layer={layer}
          />
          {SceneSet.hasForeground && (
            <SceneSet
              pal={pal}
              world={world}
              now={1.2}
              uid={uid}
              base={base}
              horizon={horizon}
              layer={layer}
              pass="fg"
            />
          )}
        </svg>

        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(12, 16, 22, 0.25) 0%, rgba(12, 16, 22, 0.56) 46%, rgba(10, 14, 20, 0.9) 100%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            padding: "54px 72px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div
              style={{
                padding: "10px 24px",
                borderRadius: 999,
                border: `1.5px solid ${style.chrome.cardAccentColor(pal)}`,
                backgroundColor: "rgba(18, 22, 30, 0.74)",
                color: "#F8F3E8",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              {surahBadge}
            </div>
            <div
              style={{
                padding: "8px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(18, 22, 30, 0.68)",
                color: style.chrome.cardAccentColor(pal),
                fontSize: 20,
                fontWeight: 600,
              }}
            >
              {style.label}
            </div>
          </div>

          <div
            dir="rtl"
            style={{
              textAlign: "right",
              maxWidth: "94%",
              marginLeft: "auto",
            }}
          >
            <div
              style={{
                fontFamily: style.fonts.scriptureFont,
                fontSize: 60,
                fontWeight: 700,
                lineHeight: 1.55,
                color: "#FFFDF7",
                textShadow: "0 4px 18px rgba(0, 0, 0, 0.72)",
                marginBottom: 16,
              }}
            >
              {arabicHeadline}
            </div>
            <div
              dir="ltr"
              style={{
                textAlign: "left",
                fontSize: 26,
                lineHeight: 1.4,
                color: "#E8DFC8",
                fontWeight: 500,
                maxWidth: 960,
              }}
            >
              {subLabel}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </LightRigProvider>
  );
};

export const ThumbnailCard: React.FC<ThumbnailCardProps> = (props) => {
  const requested = props.style;
  const entry =
    STORIES.find(
      (s) =>
        s.data.id.toLowerCase() === String(props.storyId ?? "").toLowerCase() ||
        s.data.id.toLowerCase().replace(/[^a-z0-9]/g, "") ===
          String(props.storyId ?? "").toLowerCase().replace(/[^a-z0-9]/g, ""),
    ) ?? STORIES[0];
  const resolvedStyle: StyleId =
    requested && isValidStyleId(requested)
      ? requested
      : entry.direction.style && isValidStyleId(entry.direction.style)
        ? entry.direction.style
        : "parchment-storybook";

  return (
    <VisualStyleProvider styleId={resolvedStyle}>
      <ThumbnailInner {...props} />
    </VisualStyleProvider>
  );
};
