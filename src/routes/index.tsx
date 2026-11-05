import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { lessons, pad, resumeLesson, tracks } from "@/lib/course/lessons";
import { useProgress } from "@/lib/course/progress";
import { useT } from "@/lib/i18n/use-t";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Patina — Learn Rust before the compiler raises its voice" }],
  }),
  component: Home,
});

const rules = [
  {
    n: "01",
    title: "One owner",
    body: "Every value has a single owner. Assigning a String moves it. The old name stops working.",
  },
  {
    n: "02",
    title: "Borrow to look",
    body: "Shared reads, or one writer. Not both. A borrow ends at its last use.",
  },
  {
    n: "03",
    title: "Drop is automatic",
    body: "When the owner ends, the value is freed. No free(). No garbage collector for ordinary values.",
  },
];

function Home() {
  const ready = useProgress((state) => state.ready);
  const done = useProgress((state) => state.done);
  const last = useProgress((state) => state.last);
  const answers = useProgress((state) => state.answers);
  const reset = useProgress((state) => state.reset);
  const [armed, setArmed] = useState(false);
  const finished = ready ? done.filter((slug) => lessons.some((lesson) => lesson.slug === slug)) : [];
  const resume = resumeLesson(finished, ready ? last : null);
  const complete = ready && finished.length === lessons.length;
  const dirty = ready && (finished.length > 0 || last !== null || Object.keys(answers).length > 0);
  const width = `${(finished.length / lessons.length) * 100}%`;
  const t = useT();

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-16">
      <p className="font-mono text-sm text-oxide">{t("Eighteen lessons · about three hours")}</p>
      <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium leading-tight text-ink md:text-6xl">
        {complete
          ? t("You can read Rust now.")
          : t("Learn Rust before the compiler raises its voice.")}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
        {complete
          ? t(
              "The further lessons are in you now: iterators, maps, modules, and the traits you actually call. The pocket sheet is the page worth keeping open.",
            )
          : t(
              "Ownership, borrows, and the types you will actually use. For someone who can already read a little code, and has not written Rust.",
            )}
      </p>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-soft">
        {t("When you can read this, the next course is")}{" "}
        <a
          href="https://temper-axum.netlify.app"
          className="text-ink underline decoration-line underline-offset-4 hover:decoration-oxide"
        >
          Temper
        </a>
        {t(". It teaches Axum and does not replace this one.")}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        {resume ? (
          <Link to="/lessons/$slug" params={{ slug: resume.slug }} className={buttonVariants()}>
            {finished.length === 0
              ? t("Start the path")
              : `${t("Continue")} · ${t(resume.title)}`}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        ) : (
          <Link to="/sheet" className={buttonVariants()}>
            {t("Open the pocket sheet")}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        )}
        <p className="font-mono text-sm text-muted tabular-nums">
          {t("{count} of {total} complete")
            .replace("{count}", String(finished.length))
            .replace("{total}", String(lessons.length))}
        </p>
      </div>
      <div
        className="mt-6 h-1 max-w-xs bg-paper-2"
        role="progressbar"
        aria-valuenow={finished.length}
        aria-valuemin={0}
        aria-valuemax={lessons.length}
        aria-label="Lessons completed"
      >
        <div className="h-1 bg-oxide" style={{ width }} />
      </div>

      <ol className="mt-12 grid gap-3 sm:grid-cols-3">
        {rules.map((rule) => (
          <li key={rule.n} className="border-t-2 border-oxide bg-card px-4 py-4">
            <p className="font-display text-2xl text-oxide italic">{rule.n}</p>
            <h2 className="mt-2 font-display text-xl text-ink">{t(rule.title)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t(rule.body)}</p>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-sm text-ink-soft">
        <Link to="/errors" className="text-ink underline decoration-line underline-offset-4 hover:decoration-oxide">
          {t("What the compiler is saying")}
        </Link>
        <span className="text-muted"> — E0382, E0502, E0499, E0596.</span>
      </p>

      <section className="mt-16" aria-labelledby="path-heading">
        <h2 id="path-heading" className="font-display text-3xl text-ink">
          {t("The path")}
        </h2>
        {tracks().map((track) => (
          <div key={track.name} className="mt-8">
            <h3 className="font-mono text-sm text-muted">{t(track.name)}</h3>
            <ul className="mt-2 border-t border-line">
              {track.lessons.map((lesson) => {
                const isDone = finished.includes(lesson.slug);
                return (
                  <li key={lesson.slug}>
                    <Link
                      to="/lessons/$slug"
                      params={{ slug: lesson.slug }}
                      className="flex min-h-14 items-center gap-4 border-b border-line py-3"
                    >
                      <span className="w-8 shrink-0 font-display text-lg text-oxide italic tabular-nums">
                        {pad(lesson.number)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-xl text-ink">{t(lesson.title)}</span>
                        <span className="mt-0.5 hidden text-sm text-muted sm:block">{t(lesson.summary)}</span>
                      </span>
                      <span className="shrink-0 font-mono text-xs text-muted tabular-nums">
                        {lesson.minutes} {t("min")}
                      </span>
                      {isDone ? (
                        <Check className="size-4 shrink-0 text-oxide" aria-label="Completed" />
                      ) : (
                        <span className="size-4 shrink-0" aria-hidden="true" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </section>

      {dirty ? (
        <button
          type="button"
          className={cn("mt-10 font-mono text-sm text-muted underline-offset-4 hover:text-ink hover:underline")}
          onClick={() => {
            if (!armed) {
              setArmed(true);
              return;
            }
            reset();
            setArmed(false);
          }}
        >
          {armed ? t("Confirm reset") : t("Reset progress on this browser")}
        </button>
      ) : (
        <p className="mt-10 text-sm text-muted">{t("Your place is saved in this browser. No account.")}</p>
      )}
    </main>
  );
}
