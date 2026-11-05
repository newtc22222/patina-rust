import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Shell } from "@/components/shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import appCss from "../styles.css?url";

const APP_NAME = "Patina";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Patina — Learn Rust" },
      {
        name: "description",
        content:
          "A short course for learning Rust: ownership, borrows, types, and the errors that used to be crashes.",
      },
      { name: "theme-color", content: "#F3EFE6" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Shell>
            <Outlet />
          </Shell>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
  notFoundComponent: () => (
    <main className="mx-auto max-w-xl px-5 py-20">
      <p className="font-mono text-sm text-oxide">404</p>
      <h1 className="mt-2 font-display text-4xl text-ink">That page is not on the path.</h1>
      <p className="mt-3 text-ink-soft">The lessons, the glossary, and the pocket sheet are the whole site.</p>
      <Link to="/" className={cn(buttonVariants({ variant: "quiet" }), "mt-6")}>
        Back to the path
      </Link>
    </main>
  ),
});
