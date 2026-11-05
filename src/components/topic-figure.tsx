import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/use-t";

function Frame({
  kicker,
  caption,
  label,
  children,
}: {
  kicker: string;
  caption: string;
  label: string;
  children: ReactNode;
}) {
  const t = useT();
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-card" aria-label={t(label)}>
      <figcaption className="border-b border-line px-4 py-2 font-mono text-xs tracking-wide text-oxide">
        {t(kicker)}
      </figcaption>
      <div className="px-4 py-5">{children}</div>
      <p className="border-t border-line px-4 py-3 text-sm leading-relaxed text-ink-soft">{t(caption)}</p>
    </figure>
  );
}

function Tx({ text }: { text: string }) {
  const t = useT();
  return t(text);
}

function Mover({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <span className={cn("patina-mover", className)} aria-hidden="true">
      {children}
    </span>
  );
}

function WhyRust() {
  return (
    <Frame
      kicker="Watch"
      label="The compiler stops an unsafe program before it runs"
      caption="A safe program passes the compiler and runs. One that would free memory twice is turned around before it starts."
    >
      <Track name="safe" end="runs" mover="patina-to-end" chip="program" />
      <div className="mt-4">
        <Track name="unsafe" end="stopped" mover="patina-block" chip="double free" gate />
      </div>
    </Frame>
  );
}

function Track({
  name,
  end,
  mover,
  chip,
  gate,
}: {
  name: string;
  end: string;
  mover: string;
  chip: string;
  gate?: boolean;
}) {
  const t = useT();
  return (
    <div>
      <div className="mb-1 flex justify-between font-mono text-xs text-muted">
        <span>{t(name)}</span>
        <span>{t(end)}</span>
      </div>
      <div className="patina-lane rounded-sm bg-paper">
        {gate ? <span className="patina-gate" aria-hidden="true" /> : null}
        <Mover className={mover}>{t(chip)}</Mover>
      </div>
    </div>
  );
}

function Hello() {
  return (
    <Frame
      kicker="Watch"
      label="main calls println and a line comes out"
      caption="Execution starts in main. println! is the step that sends one line out."
    >
      <ol className="space-y-2">
        <li className="patina-hello-1 rounded-sm border border-ink bg-paper px-3 py-2 font-mono text-sm text-ink">
          fn main
        </li>
        <li className="patina-hello-2 rounded-sm border border-line bg-paper px-3 py-2 font-mono text-sm text-ink">
          println!
        </li>
        <li className="patina-hello-3 rounded-sm border border-oxide bg-oxide-soft px-3 py-2 font-mono text-sm text-ink">
          Hello, world!
        </li>
      </ol>
    </Frame>
  );
}

function Bindings() {
  return (
    <Frame
      kicker="Watch"
      label="An immutable binding stays put. A mut binding changes."
      caption="year has no mut, so it stays 2026. score can change in place. Same name, new value."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-md border border-line bg-paper px-3 py-3">
          <p className="font-mono text-xs text-muted">let year</p>
          <p className="mt-2 font-display text-3xl text-ink tabular-nums">2026</p>
          <p className="mt-1 font-mono text-xs text-muted"><Tx text="locked" /></p>
        </div>
        <div className="rounded-md border border-oxide bg-paper px-3 py-3">
          <p className="font-mono text-xs text-oxide">let mut score</p>
          <p className="mt-2 font-display text-3xl text-ink tabular-nums">
            <span className="text-muted">0</span>
            <span className="px-2 text-oxide" aria-hidden="true">
              →
            </span>
            <span className="patina-swap-b">1</span>
          </p>
          <p className="mt-1 font-mono text-xs text-muted"><Tx text="changes in place" /></p>
        </div>
      </div>
    </Frame>
  );
}

