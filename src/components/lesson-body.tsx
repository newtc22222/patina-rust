import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { OwnerStepper } from "@/components/owner-stepper";
import { Quiz } from "@/components/quiz";
import { Rich } from "@/components/rich";
import { SnippetPick } from "@/components/snippet-pick";
import { TopicFigure } from "@/components/topic-figure";
import { buttonVariants } from "@/components/ui/button";
import { lessons, neighbors, pad } from "@/lib/course/lessons";
import { useProgress } from "@/lib/course/progress";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/cn";
import type { Lesson } from "@/lib/course/types";
import { useEffect } from "react";

export function LessonBody({ lesson }: { lesson: Lesson }) {
  const { prev, next } = neighbors(lesson.slug);
  const ready = useProgress((state) => state.ready);
  const done = useProgress((state) => state.done);
  const setLast = useProgress((state) => state.setLast);
  const navigate = useNavigate();
  const finished = ready && done.includes(lesson.slug);
  const t = useT();

  useEffect(() => {
    if (!ready) return;
    setLast(lesson.slug);
  }, [ready, lesson.slug, setLast]);

  return (
    <div className="lg:flex">
      <aside className="sidebar-scroll hidden w-64 shrink-0 overflow-y-auto border-r border-line px-4 py-6 lg:block">
        <p className="px-2 font-mono text-xs text-muted">{t("The path")}</p>
        <ol className="mt-3 space-y-1">
          {lessons.map((item) => {
            const current = item.slug === lesson.slug;
            const complete = ready && done.includes(item.slug);
            return (
              <li key={item.slug}>
                <Link
                  to="/lessons/$slug"
                  params={{ slug: item.slug }}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "flex min-h-11 items-baseline gap-2 rounded-md px-2 py-2 text-sm",
                    current ? "bg-oxide-soft text-ink" : "text-ink-soft hover:bg-paper-2",
                  )}
                >
                  <span className="w-6 shrink-0 font-mono text-xs text-oxide tabular-nums">
                    {pad(item.number)}
                  </span>
                  <span className="min-w-0 flex-1">{t(item.title)}</span>
                  {complete ? <span className="sr-only">Completed</span> : null}
                </Link>
              </li>
            );
          })}
        </ol>
      </aside>
      <article className="min-w-0 flex-1 px-5 py-8 md:px-10 md:py-12">
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-sm text-oxide">
            {t(lesson.track)} · {t("Lesson")} {pad(lesson.number)} · {lesson.minutes} {t("min")}
            {finished ? ` · ${t("done")}` : ""}
          </p>
          <h1 className="mt-2 font-display text-4xl font-medium text-ink md:text-5xl">{t(lesson.title)}</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t(lesson.summary)}</p>
          <TopicFigure slug={lesson.slug} />
          <label className="mt-6 block lg:hidden">
            <span className="font-mono text-xs text-muted">{t("Jump")}</span>
            <select
              className="mt-1 min-h-11 w-full rounded-md border border-line bg-card px-3 text-ink"
              value={lesson.slug}
              onChange={(event) => {
                void navigate({
                  to: "/lessons/$slug",
                  params: { slug: event.target.value },
                });
              }}
            >
              {lessons.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {pad(item.number)} {t(item.title)}
                </option>
              ))}
            </select>
          </label>
          <div className="mt-8 space-y-5 text-base leading-relaxed text-ink-soft md:text-lg">
            {lesson.blocks.map((block, index) => {
              if (block.type === "p") {
                return (
                  <p key={index}>
                    <Rich text={t(block.text)} />
                  </p>
                );
              }
              if (block.type === "h") {
                return (
                  <h2 key={index} className="pt-4 font-display text-2xl text-ink md:text-3xl">
                    {t(block.text)}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={index} className="list-disc space-y-2 pl-5">
                    {block.items.map((item) => (
                      <li key={item}>
                        <Rich text={t(item)} />
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "callout") {
                return (
                  <aside key={index} className="border-l-2 border-oxide bg-card px-4 py-3">
                    <p className="font-mono text-xs tracking-wide text-oxide">{t(block.title)}</p>
                    <p className="mt-2 text-base text-ink-soft">
                      <Rich text={t(block.text)} />
                    </p>
                  </aside>
                );
              }
              if (block.type === "code") {
                return (
                  <CodeBlock
                    key={index}
                    code={block.code}
                    caption={block.caption ? t(block.caption) : undefined}
                    out={block.out}
                  />
                );
              }
              if (block.type === "pick") {
                return (
                  <SnippetPick
                    key={index}
                    name={`pick-${lesson.slug}-${index}`}
                    prompt={t(block.prompt)}
                    a={block.a}
                    b={block.b}
                    answer={block.answer}
                    why={t(block.why)}
                  />
                );
              }
              if (block.type === "steps") {
                return <OwnerStepper key={index} title={t(block.title)} steps={block.steps} />;
              }
              return (
                <ul key={index} className="space-y-3">
                  {block.items.map((item) => (
                    <li key={item.href} className="rounded-md border border-line bg-card px-4 py-3">
                      <a
                        href={item.href}
                        className="inline-flex items-center gap-1 font-display text-xl text-ink underline decoration-line underline-offset-4 hover:decoration-oxide"
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t(item.label)}
                        <ArrowUpRight className="size-4 text-oxide" aria-hidden="true" />
                      </a>
                      <p className="mt-1 text-base text-muted">{t(item.note)}</p>
                    </li>
                  ))}
                </ul>
              );
            })}
          </div>
          <Quiz lesson={lesson} />
          <nav className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:justify-between">
            {prev ? (
              <Link
                to="/lessons/$slug"
                params={{ slug: prev.slug }}
                className={buttonVariants({ variant: "quiet" })}
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                {pad(prev.number)} {t(prev.title)}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to="/lessons/$slug" params={{ slug: next.slug }} className={buttonVariants()}>
                {pad(next.number)} {t(next.title)}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link to="/" className={buttonVariants()}>
                {t("Back to the path")}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}
          </nav>
        </div>
      </article>
    </div>
  );
}
