// theme-store.ts — the live sky/accent state for the app.
// Thin glue: pure resolution lives in sky.ts (tested); this module holds the
// mutable settings, pushes the resolved theme into Unistyles, and exposes a
// React hook via useSyncExternalStore.

import { useSyncExternalStore } from 'react';
import { UnistylesRuntime } from 'react-native-unistyles';
import type { AccentName, SkyName } from './colors';
import { resolveActiveSky, themeName, type TimeOfDay } from './sky';
import type { AppThemeName } from './unistyles';

export interface ThemeState {
  timeOfDay: TimeOfDay;
  accent: AccentName;
  woke: boolean;
  forcedSky: SkyName | null;
}

let state: ThemeState = {
  timeOfDay: 'auto',
  accent: 'coral',
  woke: false,
  forcedSky: null,
};

const listeners = new Set<() => void>();

function notify() {
  for (const l of listeners) l();
}

/** Push the currently-resolved theme name into Unistyles. */
function applyTheme() {
  const sky = resolveActiveSky(state);
  UnistylesRuntime.setTheme(themeName(sky, state.accent) as AppThemeName);
}

export function getThemeState(): ThemeState {
  return state;
}

export function setThemeState(patch: Partial<ThemeState>) {
  state = { ...state, ...patch };
  applyTheme();
  notify();
}

/** Convenience setters used across the app. */
export const setTimeOfDay = (timeOfDay: TimeOfDay) => setThemeState({ timeOfDay });
export const setAccent = (accent: AccentName) => setThemeState({ accent });
export const setWoke = (woke: boolean) => setThemeState({ woke });
export const setForcedSky = (forcedSky: SkyName | null) => setThemeState({ forcedSky });

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** React hook: subscribe to the theme settings. */
export function useThemeState(): ThemeState {
  return useSyncExternalStore(subscribe, getThemeState, getThemeState);
}
