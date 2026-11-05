import { courseVi } from "@/lib/i18n/course-vi";
import { usePrefs } from "@/lib/i18n/prefs";

export function translate(locale: "en" | "vi", text: string): string {
  if (locale !== "vi") return text;
  return courseVi[text] ?? text;
}

export function useT() {
  const locale = usePrefs((state) => state.locale);
  const ready = usePrefs((state) => state.ready);
  return (text: string) => translate(ready ? locale : "en", text);
}
