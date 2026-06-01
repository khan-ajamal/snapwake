import { buildConfetti } from "./confetti";

describe("buildConfetti", () => {
  it("builds the requested number of pieces", () => {
    expect(buildConfetti(1, 46)).toHaveLength(46);
  });

  it("is deterministic for a given seed", () => {
    expect(buildConfetti(7)).toEqual(buildConfetti(7));
  });

  it("produces sane piece geometry", () => {
    for (const b of buildConfetti(3, 30)) {
      expect(b.w).toBeGreaterThanOrEqual(7);
      expect(b.w).toBeLessThanOrEqual(14);
      expect(b.colorIndex).toBeGreaterThanOrEqual(0);
      expect(b.colorIndex).toBeLessThanOrEqual(5);
      expect(typeof b.round).toBe("boolean");
    }
  });
});
