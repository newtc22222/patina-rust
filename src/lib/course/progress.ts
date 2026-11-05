import { useEffect } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type ProgressState = {
  ready: boolean;
  done: string[];
  answers: Record<string, string>;
  last: string | null;
  setAnswer: (id: string, choice: string) => void;
  markDone: (slug: string) => void;
  setLast: (slug: string) => void;
  reset: () => void;
  setReady: () => void;
};

const memoryStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      ready: false,
      done: [],
      answers: {},
      last: null,
      setAnswer: (id, choice) =>
        set((state) => ({ answers: { ...state.answers, [id]: choice } })),
      markDone: (slug) =>
        set((state) => ({
          done: state.done.includes(slug) ? state.done : [...state.done, slug],
          last: slug,
        })),
      setLast: (last) => set({ last }),
      reset: () => set({ done: [], answers: {}, last: null }),
      setReady: () => set({ ready: true }),
    }),
    {
      name: "patina-progress",
      skipHydration: true,
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? memoryStorage : localStorage,
      ),
      partialize: (state) => ({
        done: state.done,
        answers: state.answers,
        last: state.last,
      }),
    },
  ),
);

export function useHydrateProgress() {
  const setReady = useProgress((state) => state.setReady);
  useEffect(() => {
    const api = useProgress.persist;
    const unsub = api.onFinishHydration(() => setReady());
    if (api.hasHydrated()) setReady();
    else void api.rehydrate();
    return unsub;
  }, [setReady]);
}
