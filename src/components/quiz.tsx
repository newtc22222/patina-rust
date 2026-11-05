import { Rich } from "@/components/rich";
import { cn } from "@/lib/cn";
import type { Lesson } from "@/lib/course/types";
import { useProgress } from "@/lib/course/progress";

export function Quiz({ lesson }: { lesson: Lesson }) {
  const ready = useProgress((state) => state.ready);
  const answers = useProgress((state) => state.answers);
  const setAnswer = useProgress((state) => state.setAnswer);
  const markDone = useProgress((state) => state.markDone);
  const shown = ready ? answers : {};
  const correctCount = lesson.quiz.filter((question) => shown[question.id] === question.answer).length;
  const complete = correctCount === lesson.quiz.length;

  function choose(id: string, choice: string) {
    const question = lesson.quiz.find((item) => item.id === id);
    if (!question || shown[id] === question.answer) return;
    setAnswer(id, choice);
    const next = useProgress.getState().answers;
    const all = lesson.quiz.every((item) => next[item.id] === item.answer);
    if (all) markDone(lesson.slug);
  }

  return (
    <section className="mt-12 border-t border-line pt-8" aria-labelledby="check-heading">
      <h2 id="check-heading" className="font-display text-3xl text-ink">
        Check
      </h2>
      <p className="mt-2 text-ink-soft">
        {complete
          ? "All three landed. This lesson is marked done on this browser."
          : `${correctCount} of ${lesson.quiz.length} correct. A wrong answer can be changed.`}
      </p>
      <ol className="mt-6 space-y-8">
        {lesson.quiz.map((question, index) => {
          const picked = shown[question.id];
          const correct = picked === question.answer;
          return (
            <li key={question.id}>
              <p className="font-mono text-xs text-muted">
                {index + 1} / {lesson.quiz.length}
              </p>
              <p className="mt-2 font-display text-xl text-ink">{question.prompt}</p>
              <ul className="mt-3 space-y-2">
                {question.choices.map((choice) => {
                  const selected = picked === choice.id;
                  const isAnswer = choice.id === question.answer;
                  return (
                    <li key={choice.id}>
                      <button
                        type="button"
                        disabled={correct}
                        onClick={() => choose(question.id, choice.id)}
                        className={cn(
                          "flex min-h-11 w-full items-start gap-3 rounded-md border px-3 py-2 text-left",
                          selected && isAnswer && "border-oxide bg-oxide-soft",
                          selected && !isAnswer && "border-oxide bg-card",
                          !selected && "border-line bg-card hover:border-ink",
                        )}
                      >
                        <span className="font-mono text-sm text-oxide">{choice.id.toUpperCase()}</span>
                        <span className="text-ink">{choice.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {picked ? (
                <p className="mt-3 text-sm leading-relaxed text-ink-soft" aria-live="polite">
                  <span className="font-medium text-ink">{correct ? "Yes." : "Not quite."}</span>{" "}
                  <Rich text={question.why} />
                </p>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
