import React, { createContext, useContext } from "react";
import {
  DEFAULT_PUPPET_STYLE_ID,
  DEFAULT_STYLE_ID,
  PUPPET_STYLES,
  STYLES,
} from "./presets";
import type { PuppetStyleId, StyleId, StyleTokens } from "./types";

const StyleContext = createContext<StyleTokens>(STYLES[DEFAULT_STYLE_ID]);
const PuppetStyleContext = createContext<PuppetStyleId>(
  STYLES[DEFAULT_STYLE_ID].puppetStyle,
);

export const isValidStyleId = (value: unknown): value is StyleId =>
  typeof value === "string" && Object.prototype.hasOwnProperty.call(STYLES, value);

export const isValidPuppetStyleId = (value: unknown): value is PuppetStyleId =>
  typeof value === "string" &&
  Object.prototype.hasOwnProperty.call(PUPPET_STYLES, value);

export const resolveStyleId = (
  override?: StyleId,
  storyStyle?: StyleId,
): StyleId => {
  if (isValidStyleId(override)) return override;
  if (isValidStyleId(storyStyle)) return storyStyle;
  return DEFAULT_STYLE_ID;
};

export const resolvePuppetStyleId = (
  override?: PuppetStyleId,
  storyPuppetStyle?: PuppetStyleId,
  styleId?: StyleId,
): PuppetStyleId => {
  if (isValidPuppetStyleId(override)) return override;
  if (isValidPuppetStyleId(storyPuppetStyle)) return storyPuppetStyle;
  if (isValidStyleId(styleId)) return STYLES[styleId].puppetStyle;
  return DEFAULT_PUPPET_STYLE_ID;
};

export const VisualStyleProvider: React.FC<{
  styleId?: StyleId;
  puppetStyleOverride?: PuppetStyleId;
  children: React.ReactNode;
}> = ({ styleId, puppetStyleOverride, children }) => {
  const tokens = isValidStyleId(styleId)
    ? STYLES[styleId]
    : STYLES[DEFAULT_STYLE_ID];
  const effectivePuppetStyle = isValidPuppetStyleId(puppetStyleOverride)
    ? puppetStyleOverride
    : tokens.puppetStyle;
  return (
    <StyleContext.Provider value={tokens}>
      <PuppetStyleContext.Provider value={effectivePuppetStyle}>
        {children}
      </PuppetStyleContext.Provider>
    </StyleContext.Provider>
  );
};

export const useVisualStyle = (): StyleTokens => useContext(StyleContext);

export const usePuppetStyle = (): PuppetStyleId =>
  useContext(PuppetStyleContext);
