import { buildProofCalendar, recentProofs, STAT_TILES } from "./stats";
import { SW_ITEMS } from "@/data/items";

const NOW = new Date(2026, 0, 31, 9, 0, 0, 0);

describe("buildProofCalendar", () => {
  it("returns 35 cells", () => {
    expect(buildProofCalendar(7, NOW)).toHaveLength(35);
  });
  it("marks the most-recent `streak` days as nailed (level 1)", () => {
    const cells = buildProofCalendar(7, NOW);
    // the last `streak` cells are within the streak
    expect(cells.slice(35 - 7).every((c) => c.level === 1)).toBe(true);
  });
  it("is deterministic for a given seed", () => {
    expect(buildProofCalendar(7, NOW, 35, 123)).toEqual(
      buildProofCalendar(7, NOW, 35, 123),
    );
  });
});

describe("recentProofs", () => {
  it("returns the requested count with sane seconds", () => {
    const proofs = recentProofs(SW_ITEMS, NOW, 6, 1);
    expect(proofs).toHaveLength(6);
    for (const p of proofs) {
      expect(p.secs).toBeGreaterThanOrEqual(8);
      expect(p.secs).toBeLessThanOrEqual(29);
      expect(p.item).toBeTruthy();
    }
  });
});

describe("STAT_TILES", () => {
  it("has the four headline tiles", () => {
    expect(STAT_TILES.map((t) => t.label)).toEqual([
      "Best streak",
      "Avg. proof time",
      "Items snapped",
      "Snoozes used",
    ]);
  });
});
