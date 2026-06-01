// Repeat-days indicator, ported from home.jsx DayDots.
// "once" (no days), "every day" (all 7), otherwise S M T W T F S with the
// active days in the accent color. Colours come from the text atoms' `tone`,
// so there is no useUnistyles here.

import { View } from "react-native";
import { AppText, Mono } from "./text";

const LETTERS = ["S", "M", "T", "W", "T", "F", "S"];

export function DayDots({ days }: { days: number[] }) {
  if (!days || days.length === 0)
    return (
      <Mono size={12.5} tone="faint">
        once
      </Mono>
    );
  if (days.length === 7)
    return (
      <Mono size={12.5} tone="faint">
        every day
      </Mono>
    );

  return (
    <View testID="day-dots" style={{ flexDirection: "row", gap: 3 }}>
      {LETTERS.map((letter, i) => {
        const on = days.includes(i);
        return (
          <AppText
            key={i}
            weight="bold"
            size={10.5}
            tone={on ? "accent" : "faint"}
            style={{ width: 13, textAlign: "center", opacity: on ? 1 : 0.4 }}
          >
            {letter}
          </AppText>
        );
      })}
    </View>
  );
}
