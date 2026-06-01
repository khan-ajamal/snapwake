// unistyles.ts — Unistyles v3 configuration.
// SnapWake's theme is 2-D (sky × accent), but Unistyles wants static named
// themes, so we generate the 15-way cross-product (e.g. "night_coral",
// "dawn_iris") from the colors.ts `theme()` resolver and switch between them at
// runtime via the theme store (UnistylesRuntime.setTheme).
//
// Imported from src/index.ts AFTER expo-router/entry — configure() must run
// before any StyleSheet.create call.

import { StyleSheet } from "react-native-unistyles";
import { colors, theme, type AccentName, type SkyName } from "./colors";

const SKIES = Object.keys(colors.skies) as SkyName[];
const ACCENTS = Object.keys(colors.accents) as AccentName[];

/** One resolved theme, tagged with its sky/accent so components can branch. */
export type AppTheme = ReturnType<typeof theme> & {
  sky: SkyName;
  accentName: AccentName;
};

function buildThemes() {
  const out: Record<string, AppTheme> = {};
  for (const sky of SKIES) {
    for (const accent of ACCENTS) {
      out[`${sky}_${accent}`] = {
        ...theme(sky, accent),
        sky,
        accentName: accent,
      };
    }
  }
  return out as Record<`${SkyName}_${AccentName}`, AppTheme>;
}

export const appThemes = buildThemes();
export type AppThemes = typeof appThemes;
export type AppThemeName = keyof AppThemes;

StyleSheet.configure({
  themes: appThemes,
  settings: {
    initialTheme: "night_coral",
  },
});

declare module "react-native-unistyles" {
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- module augmentation maps theme names → themes
  export interface UnistylesThemes extends AppThemes {}
}
