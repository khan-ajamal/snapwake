// alarm.ts — pure alarm math, ported from the prototype's home.jsx.
// Functions take an explicit `now` so they stay pure and testable (no Date.now
// in render — see React Compiler purity rules).

export type Meridiem = "AM" | "PM";
export type Difficulty = "easy" | "normal" | "savage";

export interface Alarm {
  id: number;
  h: number; // 1–12
  m: number; // 0–59
  meridiem: Meridiem;
  label: string;
  days: number[]; // 0 = Sun … 6 = Sat
  on: boolean;
  difficulty: Difficulty;
  isNew?: boolean;
}

/** 12-hour clock → 24-hour hour. 12 AM = 0 (midnight), 12 PM = 12 (noon). */
export function to24Hour(h: number, meridiem: Meridiem): number {
  return (h % 12) + (meridiem === "PM" ? 12 : 0);
}

/** Milliseconds until this alarm's next occurrence of its h:m time. */
export function timeToNext(
  alarm: Pick<Alarm, "h" | "m" | "meridiem">,
  now: Date = new Date(),
): number {
  const t = new Date(now);
  t.setHours(to24Hour(alarm.h, alarm.meridiem), alarm.m, 0, 0);
  if (t <= now) t.setDate(t.getDate() + 1);
  return t.getTime() - now.getTime();
}

/** Split a countdown in ms into whole hours / minutes / seconds (clamped at 0). */
export function fmtCountdown(ms: number): {
  h: number;
  m: number;
  sec: number;
} {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    h: Math.floor(s / 3600),
    m: Math.floor((s % 3600) / 60),
    sec: s % 60,
  };
}

/** The soonest-ringing enabled alarm, or null when none are enabled. */
export function nextAlarm(
  alarms: Alarm[],
  now: Date = new Date(),
): Alarm | null {
  const enabled = alarms.filter((a) => a.on);
  if (enabled.length === 0) return null;
  return enabled
    .map((a) => ({ a, ms: timeToNext(a, now) }))
    .sort((x, y) => x.ms - y.ms)[0].a;
}
