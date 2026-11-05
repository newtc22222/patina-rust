import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Rich } from "@/components/rich";
import { terms } from "@/lib/course/glossary";
import { useT } from "@/lib/i18n/use-t";

export const Route = createFileRoute("/glossary")({
  head: () => ({
    meta: [{ title: "Glossary — Patina" }],
  }),
  component: GlossaryPage,
});

function GlossaryPage() {
  const t = useT();
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      terms.filter((term) => {
        if (needle.length === 0) return true;
        const name = t(term.name).toLowerCase();
        const body = t(term.body).toLowerCase();
        return name.includes(needle) || body.includes(needle) || term.name.toLowerCase().includes(needle);
      }),
    [needle, t],
  );

  return (
    <main className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-16">
      <p className="font-mono text-sm text-oxide">{t("Reference")}</p>
      <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">{t("Glossary")}</h1>
      <p className="mt-4 text-lg text-ink-soft">
        {t("The words the compiler assumes you already accepted. Short definitions, in course order of appearance.")}
      </p>
      <label className="mt-8 block">
        <span className="font-mono text-xs text-muted">{t("Find a term")}</span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("ownership, borrow, Option")}
          className="mt-1 min-h-11 w-full rounded-md border border-line bg-card px-3 text-ink placeholder:text-muted"
        />
      </label>
      {filtered.length === 0 ? (
        <p className="mt-8 text-ink-soft">{t("No term matches.")}</p>
      ) : (
        <dl className="mt-8 border-t border-line">
          {filtered.map((term) => (
            <div key={term.slug} id={term.slug} className="border-b border-line py-5">
              <dt className="font-display text-2xl text-ink">{t(term.name)}</dt>
              <dd className="mt-2 leading-relaxed text-ink-soft">
                <Rich text={t(term.body)} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </main>
  );
}
