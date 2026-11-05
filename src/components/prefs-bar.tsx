import type { ReactNode } from "react";
import { Moon, Sun } from "lucide-react";
import { usePrefs, type Locale, type Theme } from "@/lib/i18n/prefs";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/cn";

function Toggle({
  checked,
  onChange,
  label,
  text,
  icon,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  text?: string;
  icon?: ReactNode;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-line bg-card pr-2.5 pl-1.5"
    >
      <span className="relative h-6 w-11 rounded-full bg-paper-2" aria-hidden="true">
        <span
          className={cn(
            "absolute top-0.5 left-0.5 flex size-5 items-center justify-center rounded-full bg-oxide text-paper motion-safe:transition-transform",
            checked && "translate-x-5",
          )}
        >
          {icon}
        </span>
      </span>
      {text ? <span className="font-mono text-xs text-ink">{text}</span> : null}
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
      <Toggle
        checked={vietnamese}
        onChange={(next) => setLocale((next ? "vi" : "en") satisfies Locale)}
        label={t("Language")}
        text={vietnamese ? "VI" : "EN"}
      />
      <Toggle
        checked={dark}
        onChange={(next) => setTheme((next ? "dark" : "light") satisfies Theme)}
        label={dark ? t("Dark") : t("Light")}
        icon={dark ? <Moon className="size-3" aria-hidden="true" /> : <Sun className="size-3" aria-hidden="true" />}
      />
    </div>
  );
}
