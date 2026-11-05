import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { PrefsBar } from "@/components/prefs-bar";
import { cn } from "@/lib/cn";
import { lessons } from "@/lib/course/lessons";
import { useHydrateProgress, useProgress } from "@/lib/course/progress";
import { useHydratePrefs, usePrefs } from "@/lib/i18n/prefs";
import { useT } from "@/lib/i18n/use-t";

const links = [
  { to: "/", label: "Path", match: (path: string) => path === "/" || path.startsWith("/lessons") },
  { to: "/glossary", label: "Glossary", match: (path: string) => path.startsWith("/glossary") },
  { to: "/sheet", label: "Sheet", match: (path: string) => path.startsWith("/sheet") },
  { to: "/errors", label: "Errors", match: (path: string) => path.startsWith("/errors") },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  useHydrateProgress();
  useHydratePrefs();
  const t = useT();
  const showTermNote = usePrefs((state) => state.ready && state.locale === "vi");
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const ready = useProgress((state) => state.ready);
  const done = useProgress((state) => state.done);
  const count = ready
    ? done.filter((slug) => lessons.some((lesson) => lesson.slug === slug)).length
    : 0;
  const progressLabel = t("{count} of {total} lessons complete")
    .replace("{count}", String(count))
    .replace("{total}", String(lessons.length));

  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2"
      >
        {t("Skip to content")}
      </a>
      <header className="sticky top-0 z-20 bg-paper">
        <div className="h-1 bg-oxide" />
        <div className="border-b border-line">
          <div className="mx-auto max-w-5xl px-5 md:px-8">
            <div className="flex min-h-14 items-center gap-3">
              <Link to="/" className="flex min-w-0 items-center gap-2">
                <img src="/favicon.svg" alt="" width={28} height={28} className="size-7 shrink-0" />
                <span className="font-display text-lg text-ink">Patina</span>
              </Link>
              <nav className="ml-4 hidden items-center gap-1 md:flex" aria-label={t("Course")}>
                {links.map((link) => (
                  <NavLink key={link.to} link={link} pathname={pathname} label={t(link.label)} />
                ))}
              </nav>
              <div className="ml-auto flex items-center gap-2">
                <PrefsBar />
                <Link
                  to="/"
                  className="hidden min-h-11 items-center font-mono text-sm text-muted tabular-nums sm:inline-flex"
                  aria-label={progressLabel}
                >
                  {count}/{lessons.length}
                </Link>
              </div>
            </div>
            <nav className="flex flex-wrap items-center border-t border-line md:hidden" aria-label={t("Course")}>
              {links.map((link) => (
                <NavLink key={link.to} link={link} pathname={pathname} label={t(link.label)} wide />
              ))}
              <Link
                to="/"
                className="inline-flex min-h-11 shrink-0 items-center px-2 font-mono text-sm text-muted tabular-nums sm:hidden"
                aria-label={progressLabel}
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
          {t(
            "Patina is a short path through Rust's core ideas. It does not compile your code, and it is not the language reference. Progress stays in this browser.",
          )}
        </p>
        <p className="mx-auto mt-3 max-w-5xl text-sm text-muted">
          {t("Live site")}{" "}
          <a
            href="https://patina-rust.netlify.app"
            className="text-ink underline decoration-line underline-offset-4 hover:decoration-oxide"
          >
            patina-rust.netlify.app
          </a>
        </p>
        {showTermNote ? (
          <p className="mx-auto mt-3 max-w-5xl text-sm text-muted">mutable: có thể thay đổi.</p>
        ) : null}
      </footer>
    </>
  );
}

function NavLink({
  link,
  pathname,
  label,
  wide,
}: {
  link: (typeof links)[number];
  pathname: string;
  label: string;
  wide?: boolean;
}) {
  const active = link.match(pathname);
  return (
    <Link
      to={link.to}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center rounded-md px-2 text-sm sm:px-3",
        wide && "shrink-0 px-2.5",
        active ? "text-ink" : "text-muted hover:text-ink",
      )}
    >
      {label}
    </Link>
  );
}
