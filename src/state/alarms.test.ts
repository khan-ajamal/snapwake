import {
  newAlarm,
  removeAlarm,
  SEED_ALARMS,
  toggleAlarm,
  upsertAlarm,
} from "./alarms";

describe("toggleAlarm", () => {
  it("flips `on` for the matching id only", () => {
    const before1 = SEED_ALARMS.find((a) => a.id === 1)!.on;
    const out = toggleAlarm(SEED_ALARMS, 2);
    expect(out.find((a) => a.id === 2)!.on).toBe(
      !SEED_ALARMS.find((a) => a.id === 2)!.on,
    );
    expect(out.find((a) => a.id === 1)!.on).toBe(before1);
  });
});

describe("upsertAlarm", () => {
  it("updates an existing alarm and strips the isNew flag", () => {
    const draft = { ...newAlarm(), id: 1, label: "Edited" };
    const out = upsertAlarm(SEED_ALARMS, draft);
    const updated = out.find((a) => a.id === 1)!;
    expect(updated.label).toBe("Edited");
    expect("isNew" in updated).toBe(false);
    expect(out.length).toBe(SEED_ALARMS.length);
  });

  it("appends when the alarm id is new", () => {
    const out = upsertAlarm(SEED_ALARMS, newAlarm());
    expect(out.length).toBe(SEED_ALARMS.length + 1);
  });
});

describe("removeAlarm", () => {
  it("deletes the alarm with the given id", () => {
    expect(removeAlarm(SEED_ALARMS, 1).some((a) => a.id === 1)).toBe(false);
  });
});

describe("newAlarm", () => {
  it("creates a 6:40 AM weekday draft flagged isNew", () => {
    const a = newAlarm();
    expect(a).toMatchObject({
      h: 6,
      m: 40,
      meridiem: "AM",
      on: true,
      isNew: true,
    });
    expect(a.days).toEqual([1, 2, 3, 4, 5]);
  });
});
