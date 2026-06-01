// ring.ts - pure helpers for the alarm Ring screen.

/** The static snooze button's label - it never snoozes; after 3 taps it gives up. */
export function snoozeLabel(taps: number): string {
  return taps >= 3 ? "still no" : "Snooze";
}

/** "6:40" - the alarm's 12-hour time with a zero-padded minute. */
export function ringClock(alarm: { h: number; m: number }): string {
  return `${alarm.h}:${String(alarm.m).padStart(2, "0")}`;
}

/** "Saturday, January 3" - the long date readout under the clock. */
export function formatRingDate(now: Date): string {
  return now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}
