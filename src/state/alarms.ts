// The alarm list: seed data, pure reducers, and a store hook.
// Pure reducers are unit-tested; the store is thin glue over useSyncExternalStore.

import { useSyncExternalStore } from 'react';
import type { Alarm } from '@/lib/alarm';

export const SEED_ALARMS: Alarm[] = [
  { id: 1, h: 6, m: 40, meridiem: 'AM', label: 'Wake up', days: [1, 2, 3, 4, 5], on: true, difficulty: 'easy' },
  {
    id: 2,
    h: 7,
    m: 15,
    meridiem: 'AM',
    label: 'Real wake up',
    days: [1, 2, 3, 4, 5],
    on: false,
    difficulty: 'normal',
  },
  {
    id: 3,
    h: 9,
    m: 0,
    meridiem: 'AM',
    label: 'Weekend mercy',
    days: [0, 6],
    on: true,
    difficulty: 'easy',
  },
];

/** A fresh draft alarm (mirrors home.jsx newAlarm). */
export function newAlarm(): Alarm {
  return {
    id: Date.now(),
    h: 6,
    m: 40,
    meridiem: 'AM',
    label: 'Wake up',
    days: [1, 2, 3, 4, 5],
    on: true,
    difficulty: 'easy',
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
  return alarms.some((a) => a.id === alarm.id) ? alarms.map((a) => (a.id === alarm.id ? clean : a)) : [...alarms, clean];
}

export function removeAlarm(alarms: Alarm[], id: number): Alarm[] {
  return alarms.filter((a) => a.id !== id);
}

let state: Alarm[] = SEED_ALARMS;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function getAlarms(): Alarm[] {
  return state;
}

function setAlarms(next: Alarm[]) {
  state = next;
  emit();
}

export const actions = {
  toggle: (id: number) => setAlarms(toggleAlarm(state, id)),
  upsert: (alarm: Alarm) => setAlarms(upsertAlarm(state, alarm)),
  remove: (id: number) => setAlarms(removeAlarm(state, id)),
};

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** React hook: subscribe to the alarm list. */
export function useAlarms(): Alarm[] {
  return useSyncExternalStore(subscribe, getAlarms, getAlarms);
}
