import { parseVideoData, type VideoData } from "../engine/data";
import type { StoryDirection } from "../engine/story";
import ghafirBelieverWarningRaw from "./ghafir-believer-warning/data.json";
import { ghafirBelieverWarningDirection } from "./ghafir-believer-warning/direction";
import imranReflectionRaw from "./imran-reflection/data.json";
import { imranReflectionDirection } from "./imran-reflection/direction";
import kahfKhidrShipRaw from "./kahf-khidr-ship/data.json";
import { kahfKhidrShipDirection } from "./kahf-khidr-ship/direction";
import luqmanWisdomRaw from "./luqman-wisdom/data.json";
import { luqmanWisdomDirection } from "./luqman-wisdom/direction";

export type Story = {
  data: VideoData;
  direction: StoryDirection;
};

export const STORIES: Story[] = [
  {
    data: {
      ...parseVideoData(ghafirBelieverWarningRaw),
      id: "GhafirBelieverWarning",
      title: "غافر 30-33",
      kind: "quran",
      surah: 40,
      surahName: "غافر",
    },
    direction: ghafirBelieverWarningDirection,
  },
  {
    data: {
      ...parseVideoData(imranReflectionRaw),
      id: "ImranReflection",
      title: "آل عمران 191",
      kind: "quran",
      surah: 3,
      surahName: "آل عمران",
    },
    direction: imranReflectionDirection,
  },
  {
    data: {
      ...parseVideoData(kahfKhidrShipRaw),
      id: "KahfKhidrShip",
      title: "الكهف 79-81",
      kind: "quran",
      surah: 18,
      surahName: "الكهف",
    },
    direction: kahfKhidrShipDirection,
  },
  {
    data: {
      ...parseVideoData(luqmanWisdomRaw),
      id: "LuqmanWisdom",
      title: "وصايا لقمان لابنه",
      kind: "quran",
      surah: 31,
      surahName: "لقمان",
    },
    direction: luqmanWisdomDirection,
  },
];
