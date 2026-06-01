// sky.ts — pure sky/theme resolution, ported from the prototype's app.jsx.
// The store that pushes the resolved theme into Unistyles lives in unistyles.ts.

import type { AccentName, SkyName } from "./colors";

/** The user-facing "Sky" setting. */
export type TimeOfDay = "auto" | "night" | "day";

/** Ambient sky outside the wake-up loop (dawn is forced separately). */
export type AmbientSky = "night" | "day";

/**
 * Resolve the ambient sky from the Sky setting, the clock, and whether the
 * user has just woken. Auto = night before 6am / from 7pm, day otherwise;
 * once woke, auto flips to day. (Mirrors app.jsx.)
 */
export function resolveSky(
  timeOfDay: TimeOfDay,
  now: Date,
  woke: boolean,
): AmbientSky {
  if (timeOfDay === "night") return "night";
  if (timeOfDay === "day") return "day";
  const hour = now.getHours();
  const autoNight = hour < 6 || hour >= 19;
  return autoNight && !woke ? "night" : "day";
}

/** Unistyles theme key for a sky + accent combination. */
export function themeName(
  sky: SkyName,
  accent: AccentName,
): `${SkyName}_${AccentName}` {
  return `${sky}_${accent}`;
}

/** Inputs to the live sky used by the theme store. */
export interface SkyState {
  timeOfDay: TimeOfDay;
  woke: boolean;
  /** Pins the sky regardless of clock: 'dawn' during the wake-up loop, 'night' in onboarding. */
  forcedSky: SkyName | null;
}

/** The sky to actually render: a forced sky wins, otherwise the ambient resolution. */
export function resolveActiveSky(
  state: SkyState,
  now: Date = new Date(),
): SkyName {
  if (state.forcedSky) return state.forcedSky;
  return resolveSky(state.timeOfDay, now, state.woke);
}
