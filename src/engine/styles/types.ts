import type React from "react";
import type { Mood, Palette } from "../../scenes/palette";

export type StyleId =
  | "parchment-storybook"
  | "illuminated-manuscript"
  | "celestial-nocturne"
  | "archival-woodblock"
  | "desert-fresco"
  | "andalusian-mosaic"
  | "cinematic-dusk"
  | "minimal-calligraphy"
  | "ottoman-iznik"
  | "oceanic-ink"
  | "saharan-gold"
  | "mamluk-brass"
  | "persian-lapis"
  | "damascus-stone";

export type PuppetStyleId =
  | "storybook"
  | "miniature-folio"
  | "shadow-silhouette"
  | "woodcut-carved"
  | "paper-cutout";

export interface PuppetStyleMeta {
  id: PuppetStyleId;
  label: string;
  description: string;
}

export type SurfaceMode =
  | "paper-multiply"
  | "vellum-warm"
  | "dark-grain"
  | "plaster-grain"
  | "none";

export type DividerKind =
  | "torn-paper"
  | "gilded-arch"
  | "soft-mist"
  | "stepped-frieze"
  | "clean-rule"
  | "horseshoe-arch"
  | "editorial-bar"
  | "hairline-minimal";

export type BubbleFrameKind =
  | "papercut"
  | "cartouche"
  | "frosted-dark"
  | "woodblock-box"
  | "fresco-plaque"
  | "mosaic-tile"
  | "minimal-pill";

export type ShadingMode = "gradient" | "flat-ink" | "gilded-rim" | "luminous-rim";

export type CornerMotifKind = "brackets" | "double-rule" | "none";

export interface StyleTokens {
  id: StyleId;
  label: string;
  description: string;
  puppetStyle: PuppetStyleId;
  palettes: Record<Mood, Palette>;
  cardSyncsWithMood: boolean;
  cardBaseMood: Mood;
  fonts: {
    scriptureFont: string;
    quran: string;
    arabicBody: string;
    ui: string;
    verseWeight: number;
    footerLetterSpacing: string;
  };
  ink: {
    strokeScale: number;
    linecap: "round" | "butt";
    shadingMode: ShadingMode;
    highlightTint: string;
    shadowTint: string;
    puppetDropShadow: string;
    noorHaloTint: string;
    noorCoreTint: string;
  };
  stageGrade: {
    cssFilter?: string;
    tintOverlay?: {
      color: string;
      opacity: number;
      blendMode: React.CSSProperties["mixBlendMode"];
    };
    vignette: { color: string; strength: number };
    grain: { color: string; opacity: number; sizePx: number };
    surface: { mode: SurfaceMode; opacity: number };
  };
  chrome: {
    divider: DividerKind;
    dividerShadow: string;
    cardBackground: (pal: Palette) => string;
    cardFadeColor: (pal: Palette) => string;
    cardTextColor: (pal: Palette) => string;
    cardSubtextColor: (pal: Palette) => string;
    cardAccentColor: (pal: Palette) => string;
    cardBorderColor: (pal: Palette) => string;
    cornerMotif: CornerMotifKind;
    bubbleFrame: BubbleFrameKind;
    bubbleTiltScale: number;
    bubbleShadow: string;
    divineBanner: {
      background: string;
      border: string;
      innerBorder: string;
      headerColor: string;
      starColor: string;
      textColor: string;
      activeWordColor: string;
      glowShadow: string;
      beamStops: [string, string, string];
    };
  };
}
