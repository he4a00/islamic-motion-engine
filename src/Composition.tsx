import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AMBIENCE_FILES, computeAmbienceVolume } from "./engine/ambience";
import { beatIndexAt, buildBeats } from "./engine/beats";
import type { VideoData } from "./engine/data";
import { useQuranFonts } from "./engine/fonts";
import {
  DEFAULT_VIDEO_FORMAT,
  getFormatMetrics,
  isValidVideoFormat,
  type VideoFormat,
} from "./engine/format";
import type { LightConfig, StoryDirection } from "./engine/story";
import {
  VisualStyleProvider,
  resolvePuppetStyleId,
  resolveStyleId,
  useVisualStyle,
  type PuppetStyleId,
  type StyleId,
} from "./engine/styles";
import { FPS, HEIGHT, WIDTH } from "./engine/theme";
import { buildWords, msToFrames } from "./engine/timeline";
import type { Palette } from "./scenes/palette";
import { Stage } from "./scenes/Stage";
import { TextOverlay } from "./ui/TextOverlay";

export type StoryProps = {
  data: VideoData;
  direction: StoryDirection;
  styleOverride?: StyleId;
  puppetStyleOverride?: PuppetStyleId;
  formatOverride?: VideoFormat;
  lightOverride?: LightConfig;
};

export const storyDuration = (data: VideoData): number =>
  Math.max(
    1,
    msToFrames(Math.max(0, data.audio.chapterEndMs - data.audio.chapterStartMs)),
  );

const StoryContent: React.FC<{
  data: VideoData;
  direction: StoryDirection;
  format: VideoFormat;
  lightOverride?: LightConfig;
}> = ({ data, direction, format, lightOverride }) => {
  useQuranFonts();
  const style = useVisualStyle();
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const words = useMemo(() => buildWords(data, fps), [data, fps]);
  const beats = useMemo(
    () => buildBeats(data, direction, fps),
    [data, direction, fps],
  );
  const metrics = useMemo(
    () => getFormatMetrics(format, direction.layout),
    [format, direction.layout],
  );

  const ms = data.audio.chapterStartMs + (frame / fps) * 1000;
  const activeBeatIndex = beatIndexAt(beats, ms);
  const activeBeatMood =
    activeBeatIndex >= 0 ? beats[activeBeatIndex].world.mood : "dawn";
  const cardMood = style.cardSyncsWithMood
    ? activeBeatMood
    : style.cardBaseMood;

  const textPalette = useMemo(
    () =>
      ({
        ...style.palettes[cardMood],
        ...direction.palette,
      }) as Palette,
    [style, cardMood, direction.palette],
  );

  const fadeInEnd = Math.min(12, Math.max(1, Math.floor(durationInFrames / 3)));
  const fadeOutStart = Math.max(
    fadeInEnd + 1,
    durationInFrames - Math.min(14, Math.max(1, Math.floor(durationInFrames / 3))),
  );
  const fade =
    durationInFrames <= 3
      ? 1
      : interpolate(
          frame,
          [0, fadeInEnd, fadeOutStart, durationInFrames],
          [0, 1, 1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        );

  return (
    <AbsoluteFill
      style={{
        background: style.chrome.cardFadeColor(textPalette),
        opacity: fade,
      }}
    >
      <Stage
        beats={beats}
        data={data}
        direction={direction}
        cardPalette={textPalette}
        format={format}
        metrics={metrics}
        lightOverride={lightOverride}
      />
      <TextOverlay
        words={words}
        data={data}
        frame={frame}
        palette={textPalette}
        layout={direction.layout}
        format={format}
        metrics={metrics}
        textDisplay={direction.textDisplay}
        introCard={direction.introCard}
        outroCard={direction.outroCard}
      />
      <Audio
        src={staticFile(data.audio.file)}
        startFrom={msToFrames(data.audio.chapterStartMs, fps)}
      />
      {direction.ambience &&
        direction.ambience.kind !== "none" &&
        (() => {
          const ambSrc =
            direction.ambience.file ?? AMBIENCE_FILES[direction.ambience.kind];
          if (!ambSrc) return null;
          const baseVol = direction.ambience.volume ?? 0.16;
          const duckVol = direction.ambience.duckVolume ?? 0.05;
          return (
            <Audio
              src={staticFile(ambSrc)}
              loop
              volume={(f) =>
                computeAmbienceVolume(
                  f,
                  fps,
                  durationInFrames,
                  words,
                  baseVol,
                  duckVol,
                )
              }
            />
          );
        })()}
    </AbsoluteFill>
  );
};

export const Story: React.FC<StoryProps> = ({
  data,
  direction,
  styleOverride,
  puppetStyleOverride,
  formatOverride,
  lightOverride,
}) => {
  const activeStyleId = resolveStyleId(styleOverride, direction.style);
  const activePuppetStyleId = resolvePuppetStyleId(
    puppetStyleOverride,
    direction.puppetStyle,
    activeStyleId,
  );
  const activeFormat: VideoFormat = isValidVideoFormat(formatOverride)
    ? formatOverride
    : isValidVideoFormat(direction.format)
      ? direction.format
      : DEFAULT_VIDEO_FORMAT;

  return (
    <VisualStyleProvider
      styleId={activeStyleId}
      puppetStyleOverride={activePuppetStyleId}
    >
      <StoryContent
        data={data}
        direction={direction}
        format={activeFormat}
        lightOverride={lightOverride}
      />
    </VisualStyleProvider>
  );
};

export const video = { FPS, WIDTH, HEIGHT };
