import React, { useId } from "react";
import { useVideoConfig } from "remotion";
import type { VideoData } from "../engine/data";
import {
  DEFAULT_VIDEO_FORMAT,
  getFormatMetrics,
  type FormatMetrics,
  type VideoFormat,
} from "../engine/format";
import type { ReflectionCardConfig, TextDisplayConfig } from "../engine/story";
import { tokenizeTajweed, type TajweedRule } from "../engine/tajweed";
import { useVisualStyle } from "../engine/styles";
import { clamp01 } from "../engine/theme";
import { wordAtFrame, type TimedWord } from "../engine/timeline";
import { paletteFor, type Palette } from "../scenes/palette";
import { mulberry32 } from "../scenes/random";

const tearNoise = mulberry32(97);
const TEAR_POINTS = Array.from({ length: 44 }, (_, index) => ({
  x: (index / 43) * 1080,
  y: 6 + tearNoise() * 30,
}));
const TEAR_PATH = `M0 96 L0 ${TEAR_POINTS[0].y} ${TEAR_POINTS.map(
  (point) => `L${point.x.toFixed(1)} ${point.y.toFixed(1)}`,
).join(" ")} L1080 96 Z`;

const toArabicDigits = (value: number): string =>
  String(value).replace(/\d/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);

type Props = {
  words: TimedWord[];
  data: VideoData;
  frame: number;
  palette?: Palette;
  layout?: "classic" | "reels-safe";
  format?: VideoFormat;
  metrics?: FormatMetrics;
  textDisplay?: TextDisplayConfig;
  introCard?: ReflectionCardConfig;
  outroCard?: ReflectionCardConfig;
};

