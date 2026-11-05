import { useState } from "react";
import { useT } from "@/lib/i18n/use-t";
import { CodeBlock } from "@/components/code-block";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { OwnerBox } from "@/lib/course/types";

type Step = { label: string; code: string; boxes: OwnerBox[] };

export function OwnerStepper({ title, steps }: { title: string; steps: Step[] }) {
  const [index, setIndex] = useState(0);
  const t = useT();
  const step = steps[index] ?? steps[0];
  if (!step) return null;
  return (
    <section className="rounded-lg border border-line bg-card p-4" aria-label={title}>
      <p className="font-mono text-xs tracking-wide text-oxide">{title}</p>
      <p className="mt-2 font-display text-2xl text-ink">{t(step.label)}</p>
      <div className="mt-4">
        <CodeBlock code={step.code} />
      </div>
      <ul key={index} className="patina-step mt-4 grid gap-2 sm:grid-cols-2">
        {step.boxes.map((box) => (
          <li
            key={box.name}
            className={cn(
              "rounded-md border px-3 py-3",
              box.gone ? "border-dashed border-line bg-paper" : "border-oxide bg-paper",
            )}
          >
            <p className="font-mono text-xs text-muted">{box.gone ? t("gone") : t("owns")}</p>
            <p className={cn("font-display text-2xl text-ink", box.gone && "text-muted line-through")}>
              {box.name}
            </p>
            <p className="mt-1 font-mono text-sm text-ink-soft">{box.holds}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-3">
        <Button variant="quiet" size="sm" disabled={index === 0} onClick={() => setIndex(index - 1)}>
          {t("Back")}
        </Button>
        <p className="font-mono text-sm text-muted tabular-nums">
          {index + 1} / {steps.length}
        </p>
        <Button size="sm" disabled={index === steps.length - 1} onClick={() => setIndex(index + 1)}>
          {t("Next")}
        </Button>
      </div>
    </section>
  );
}
