import { createFileRoute } from "@tanstack/react-router";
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
  return (
    <main className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-16">
      <p className="font-mono text-sm text-oxide">Keep this open</p>
      <h1 className="mt-2 font-display text-4xl text-ink md:text-5xl">Pocket sheet</h1>
      <p className="mt-4 text-lg text-ink-soft">
        The rules and the messages, compressed. Come back when a compiler note sounds like a riddle.
      </p>
      <SheetTable title="Bindings" rows={bindingRows} />
      <SheetTable title="Text" rows={textRows} />
      <SheetTable title="Ownership" rows={ownerRows} />
      <SheetTable title="Borrows" rows={borrowRows} />
      <SheetTable title="Absence and failure" rows={errorRows} />
      <SheetTable title="What the compiler means" rows={compilerRows} />
      <SheetTable title="The next tools" rows={furtherRows} />
    </main>
  );
}

function SheetTable({ title, rows }: { title: string; rows: SheetRow[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl text-ink">{title}</h2>
      <table className="mt-3 w-full border-t border-line text-left text-sm">
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-line align-top">
              <th scope="row" className="w-2/5 py-3 pr-4 font-mono text-xs font-normal break-words text-ink">
                {row.name}
              </th>
              <td className="py-3 text-ink-soft">{row.means}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
