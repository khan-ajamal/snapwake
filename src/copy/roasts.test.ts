import { pick, SW_COPY } from "./roasts";

describe("pick", () => {
  it("selects by seed, wrapping around the array", () => {
    const arr = ["a", "b", "c"];
    expect(pick(arr, 0)).toBe("a");
    expect(pick(arr, 1)).toBe("b");
    expect(pick(arr, 3)).toBe("a"); // 3 % 3 === 0
  });

  it("returns a member of the array when unseeded", () => {
    const arr = ["x", "y", "z"];
    expect(arr).toContain(pick(arr));
  });
});

describe("SW_COPY", () => {
  it("has all three roast levels for every category", () => {
    for (const category of [
      "ring",
      "snooze",
      "scan",
      "success",
      "wrongItem",
    ] as const) {
      for (const level of ["gentle", "cheeky", "savage"] as const) {
        expect(SW_COPY[category][level].length).toBeGreaterThan(0);
      }
    }
  });
});