function Types() {
  return (
    <Frame
      kicker="Watch"
      label="String owns a buffer. A string slice only views it."
      caption="The owned buffer can grow. The &str is a window onto the front of it, not a second copy."
    >
      <p className="font-mono text-xs text-muted"><Tx text="String, owned" /></p>
      <div className="patina-grow mt-2 max-w-full overflow-hidden whitespace-nowrap rounded-sm border border-oxide bg-paper px-2 py-2 font-mono text-sm text-ink">
        Patina course
      </div>
      <p className="mt-4 font-mono text-xs text-muted"><Tx text="&str, borrowed view" /></p>
      <div className="relative mt-2 inline-block font-mono text-sm">
        <div className="rounded-sm border border-line bg-paper px-2 py-2 text-muted">Patina course</div>
        <div className="patina-window" aria-hidden="true" />
      </div>
    </Frame>
  );
}

function Flow() {
  return (
    <Frame
      kicker="Watch"
      label="if picks a branch. A range visits each number."
      caption="score is above 10, so the value is high. Then 1..=3 lights 1, then 2, then 3."
    >
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-md border border-oxide bg-oxide-soft px-3 py-3">
          <p className="font-mono text-xs text-oxide"><Tx text="taken" /></p>
          <p className="mt-1 font-display text-2xl text-ink">high</p>
        </div>
        <div className="rounded-md border border-dashed border-line px-3 py-3">
          <p className="font-mono text-xs text-muted"><Tx text="not taken" /></p>
          <p className="mt-1 font-display text-2xl text-muted">low</p>
        </div>
      </div>
      <ol className="mt-4 flex gap-2" aria-hidden="true">
        {["1", "2", "3"].map((n) => (
          <li
            key={n}
            className="patina-pip flex h-11 w-11 items-center justify-center rounded-md border border-line font-mono text-sm"
          >
            {n}
          </li>
        ))}
      </ol>
    </Frame>
  );
}

function Functions() {
  return (
    <Frame
      kicker="Watch"
      label="A value goes into double and another value comes out"
      caption="21 enters. The last line has no semicolon, so the function’s value is 42, not nothing."
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="patina-fade-out rounded-md border border-line bg-paper px-3 py-3 text-center font-mono text-lg text-ink">
          21
        </div>
        <div className="rounded-md border border-ink px-3 py-3 text-center">
          <p className="font-mono text-xs text-ink">double</p>
          <p className="font-mono text-xs text-muted">n * 2</p>
        </div>
        <div className="patina-fade-in rounded-md border border-oxide bg-oxide-soft px-3 py-3 text-center font-mono text-lg text-ink">
          42
        </div>
      </div>
    </Frame>
  );
}

function Ownership() {
  return (
    <Frame
      kicker="Watch"
      label="Integers copy. Strings move."
      caption="Both names keep the number 5. The text ore leaves a and only b owns it."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <p className="font-mono text-xs text-muted"><Tx text="i32, copied" /></p>
          <div className="mt-2 flex gap-2">
            <NameCard name="x" value="5" />
            <NameCard name="y" value="5" className="patina-appear" />
          </div>
        </div>
        <div>
          <p className="font-mono text-xs text-muted"><Tx text="String, moved" /></p>
          <div className="mt-2 flex justify-between font-mono text-xs text-muted">
            <span>a</span>
            <span>b</span>
          </div>
          <div className="patina-lane mt-1 rounded-sm bg-paper">
            <Mover className="patina-to-end">"ore"</Mover>
          </div>
        </div>
      </div>
    </Frame>
  );
}

function NameCard({ name, value, className }: { name: string; value: string; className?: string }) {
  return (
    <div className={cn("min-w-16 flex-1 rounded-md border border-oxide bg-paper px-3 py-2", className)}>
      <p className="font-mono text-xs text-muted">{name}</p>
      <p className="font-display text-2xl text-ink">{value}</p>
    </div>
  );
}

function Borrows() {
  return (
    <Frame
      kicker="Watch"
      label="Readers together, or one writer"
      caption="Shared borrows can overlap. The exclusive borrow waits, then it is the only one — and the text can change."
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="patina-phase-read rounded-sm border border-ink bg-paper px-3 py-2 font-mono text-sm text-ink">
          <Tx text="reader" />
        </span>
        <span className="patina-phase-read patina-delay rounded-sm border border-ink bg-paper px-3 py-2 font-mono text-sm text-ink">
          <Tx text="reader" />
        </span>
        <span className="px-1 font-mono text-xs text-muted"><Tx text="or" /></span>
        <span className="patina-phase-write rounded-sm border border-oxide bg-oxide-soft px-3 py-2 font-mono text-sm text-ink">
          <Tx text="writer" />
        </span>
      </div>
      <p className="mt-4 font-mono text-lg text-ink">
        s = hi<span className="patina-bang">!</span>
      </p>
    </Frame>
  );
}

