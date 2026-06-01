import { getStreak, incrementStreak, resetStreak, setStreak } from "./streak";

it("starts at the seed and increments / sets / resets", () => {
  expect(getStreak()).toBe(7);
  incrementStreak();
  expect(getStreak()).toBe(8);
  setStreak(3);
  expect(getStreak()).toBe(3);
  resetStreak();
  expect(getStreak()).toBe(0);
});
