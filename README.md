# Bebras Mongolia

The national site of the Bebras challenge in Mongolia (**Бебрас Монгол**), live
at <https://minj.mn>. Built with Next.js (App Router), TypeScript and Tailwind
CSS v4, exported as a static site and hosted on Cloudflare Workers. The
organiser edits the dates, contest numbers and contact details at
<https://minj.mn/admin/> with [Sveltia CMS](https://sveltiacms.app) (see
[Editing content (/admin)](#editing-content-admin)).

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
| `npm run check`    | Lint, typecheck, tests and format check          |
| `npm test`         | Run the tests (Vitest)                           |
| `npm run test:e2e` | Browser tests of the built site (Playwright)     |
| `npm run format`   | Format everything with Prettier                  |
| `npm run lint:fix` | Fix what ESLint can fix                          |

## Tests

- **`npm test`** (Vitest, in `src/**/*.test.ts`): the content files, the
  editor's forms (`public/admin/config.yml`) and `src/content/schema.ts` list
  the same fields; Markdown and placeholders render as expected; the
  registration status changes on the right days.
- **`npm run test:e2e`** (Playwright, in `e2e/`): opens the built site in
  Chromium on a laptop and a phone screen, served by Wrangler the way
  Cloudflare serves it. Every page in the sitemap loads with one `h1` and no
  errors or failed requests; no link or file is broken; the menu works; a task
  checks answers and then shows its solution; the registration buttons and
  headings change with the date. The words come from the content files, so
  edits at `/admin` do not break the tests. Run `npx playwright install
chromium` once before the first run.

GitHub runs both on every pull request and every push to `main`, including
saves from `/admin` (`.github/workflows/check.yml`). A failing run keeps
its Playwright report as a download on the run's page.

**Dependency updates.** Dependabot (`.github/dependabot.yml`) opens a
pull request each Monday with the week's minor and patch updates, and one per
major version; the checks above run on each. Merge them when they pass.

## Making a change

1. Create a branch, make the change, and run `npm run check`, then
   `npm run build` and `npm run test:e2e`.
2. Open a pull request. GitHub runs the same checks on it.
3. Once it is merged into `main`, Cloudflare builds and publishes the site
   within a few minutes.

Everything on `main` is live, so do not merge work that is not ready to be seen.

## Where things live

The text and numbers live in `src/content/cms/`, which the organiser edits at
`/admin`; the code decides where they go on the page:

| To change                                         | Edit                                             |
| ------------------------------------------------- | ------------------------------------------------ |
| Any page's title, lead, text, FAQ, lists          | `src/content/cms/pages/<page>.json` (`/admin`)   |
| Site name, slogan, menu, tabs, buttons, footer    | `src/content/cms/general.json` (`/admin`)        |
| The strip above the menu (deadline, counter)      | `src/content/cms/general.json` (`/admin`)        |
| Picture alt texts, error page, small labels       | `src/content/cms/general.json` (`/admin`)        |
| Words on every task page, levels, topics          | `src/content/cms/task-page.json` (`/admin`)      |
| Example tasks (text, pictures, answers)           | `src/content/cms/tasks/<slug>.json` (`/admin`)   |
| Registration and contest dates, their links       | `src/content/cms/registration.json` (`/admin`)   |
| Number of tasks, contest time, starting score     | `src/content/cms/contest.json` (`/admin`)        |
| Organiser, phone, e-mail on the contact page      | `src/content/cms/pages/contact.json` (`/admin`)  |
| Content that waits for the organiser's approval   | `src/content/cms/approvals.json` (`/admin`)      |
| Fields, labels and hints of the `/admin` editor   | `public/admin/config.yml`                        |
| What each content file must contain               | `src/content/schema.ts`                          |
| Placeholders such as `{contestDates}` in the text | `src/content/vars.tsx`                           |
| Points for right and wrong answers                | `src/config/contest.ts`                          |
| Page layout                                       | `src/app/<route>/page.tsx`                       |
| The six categories (grades, colours)              | `src/content/groups.ts`                          |
| How tasks are read and laid out                   | `src/content/tasks/`, `src/components/tasks/`    |
| Diagrams drawn in code (tree, graph, robot, …)    | `src/components/tasks/diagrams/`                 |
| Colours, fonts and other design tokens            | `src/app/globals.css`                            |
| Images                                            | `public/` (`brand/`, `illustrations/`, `tasks/`) |

```text
src/
├── app/            One folder per route; layout.tsx is the shell of every page
├── components/     UI pieces, grouped by where they are used
│   └── ui/         Shared primitives (button, container, grade chip, …)
├── config/         Dates, contest numbers, site settings, built from content/
├── content/        The site's text: schema.ts (the shape of every file),
│   │               index.ts (checks and exports it), sections, categories,
│   │               placeholders; tasks/ reads the example tasks
│   └── cms/        The JSON files the /admin editor changes; pages/ per page,
│                   tasks/ per example task
└── lib/            Helpers: Markdown (react-markdown), picture sizes
                    (image-size), registration status, Mongolian ordinals
```

**How content reaches a page.** Every file in `src/content/cms/` is checked
against its Zod schema in `src/content/schema.ts` when the site is built; a
file that does not fit stops the build with its name and the field. Pages and
components import the checked, typed result from `@/content` (the task
loader is `@/content/tasks`), never the JSON files. Both modules are
server-only: a component that runs in the browser (the menu, the registration
buttons) gets its words as props from the page. The one exception is the error
pages, which Next.js renders without props, so they read `general.json`
directly.

**Adding a field.** Add it to the JSON file, to `public/admin/config.yml` (the
editor's form) and to `src/content/schema.ts`. `npm test` fails until all
three list the same fields, so an edit can never be silently dropped.

Text in the JSON files is Markdown (CommonMark: paragraphs, `##` headings,
lists, `**bold**`, `[links](/path)`), drawn by `src/lib/rich-text.tsx` with
react-markdown; a new line inside a paragraph is kept, as the editor shows it.
Task tables are standard Markdown tables. A word in braces such as
`{contestDates}` is filled from the site's data (`src/content/vars.tsx`), so a
date or a number is still written in one place.

The registration dates are numbers in `src/content/cms/registration.json`,
with the opening and closing times as HH:MM (Mongolian time);
every page builds its dates from them (`src/config/registration.ts`). The
«Бүртгүүлэх» (register) and «Сорилгод нэвтрэх»
(enter the contest) buttons, and the strip above the menu with the time left to
register, change over by themselves at those times, in the visitor's browser,
so no rebuild is needed when a date passes. The picture shown with shared links
(`/share.png`, `src/app/share.png/route.tsx`) is drawn at build time from the
same dates and skills. Facebook keeps old pictures for a while; after a change,
press "Scrape Again" in its Sharing Debugger.

## Rules for content and design

- **Only publish what the organiser («Сорил» тестийн төв) has approved.**
  Unapproved numbers stay empty in `src/content/cms/contest.json`, and
  unapproved blocks stay behind a flag in `src/content/cms/approvals.json`; both
  are then hidden on every page.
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
  the credit and licence (`footer.license` in `general.json`, `source` in
  `task-page.json`).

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

## Editing content (/admin)

[Sveltia CMS](https://sveltiacms.app) (open source, MIT) is a Git-based CMS:
the content lives in this repository, not in a database. `/admin/` is two
static files,
`public/admin/index.html` (loads the CMS) and `public/admin/config.yml` (which
fields it shows, with Mongolian labels). A save in the editor is a commit to
`src/content/cms/*.json` on `main`; Cloudflare then rebuilds and publishes the
site within a few minutes, as for any other commit. Saves reach minj.mn only
once Cloudflare builds the site from this repository (see Deploying).

**What the organiser can change:** every page's title, lead, search
description and text; the FAQ; the history milestones; the benefits on the home
page; the six skills on «Сэдвийн агуулга»; the steps of the contest
instructions; the menu, tabs, buttons and footer; the registration dates and
links, contest numbers and contact details; the approval switch for the
awards block; the example tasks (story, pictures, question, choices, answer,
solution, order, and new tasks); the words around them (levels, topics,
answer check); picture alt texts; the error page; and the licence credit.
Placeholders such as `{contestDates}` are explained in the editor's hints,
and fields that only show at certain times say when. Each form has a «View on
Live Site» link to its page.

**What stays in code:** the page layout and design; the six diagrams drawn in
code and the words inside them (`src/components/tasks/diagrams/`); the points
for right and wrong answers; the category colours and grades; and words built
from numbers by Mongolian grammar (dates such as «2026 оны 12 дугаар сарын
3», «5–6 дугаар анги», «15 бодлого • 40 минут»). A task picture uploaded in the
editor must be PNG or JPG; the build reads its size from the file.

The CMS checks each field (numbers, ranges, required). The build checks every
file again against `src/content/schema.ts` (including that the dates are in
order); if something is wrong it stops, and the live site keeps the last good
version. Every save is a commit, so any
change can be undone from the repository's history.

To have changes reviewed before they go live, add `publish_mode:
editorial_workflow` to `config.yml`: saves then become drafts (pull requests)
that an admin publishes.

**Sign-in.** Sign-in goes through
[Sveltia CMS Additions](https://sveltiacms.app/en/docs/additions) (MIT), a free
Worker on our own Cloudflare account. Its sign-in page offers two ways in:

- **Username and password**, for the organiser's people. They need no GitHub
  account. The browser hashes the password before sending it, and the Worker
  hashes it again before storing it.
- **Sign In with GitHub**, for developers, once an admin turns that button on
  and adds them by their GitHub username.

Either way the browser gets a short-lived key for this repository only,
limited by role (admin, editor, viewer), and each save is a commit in the
person's name. Sessions end after a day without use and after 7 days at most;
an admin can disable a person or sign everyone out. Additions keeps its users
in the Worker's own Durable Object storage, which the Deploy button creates;
there is no other database to set up, and the Workers Free plan is enough.

One-time setup:

1. Deploy Additions with the Deploy button in the
   [Additions setup guide](https://sveltiacms.app/en/docs/additions/setup). It
   copies a small repository into the GitHub account you choose and asks for
   `ADMIN_SECRET`, a random string of at least 32 characters
   (`openssl rand -base64 32`); keep it in a password manager and nowhere else.
2. In the Cloudflare dashboard, open that Worker → **Domains** and turn on its
   `workers.dev` address.
3. In `public/admin/config.yml`, uncomment `auth_type: additions` and set
   `base_url` to that address. Commit and let Cloudflare publish.
4. Open <https://minj.mn/admin/>, choose **Use Admin Secret** and follow the
   wizard: it creates the first admin, allows the `minj.mn` domain (exactly,
   no wildcards), and creates a GitHub App. Install the App on this repository
   only.
5. On the Additions **Administration** page, add the organiser's people
   (usually as editors), and turn on **Sign In with GitHub** for developers.

To keep it safe: turn on two-factor sign-in for the Cloudflare and GitHub
accounts that own the Worker and this repository; keep one or two admins; and
add a ruleset on `main` that blocks force pushes, so the edit history cannot be
erased. Additions opens a pull request in its own repository when a new version
comes out; merge it to update.

Additions is new (v1.0 in November 2026). If it ever fails, the content is
untouched: comment out `auth_type` and `base_url` again, and developers can
still choose **Sign In with Token** with a fine-grained GitHub token (Contents:
read and write, this repository only).

**Trying it locally.** Run `npm run dev`, open
<http://localhost:3000/admin/index.html> in Chrome or Edge, and choose **Work
with Local Repository**, then pick this folder. Saves change the JSON files on
disk, not GitHub, and the dev server shows them at once.
