export type PuppetPose =
  | "stand"
  | "walk"
  | "point"
  | "present"
  | "chest"
  | "head"
  | "lookUp"
  | "raise"
  | "wring"
  | "remorse"
  | "shield"
  | "sitPray"
  | "seatedPray"
  | "sitPrayFront"
  | "sitPraySide"
  | "sitPrayThreeQuarter"
  | "sitPrayBack"
  | "sitCrossLegged"
  | "calling"
  | "comforting"
  | "pointingSky"
  | "pointingEarth"
  | "carrying"
  | "drinking"
  | "riding"
  | "holdScroll"
  | "despair"
  | "bless"
  | "plead"
  | "bow"
  | "give"
  | "receive"
  | "kneel"
  | "pray"
  | "prostrate"
  | "proud"
  | "defiant"
  | "expelled"
  | "collapse"
  | "faint"
  | "sneer"
  | "dismiss"
  | "toast"
  | "leanCane"
  | "descend"
  | "craft"
  | "hammer"
  | "holdIron"
  | "supervise"
  | "biteHands"
  | "plugEars"
  | "reading"
  | "sowing"
  | "rowing"
  | "listening"
  | "gratitude"
  | "holdingLantern";

export type Angles = {
  l1: number;
  l2: number;
  l3: number;
  r1: number;
  r2: number;
  r3: number;
  head: number;
  lean: number;
};

