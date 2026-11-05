import { useState } from "react";
import { useT } from "@/lib/i18n/use-t";
import { Highlighted } from "@/components/code-block";
import { Rich } from "@/components/rich";
import { cn } from "@/lib/cn";

export function SnippetPick({
  name,
  prompt,
  a,
  b,
  answer,
  why,
}: {
  name: string;
  prompt: string;
  a: string;
  b: string;
  answer: "a" | "b";
  why: string;
}) {
  const [picked, setPicked] = useState<"a" | "b" | null>(null);
  const t = useT();
  const options = [
    { id: "a" as const, code: a },
    { id: "b" as const, code: b },
  ];
  return (
    <fieldset className="rounded-lg border border-line bg-card p-4">
      <legend className="px-1 font-display text-xl text-ink">{prompt}</legend>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {options.map((option) => {
          const selected = picked === option.id;
          const right = option.id === answer;
          return (
            <label
              key={option.id}
              className={cn(
                "block cursor-pointer overflow-hidden rounded-md border",
                !selected && "border-line",
                selected && right && "border-oxide",
                selected && !right && "border-ink",
              )}
            >
              <span className="flex items-center gap-2 px-3 py-2 font-mono text-xs text-muted">
                <input
                  type="radio"
                  name={name}
                  value={option.id}
                  checked={selected}
                  onChange={() => setPicked(option.id)}
                  className="accent-oxide"
                />
                {option.id.toUpperCase()}
              </span>
              <Highlighted code={option.code} />
            </label>
          );
        })}
      </div>
      {picked ? (
        <p className="mt-3 text-sm leading-relaxed text-ink-soft" aria-live="polite">
          <span className="font-medium text-ink">
            {picked === answer ? t("This one compiles.") : t("This one does not compile.")}
          </span>{" "}
          <Rich text={why} />
        </p>
      ) : (
        <p className="mt-3 text-sm text-muted">{t("Pick the version the compiler accepts.")}</p>
      )}
    </fieldset>
  );
}
