// The alarm list: seed data, pure reducers, and a store hook.
// Pure reducers are unit-tested; the store is thin glue over useSyncExternalStore.

import { useSyncExternalStore } from "react";
import type { Alarm } from "@/lib/alarm";
import { createStore } from "./create-store";

export const SEED_ALARMS: Alarm[] = [
  {
    id: 1,
    h: 6,
    m: 40,
    meridiem: "AM",
    label: "Wake up",
    days: [1, 2, 3, 4, 5],
    on: true,
    difficulty: "easy",
  },
  {
    id: 2,
    h: 7,
    m: 15,
    meridiem: "AM",
    label: "Real wake up",
    days: [1, 2, 3, 4, 5],
    on: false,
    difficulty: "normal",
  },
  {
    id: 3,
    h: 9,
    m: 0,
    meridiem: "AM",
    label: "Weekend mercy",
    days: [0, 6],
    on: true,
    difficulty: "easy",
  },
];

/** A fresh draft alarm (mirrors home.jsx newAlarm). */
export function newAlarm(): Alarm {
  return {
    id: Date.now(),
    h: 6,
    m: 40,
    meridiem: "AM",
    label: "Wake up",
    days: [1, 2, 3, 4, 5],
    on: true,
    difficulty: "easy",
    isNew: true,
  };
}

export function toggleAlarm(alarms: Alarm[], id: number): Alarm[] {
  return alarms.map((a) => (a.id === id ? { ...a, on: !a.on } : a));
}

/** Update an existing alarm (by id) or append a new one; always strips isNew. */
export function upsertAlarm(alarms: Alarm[], alarm: Alarm): Alarm[] {
  const clean: Alarm = { ...alarm };
  delete clean.isNew;
  return alarms.some((a) => a.id === alarm.id)
    ? alarms.map((a) => (a.id === alarm.id ? clean : a))
    : [...alarms, clean];
}

export function removeAlarm(alarms: Alarm[], id: number): Alarm[] {
  return alarms.filter((a) => a.id !== id);
}

const store = createStore<Alarm[]>(SEED_ALARMS);

export const actions = {
  toggle: (id: number) => store.set(toggleAlarm(store.get(), id)),
  upsert: (alarm: Alarm) => store.set(upsertAlarm(store.get(), alarm)),
  remove: (id: number) => store.set(removeAlarm(store.get(), id)),
};

/** React hook: subscribe to the alarm list. */
export function useAlarms(): Alarm[] {
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}
