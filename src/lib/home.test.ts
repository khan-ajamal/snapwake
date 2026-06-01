import { formatRingsIn, greeting } from "./home";

describe("greeting", () => {
  it.each([
    [2, "Still up?"],
    [5, "Good morning"],
    [11, "Good morning"],
    [12, "Good afternoon"],
    [17, "Good afternoon"],
    [18, "Good evening"],
    [23, "Good evening"],
  ])("hour %i -> %s", (hour, expected) => {
    expect(greeting(new Date(2026, 0, 1, hour))).toBe(expected);
  });
});

describe("formatRingsIn", () => {
  it("shows hours + minutes when at least an hour away", () => {
    expect(formatRingsIn({ h: 1, m: 40, sec: 5 })).toBe("1h 40m");
  });

  it("shows minutes + seconds under an hour", () => {
    expect(formatRingsIn({ h: 0, m: 5, sec: 12 })).toBe("5m 12s");
  });
});