function Structs() {
  return (
    <Frame
      kicker="Watch"
      label="Fields assemble into one Note"
      caption="title and minutes are not loose arguments. They snap into one value that owns its text."
    >
      <div className="mx-auto grid max-w-xs grid-cols-2 gap-2">
        <div className="patina-snap patina-snap-1 col-span-2 rounded-md border border-oxide bg-paper px-3 py-3">
          <p className="font-mono text-xs text-muted">title</p>
          <p className="font-display text-xl text-ink">Ownership</p>
        </div>
        <div className="patina-snap patina-snap-2 rounded-md border border-line bg-paper px-3 py-3">
          <p className="font-mono text-xs text-muted">minutes</p>
          <p className="font-display text-xl text-ink tabular-nums">12</p>
        </div>
        <div className="patina-snap patina-snap-3 flex items-end rounded-md border border-ink bg-paper px-3 py-3">
          <p className="font-mono text-xs text-ink">Note</p>
        </div>
      </div>
    </Frame>
  );
}

function Enums() {
  const t = useT();
  const rows = ["Draft", "Published { readers: 40 }", "Archived(reason)"];
  return (
    <Frame
      kicker="Watch"
      label="An enum is exactly one shape"
      caption="The highlight is the active variant. The others exist as possibilities, not as extra data you are holding."
    >
      <div className="relative">
        <div className="patina-enum-hl" aria-hidden="true" />
        <ul>
          {rows.map((row) => (
            <li key={t(row)} className="relative z-10 flex h-11 items-center px-3 font-mono text-sm text-ink">
              {t(row)}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

function Results() {
  return (
    <Frame
      kicker="Watch"
      label="Ok continues. Err returns at the question mark."
      caption="12 is a number, so it passes through as Ok. nope cannot be parsed, so ? sends the error back."
    >
      <Track name={'parse "12"'} end="Ok" mover="patina-to-end" chip="12" />
      <div className="mt-4">
        <Track name={'parse "nope"'} end="returned" mover="patina-block" chip="nope" gate />
      </div>
    </Frame>
  );
}

function Together() {
  const words = ["rust", "ore", "slowly"];
  return (
    <Frame
      kicker="Watch"
      label="A borrow visits each word and leaves it owned"
      caption="The outline is a shared borrow walking the vector. The strings stay in their slots."
    >
      <div className="relative grid grid-cols-3">
        <div className="patina-cursor" aria-hidden="true" />
        {words.map((word) => (
          <div
            key={word}
            className="relative z-10 border border-line bg-paper px-2 py-4 text-center font-mono text-sm text-ink"
          >
            {word}
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-xs text-muted">for word in &words</p>
    </Frame>
  );
}

function Patterns() {
  const t = useT();
  const rows = ["&found", "Some(name) → print", "found still owns it"];
  return (
    <Frame
      kicker="Watch"
      label="Matching a reference leaves the owner in place"
      caption="The highlight steps from the borrow to the arm that prints. found is still holding the String afterward."
    >
      <div className="relative">
        <div className="patina-hl" aria-hidden="true" />
        <ul>
          {rows.map((row) => (
            <li key={t(row)} className="relative z-10 flex h-11 items-center px-3 font-mono text-sm text-ink">
              {t(row)}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

function Closures() {
  return (
    <Frame
      kicker="Watch"
      label="The closure reads bonus and does not take it"
      caption="40 goes in. bonus stays 2, because the closure only reads it. The call comes out as 42."
    >
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="rounded-md border border-line bg-paper px-3 py-3 text-center">
          <p className="font-mono text-xs text-muted">bonus</p>
          <p className="font-mono text-lg text-ink">2</p>
        </div>
        <div className="rounded-md border border-ink px-3 py-3 text-center">
          <p className="font-mono text-xs text-ink">|n| n + bonus</p>
        </div>
        <div className="patina-fade-in rounded-md border border-oxide bg-oxide-soft px-3 py-3 text-center font-mono text-lg text-ink">
          42
        </div>
      </div>
    </Frame>
  );
}

function Iterators() {
  return (
    <Frame
      kicker="Watch"
      label="filter skips a borrow. map builds a new vector."
      caption="ore is too short for this walk, so it is not copied out. rust and slowly become new Strings. The original three stay owned."
    >
      <p className="font-mono text-xs text-muted"><Tx text="iter, borrowed" /></p>
      <div className="mt-2 grid grid-cols-3">
        {["rust", "ore", "slowly"].map((word) => (
          <div
            key={word}
            className={
              word === "ore"
                ? "patina-dim border border-dashed border-line px-2 py-3 text-center font-mono text-sm text-muted"
                : "border border-line bg-paper px-2 py-3 text-center font-mono text-sm text-ink"
            }
          >
            {word}
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-xs text-muted"><Tx text="collected" /></p>
      <div className="patina-fade-in mt-2 grid grid-cols-2">
        {["RUST", "SLOWLY"].map((word) => (
          <div
            key={word}
            className="border border-oxide bg-oxide-soft px-2 py-3 text-center font-mono text-sm text-ink"
          >
            {word}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function Maps() {
  return (
    <Frame
      kicker="Watch"
      label="get borrows a key and returns Option"
      caption="ada and lin stay in the map. The lookup does not take the 10 out. A missing key would be None."
    >
      <div className="grid gap-2">
        <div className="flex items-center justify-between rounded-sm border border-line bg-paper px-3 py-2 font-mono text-sm">
          <span>ada</span>
          <span>10</span>
        </div>
        <div className="flex items-center justify-between rounded-sm border border-line bg-paper px-3 py-2 font-mono text-sm text-muted">
          <span>lin</span>
          <span>7</span>
        </div>
      </div>
      <p className="patina-fade-in mt-3 font-mono text-sm text-ink">get("ada") → Some(10)</p>
    </Frame>
  );
}

function Modules() {
  const t = useT();
  const rows = ["main", "notes::Note", "minutes stays private"];
  return (
    <Frame
      kicker="Watch"
      label="pub opens the type. The field can stay shut."
      caption="main can see Note. It cannot see minutes. The method inside the module can, and that is the door."
    >
      <div className="relative">
        <div className="patina-hl" aria-hidden="true" />
        <ul>
          {rows.map((row) => (
            <li key={t(row)} className="relative z-10 flex h-11 items-center px-3 font-mono text-sm text-ink">
              {t(row)}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

function Traits() {
  return (
    <Frame
      kicker="Watch"
      label="clone builds a second owner"
      caption="The first note stays. clone copies the String into a second note. {:?} is Debug. That is not a move."
    >
      <div className="flex gap-2">
        <div className="flex-1 rounded-md border border-oxide bg-paper px-3 py-3">
          <p className="font-mono text-xs text-muted">note</p>
          <p className="font-display text-xl text-ink">ore</p>
        </div>
        <div className="patina-appear flex-1 rounded-md border border-oxide bg-oxide-soft px-3 py-3">
          <p className="font-mono text-xs text-oxide">clone</p>
          <p className="font-display text-xl text-ink">ore</p>
        </div>
      </div>
    </Frame>
  );
}

const figures: Record<string, () => ReactNode> = {
  "why-rust": WhyRust,
  hello: Hello,
  bindings: Bindings,
  types: Types,
  flow: Flow,
  functions: Functions,
  ownership: Ownership,
  borrows: Borrows,
  structs: Structs,
  enums: Enums,
  results: Results,
  together: Together,
  patterns: Patterns,
  closures: Closures,
  iterators: Iterators,
  maps: Maps,
  modules: Modules,
  traits: Traits,
};

export function TopicFigure({ slug }: { slug: string }) {
  const Figure = figures[slug];
  if (!Figure) return null;
  return (
    <div className="mt-8">
      <Figure />
    </div>
  );
}
