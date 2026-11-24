import type { FC } from "react";
import type { WorldState } from "../../engine/story";
import type { Palette } from "../palette";

export type SceneSetProps = {
  pal: Palette;
  world: WorldState;
  now: number;
  uid: string;
  base: number;
  horizon: number;
  layer: (depth: number) => string;
  pass?: "bg" | "fg";
};

export type SceneSetComponent = FC<SceneSetProps> & {
  hasForeground?: boolean;
};
