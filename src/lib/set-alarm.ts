// set-alarm.ts — pure helpers for the create/edit alarm sheet (setalarm.jsx).

import type { Difficulty } from "./alarm";

/** Item height of the scroll wheel, in px (matches the prototype's ITEM). */
export const WHEEL_ITEM = 46;

/** Round a scroll offset to the nearest wheel item index, clamped to range. */
export function wheelIndex(
  offsetY: number,
  itemHeight: number,
  count: number,
): number {
  return Math.max(0, Math.min(count - 1, Math.round(offsetY / itemHeight)));
}

/** Toggle a weekday (0–6) in the repeat list, keeping it numerically sorted. */
export function toggleDay(days: number[], day: number): number[] {
  return days.includes(day)
    ? days.filter((d) => d !== day)
    : [...days, day].sort((a, b) => a - b);
}

export const DIFFICULTY_OPTIONS: { value: Difficulty; label: string }[] = [
  { value: "easy", label: "One snap" },
  { value: "normal", label: "Two snaps" },
  { value: "savage", label: "Snap + walk" },
];

export function difficultyHint(difficulty: Difficulty): string {
  if (difficulty === "easy") return "snap one random item to dismiss";
  if (difficulty === "normal") return "two different items, back to back";
  return "snap an item in another room — no cheating from bed";
}