export const TextOverlay: React.FC<Props> = ({
  words,
  data,
  frame,
  palette,
  layout = "classic",
  format = DEFAULT_VIDEO_FORMAT,
  metrics,
  textDisplay,
  introCard,
  outroCard,
}) => {
  const style = useVisualStyle();
  const uid = useId().replace(/:/g, "");
  const pal = palette ?? paletteFor("dawn");
  const { fps, durationInFrames } = useVideoConfig();
  const activeMetrics = metrics ?? getFormatMetrics(format, layout);
  const isSidePanel = activeMetrics.isSidePanel;
  const isSquare = activeMetrics.format === "square";
  const verses = data.verses;
  const chapterStartMs = data.audio.chapterStartMs;
  const active = wordAtFrame(words, frame);
  const verse = active
    ? verses.find((item) => item.key === active.verseKey)
    : verses[0];

  const lang = data.lang ?? "ar";
  const verseFont =
    data.kind === "quran"
      ? style.fonts.scriptureFont
      : lang === "ar"
        ? style.fonts.arabicBody
        : style.fonts.ui;
  const textDirection = lang === "ar" ? "rtl" : "ltr";
  const liveFont =
    data.kind === "quran"
      ? style.fonts.scriptureFont
      : lang === "ar"
        ? style.fonts.arabicBody
        : style.fonts.ui;
  const footerParts =
    data.kind === "quran"
      ? [
          data.surahName,
          lang === "ar"
            ? `${toArabicDigits(data.from ?? 0)}–${toArabicDigits(data.to ?? 0)}`
            : `${data.from ?? 0}–${data.to ?? 0}`,
          data.reciter?.name,
        ]
      : [data.title, data.narrator];
  const footer = footerParts.filter(Boolean).join(" • ");

  if (!verse) return null;

  const arabicOnly = Boolean(textDisplay?.arabicOnly);
  const showSurahRibbon = Boolean(textDisplay?.showSurahRibbon);
  const showProgressBar = Boolean(textDisplay?.showProgressBar);
  const enableTajweed = Boolean(textDisplay?.tajweed);

  const verseLen = (verse.text ?? "").length;
  const baseVerseSize = verseLen > 160 ? 32 : verseLen > 105 ? 36 : 40;
  const boostedVerseSize = arabicOnly ? Math.min(44, Math.round(baseVerseSize * 1.1)) : baseVerseSize;
  const adaptiveVerseSize = isSquare
    ? Math.round(boostedVerseSize * 0.78)
    : isSidePanel
      ? Math.round(boostedVerseSize * 0.88)
      : boostedVerseSize;

  const tafsirLen = (verse.tafsir ?? "").length;
  const baseTafsirSize = tafsirLen > 180 ? 28 : tafsirLen > 120 ? 31 : 34;
  const boostedTafsirSize = arabicOnly ? Math.min(38, Math.round(baseTafsirSize * 1.1)) : baseTafsirSize;
  const adaptiveTafsirSize = isSquare
    ? Math.round(boostedTafsirSize * 0.74)
    : isSidePanel
      ? Math.round(boostedTafsirSize * 0.86)
      : boostedTafsirSize;

  const liveWordSize = isSquare ? 40 : isSidePanel ? 48 : 56;
  const englishSize = isSquare ? 18 : isSidePanel ? 21 : 25;
  const tafsirLabelSize = isSquare ? 17 : isSidePanel ? 19 : 21;
  const footerSize = isSquare ? 16 : isSidePanel ? 17 : 19;

  const elapsed = active ? Math.max(0, frame - active.startFrame) : 0;
  const appear = active ? Math.min(1, elapsed / 7) : 0;
  const rise = (1 - appear) * 8;

  const verseStartFrame = Math.round(
    ((verse.startMs - chapterStartMs) / 1000) * fps,
  );
  const verseEndFrame = Math.round(
    ((verse.endMs - chapterStartMs) / 1000) * fps,
  );
  const verseIn = clamp01((frame - Math.min(0, verseStartFrame)) / 10);
  const verseOut = clamp01((verseEndFrame + 8 - frame) / 10);
  const verseOpacity = active ? Math.min(verseIn, verseOut) : Math.max(0.65, verseIn);
  const verseLift = active ? (1 - verseIn) * 14 : 0;

  const isReelsSafe = layout === "reels-safe";
  const paperTop = isSidePanel
    ? 0
    : isSquare
      ? activeMetrics.cardY
      : isReelsSafe
        ? 1116
        : 976;
  const tearTop = isSquare
    ? activeMetrics.cardY - 38
    : isReelsSafe
      ? 1080
      : 940;
  const cardLeft = isSidePanel ? activeMetrics.cardX : 0;
  const cardWidth = isSidePanel ? activeMetrics.cardWidth : activeMetrics.width;
  const cardHeight = isSidePanel
    ? activeMetrics.cardHeight
    : activeMetrics.height - paperTop;

  const bracketLeft = isSidePanel ? cardLeft + 32 : 48;
  const bracketRight = isSidePanel ? cardLeft + cardWidth - 32 : activeMetrics.width - 48;
  const bracketTop = isSidePanel
    ? 36
    : isSquare
      ? activeMetrics.cardY + 14
      : isReelsSafe
        ? 1124
        : 1024;
  const bracketBottom = isSidePanel
    ? activeMetrics.height - 36
    : isSquare
      ? activeMetrics.height - 16
      : isReelsSafe
        ? 1860
        : 1876;

  const cardBg = style.chrome.cardBackground(pal);
  const cardFade = style.chrome.cardFadeColor(pal);
  const textColor = style.chrome.cardTextColor(pal);
  const subtextColor = style.chrome.cardSubtextColor(pal);
  const accentColor = style.chrome.cardAccentColor(pal);
  const borderColor = style.chrome.cardBorderColor(pal);
  const isDarkCard =
    style.id === "celestial-nocturne" ||
    style.id === "cinematic-dusk" ||
    style.id === "oceanic-ink" ||
    style.id === "mamluk-brass";
  const tajweedColors: Record<TajweedRule, string | undefined> = {
    none: undefined,
    madd: isDarkCard ? "#fcd34d" : "#b45309",
    ghunnah: isDarkCard ? "#5eead4" : "#0f766e",
    qalqalah: isDarkCard ? "#7dd3fc" : "#1d4ed8",
  };
  const progressPct = clamp01(frame / Math.max(1, durationInFrames - 1)) * 100;

  const introFrames = Math.round((introCard?.durationSec ?? 2.2) * fps);
  const outroFrames = Math.round((outroCard?.durationSec ?? 2.2) * fps);
  const showIntro = Boolean(introCard && frame < introFrames);
  const showOutro = Boolean(outroCard && frame >= Math.max(0, durationInFrames - outroFrames));
  const introOpacity = showIntro
    ? Math.min(clamp01(frame / 8), clamp01((introFrames - frame) / 10))
    : 0;
  const outroOpacity = showOutro
    ? Math.min(
        clamp01((frame - Math.max(0, durationInFrames - outroFrames)) / 10),
        clamp01((durationInFrames - frame) / 8),
      )
    : 0;

  const contentBoxStyle: React.CSSProperties = isSidePanel
    ? {
        position: "absolute",
        left: cardLeft + 48,
        width: cardWidth - 96,
        top: 56,
        bottom: 48,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        opacity: verseOpacity,
        transform: `translateY(${verseLift}px)`,
        overflow: "hidden",
      }
    : isSquare
      ? {
          position: "absolute",
          left: 52,
          right: 52,
          top: activeMetrics.cardY + 22,
          bottom: 18,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: verseOpacity,
          transform: `translateY(${verseLift}px)`,
          overflow: "hidden",
        }
      : {
          position: "absolute",
          left: isReelsSafe ? 64 : 56,
          right: isReelsSafe ? 110 : 56,
          top: isReelsSafe ? 1178 : 1098,
          bottom: isReelsSafe ? 132 : 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: verseOpacity,
          transform: `translateY(${verseLift}px)`,
        };

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: isSidePanel ? cardLeft : -26,
          top: paperTop,
          width: isSidePanel ? cardWidth + 20 : activeMetrics.width + 52,
          height: isSidePanel ? cardHeight : cardHeight + 40,
          background: cardBg,
          filter: isSidePanel
            ? `drop-shadow(-10px 0 20px ${style.chrome.dividerShadow})`
            : `drop-shadow(0 -9px 18px ${style.chrome.dividerShadow})`,
        }}
      />

      {isSidePanel && (
        <svg
          viewBox={`0 0 28 ${activeMetrics.height}`}
          width="28"
          height={activeMetrics.height}
          style={{
            position: "absolute",
            left: cardLeft - 10,
            top: 0,
            pointerEvents: "none",
          }}
        >
          <line
            x1="10"
            y1="0"
            x2="10"
            y2={activeMetrics.height}
            stroke={borderColor}
            strokeWidth={style.chrome.divider === "hairline-minimal" ? 1.2 : 3}
            opacity={style.chrome.divider === "hairline-minimal" ? 0.8 : 0.92}
          />
          {style.chrome.divider !== "hairline-minimal" && (
            <line
              x1="18"
              y1="36"
              x2="18"
              y2={activeMetrics.height - 36}
              stroke={accentColor}
              strokeWidth={style.chrome.divider === "editorial-bar" ? 2.4 : 1.4}
              opacity={0.8}
            />
          )}
          <polygon
            points={`10,${activeMetrics.height / 2 - 9} 17,${activeMetrics.height / 2} 10,${activeMetrics.height / 2 + 9} 3,${activeMetrics.height / 2}`}
            fill={accentColor}
            opacity={style.chrome.divider === "hairline-minimal" ? 0.65 : 0.92}
          />
        </svg>
      )}

      {!isSidePanel && style.chrome.divider === "torn-paper" && (
        <svg
          viewBox="0 0 1080 96"
          width="100%"
          height="96"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, top: tearTop }}
        >
          <defs>
            <filter
              id={`tear-shadow-${uid}`}
              x="-10%"
              y="-30%"
              width="120%"
              height="160%"
            >
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>
          <path
            d={TEAR_PATH}
            fill={style.chrome.dividerShadow}
            filter={`url(#tear-shadow-${uid})`}
            transform="translate(0 6)"
          />
          <path d={TEAR_PATH} fill={cardFade} />
        </svg>
      )}

      {!isSidePanel && style.chrome.divider === "gilded-arch" && (
        <svg
          viewBox="0 0 1080 96"
          width="100%"
          height="96"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, top: tearTop }}
        >
          <path
            d="M0 96 L0 44 L400 44 Q540 6 680 44 L1080 44 L1080 96 Z"
            fill={cardFade}
          />
          <path
            d="M0 44 L400 44 Q540 6 680 44 L1080 44"
            fill="none"
            stroke={borderColor}
            strokeWidth={3.5}
          />
          <path
            d="M0 53 L396 53 Q540 16 684 53 L1080 53"
            fill="none"
            stroke={accentColor}
            strokeWidth={1.4}
            opacity={0.75}
          />
          <circle cx="540" cy="27" r="5" fill={accentColor} />
        </svg>
      )}

      {!isSidePanel && style.chrome.divider === "horseshoe-arch" && (
        <svg
          viewBox="0 0 1080 96"
          width="100%"
          height="96"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, top: tearTop }}
        >
          <path
            d="M0 96 L0 44 L418 44 C432 22 468 6 540 6 C612 6 648 22 662 44 L1080 44 L1080 96 Z"
            fill={cardFade}
          />
          <path
            d="M0 44 L418 44 C432 22 468 6 540 6 C612 6 648 22 662 44 L1080 44"
            fill="none"
            stroke={borderColor}
            strokeWidth={3.4}
          />
          <path
            d="M0 52 L426 52 C440 31 474 16 540 16 C606 16 640 31 654 52 L1080 52"
            fill="none"
            stroke={accentColor}
            strokeWidth={1.8}
            opacity={0.85}
          />
          {[120, 240, 360, 720, 840, 960].map((dx) => (
            <polygon
              key={dx}
              points={`${dx},44 ${dx + 6},48 ${dx},52 ${dx - 6},48`}
              fill={accentColor}
              opacity={0.72}
            />
          ))}
          <polygon
            points="540,18 548,26 540,34 532,26"
            fill={accentColor}
            stroke={borderColor}
            strokeWidth={1.2}
          />
        </svg>
      )}

      {!isSidePanel && style.chrome.divider === "editorial-bar" && (
        <svg
          viewBox="0 0 1080 96"
          width="100%"
          height="96"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, top: tearTop }}
        >
          <defs>
            <linearGradient id={`editorial-fade-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={cardFade} stopOpacity={0} />
              <stop offset="46%" stopColor={cardFade} stopOpacity={0.88} />
              <stop offset="100%" stopColor={cardFade} stopOpacity={1} />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1080" height="96" fill={`url(#editorial-fade-${uid})`} />
          <line
            x1="0"
            y1="38"
            x2="1080"
            y2="38"
            stroke={borderColor}
            strokeWidth={2.6}
            opacity={0.9}
          />
          <line
            x1="48"
            y1="45"
            x2="1032"
            y2="45"
            stroke={accentColor}
            strokeWidth={1.1}
            opacity={0.45}
          />
          <rect
            x="472"
            y="35"
            width="136"
            height="6"
            rx="3"
            fill={accentColor}
          />
        </svg>
      )}

      {!isSidePanel && style.chrome.divider === "hairline-minimal" && (
        <svg
          viewBox="0 0 1080 96"
          width="100%"
          height="96"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, top: tearTop }}
        >
          <path d="M0 96 L0 38 L1080 38 L1080 96 Z" fill={cardFade} />
          <line
            x1="72"
            y1="38"
            x2="1008"
            y2="38"
            stroke={borderColor}
            strokeWidth={1.2}
          />
          <circle cx="540" cy="38" r="3.2" fill={accentColor} />
        </svg>
      )}

      {!isSidePanel && style.chrome.divider === "soft-mist" && (
        <svg
          viewBox="0 0 1080 96"
          width="100%"
          height="96"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, top: tearTop }}
        >
          <defs>
            <linearGradient id={`mist-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={cardFade} stopOpacity={0} />
              <stop offset="65%" stopColor={cardFade} stopOpacity={0.92} />
              <stop offset="100%" stopColor={cardFade} stopOpacity={1} />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="1080" height="96" fill={`url(#mist-${uid})`} />
          <line
            x1="80"
            y1="42"
            x2="1000"
            y2="42"
            stroke={borderColor}
            strokeWidth={1.6}
            opacity={0.6}
          />
          <polygon
            points="540,34 548,42 540,50 532,42"
            fill={accentColor}
            opacity={0.9}
          />
        </svg>
      )}

      {!isSidePanel && style.chrome.divider === "stepped-frieze" && (
        <svg
          viewBox="0 0 1080 96"
          width="100%"
          height="96"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, top: tearTop }}
        >
          <path d="M0 96 L0 38 L1080 38 L1080 96 Z" fill={cardFade} />
          <line
            x1="0"
            y1="38"
            x2="1080"
            y2="38"
            stroke={borderColor}
            strokeWidth={4}
          />
          <line
            x1="0"
            y1="48"
            x2="1080"
            y2="48"
            stroke={accentColor}
            strokeWidth={1.8}
          />
        </svg>
      )}

      {!isSidePanel && style.chrome.divider === "clean-rule" && (
        <svg
          viewBox="0 0 1080 96"
          width="100%"
          height="96"
          preserveAspectRatio="none"
          style={{ position: "absolute", left: 0, top: tearTop }}
        >
          <path d="M0 96 L0 36 L1080 36 L1080 96 Z" fill={cardFade} />
          <line
            x1="48"
            y1="36"
            x2="1032"
            y2="36"
            stroke={borderColor}
            strokeWidth={2.2}
            opacity={0.7}
          />
        </svg>
      )}

      <div
        style={{
          position: "absolute",
          left: cardLeft,
          top: paperTop,
          width: cardWidth,
          height: cardHeight,
          background: isDarkCard
            ? "radial-gradient(ellipse at 50% 24%, rgba(250,204,21,0.07) 0%, rgba(0,0,0,0) 64%)"
            : "radial-gradient(ellipse at 50% 26%, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 62%)",
          pointerEvents: "none",
        }}
      />

      {style.chrome.cornerMotif === "brackets" && (
        <svg
          viewBox={`0 0 ${activeMetrics.width} ${activeMetrics.height}`}
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <g stroke={borderColor} strokeWidth="1.5" opacity="0.2" fill="none">
            <path
              d={`M${bracketLeft + 14} ${bracketTop + 40} L${bracketLeft + 14} ${bracketTop} L${bracketLeft + 54} ${bracketTop}`}
            />
            <path
              d={`M${bracketRight - 54} ${bracketTop} L${bracketRight - 14} ${bracketTop} L${bracketRight - 14} ${bracketTop + 40}`}
            />
            <path
              d={`M${bracketLeft + 14} ${bracketBottom - 40} L${bracketLeft + 14} ${bracketBottom} L${bracketLeft + 54} ${bracketBottom}`}
            />
            <path
              d={`M${bracketRight - 54} ${bracketBottom} L${bracketRight - 14} ${bracketBottom} L${bracketRight - 14} ${bracketBottom - 40}`}
            />
          </g>
        </svg>
      )}

      {style.chrome.cornerMotif === "double-rule" && (
        <svg
          viewBox={`0 0 ${activeMetrics.width} ${activeMetrics.height}`}
          width="100%"
          height="100%"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <rect
            x={bracketLeft - 4}
            y={bracketTop}
            width={bracketRight - bracketLeft + 8}
            height={bracketBottom - bracketTop}
            fill="none"
            stroke={borderColor}
            strokeWidth="1.6"
            opacity="0.28"
          />
          <rect
            x={bracketLeft + 4}
            y={bracketTop + 8}
            width={bracketRight - bracketLeft - 8}
            height={bracketBottom - bracketTop - 16}
            fill="none"
            stroke={accentColor}
            strokeWidth="1"
            opacity="0.25"
          />
        </svg>
      )}

      <div style={contentBoxStyle}>
        <div
          style={{
            textAlign: "center",
            direction: textDirection,
            opacity: active ? appear : 0,
            minHeight: isSquare ? 58 : isSidePanel ? 84 : 102,
            paddingTop: isSquare ? 2 : 6,
            flexShrink: 0,
            marginBottom: isSquare ? 4 : 8,
            transform: `translateY(${rise}px)`,
          }}
        >
          <div
            style={{
              fontFamily: liveFont,
              fontWeight: style.fonts.verseWeight,
              fontSize: liveWordSize,
              lineHeight: isSquare ? 1.48 : 1.72,
              color: textColor,
            }}
          >
            {active?.text ?? ""}
          </div>
          {!arabicOnly && active?.translation && (
            <div
              style={{
                marginTop: 2,
                fontFamily: style.fonts.ui,
                fontSize: isSquare ? 17 : 22,
                color: subtextColor,
                direction: "ltr",
              }}
            >
              {active.translation}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              direction: textDirection,
              textAlign: "center",
              fontFamily: verseFont,
              fontWeight: style.fonts.verseWeight,
              fontSize: adaptiveVerseSize,
              lineHeight: isSquare ? 1.66 : 1.92,
              color: textColor,
              opacity: isDarkCard ? 0.94 : 0.84,
              paddingInline: 6,
              maxWidth: isSidePanel ? cardWidth - 104 : isReelsSafe ? 896 : 950,
            }}
          >
            {verse.words.map((word) => {
              const isActive = active ? word.pos === active.pos : false;
              if (enableTajweed && !isActive && data.kind === "quran") {
                return (
                  <span key={word.pos}>
                    {tokenizeTajweed(word.text).map((span, sIdx) => (
                      <span
                        key={sIdx}
                        style={{ color: tajweedColors[span.rule] }}
                      >
                        {span.text}
                      </span>
                    ))}{" "}
                  </span>
                );
              }
              return (
                <span
                  key={word.pos}
                  style={{
                    color: isActive ? accentColor : undefined,
                    opacity: isActive ? 1 : undefined,
                  }}
                >
                  {word.text}{" "}
                </span>
              );
            })}
          </div>

          {!arabicOnly && verse.english && (
            <div
              style={{
                marginTop: isSquare ? 8 : 16,
                textAlign: "center",
                fontFamily: style.fonts.ui,
                fontSize: englishSize,
                lineHeight: 1.45,
                color: subtextColor,
                direction: "ltr",
                maxWidth: isSidePanel ? cardWidth - 110 : isReelsSafe ? 896 : 940,
              }}
            >
              {verse.english}
            </div>
          )}

          <div
            style={{
              marginTop: isSquare ? 8 : 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                width: isSquare ? 52 : 70,
                height: 1.4,
                background: textColor,
                opacity: 0.22,
              }}
            />
            <div
              style={{
                width: isSquare ? 6 : 8,
                height: isSquare ? 6 : 8,
                background: accentColor,
                transform: "rotate(45deg)",
                opacity: 0.8,
              }}
            />
            <div
              style={{
                width: isSquare ? 52 : 70,
                height: 1.4,
                background: textColor,
                opacity: 0.22,
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
          }}
        >
          {verse.tafsir && (
            <div
              style={{
                maxWidth: isSidePanel ? cardWidth - 104 : isReelsSafe ? 896 : 950,
                textAlign: "center",
                direction: "rtl",
              }}
            >
              <div
                style={{
                  fontFamily: style.fonts.ui,
                  fontSize: tafsirLabelSize,
                  fontWeight: 700,
                  color: accentColor,
                  opacity: 0.94,
                  marginBottom: isSquare ? 2 : 6,
                }}
              >
                {lang === "en" ? "Tafsir Al-Muyassar" : "التفسير الميسر"}
              </div>
              <div
                style={{
                  fontFamily: style.fonts.arabicBody,
                  fontSize: adaptiveTafsirSize,
                  lineHeight: isSquare ? 1.5 : 1.68,
                  color: subtextColor,
                }}
              >
                {verse.tafsir}
              </div>
              {!arabicOnly && verse.tafsirEnglish && (
                <div
                  style={{
                    marginTop: isSquare ? 4 : 10,
                    fontFamily: style.fonts.ui,
                    fontSize: englishSize,
                    lineHeight: 1.45,
                    color: subtextColor,
                    direction: "ltr",
                  }}
                >
                  {verse.tafsirEnglish}
                </div>
              )}
            </div>
          )}

          <div
            style={{
              marginTop: isSquare ? 6 : 14,
              fontFamily: style.fonts.ui,
              fontSize: footerSize,
              letterSpacing: style.fonts.footerLetterSpacing,
              color: textColor,
              opacity: 0.78,
              textAlign: "center",
            }}
          >
            {footer}
          </div>
        </div>
      </div>

      {showSurahRibbon && (data.surahName || data.title) && (
        <div
          style={{
            position: "absolute",
            top: isSquare ? 18 : 34,
            left: isSidePanel ? activeMetrics.stageWidth / 2 : activeMetrics.width / 2,
            transform: "translateX(-50%)",
            padding: "8px 24px",
            borderRadius: 999,
            background: cardBg,
            border: `1.5px solid ${borderColor}`,
            boxShadow: `0 4px 16px ${style.chrome.bubbleShadow}`,
            fontFamily: style.fonts.ui,
            fontSize: isSquare ? 18 : 22,
            fontWeight: 700,
            color: textColor,
            pointerEvents: "none",
          }}
        >
          {data.surahName ? `سورة ${data.surahName}` : data.title}
        </div>
      )}

      {showProgressBar && (
        <div
          style={{
            position: "absolute",
            left: cardLeft,
            top: paperTop,
            width: cardWidth,
            height: 3.5,
            background: "rgba(128,128,128,0.18)",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: `${progressPct.toFixed(2)}%`,
              height: "100%",
              background: accentColor,
            }}
          />
        </div>
      )}

      {showIntro && introCard && introOpacity > 0.02 && (
        <div
          style={{
            position: "absolute",
            left: isSidePanel ? activeMetrics.stageWidth / 2 : activeMetrics.width / 2,
            top: isSquare ? 180 : 320,
            transform: "translateX(-50%)",
            padding: "22px 42px",
            borderRadius: 16,
            background: cardBg,
            border: `2px solid ${borderColor}`,
            boxShadow: `0 12px 32px ${style.chrome.dividerShadow}`,
            textAlign: "center",
            opacity: introOpacity,
            pointerEvents: "none",
            maxWidth: "82%",
          }}
        >
          <div style={{ fontFamily: style.fonts.arabicBody, fontSize: 38, fontWeight: 700, color: textColor }}>
            {introCard.title}
          </div>
          {introCard.subtitle && (
            <div style={{ marginTop: 8, fontFamily: style.fonts.ui, fontSize: 21, color: subtextColor }}>
              {introCard.subtitle}
            </div>
          )}
        </div>
      )}

      {showOutro && outroCard && outroOpacity > 0.02 && (
        <div
          style={{
            position: "absolute",
            left: isSidePanel ? activeMetrics.stageWidth / 2 : activeMetrics.width / 2,
            top: isSquare ? 180 : 320,
            transform: "translateX(-50%)",
            padding: "22px 42px",
            borderRadius: 16,
            background: cardBg,
            border: `2px solid ${borderColor}`,
            boxShadow: `0 12px 32px ${style.chrome.dividerShadow}`,
            textAlign: "center",
            opacity: outroOpacity,
            pointerEvents: "none",
            maxWidth: "82%",
          }}
        >
          <div style={{ fontFamily: style.fonts.arabicBody, fontSize: 36, fontWeight: 700, color: accentColor }}>
            {outroCard.title}
          </div>
          {outroCard.subtitle && (
            <div style={{ marginTop: 8, fontFamily: style.fonts.ui, fontSize: 21, color: subtextColor }}>
              {outroCard.subtitle}
            </div>
          )}
        </div>
      )}
    </>
  );
};
