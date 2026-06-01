import {
  DIFFICULTY_OPTIONS,
  difficultyHint,
  toggleDay,
  wheelIndex,
} from "./set-alarm";

describe("wheelIndex", () => {
  it("rounds the scroll offset to the nearest item index", () => {
    expect(wheelIndex(0, 46, 12)).toBe(0);
    expect(wheelIndex(92, 46, 12)).toBe(2);
    expect(wheelIndex(70, 46, 12)).toBe(2); // 70/46 = 1.52 → 2
  });

  it("clamps to the valid range", () => {
    expect(wheelIndex(-50, 46, 12)).toBe(0);
    expect(wheelIndex(99999, 46, 12)).toBe(11);
  });
});

describe("toggleDay", () => {
  it("removes a day that is already set", () => {
    expect(toggleDay([1, 2, 3], 2)).toEqual([1, 3]);
  });

  it("adds a missing day and keeps the list sorted", () => {
    expect(toggleDay([1, 3], 2)).toEqual([1, 2, 3]);
    expect(toggleDay([6, 0], 3)).toEqual([0, 3, 6]);
  });
});

describe("difficulty", () => {
  it("labels each difficulty for the segmented control", () => {
    expect(DIFFICULTY_OPTIONS.map((o) => o.value)).toEqual([
      "easy",
      "normal",
      "savage",
    ]);
    expect(DIFFICULTY_OPTIONS.map((o) => o.label)).toEqual([
      "One snap",
      "Two snaps",
      "Snap + walk",
    ]);
  });

  it("gives a hint line per difficulty", () => {
    expect(difficultyHint("easy")).toBe("snap one random item to dismiss");
    expect(difficultyHint("normal")).toBe("two different items, back to back");
    expect(difficultyHint("savage")).toBe(
      "snap an item in another room — no cheating from bed",
    );
  });
});
