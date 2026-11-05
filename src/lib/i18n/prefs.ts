import { useEffect } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type Theme = "light" | "dark";
export type Locale = "en" | "vi";

type PrefsState = {
  ready: boolean;
  theme: Theme;
  locale: Locale;
  setTheme: (theme: Theme) => void;
  setLocale: (locale: Locale) => void;
  setReady: () => void;
};

const memoryStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

function applyPrefs(theme: Theme, locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  document.documentElement.lang = locale === "vi" ? "vi" : "en";
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      ready: false,
      theme: "light",
      locale: "en",
      setTheme: (theme) => {
        applyPrefs(theme, usePrefs.getState().locale);
        set({ theme });
      },
      setLocale: (locale) => {
        applyPrefs(usePrefs.getState().theme, locale);
        set({ locale });
      },
      setReady: () => set({ ready: true }),
    }),
    {
      name: "patina-prefs",
      skipHydration: true,
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? memoryStorage : localStorage,
      ),
      partialize: (state) => ({ theme: state.theme, locale: state.locale }),
    },
  ),
);

export function useHydratePrefs() {
  const setReady = usePrefs((state) => state.setReady);
  useEffect(() => {
    const api = usePrefs.persist;
    const finish = () => {
      const { theme, locale } = usePrefs.getState();
      applyPrefs(theme, locale);
      setReady();
    };
    const unsub = api.onFinishHydration(finish);
    if (api.hasHydrated()) finish();
    else void api.rehydrate();
    return unsub;
  }, [setReady]);
}
