import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { LessonBody } from "@/components/lesson-body";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { getLesson, pad } from "@/lib/course/lessons";

export const Route = createFileRoute("/lessons/$slug")({
  loader: ({ params }) => {
    const lesson = getLesson(params.slug);
    if (!lesson) throw notFound();
    return lesson;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${pad(loaderData.number)}. ${loaderData.title} — Patina`
          : "Missing lesson — Patina",
      },
    ],
  }),
  component: LessonRoute,
  notFoundComponent: MissingLesson,
});

function LessonRoute() {
  const lesson = Route.useLoaderData();
  return <LessonBody lesson={lesson} />;
}

function MissingLesson() {
  return (
    <main className="mx-auto max-w-xl px-5 py-20">
      <p className="font-mono text-sm text-oxide">Missing lesson</p>
      <h1 className="mt-2 font-display text-4xl text-ink">That lesson is not on the path.</h1>
      <Link to="/" className={cn(buttonVariants({ variant: "quiet" }), "mt-6")}>
        Back to the path
      </Link>
    </main>
  );
}
