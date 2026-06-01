import { resolveActiveSky, resolveSky, themeName } from "./sky";

describe("resolveSky", () => {
  it("pins to the manual choice regardless of clock", () => {
    expect(resolveSky("night", new Date(2026, 0, 1, 10), false)).toBe("night");
    expect(resolveSky("day", new Date(2026, 0, 1, 2), false)).toBe("day");
  });

  it("auto: night before 6am or from 7pm, day otherwise", () => {
    expect(resolveSky("auto", new Date(2026, 0, 1, 5), false)).toBe("night");
    expect(resolveSky("auto", new Date(2026, 0, 1, 6), false)).toBe("day");
    expect(resolveSky("auto", new Date(2026, 0, 1, 18), false)).toBe("day");
    expect(resolveSky("auto", new Date(2026, 0, 1, 19), false)).toBe("night");
  });

  it("auto: flips to day once woke, even at night", () => {
    expect(resolveSky("auto", new Date(2026, 0, 1, 4), true)).toBe("day");
  });
});

describe("resolveActiveSky", () => {
  const night = new Date(2026, 0, 1, 4); // would be night under auto

  it("honours a forced sky over everything else", () => {
    expect(
      resolveActiveSky(
        { timeOfDay: "day", woke: true, forcedSky: "dawn" },
        night,
      ),
    ).toBe("dawn");
    expect(
      resolveActiveSky(
        { timeOfDay: "day", woke: false, forcedSky: "night" },
        night,
      ),
    ).toBe("night");
  });

  it("falls back to ambient resolution when nothing is forced", () => {
    expect(
      resolveActiveSky(
        { timeOfDay: "auto", woke: false, forcedSky: null },
        night,
      ),
    ).toBe("night");
    expect(
      resolveActiveSky(
        { timeOfDay: "auto", woke: true, forcedSky: null },
        night,
      ),
    ).toBe("day");
  });
});

describe("themeName", () => {
  it("joins sky and accent", () => {
    expect(themeName("night", "coral")).toBe("night_coral");
    expect(themeName("dawn", "iris")).toBe("dawn_iris");
    expect(themeName("day", "mint")).toBe("day_mint");
  });
});
