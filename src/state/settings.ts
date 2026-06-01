// settings.ts — app preferences (personality, wake-up, motion). Sky + accent
// live in theme-store; everything else lives here. Defaults mirror the
// prototype's TWEAK_DEFAULTS.

import { useSyncExternalStore } from "react";
import type { RoastLevel } from "@/copy/roasts";
import type { Difficulty } from "@/lib/alarm";
import { createStore } from "./create-store";

export interface AppSettings {
  roast: RoastLevel;
  difficulty: Difficulty;
  escalate: boolean;
  vibrate: boolean;
  reduceMotion: boolean;
}

const store = createStore<AppSettings>({
  roast: "cheeky",
  difficulty: "easy",
  escalate: true,
  vibrate: true,
  reduceMotion: false,
});

export const getSettings = store.get;

export function setSetting<K extends keyof AppSettings>(
  key: K,
  value: AppSettings[K],
) {
  store.update({ [key]: value } as Partial<AppSettings>);
}

export function useSettings(): AppSettings {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}

export const ROAST_OPTIONS: { value: RoastLevel; label: string }[] = [
  { value: "gentle", label: "Gentle" },
  { value: "cheeky", label: "Cheeky" },
  { value: "savage", label: "Savage" },
];
