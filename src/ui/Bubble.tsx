import React, { useId } from "react";
import type { BubbleTone, BubbleWord } from "../engine/beats";
import { useVisualStyle } from "../engine/styles";
import { clamp01 } from "../engine/theme";
import type { Palette } from "../scenes/palette";

type Shape = {
  path: string;
  rotate: number;
  fontSize: number;
  borderWidth: number;
};

const SHAPES: Record<BubbleTone, Shape> = {
  boast: {
    path: "M4 8 L96 3 L100 82 L88 97 L6 93 Z",
    rotate: -1.8,
    fontSize: 30,
    borderWidth: 2.6,
  },
  denial: {
    path: "M8 14 Q2 5 15 4 L85 3 Q98 6 96 18 L98 82 Q99 95 85 96 L15 98 Q3 94 6 81 Z",
    rotate: 2.2,
    fontSize: 28,
    borderWidth: 2.4,
  },
  rebuke: {
    path: "M3 9 L17 3 L29 9 L45 2 L60 9 L77 4 L93 11 L97 28 L93 44 L99 60 L92 76 L97 90 L80 97 L63 92 L47 98 L31 92 L15 97 L4 88 L9 73 L2 57 L8 41 L3 25 Z",
    rotate: -2.6,
    fontSize: 27,
    borderWidth: 3,
  },
  sad: {
    path: "M10 18 Q4 8 19 5 L81 7 Q96 10 93 22 L96 74 Q98 92 81 93 L19 96 Q4 93 7 78 Z",
    rotate: 2.8,
    fontSize: 28,
    borderWidth: 2.4,
  },
  faith: {
    path: "M10 10 Q2 4 14 3 L86 4 Q98 8 96 20 L97 80 Q98 94 84 95 L16 96 Q4 93 6 80 Z",
    rotate: -0.8,
    fontSize: 29,
    borderWidth: 2.6,
  },
  divine: {
    path: "M4 14 Q2 4 14 3 L86 3 Q98 4 96 14 L98 86 Q98 96 86 97 L14 97 Q2 96 4 86 Z",
    rotate: 0,
    fontSize: 35,
    borderWidth: 3.5,
  },
  calm: {
    path: "M10 12 Q4 4 18 3 L82 3 Q96 4 95 16 L96 84 Q97 96 82 97 L18 97 Q4 96 5 84 Z",
    rotate: -0.4,
    fontSize: 27,
    borderWidth: 2.2,
  },
  warning: {
    path: "M6 10 L18 4 L34 8 L50 2 L66 8 L82 4 L94 10 L98 28 L94 50 L98 72 L94 90 L82 96 L66 92 L50 98 L34 92 L18 96 L6 90 L2 72 L6 50 L2 28 Z",
    rotate: -1.2,
    fontSize: 28,
    borderWidth: 2.8,
  },
};

const CARTOUCHE_PATH =
  "M12 6 Q4 6 4 16 L4 84 Q4 94 12 94 L88 94 Q96 94 96 84 L96 16 Q96 6 88 6 Z";
const BOX_PATH = "M3 4 L97 4 L97 96 L3 96 Z";
const PLAQUE_PATH = "M6 8 Q50 3 94 8 L96 92 Q50 97 4 92 Z";
const MOSAIC_TILE_PATH =
  "M12 4 L88 4 L96 16 L96 84 L88 96 L12 96 L4 84 L4 16 Z";
const MOSAIC_INNER_PATH =
  "M15 9 L85 9 L91 19 L91 81 L85 91 L15 91 L9 81 L9 19 Z";
const MINIMAL_PILL_PATH =
  "M14 6 L86 6 Q96 6 96 50 Q96 94 86 94 L14 94 Q4 94 4 50 Q4 6 14 6 Z";

