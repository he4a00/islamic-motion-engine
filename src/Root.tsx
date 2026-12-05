import React from "react";
import { Composition } from "remotion";
import { Story, storyDuration, type StoryProps } from "./Composition";
import {
  DEFAULT_VIDEO_FORMAT,
  getFormatMetrics,
  isValidVideoFormat,
} from "./engine/format";
import { FPS, HEIGHT, WIDTH } from "./engine/theme";
import { AssetShowcase } from "./showcase/AssetShowcase";
import { ExpansionShowcase } from "./showcase/ExpansionShowcase";
import { ExpansionShowcaseV2 } from "./showcase/ExpansionShowcaseV2";
import { ExpansionShowcaseV3 } from "./showcase/ExpansionShowcaseV3";
import { ThumbnailCard, type ThumbnailCardProps } from "./showcase/ThumbnailCard";
import { STORIES } from "./stories";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AssetShowcase"
        component={AssetShowcase}
        durationInFrames={6}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ExpansionShowcase"
        component={ExpansionShowcase}
        durationInFrames={12}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ExpansionShowcaseV2"
        component={ExpansionShowcaseV2}
        durationInFrames={16}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ExpansionShowcaseV3"
        component={ExpansionShowcaseV3}
        durationInFrames={12}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="ThumbnailCard"
        component={ThumbnailCard}
        durationInFrames={1}
        fps={FPS}
        width={1280}
        height={720}
        defaultProps={{ storyId: "luqman-wisdom" } satisfies ThumbnailCardProps}
      />
      {STORIES.map(({ data, direction }) => (
        <Composition
          key={data.id}
          id={data.id}
          component={Story}
          durationInFrames={storyDuration(data)}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
          defaultProps={{ data, direction } satisfies StoryProps}
          calculateMetadata={({ props }) => {
            const activeFormat = isValidVideoFormat(props.formatOverride)
              ? props.formatOverride
              : isValidVideoFormat(props.direction.format)
                ? props.direction.format
                : DEFAULT_VIDEO_FORMAT;
            const metrics = getFormatMetrics(activeFormat, props.direction.layout);
            return {
              width: metrics.width,
              height: metrics.height,
              durationInFrames: storyDuration(props.data),
            };
          }}
        />
      ))}
    </>
  );
};
