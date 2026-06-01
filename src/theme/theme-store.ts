// theme-store.ts — the live sky/accent state for the app.
// Thin glue: pure resolution lives in sky.ts (tested); this module holds the
// mutable settings (via createStore) and pushes the resolved theme into Unistyles.

import { useSyncExternalStore } from "react";
import { UnistylesRuntime } from "react-native-unistyles";
import { createStore } from "@/state/create-store";
import type { AccentName, SkyName } from "./colors";
import { resolveActiveSky, themeName, type TimeOfDay } from "./sky";
import type { AppThemeName } from "./unistyles";

export interface ThemeState {
  timeOfDay: TimeOfDay;
  accent: AccentName;
  woke: boolean;
  forcedSky: SkyName | null;
}

const store = createStore<ThemeState>({
  timeOfDay: "auto",
  accent: "coral",
  woke: false,
  forcedSky: null,
});

/** Push the currently-resolved theme name into Unistyles. */
function applyTheme() {
  const s = store.get();
  UnistylesRuntime.setTheme(
    themeName(resolveActiveSky(s), s.accent) as AppThemeName,
  );
}

export const getThemeState = store.get;

export function setThemeState(patch: Partial<ThemeState>) {
  store.update(patch);
  applyTheme();
}

/** Convenience setters used across the app. */
export const setTimeOfDay = (timeOfDay: TimeOfDay) =>
  setThemeState({ timeOfDay });
export const setAccent = (accent: AccentName) => setThemeState({ accent });
export const setWoke = (woke: boolean) => setThemeState({ woke });
export const setForcedSky = (forcedSky: SkyName | null) =>
  setThemeState({ forcedSky });

/** React hook: subscribe to the theme settings. */
export function useThemeState(): ThemeState {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}
