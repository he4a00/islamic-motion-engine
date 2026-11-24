export const WIDTH = 1080;
export const HEIGHT = 1920;
export const FPS = 30;
export const HORIZON = 820;

export const clamp01 = (value: number): number =>
  Math.max(0, Math.min(1, value));
