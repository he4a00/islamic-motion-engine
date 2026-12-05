import { useEffect, useState } from "react";
import {
  cancelRender,
  continueRender,
  delayRender,
  staticFile,
} from "remotion";

type FontSpec = { family: string; file: string; weight: string };

const FONTS: FontSpec[] = [
  {
    family: "KFGQPC Uthmanic Script HAFS",
    file: "KFGQPC-Uthmanic-Script-HAFS.ttf",
    weight: "400",
  },
  { family: "Amiri Quran", file: "AmiriQuran-Regular.ttf", weight: "400" },
  { family: "Amiri", file: "Amiri-Regular.ttf", weight: "400" },
  { family: "Amiri", file: "Amiri-Bold.ttf", weight: "700" },
  { family: "Cairo", file: "Cairo-Variable.ttf", weight: "200 900" },
];

let fontsLoadedPromise: Promise<void> | null = null;

const ensureFontsLoaded = (): Promise<void> => {
  if (!fontsLoadedPromise) {
    fontsLoadedPromise = Promise.all(
      FONTS.map((font) =>
        new FontFace(
          font.family,
          `url(${staticFile(`fonts/${font.file}`)})`,
          { weight: font.weight },
        ).load(),
      ),
    ).then((faces) => {
      faces.forEach((face) => document.fonts.add(face));
    });
  }
  return fontsLoadedPromise;
};

export const useQuranFonts = () => {
  const [handle] = useState(() => delayRender("Loading Arabic fonts"));

  useEffect(() => {
    let active = true;

    ensureFontsLoaded()
      .then(() => {
        if (active) continueRender(handle);
      })
      .catch((error) => {
        fontsLoadedPromise = null;
        if (active) cancelRender(error as Error);
      });

    return () => {
      active = false;
      continueRender(handle);
    };
  }, [handle]);
};
