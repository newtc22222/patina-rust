import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { cn } from "@/lib/cn";
import { lessons } from "@/lib/course/lessons";
import { useHydrateProgress, useProgress } from "@/lib/course/progress";

const links = [
  { to: "/", label: "Path", match: (path: string) => path === "/" || path.startsWith("/lessons") },
  { to: "/glossary", label: "Glossary", match: (path: string) => path.startsWith("/glossary") },
  { to: "/sheet", label: "Sheet", match: (path: string) => path.startsWith("/sheet") },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  useHydrateProgress();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const ready = useProgress((state) => state.ready);
  const done = useProgress((state) => state.done);
  const count = ready
    ? done.filter((slug) => lessons.some((lesson) => lesson.slug === slug)).length
    : 0;

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-20 bg-paper">
        <div className="h-1 bg-oxide" />
        <div className="border-b border-line">
          <div className="mx-auto flex h-14 max-w-5xl items-center gap-3 px-5 md:px-8">
          <Link to="/" className="flex items-center gap-2">
            <img src="/favicon.svg" alt="" width={28} height={28} className="size-7" />
            <span className="font-display text-lg text-ink">Patina</span>
          </Link>
          <nav className="ml-auto flex items-center gap-1 sm:gap-2" aria-label="Course">
            {links.map((link) => {
              const active = link.match(pathname);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-md px-2 text-sm sm:px-3",
                    active ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              to="/"
              className="inline-flex min-h-11 items-center px-2 font-mono text-sm text-muted tabular-nums"
              aria-label={`${count} of ${lessons.length} lessons complete`}
            >
              {count}/{lessons.length}
            </Link>
          </nav>
        </div>
        </div>
      </header>
      <div id="content">{children}</div>
      <footer className="border-t border-line px-5 py-8 md:px-8">
        <p className="mx-auto max-w-5xl text-sm leading-relaxed text-muted">
          Patina is a short path through Rust's core ideas. It does not compile your code, and it is
          not the language reference. Progress stays in this browser.
        </p>
      </footer>
    </>
  );
}