type Props = {
  words: BubbleWord[];
  nowMs: number;
  left: number;
  top: number;
  tone: BubbleTone;
  palette: Palette;
  endMs?: number;
  tail?: "left" | "right" | "center" | "none";
  stageWidth?: number;
  compact?: boolean;
};

export const Bubble: React.FC<Props> = ({
  words,
  nowMs,
  left,
  top,
  tone,
  palette,
  endMs,
  tail = "center",
  stageWidth = 1080,
  compact = false,
}) => {
  const style = useVisualStyle();
  const uid = useId().replace(/:/g, "");

  if (words.length === 0) return null;

  const shape = SHAPES[tone] ?? SHAPES.faith;
  const frameKind = style.chrome.bubbleFrame;
  const isDarkBubble =
    frameKind === "frosted-dark" ||
    style.id === "celestial-nocturne" ||
    style.id === "cinematic-dusk";
  const isMosaic = frameKind === "mosaic-tile";
  const isMinimal = frameKind === "minimal-pill";

  const fill = isDarkBubble
    ? style.id === "cinematic-dusk"
      ? "rgba(15, 23, 42, 0.92)"
      : "rgba(13, 21, 38, 0.9)"
    : isMinimal
      ? "#fbf9f4"
      : isMosaic
        ? "#f9f5eb"
        : tone === "boast"
          ? palette.cream
          : tone === "warning"
            ? "#fff7ed"
            : tone === "faith" || tone === "rebuke" || tone === "calm"
              ? palette.paper
              : palette.paperDeep;

  const stroke = isDarkBubble
    ? tone === "rebuke" || tone === "warning"
      ? "#f59e0b"
      : style.id === "cinematic-dusk"
        ? "#d97706"
        : "#d4a644"
    : isMinimal
      ? style.chrome.cardBorderColor(palette)
      : isMosaic
        ? tone === "rebuke" || tone === "warning"
          ? "#b24c32"
          : "#0f5132"
        : tone === "calm"
          ? "#b45309"
          : tone === "warning"
            ? "#c2410c"
            : tone === "faith"
              ? palette.saffron
              : tone === "denial" || tone === "sad"
                ? palette.inkSoft
                : tone === "rebuke"
                  ? palette.terracotta
                  : palette.ink;

  const accent = isDarkBubble
    ? "#fbbf24"
    : isMinimal
      ? style.chrome.cardAccentColor(palette)
      : isMosaic
        ? "#1d4ed8"
        : tone === "calm"
          ? "#d97706"
          : tone === "warning"
            ? "#ea580c"
            : tone === "denial" || tone === "sad"
              ? palette.inkSoft
              : palette.terracotta;

  const textColor = isDarkBubble
    ? style.id === "cinematic-dusk"
      ? "#f8fafc"
      : "#f5eedc"
    : palette.ink;

  const appear = clamp01((nowMs - (words[0].startMs - 220)) / 420);
  if (appear <= 0) return null;
  const end = endMs ?? Number.POSITIVE_INFINITY;
  if (nowMs > end + 300) return null;
  const exit = clamp01((end + 300 - nowMs) / 300);

  const ease = (1 - Math.pow(1 - appear, 3)) * exit;
  const shown = words.filter((word) => nowMs >= word.startMs - 40);
  const t = nowMs - words[0].startMs;
  const settle = 1 - clamp01((t - 500) / 2000);

  const travelX = Math.sin(nowMs / 2600) * 12;
  const bob = Math.sin(nowMs / 680) * 6;
  const breath = 1 + Math.sin(nowMs / 950) * 0.014;
  const sway =
    Math.sin(nowMs / 1250) *
    (tone === "sad" ? 1.7 : tone === "denial" ? 1.4 : 1);
  const flutter = Math.sin(nowMs / 260) * 0.35;
  const shakeX = tone === "denial" ? Math.sin(nowMs * 0.0055) * 3.5 : 0;
  const tremble =
    tone === "rebuke"
      ? (Math.sin(nowMs * 0.075) * 3.2 + Math.sin(nowMs * 0.127) * 1.6) *
        (0.35 + 0.65 * settle)
      : 0;
  const droop = tone === "sad" ? Math.min(22, Math.max(0, t) * 0.005) : 0;

  if (tone === "divine") {
    const divinePulse = 1 + Math.sin(nowMs * 0.0022) * 0.016;
    const divineGlow = 0.85 + Math.sin(nowMs * 0.0035) * 0.15;
    const divineGentleFloat = Math.sin(nowMs * 0.0015) * 3;
    const banner = style.chrome.divineBanner;

    return (
      <div
        style={{
          position: "absolute",
          left,
          top: top + divineGentleFloat,
          transform: `translate(-50%, -50%) scale(${(0.92 + 0.08 * ease) * divinePulse})`,
          opacity: ease,
          maxWidth: 940,
          width: "92%",
          zIndex: 10,
          pointerEvents: "none",
        }}
      >
        <svg
          style={{
            position: "absolute",
            top: "70%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 1040,
            height: 520,
            overflow: "visible",
            pointerEvents: "none",
            opacity: 0.6 * divineGlow,
          }}
          viewBox="0 0 1040 520"
        >
          <defs>
            <linearGradient id={`divine-beam-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={banner.beamStops[0]} stopOpacity={0.85} />
              <stop offset="35%" stopColor={banner.beamStops[1]} stopOpacity={0.4} />
              <stop offset="100%" stopColor={banner.beamStops[2]} stopOpacity={0} />
            </linearGradient>
          </defs>
          <polygon
            points="320,0 720,0 980,520 60,520"
            fill={`url(#divine-beam-${uid})`}
          />
          <polygon
            points="420,0 620,0 780,520 260,520"
            fill={`url(#divine-beam-${uid})`}
            opacity={0.7}
          />
        </svg>

        <div
          style={{
            position: "relative",
            padding: compact ? "16px 28px 14px" : "24px 38px 22px",
            background: banner.background,
            borderRadius:
              frameKind === "woodblock-box"
                ? 6
                : frameKind === "mosaic-tile"
                  ? 12
                  : frameKind === "minimal-pill"
                    ? 28
                    : 24,
            border: banner.border,
            boxShadow: banner.glowShadow,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 5,
              borderRadius:
                frameKind === "woodblock-box"
                  ? 3
                  : frameKind === "mosaic-tile"
                    ? 8
                    : frameKind === "minimal-pill"
                      ? 23
                      : 18,
              border: banner.innerBorder,
              pointerEvents: "none",
              opacity: 0.85,
            }}
          />

          {[
            { top: 8, left: 10 },
            { top: 8, right: 10 },
            { bottom: 8, left: 10 },
            { bottom: 8, right: 10 },
          ].map((pos, idx) => (
            <div
              key={idx}
              style={{
                position: "absolute",
                ...pos,
                width: 14,
                height: 14,
                transform: "rotate(45deg)",
                background: banner.activeWordColor,
                border: `1.5px solid ${banner.starColor}`,
              }}
            />
          ))}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              marginBottom: 8,
              fontFamily: style.fonts.scriptureFont,
              fontSize: 22,
              fontWeight: 400,
              color: banner.headerColor,
              letterSpacing: 2,
            }}
          >
            <span style={{ color: banner.starColor, fontSize: 24 }}>✦</span>
            <span>﴿ نِدَاءُ الْحَقِّ جَلَّ جَلَالُهُ ﴾</span>
            <span style={{ color: banner.starColor, fontSize: 24 }}>✦</span>
          </div>

          <div
            style={{
              position: "relative",
              fontFamily: style.fonts.scriptureFont,
              fontSize: compact ? 30 : 36,
              fontWeight: 400,
              lineHeight: compact ? 1.65 : 1.85,
              color: banner.textColor,
              direction: "rtl",
              textAlign: "center",
            }}
          >
            {shown.map((word, index) => {
              const current = nowMs >= word.startMs && nowMs < word.endMs;
              return (
                <span
                  key={`${word.startMs}-${index}`}
                  style={{
                    color: current ? banner.activeWordColor : banner.textColor,
                  }}
                >
                  {word.text}{" "}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const safeLeft = Math.min(Math.max(680, stageWidth - 400), Math.max(400, left));
  const framePath =
    frameKind === "cartouche" || frameKind === "frosted-dark"
      ? CARTOUCHE_PATH
      : frameKind === "woodblock-box"
        ? BOX_PATH
        : frameKind === "fresco-plaque"
          ? PLAQUE_PATH
          : frameKind === "mosaic-tile"
            ? MOSAIC_TILE_PATH
            : frameKind === "minimal-pill"
              ? MINIMAL_PILL_PATH
              : shape.path;

  const baseRotate =
    (shape.rotate + sway + flutter + tremble * 0.25) *
    style.chrome.bubbleTiltScale;

  const strokeWidth = isMinimal
    ? 1.5
    : shape.borderWidth * style.ink.strokeScale;

  return (
    <div
      style={{
        position: "absolute",
        left: safeLeft,
        top,
        transform: `translate(-50%, -100%) translate(${travelX + shakeX + tremble}px, ${bob + droop}px) rotate(${baseRotate}deg) scale(${(0.84 + 0.16 * ease) * breath})`,
        opacity: ease,
        minWidth: compact ? 280 : 340,
        maxWidth: compact ? 680 : 760,
        width: "max-content",
        zIndex: 5,
      }}
    >
      <div
        style={{
          position: "relative",
          padding: compact ? "14px 48px 14px" : "20px 64px 20px",
        }}
      >
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            overflow: "visible",
          }}
        >
          <path
            d={framePath}
            fill={style.chrome.bubbleShadow}
            transform={isMinimal ? "translate(0.8 1.6)" : "translate(1.6 2.6)"}
          />
          <path
            d={framePath}
            fill={fill}
            stroke={stroke}
            strokeWidth={strokeWidth}
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
          {isMosaic && (
            <path
              d={MOSAIC_INNER_PATH}
              fill="none"
              stroke={accent}
              strokeWidth={1.2}
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
              opacity={0.78}
            />
          )}
          {tail !== "none" && !isMinimal && (
            <polygon
              points={
                tail === "left"
                  ? "22,94 34,94 18,112"
                  : tail === "right"
                    ? "66,94 78,94 82,112"
                    : "44,94 56,94 50,112"
              }
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
            />
          )}
        </svg>

        {frameKind === "papercut" && (
          <div
            style={{
              position: "absolute",
              right: 2,
              bottom: 2,
              width: 26,
              height: 26,
              background:
                "linear-gradient(225deg, rgba(60,42,18,0.18) 48%, rgba(60,42,18,0.02) 50%)",
              borderTopLeftRadius: 4,
              pointerEvents: "none",
            }}
          />
        )}

        {!isMinimal && !isMosaic && (
          <div
            style={{
              position: "absolute",
              top: 4,
              left: 12,
              width: 9,
              height: 9,
              background: accent,
              border: `1.4px solid ${stroke}`,
              transform: "rotate(45deg)",
            }}
          />
        )}

        <div
          style={{
            position: "relative",
            fontFamily: style.fonts.ui,
            fontSize: compact ? Math.round(shape.fontSize * 0.88) : shape.fontSize,
            fontWeight: 600,
            lineHeight: compact ? 1.6 : 1.72,
            color: textColor,
            direction: "rtl",
            textAlign: "center",
          }}
        >
          {shown.map((word, index) => {
            const current = nowMs >= word.startMs && nowMs < word.endMs;
            return (
              <span
                key={`${word.startMs}-${index}`}
                style={{ color: current ? accent : undefined }}
              >
                {word.text}{" "}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
