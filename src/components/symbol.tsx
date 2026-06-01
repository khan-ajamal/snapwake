// symbol.tsx — SF Symbol (expo-symbols) tinted by the active theme.
// Used for UI icons that should echo the native tab bar (bell, flame, …).
// The tint follows a semantic `tone` reactively via withUnistyles `uniProps`
// (theme → props on the native view, no useUnistyles, parent stays stable).

import { SymbolView, type SymbolViewProps } from "expo-symbols";
import { withUnistyles } from "react-native-unistyles";
import { toneColor, type Tone } from "@/theme/tones";

const UniSymbol = withUnistyles(SymbolView);

export interface SymbolIconProps {
  name: SymbolViewProps["name"];
  size?: number;
  weight?: SymbolViewProps["weight"];
  /** Semantic theme colour (default `text`). */
  tone?: Tone;
  /** Raw colour override; wins over `tone`. */
  color?: string;
  style?: SymbolViewProps["style"];
}

// NOTE: do NOT name this `Symbol` — it shadows the global `Symbol`, and Babel's
// destructuring helpers (`_slicedToArray`) reference `Symbol.iterator`, which
// then resolves to undefined → "undefined is not a function" at runtime.
export function SymbolIcon({
  name,
  size = 24,
  weight = "medium",
  tone = "text",
  color,
  style,
}: SymbolIconProps) {
  return (
    <UniSymbol
      name={name}
      size={size}
      weight={weight}
      style={style}
      uniProps={(theme) => ({ tintColor: toneColor(theme, tone, color) })}
    />
  );
}
