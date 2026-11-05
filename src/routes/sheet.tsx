import { createFileRoute, Link } from '@tanstack/react-router'
import { useT } from "@/lib/i18n/use-t";
import {
  bindingRows,
  borrowRows,
  compilerRows,
  errorRows,
  furtherRows,
  ownerRows,
  textRows,
  type SheetRow,
} from "@/lib/course/sheet";

export const Route = createFileRoute("/sheet")({
  head: () => ({
    meta: [{ title: "Pocket sheet — Patina" }],
  }),
  component: SheetPage,
});

function SheetPage() {
  const t = useT();
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-16">
      <p className="font-mono text-sm text-oxide">{t("Keep this open")}</p>
      <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">{t("Pocket sheet")}</h1>
      <p className="mt-4 text-lg text-ink-soft">
        {t("The rules and the messages, compressed. Come back when a compiler note sounds like a riddle.")}
      </p>
      <SheetTable title={t("Bindings")} rows={bindingRows} />
      <SheetTable title={t("Text")} rows={textRows} />
      <SheetTable title={t("Ownership")} rows={ownerRows} />
      <SheetTable title={t("Borrows")} rows={borrowRows} />
      <SheetTable title={t("Absence and failure")} rows={errorRows} />
      <SheetTable title={t("What the compiler means")} rows={compilerRows} />
      <p className="mt-3 text-sm text-ink-soft">
        <Link to="/errors" className="text-ink underline decoration-line underline-offset-4 hover:decoration-oxide">
          {t("Read the four numbered notes")}
        </Link>
      </p>
      <SheetTable title={t("The next tools")} rows={furtherRows} />
    </main>
  );
}

function SheetTable({ title, rows }: { title: string; rows: SheetRow[] }) {
  const t = useT();
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl text-ink">{title}</h2>
      <div className="mt-3 border-t border-line">
        {rows.map((row) => (
          <div
            key={row.name}
            className="grid gap-1 border-b border-line py-3 sm:grid-cols-3 sm:gap-6"
          >
            <p className="font-mono text-xs break-words text-ink">{t(row.name)}</p>
            <p className="text-sm text-ink-soft sm:col-span-2">{t(row.means)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
