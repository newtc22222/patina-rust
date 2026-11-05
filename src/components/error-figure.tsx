import type { ReactNode } from "react";
import type { ErrorFigure } from "@/lib/course/errors";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/cn";

function Frame({
  label,
  caption,
  children,
}: {
  label: string;
  caption: string;
  children: ReactNode;
}) {
  const t = useT();
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-card" aria-label={t(label)}>
      <figcaption className="border-b border-line px-4 py-2 font-mono text-xs tracking-wide text-oxide">
        {t("Watch")}
      </figcaption>
      <div className="px-4 py-5">{children}</div>
      <p className="border-t border-line px-4 py-3 text-sm leading-relaxed text-ink-soft">{t(caption)}</p>
    </figure>
  );
}

function Lane({
  name,
  end,
  chip,
  mover,
  gate,
}: {
  name: string;
  end: string;
  chip: string;
  mover: string;
  gate?: boolean;
}) {
  const t = useT();
  return (
    <div>
      <div className="mb-1 flex justify-between gap-3 font-mono text-xs text-muted">
        <span>{t(name)}</span>
        <span>{t(end)}</span>
      </div>
      <div className="patina-lane rounded-sm bg-paper">
        {gate ? <span className="patina-gate" aria-hidden="true" /> : null}
        <span className={cn("patina-mover", mover)} aria-hidden="true">
          {t(chip)}
        </span>
      </div>
    </div>
  );
}

export function ErrorFigure({ kind }: { kind: ErrorFigure }) {
  if (kind === "moved") return <Moved />;
  if (kind === "shared") return <Shared />;
  if (kind === "two-mut") return <TwoMut />;
  return <NotMut />;
}

function Moved() {
  return (
    <Frame
      label="The value leaves s and s goes dim"
      caption="`ore` moves to `t`. After that, `s` is not a place you can read."
    >
      <div className="grid items-center gap-3 sm:grid-cols-[1fr_8rem_1fr]">
        <Name name="s" value="—" dim />
        <Lane name="move" end="t" chip={'"ore"'} mover="patina-to-end" />
        <Name name="t" value="String" />
      </div>
    </Frame>
  );
}

function Shared() {
  return (
    <Frame
      label="A reader is still holding the value when a writer arrives"
      caption="The shared borrow sits on the text. The push stops until that reader is done."
    >
      <Lane name="&s" end="still in use" chip="reader" mover="patina-phase-read" />
      <div className="mt-4">
        <Lane name="push_str" end="stopped" chip="&mut" mover="patina-block" gate />
      </div>
    </Frame>
  );
}

function TwoMut() {
  return (
    <Frame
      label="A second writer is turned away"
      caption="One `&mut` already occupies the value. The next one does not get in."
    >
      <Lane name="&mut a" end="holds it" chip="a" mover="patina-to-end" />
      <div className="mt-4">
        <Lane name="&mut b" end="turned away" chip="b" mover="patina-block" gate />
      </div>
    </Frame>
  );
}

function NotMut() {
  return (
    <Frame
      label="The binding has no mut, so the writer never starts"
      caption="`push_str` needs `&mut`. The name was bound without `mut`, so the lane stays shut."
    >
      <Lane name="let s" end="no mut" chip="push" mover="patina-block" gate />
    </Frame>
  );
}

function Name({ name, value, dim }: { name: string; value: string; dim?: boolean }) {
  return (
    <div className={cn("rounded-md border border-oxide bg-paper px-3 py-2", dim && "patina-dim border-line")}>
      <p className="font-mono text-xs text-muted">{name}</p>
      <p className="font-mono text-sm text-ink">{value}</p>
    </div>
  );
}
