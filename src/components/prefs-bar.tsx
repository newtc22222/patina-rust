import { usePrefs, type Locale, type Theme } from "@/lib/i18n/prefs";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/cn";

export function PrefsBar() {
  const t = useT();
  const theme = usePrefs((state) => state.theme);
  const locale = usePrefs((state) => state.locale);
  const setTheme = usePrefs((state) => state.setTheme);
  const setLocale = usePrefs((state) => state.setLocale);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <div className="flex items-center gap-1">
      <div className="flex rounded-md border border-line p-0.5" role="group" aria-label={t("Language")}>
        {(["en", "vi"] as Locale[]).map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={locale === id}
            onClick={() => setLocale(id)}
            className={cn(
              "min-h-11 min-w-11 rounded-sm px-2 font-mono text-xs",
              locale === id ? "bg-oxide-soft text-ink" : "text-muted hover:text-ink",
            )}
          >
            {id === "en" ? "EN" : "VI"}
          </button>
        ))}
      </div>
      <button
        type="button"
        aria-pressed={theme === "dark"}
        onClick={() => setTheme(next)}
        className="inline-flex min-h-11 items-center rounded-md border border-line px-2.5 font-mono text-xs text-ink"
      >
        {theme === "dark" ? t("Light") : t("Dark")}
      </button>
    </div>
  );
}
