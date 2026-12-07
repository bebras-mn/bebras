# Bebras Mongolia

The national site of the Bebras challenge in Mongolia (**Бебрас Монгол**), live
at <https://minj.mn>. Built with Next.js (App Router), TypeScript and Tailwind
CSS v4, exported as a static site and hosted on Cloudflare Workers.

Registration and the contest itself run on a separate system,
<https://burtgel.minj.mn>. This site only links to it.

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. No `.env.local` is needed; see `.env.example` for
the optional settings.

## Scripts

| Script             | What it does                                     |
| ------------------ | ------------------------------------------------ |
| `npm run dev`      | Start the dev server                             |
| `npm run build`    | Static export: the whole site as files in `out/` |
| `npm run start`    | Serve `out/` locally the way Cloudflare does     |
| `npm run check`    | Lint, typecheck and format check                 |
| `npm run format`   | Format everything with Prettier                  |
| `npm run lint:fix` | Fix what ESLint can fix                          |

## Making a change

1. Create a branch, make the change, and run `npm run check` and `npm run build`.
2. Open a pull request. GitHub runs the same checks on it.
3. Once it is merged into `main`, Cloudflare builds and publishes the site
   within a few minutes.

Everything on `main` is live, so do not merge work that is not ready to be seen.

## Where things live

Most changes are text or numbers in `src/config/` and `src/content/`:

| To change                                       | Edit                                             |
| ----------------------------------------------- | ------------------------------------------------ |
| Registration and contest dates, their links     | `src/config/registration.ts`                     |
| Number of tasks, contest time, points           | `src/config/contest.ts`                          |
| Organiser, phone, e-mail on the contact page    | `src/config/contact.ts`                          |
| Content that waits for the organiser's approval | `src/config/rules.ts`                            |
| Site name, slogan, top menu                     | `src/config/site.ts`                             |
| Sub-page tabs of each section                   | `src/content/sections.ts`                        |
| The six categories (grades, colours)            | `src/content/groups.ts`                          |
| Example tasks                                   | `src/content/tasks/` (one file per task)         |
| Page text                                       | `src/app/<route>/page.tsx`                       |
| Colours, fonts and other design tokens          | `src/app/globals.css`                            |
| Images                                          | `public/` (`brand/`, `illustrations/`, `tasks/`) |

```text
src/
├── app/            One folder per route; layout.tsx is the shell of every page
├── components/     UI pieces, grouped by where they are used
│   └── ui/         Shared primitives (button, container, grade chip, …)
├── config/         Dates, links, contest numbers, contact, site settings
├── content/        Sections, categories, history, example tasks
└── lib/            Small helpers (class names, Mongolian ordinals)
```

The registration dates are numbers in `src/config/registration.ts`; every page
builds its dates from them. The «Бүртгүүлэх» (register) and «Сорилгод нэвтрэх»
(enter the contest) buttons switch on and off by themselves on those dates, in
the visitor's browser, so no rebuild is needed when a date passes.

## Rules for content and design

- **Only publish what the organiser («Сорил» тестийн төв) has approved.**
  Unapproved numbers stay `undefined` in `src/config/contest.ts`, and unapproved
  blocks stay behind a flag in `src/config/rules.ts`; both are then hidden on
  every page.
- **Write for a 10-year-old.** Short Mongolian sentences, one idea each. Every
  page opens with a title and one sentence.
- **Grades are always visible.** Every task, list and category shows its grade
  as text («5–6 дугаар анги»), never by colour alone.
- **Brand colours only**, from the tokens in `src/app/globals.css`. Orange
  (`beaver`) never carries white text. Noto Sans for everything.
- **Calm interface.** No entrance animations, confetti, emoji or drop shadows.
  The fun comes from the beaver illustrations and task pictures.
- **Accessible.** One `h1` per page, headings in order, Mongolian alt text on
  every task picture, touch targets at least 44 px on phones.
- **Credit Bebras.** Tasks and pictures are translated from
  [bebras.org](https://www.bebras.org/task-examples) under CC BY-SA 4.0; keep
  the credit and licence (`src/content/attribution.ts`).

Codes in comments such as BR03, WP2.1 or MN-12 refer to the organiser's
planning documents, which are not part of this repository.

## Notes on this setup

- **Static export** (`output: "export"` in `next.config.ts`). Every page is
  rendered to HTML at build time and there is no server, so request-time
  features (cookies, API routes, ISR, the image optimiser, `"use cache"`) are
  not available. Anything that depends on today's date runs in the browser; see
  `src/components/registration/`.
- **Next.js 16** differs from older versions in places. Up-to-date docs for the
  installed version are in `node_modules/next/dist/docs/` (`AGENTS.md` points
  coding agents there). Typed routes and the React Compiler are on.
- **OneDrive folders on Windows:** `next dev` may not notice edits to
  `src/app/globals.css`; restart it after changing design tokens.
- **Builds on Windows** put some prefetch files under `out/` in the wrong
  place, so `npm run start` logs a few 404s. This is a Next.js bug; Cloudflare
  builds on Linux, where it does not happen.

## Deploying

Cloudflare Workers serves the files in `out/` (see `wrangler.jsonc`);
`public/_headers` lets browsers cache the hashed files for a year.

Setup in the Cloudflare dashboard: **Workers & Pages → Create → Import a
repository**, pick this repository, then:

- Production branch: `main`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (the default)
- Build variable (optional): `NEXT_PUBLIC_CF_ANALYTICS_TOKEN`, the site token
  from Web Analytics, to count page views without cookies

The domain minj.mn is attached to the Worker under **Settings → Domains &
Routes**.
