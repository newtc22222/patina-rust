import type { ReactNode } from "react";
import { Languages, Moon, Sun } from "lucide-react";
import { usePrefs, type Locale, type Theme } from "@/lib/i18n/prefs";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/cn";

function IconButton({
  pressed,
  label,
  onClick,
  children,
}: {
  pressed?: boolean;
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      aria-label={label}
      onClick={onClick}
      className={cn(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-line bg-card text-ink",
        pressed && "border-oxide bg-oxide-soft",
      )}
    >
      {children}
    </button>
  );
}

export function PrefsBar() {
  const t = useT();
  const theme = usePrefs((state) => state.theme);
  const locale = usePrefs((state) => state.locale);
  const setTheme = usePrefs((state) => state.setTheme);
  const setLocale = usePrefs((state) => state.setLocale);
  const dark = theme === "dark";
  const vietnamese = locale === "vi";

  return (
    <div className="flex items-center gap-1.5">
      <IconButton
        pressed={vietnamese}
        label={`${t("Language")}: ${vietnamese ? "VI" : "EN"}`}
        onClick={() => setLocale((vietnamese ? "en" : "vi") satisfies Locale)}
      >
        <Languages className="size-4" aria-hidden="true" />
      </IconButton>
      <IconButton
        pressed={dark}
        label={dark ? t("Dark") : t("Light")}
        onClick={() => setTheme((dark ? "light" : "dark") satisfies Theme)}
      >
        {dark ? (
          <Moon className="size-4" aria-hidden="true" />
        ) : (
          <Sun className="size-4" aria-hidden="true" />
        )}
      </IconButton>
    </div>
  );
}
