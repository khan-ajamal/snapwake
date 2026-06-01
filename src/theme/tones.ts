// tones.ts — semantic colour names shared by the text + icon atoms, resolved
// against the active sky theme inside Unistyles `StyleSheet.create`.

import type { AppTheme } from "./unistyles";
import { colors } from "./colors";

export type Tone =
  | "text"
  | "dim"
  | "faint"
  | "accent"
  | "accentBright"
  | "accentDeep"
  | "onAccent";

/** Resolve a tone (or a raw override) to a colour string against a theme. */
export function toneColor(
  theme: AppTheme,
  tone: Tone,
  override?: string,
): string {
  return (
    override ?? (tone === "onAccent" ? colors.brand.onAccent : theme[tone])
  );
}
