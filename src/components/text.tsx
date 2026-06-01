// text.tsx — typographic atoms, ported from the prototype's CSS helpers
// (.display, .clock-num, .eyebrow, .mono) plus the base UI text.
//
// Colours follow the active sky theme through Unistyles `StyleSheet.create`
// dynamic functions — NOT `useUnistyles` — so a sky/accent change restyles the
// text natively without re-rendering these components. Callers pick a colour by
// semantic `tone` (e.g. `tone="accent"`); pass `color` only for a raw override.

import type { ReactNode } from "react";
import { Text, type StyleProp, type TextStyle } from "react-native";
import { StyleSheet } from "react-native-unistyles";
import { toneColor, type Tone } from "../theme/tones";
import { fontFamily, tracking } from "../theme/typography";

interface TextProps {
  children: ReactNode;
  size?: number;
  tone?: Tone;
  /** Raw colour override; wins over `tone`. */
  color?: string;
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  selectable?: boolean;
}

type UIWeight = "regular" | "medium" | "semibold" | "bold";
const UI_FAMILY: Record<UIWeight, string> = {
  regular: fontFamily.ui,
  medium: fontFamily.uiMedium,
  semibold: fontFamily.uiSemibold,
  bold: fontFamily.uiBold,
};

const TABULAR = ["tabular-nums"] as TextStyle["fontVariant"];

const styles = StyleSheet.create((theme) => ({
  display: (
    size: number,
    tone: Tone,
    override: string | undefined,
    heavy: boolean,
  ) => ({
    fontFamily: heavy ? fontFamily.displayHeavy : fontFamily.display,
    fontSize: size,
    letterSpacing: tracking.display * size,
    color: toneColor(theme, tone, override),
  }),
  clock: (size: number, tone: Tone, override: string | undefined) => ({
    fontFamily: fontFamily.displayClock,
    fontSize: size,
    letterSpacing: tracking.clock * size,
    color: toneColor(theme, tone, override),
    fontVariant: TABULAR,
  }),
  eyebrow: (size: number, tone: Tone, override: string | undefined) => ({
    fontFamily: fontFamily.mono,
    fontSize: size,
    letterSpacing: tracking.eyebrow * size,
    textTransform: "uppercase" as const,
    color: toneColor(theme, tone, override),
  }),
  mono: (
    size: number,
    tone: Tone,
    override: string | undefined,
    bold: boolean,
  ) => ({
    fontFamily: bold ? fontFamily.monoBold : fontFamily.mono,
    fontSize: size,
    color: toneColor(theme, tone, override),
  }),
  ui: (
    size: number,
    family: string,
    tone: Tone,
    override: string | undefined,
  ) => ({
    fontFamily: family,
    fontSize: size,
    color: toneColor(theme, tone, override),
  }),
}));

/** Bricolage Grotesque headline. `heavy` uses the 800 face (the AWAKE stamp). */
export function Display({
  children,
  size = 38,
  tone = "text",
  color,
  style,
  heavy = false,
  ...rest
}: TextProps & { heavy?: boolean }) {
  return (
    <Text {...rest} style={[styles.display(size, tone, color, heavy), style]}>
      {children}
    </Text>
  );
}

/** The big tabular clock readout (Bricolage SemiBold). */
export function ClockNum({
  children,
  size = 58,
  tone = "text",
  color,
  style,
  ...rest
}: TextProps) {
  return (
    <Text {...rest} style={[styles.clock(size, tone, color), style]}>
      {children}
    </Text>
  );
}

/** Uppercase mono label (Space Mono), defaults to the faint colour. */
export function Eyebrow({
  children,
  size = 11,
  tone = "faint",
  color,
  style,
  ...rest
}: TextProps) {
  return (
    <Text {...rest} style={[styles.eyebrow(size, tone, color), style]}>
      {children}
    </Text>
  );
}

/** Space Mono readout, defaults to the dim colour. `bold` uses the 700 face. */
export function Mono({
  children,
  size = 13,
  tone = "dim",
  color,
  style,
  bold = false,
  ...rest
}: TextProps & { bold?: boolean }) {
  return (
    <Text {...rest} style={[styles.mono(size, tone, color, bold), style]}>
      {children}
    </Text>
  );
}

/** Base UI text (Hanken Grotesk). */
export function AppText({
  children,
  size = 16,
  tone = "text",
  color,
  style,
  weight = "regular",
  ...rest
}: TextProps & { weight?: UIWeight }) {
  return (
    <Text
      {...rest}
      style={[styles.ui(size, UI_FAMILY[weight], tone, color), style]}
    >
      {children}
    </Text>
  );
}
