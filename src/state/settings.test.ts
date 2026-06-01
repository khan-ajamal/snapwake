import { getSettings, ROAST_OPTIONS, setSetting } from "./settings";

it("exposes the prototype defaults", () => {
  expect(getSettings()).toEqual({
    roast: "cheeky",
    difficulty: "easy",
    escalate: true,
    vibrate: true,
    reduceMotion: false,
  });
});

it("updates a single setting", () => {
  setSetting("roast", "savage");
  expect(getSettings().roast).toBe("savage");
  setSetting("vibrate", false);
  expect(getSettings().vibrate).toBe(false);
  setSetting("roast", "cheeky");
  setSetting("vibrate", true);
});

it("labels the three roast levels for the segmented control", () => {
  expect(ROAST_OPTIONS.map((o) => o.value)).toEqual([
    "gentle",
    "cheeky",
    "savage",
  ]);
  expect(ROAST_OPTIONS.map((o) => o.label)).toEqual([
    "Gentle",
    "Cheeky",
    "Savage",
  ]);
});
