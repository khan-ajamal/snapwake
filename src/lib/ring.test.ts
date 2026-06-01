import { formatRingDate, ringClock, snoozeLabel } from "./ring";

describe("snoozeLabel", () => {
  it('stays "Snooze" for the first three taps, then gives up', () => {
    expect(snoozeLabel(0)).toBe("Snooze");
    expect(snoozeLabel(2)).toBe("Snooze");
    expect(snoozeLabel(3)).toBe("still no");
    expect(snoozeLabel(9)).toBe("still no");
  });
});

describe("ringClock", () => {
  it("formats the alarm time with a zero-padded minute", () => {
    expect(ringClock({ h: 6, m: 40 })).toBe("6:40");
    expect(ringClock({ h: 7, m: 5 })).toBe("7:05");
  });
});

describe("formatRingDate", () => {
  it("formats weekday, month and day (en-US)", () => {
    expect(formatRingDate(new Date(2026, 0, 3))).toBe("Saturday, January 3");
  });
});
