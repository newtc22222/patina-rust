# Prompt: a Rust frameworks course in the Patina design

Paste this into a new Grok conversation. Do not paste it into the Patina repo’s own chat if that chat is still the language course.

---

Build a second learning site, separate from Patina. Patina teaches the Rust language (ownership, borrows, iterators, modules, the traits you use). This site teaches the first framework layer a person meets after that. Same design, same lesson shape, different subject. Do not rebuild the language course.

## Who it is for

Someone who finished Patina, or who can already read ownership, `&` versus `&mut`, `Option`, `Result`, structs, enums, iterators, modules, and `Debug` / `Clone` / `Display`. They have not written a web service. They do not need a compiler inside the browser. The site does not run their code.

## What to teach

One framework, not a catalog. Use **Axum** as the only HTTP framework. Teach the crates you cannot avoid once Axum is on the page:

1. What a framework is asking you to do. A handler is a function. The framework owns the socket. You own the values you return.
2. A handler signature, read slowly. `async fn`, `State`, an extractor, and why the trait bounds exist. Do not teach a trait system. Teach how to read one bound.
3. `serde` on a struct they already understand. Derive `Deserialize`. Ownership of the parsed body. What fails as `Result`, not a panic.
4. `Result` at the edge. A missing note is `404` via `Option`. A bad body is `400`. Do not invent a custom error tower.
5. Shared state. `State<Arc<Mutex<…>>>` or Axum’s `State` around an owned `Vec` / `HashMap`. Who owns the list, who borrows it for one request.
6. One small program: in-memory notes. Create, list, get one. No database, no auth, no JWT.

Out of scope: Actix, Rocket, Leptos, Yew, a second framework, async internals, `Pin`, lifetimes as a chapter, macros, unsafe, deployment, Docker. Tokio appears only as the runtime Axum already starts. Say that in one paragraph, then move on.

Name the site something of its own. Do not call it Patina. Suggested working title: **Temper**, a short Axum course. You may pick a better one-word name if it is not a rust pun and not “Rust Academy”.

## Design — match Patina, do not invent a new brand language

Light only. These tokens, no others:

- paper `#F3EFE6`, paper-2 `#E6DFD2`, card `#FBF8F2`
- ink `#1C1915`, ink-soft `#3F382F`, muted `#5E564E`, line `#DDD4C6`
- oxide `#C24E28`, oxide-deep `#8C3518`, oxide-soft `#F6E4DC`
- code `#241F1B`, code-fg `#F6F1E8`, code-dim `#B7AA9C`, code-key `#F0B08A`, code-str `#E7D3A4`, code-line `#3C352E`

Fonts: Fraunces for display, Outfit for body, IBM Plex Mono for code. Load them with `@fontsource`, not a Google Fonts stylesheet.

Layout: a header with the mark, the path, a glossary, a pocket sheet, and a `done/total` count. Home has a one-line kicker, a display title, three rules, then the path grouped by track. Lessons are a sticky numbered sidebar on desktop and a jump select on small screens. Reading column about `max-w-3xl`. No hero illustration, no stock photos, no emoji, no gradient mesh, no card grid of features.

Each lesson opens with a moving diagram of the idea (a request entering a handler, a body becoming a struct, a `State` lock taken and released). CSS only. Respect `prefers-reduced-motion`: the still frame plus the caption must teach the point alone. Oxide is the only accent.

## Lesson shape

TanStack Start, React, Tailwind v4, file routes, Zustand persist for progress in this browser only. No accounts.

A lesson is data: slug, number, track, minutes, title, summary, blocks, three quiz questions. Blocks are prose, a heading, a list, a callout, a code sample with optional output, a two-snippet pick, and outbound links. Rust highlighting is a small tokenizer, not a dependency.

Every code sample must be real Rust that would compile in the context you describe. Say when a snippet is a fragment. Do not invent Axum APIs. Extractors return `Result`. `Json<T>` consumes the body. `State` is cloned cheaply because it is an `Arc` inside. If you are unsure of a signature, look it up. Do not guess.

Twelve lessons is the ceiling. Suggested path:

1. What the framework owns
2. A handler that returns text
3. Paths and `Path`
4. JSON in, with serde
5. JSON out
6. `Result` and status codes
7. `State` and the lock
8. A notes list: create and list
9. Get one note, `Option` becomes 404
10. Reading the trait error
11. The module split (`routes`, `notes`)
12. Walk one request from socket to response

Glossary and a pocket sheet for the signatures and the status codes. Progress marks a lesson done when the quiz is answered, same as Patina.

## Do not do these in the first build

Dark mode and Vietnamese are the next pass on Patina, then on this site. Build light, English, and structured so a later pass can add a theme token set and a second string table without rewriting lessons. Do not add either now.

## Done when

`npm run typecheck` and `npm run build` pass. Desktop and a 390px width both show the lesson, the diagram, the quiz, and the path, with no horizontal overflow and no console errors. The home states, in one sentence, that this course starts after the language course and does not replace it.
