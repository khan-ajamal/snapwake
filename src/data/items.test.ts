import { randomItem, SW_ITEMS } from "./items";

describe("SW_ITEMS", () => {
  it("catalogs household challenge items with icon, name and hint", () => {
    expect(SW_ITEMS.length).toBeGreaterThanOrEqual(12);
    for (const item of SW_ITEMS) {
      expect(item.icon).toBeTruthy();
      expect(item.name).toBeTruthy();
      expect(item.hint).toBeTruthy();
    }
  });
});

describe("randomItem", () => {
  it("never returns the excluded item", () => {
    const excluded = SW_ITEMS[0];
    for (let r = 0; r < 1; r += 0.05) {
      const picked = randomItem(excluded.name, () => r);
      expect(picked.name).not.toBe(excluded.name);
    }
  });

  it("uses the injected rng to pick from the pool", () => {
    // rng 0 → first item of the (unfiltered) pool
    expect(randomItem(undefined, () => 0)).toBe(SW_ITEMS[0]);
  });
});
