import { fmtCountdown, nextAlarm, timeToNext, type Alarm } from "./alarm";

const mk = (over: Partial<Alarm> = {}): Alarm => ({
  id: 1,
  h: 6,
  m: 40,
  meridiem: "AM",
  label: "Wake up",
  days: [1, 2, 3, 4, 5],
  on: true,
  difficulty: "easy",
  ...over,
});

describe("fmtCountdown", () => {
  it("breaks milliseconds into h/m/sec", () => {
    expect(fmtCountdown(0)).toEqual({ h: 0, m: 0, sec: 0 });
    expect(fmtCountdown(3_661_000)).toEqual({ h: 1, m: 1, sec: 1 });
  });

  it("clamps negative values to zero", () => {
    expect(fmtCountdown(-5000)).toEqual({ h: 0, m: 0, sec: 0 });
  });
});

describe("timeToNext", () => {
  it("returns ms until the alarm later today", () => {
    const now = new Date(2026, 0, 1, 5, 0, 0, 0); // 05:00
    expect(timeToNext(mk({ h: 6, m: 40, meridiem: "AM" }), now)).toBe(
      100 * 60 * 1000,
    ); // 1h40m
  });

  it("rolls to tomorrow when the time already passed today", () => {
    const now = new Date(2026, 0, 1, 7, 0, 0, 0); // 07:00, alarm 06:40 already gone
    expect(timeToNext(mk({ h: 6, m: 40, meridiem: "AM" }), now)).toBe(
      (23 * 60 + 40) * 60 * 1000,
    );
  });

  it("maps 12 AM to midnight and 12 PM to noon", () => {
    const base = new Date(2026, 0, 1, 0, 0, 0, 0);
    expect(timeToNext(mk({ h: 12, m: 0, meridiem: "PM" }), base)).toBe(
      12 * 60 * 60 * 1000,
    ); // noon
    // 12 AM is midnight == now, so it rolls a full day forward
    expect(timeToNext(mk({ h: 12, m: 0, meridiem: "AM" }), base)).toBe(
      24 * 60 * 60 * 1000,
    );
  });
});

describe("nextAlarm", () => {
  const now = new Date(2026, 0, 1, 5, 0, 0, 0);

  it("picks the soonest enabled alarm", () => {
    const a = mk({ id: 1, h: 9, m: 0, meridiem: "AM" });
    const b = mk({ id: 2, h: 6, m: 40, meridiem: "AM" });
    expect(nextAlarm([a, b], now)?.id).toBe(2);
  });

  it("ignores disabled alarms", () => {
    const a = mk({ id: 1, h: 6, m: 40, meridiem: "AM", on: false });
    const b = mk({ id: 2, h: 9, m: 0, meridiem: "AM", on: true });
    expect(nextAlarm([a, b], now)?.id).toBe(2);
  });

  it("returns null when nothing is enabled", () => {
    expect(nextAlarm([mk({ on: false })], now)).toBeNull();
  });
});