export const POSES: Record<PuppetPose, Angles> = {
  stand: { l1: 8, l2: 10, l3: 0, r1: 8, r2: 10, r3: 0, head: 0, lean: 0 },
  walk: { l1: 24, l2: 14, l3: 0, r1: -16, r2: 12, r3: 0, head: 0, lean: 3 },
  point: { l1: 6, l2: 8, l3: 0, r1: -74, r2: -10, r3: -6, head: -3, lean: -3 },
  present: { l1: 34, l2: 18, l3: 4, r1: -34, r2: -10, r3: -6, head: 3, lean: -3 },
  chest: { l1: 6, l2: 8, l3: 0, r1: 44, r2: 58, r3: 8, head: 2, lean: 0 },
  head: { l1: 6, l2: 8, l3: 0, r1: 112, r2: 76, r3: 8, head: -7, lean: 3 },
  lookUp: { l1: 6, l2: 8, l3: 0, r1: 8, r2: 10, r3: 0, head: 16, lean: -5 },
  raise: { l1: 6, l2: 8, l3: 0, r1: -116, r2: -16, r3: -5, head: 6, lean: -5 },
  wring: { l1: 18, l2: 24, l3: 0, r1: -18, r2: -24, r3: 0, head: -18, lean: 10 },
  remorse: { l1: -112, l2: -76, l3: -8, r1: 112, r2: 76, r3: 8, head: -18, lean: 12 },
  shield: { l1: 12, l2: 14, l3: 0, r1: 105, r2: 72, r3: 8, head: -14, lean: -4 },
  sitPray: { l1: 22, l2: -45, l3: -15, r1: -22, r2: -45, r3: 15, head: 10, lean: 12 },
  seatedPray: { l1: 22, l2: -45, l3: -15, r1: -22, r2: -45, r3: 15, head: 10, lean: 12 },
  sitPrayFront: { l1: 22, l2: -45, l3: -15, r1: -22, r2: -45, r3: 15, head: 10, lean: 12 },
  sitPraySide: { l1: 22, l2: -45, l3: -15, r1: -22, r2: -45, r3: 15, head: 10, lean: 12 },
  sitPrayThreeQuarter: { l1: 22, l2: -45, l3: -15, r1: -22, r2: -45, r3: 15, head: 10, lean: 12 },
  sitPrayBack: { l1: 22, l2: -45, l3: -15, r1: -22, r2: -45, r3: 15, head: 10, lean: 12 },
  sitCrossLegged: { l1: 18, l2: 24, l3: 0, r1: -18, r2: -24, r3: 0, head: 0, lean: 4 },
  calling: { l1: 65, l2: 85, l3: 20, r1: -65, r2: -85, r3: -20, head: 14, lean: 6 },
  comforting: { l1: 8, l2: 10, l3: 0, r1: -48, r2: -15, r3: 10, head: -8, lean: 5 },
  pointingSky: { l1: 10, l2: 12, l3: 0, r1: -125, r2: -10, r3: 0, head: 18, lean: -4 },
  pointingEarth: { l1: 8, l2: 10, l3: 0, r1: -42, r2: -10, r3: -8, head: -12, lean: 8 },
  carrying: { l1: -22, l2: 15, l3: 0, r1: 110, r2: 60, r3: 15, head: -8, lean: 10 },
  drinking: { l1: 30, l2: 45, l3: 0, r1: -75, r2: -80, r3: 12, head: 10, lean: 2 },
  riding: { l1: -24, l2: -35, l3: 0, r1: 24, r2: 35, r3: 0, head: 4, lean: 0 },
  holdScroll: { l1: 38, l2: 32, l3: 8, r1: -38, r2: -32, r3: -8, head: -18, lean: 6 },
  despair: { l1: 18, l2: 6, l3: 4, r1: -18, r2: 6, r3: -4, head: -14, lean: 8 },
  bless: { l1: 32, l2: 22, l3: 6, r1: -32, r2: 22, r3: 6, head: 6, lean: -2 },
  plead: { l1: 42, l2: -6, l3: 4, r1: -42, r2: -6, r3: -4, head: 6, lean: -2 },
  bow: { l1: 26, l2: 18, l3: 0, r1: 26, r2: 18, r3: 0, head: -20, lean: 18 },
  kneel: { l1: 18, l2: 22, l3: 0, r1: -18, r2: 28, r3: 0, head: -10, lean: 4 },
  prostrate: { l1: 10, l2: 12, l3: 0, r1: -10, r2: 18, r3: 0, head: -42, lean: 34 },
  give: { l1: 6, l2: 8, l3: 0, r1: -52, r2: -6, r3: -2, head: 2, lean: -4 },
  receive: { l1: 40, l2: 18, l3: 6, r1: -40, r2: -18, r3: -6, head: 4, lean: -2 },
  pray: { l1: 14, l2: 28, l3: 0, r1: -14, r2: -28, r3: 0, head: -6, lean: 0 },
  proud: { l1: -8, l2: 14, l3: 0, r1: -10, r2: 18, r3: 0, head: 14, lean: -4 },
  defiant: { l1: -10, l2: 18, l3: 0, r1: -14, r2: 24, r3: 0, head: 16, lean: -5 },
  expelled: { l1: -28, l2: -18, l3: 0, r1: 34, r2: 26, r3: 0, head: -18, lean: 14 },
  collapse: { l1: 65, l2: 25, l3: 0, r1: -65, r2: 25, r3: 0, head: -55, lean: 75 },
  faint: { l1: 65, l2: 25, l3: 0, r1: -65, r2: 25, r3: 0, head: -55, lean: 75 },
  sneer: { l1: -8, l2: 14, l3: 0, r1: -18, r2: 24, r3: 0, head: 14, lean: -4 },
  dismiss: { l1: 8, l2: 12, l3: 0, r1: -65, r2: -35, r3: 20, head: -12, lean: 2 },
  toast: { l1: -12, l2: 14, l3: 0, r1: -88, r2: -45, r3: -12, head: 10, lean: -3 },
  leanCane: { l1: 24, l2: 30, l3: 0, r1: -35, r2: -25, r3: 0, head: 8, lean: 14 },
  descend: { l1: 12, l2: 15, l3: 0, r1: -12, r2: 15, r3: 0, head: -16, lean: 18 },
  craft: { l1: 36, l2: 32, l3: 15, r1: -36, r2: -32, r3: -15, head: -12, lean: 8 },
  hammer: { l1: 20, l2: 24, l3: 0, r1: -110, r2: 45, r3: 10, head: -8, lean: 6 },
  holdIron: { l1: 28, l2: 35, l3: 10, r1: -28, r2: -35, r3: -10, head: -10, lean: 4 },
  supervise: { l1: -14, l2: 12, l3: 0, r1: -24, r2: 16, r3: 0, head: 6, lean: -4 },
  biteHands: { l1: 30, l2: 142, l3: 10, r1: -30, r2: -142, r3: -10, head: -16, lean: 14 },
  plugEars: { l1: 82, l2: 122, l3: 15, r1: -82, r2: -122, r3: -15, head: -6, lean: 2 },
  reading: { l1: 34, l2: 46, l3: 10, r1: -36, r2: -46, r3: -10, head: -16, lean: 8 },
  sowing: { l1: 22, l2: 18, l3: 0, r1: -62, r2: 24, r3: -12, head: -8, lean: 12 },
  rowing: { l1: -28, l2: 44, l3: 0, r1: -36, r2: 48, r3: 0, head: 2, lean: 16 },
  listening: { l1: 12, l2: 16, l3: 0, r1: 42, r2: 64, r3: 6, head: -6, lean: 4 },
  gratitude: { l1: -34, l2: 26, l3: 8, r1: -34, r2: 26, r3: 8, head: 12, lean: -4 },
  holdingLantern: { l1: 10, l2: 12, l3: 0, r1: -68, r2: -18, r3: 68, head: 4, lean: -2 },
};
