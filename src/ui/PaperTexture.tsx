import React, { useId } from "react";
import { useVisualStyle } from "../engine/styles";

type Props = {
  opacity?: number;
};

export const PaperTexture: React.FC<Props> = ({ opacity }) => {
  const style = useVisualStyle();
  const uid = useId().replace(/:/g, "");
  const { mode, opacity: styleOpacity } = style.stageGrade.surface;
  const effectiveOpacity = opacity ?? styleOpacity;

  if (mode === "none" || effectiveOpacity <= 0.005) {
    return null;
  }

  const isDark = mode === "dark-grain";
  const baseFreq =
    mode === "plaster-grain"
      ? "0.65"
      : mode === "vellum-warm"
        ? "0.85"
        : "0.95";
  const mixBlendMode = isDark ? "screen" : "multiply";

  return (
    <svg
      width="100%"
      height="100%"
      style={{
        position: "absolute",
        inset: 0,
        opacity: effectiveOpacity,
        mixBlendMode,
        pointerEvents: "none",
      }}
    >
      <defs>
        <filter id={`surface-noise-${uid}`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency={baseFreq}
            numOctaves={3}
            seed={19}
            stitchTiles="stitch"
          />
          <feColorMatrix
            type="matrix"
            values={
              isDark
                ? "0 0 0 0 0.88  0 0 0 0 0.92  0 0 0 0 1  0 0 0 0.35 0"
                : "0 0 0 0 0.45  0 0 0 0 0.35  0 0 0 0 0.22  0 0 0 0.32 0"
            }
          />
        </filter>
      </defs>
      <rect
        width="100%"
        height="100%"
        filter={`url(#surface-noise-${uid})`}
      />
    </svg>
  );
};
