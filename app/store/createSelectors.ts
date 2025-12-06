import { StoreApi, UseBoundStore } from "zustand";

type StoreBase<T extends object> = UseBoundStore<StoreApi<T>>;

type WithSelectors<TState extends object> = StoreBase<TState> & {
  use: {
    [K in keyof TState]: () => TState[K];
  };
};

export const createSelectors = <TState extends object>(
  _store: StoreBase<TState>,
): WithSelectors<TState> => {
  const store = _store as WithSelectors<TState>;
  store.use = {} as WithSelectors<TState>["use"];

  for (const k of Object.keys(store.getState())) {
    const key = k as keyof TState;

    store.use[key] = (() =>
      store((s) => s[key])) as WithSelectors<TState>["use"][typeof key];
  }

  return store;
};
