import type { Palette } from "../palette";

export type PropProps = {
  pal: Palette;
  x: number;
  y: number;
  scale?: number;
  flip?: boolean;
  opacity?: number;
  t: number;
};
