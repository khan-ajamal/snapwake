import { createStore } from "./create-store";

it("gets, sets, updates, and notifies subscribers", () => {
  const store = createStore({ n: 1 });
  const listener = jest.fn();
  const unsubscribe = store.subscribe(listener);

  store.set({ n: 2 });
  expect(store.get().n).toBe(2);
  expect(listener).toHaveBeenCalledTimes(1);

  store.update({ n: 3 });
  expect(store.get().n).toBe(3);
  expect(listener).toHaveBeenCalledTimes(2);

  unsubscribe();
  store.set({ n: 4 });
  expect(store.get().n).toBe(4);
  expect(listener).toHaveBeenCalledTimes(2); // no longer notified
});
