import { createFileRoute } from "@tanstack/react-router";
import { CodeBlock } from "@/components/code-block";
import { ErrorFigure } from "@/components/error-figure";
import { Rich } from "@/components/rich";
import { compilerNotes } from "@/lib/course/errors";
import { useT } from "@/lib/i18n/use-t";

export const Route = createFileRoute("/errors")({
  head: () => ({
    meta: [{ title: "What the compiler is saying — Patina" }],
  }),
  component: ErrorsPage,
});

function ErrorsPage() {
  const t = useT();
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-16">
      <p className="font-mono text-sm text-oxide">{t("After the lessons")}</p>
      <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">{t("What the compiler is saying")}</h1>
      <p className="mt-4 text-lg text-ink-soft">
        {t(
          "Four notes from the first week. Each one is an ownership rule with a number on it. The line under the title is the first line rustc prints. This page does not compile your code.",
        )}
      </p>
      <nav className="mt-6 flex flex-wrap gap-2" aria-label={t("Error codes")}>
        {compilerNotes.map((note) => (
          <a
            key={note.code}
            href={`#${note.code}`}
            className="inline-flex min-h-11 items-center rounded-md border border-line px-3 font-mono text-sm text-ink"
          >
            {note.code}
          </a>
        ))}
      </nav>
      {compilerNotes.map((note) => (
        <article key={note.code} id={note.code} className="mt-14 scroll-mt-24 border-t border-line pt-8">
          <p className="font-mono text-sm text-oxide">{note.code}</p>
          <h2 className="mt-2 font-display text-3xl text-ink">{t(note.title)}</h2>
          <p className="mt-3 overflow-x-auto font-mono text-sm text-ink-soft">{note.message}</p>
          <div className="mt-6">
            <ErrorFigure kind={note.figure} />
          </div>
          <h3 className="mt-6 font-mono text-xs tracking-wide text-muted">{t("Who owns it")}</h3>
          <p className="mt-2 leading-relaxed text-ink-soft">
            <Rich text={t(note.owns)} />
          </p>
          <div className="mt-4">
            <CodeBlock code={note.broken} caption={t("This does not compile")} />
          </div>
          <h3 className="mt-6 font-mono text-xs tracking-wide text-muted">{t("A way through")}</h3>
          <p className="mt-2 leading-relaxed text-ink-soft">
            <Rich text={t(note.fix)} />
          </p>
          <div className="mt-4">
            <CodeBlock code={note.fixed} caption={t("One way through")} />
          </div>
        </article>
      ))}
    </main>
  );
}
