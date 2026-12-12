<p align="center">
  <a href="https://kormilo.eu"><img src="public/og-image.png" alt="Kormilo - free exam prep for the Croatian boat licence" width="100%"/></a>
</p>

# Kormilo

**Free exam prep for the Croatian boat licence.** Kormilo teaches the voditelj brodice exam (categories A and B) through short visual lessons, practice questions and a timed mock exam, in Croatian, English, German and Italian, and it works without an account.

[![Live](https://img.shields.io/badge/live-kormilo.eu-00aef3)](https://kormilo.eu) [![License: PolyForm NC 1.0.0](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-blue.svg)](./LICENSE) ![TanStack Start](https://img.shields.io/badge/TanStack%20Start-black) ![React](https://img.shields.io/badge/React-149eca) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6) ![Turso](https://img.shields.io/badge/Turso-4ff8d2)

## Description

The licence exam is oral, and the usual material is a long script. Kormilo splits the course into small lessons written in plain words, with interactive drawings for the parts that are visual (lights, buoys, right of way, radio), then lets you practise with questions and rehearse the oral exam with study cards. A readiness meter shows how close you are to passing.

Everything works without an account and your progress stays in the browser. Signing in with Google only adds synced progress, mistake history, readiness and badges across devices. The app installs as a PWA, and the pages you have opened keep working without signal on the boat.

The first course is the voditelj brodice exam. Course content is typed data in `src/content/`, so another course (driving school, school-leaving exam, a certificate) can be added without new UI code. Under the hood it is a TanStack Start app on Netlify with Turso (libSQL) and Better Auth, and it is source-available under PolyForm Noncommercial. The code is documented (see [docs/](docs/)) and contributions are welcome.

## Features

**Live:**

- 10 areas with 78 short lessons and 43 interactive visuals (lights, buoys, signals, anchoring, radio)
- Practice by area or subject, with spaced repetition and a "wrong answers" set
- Timed mock exam (8 questions per subject in category B), and extended time for learners who need it
- 116 study cards for the oral exam, with model answers
- Glossary of 504 terms and a search across terms and lessons that also works offline
- Readiness meter per subject and badges
- Croatian, English, German and Italian, with the exam terms kept in Croatian
- Works without an account; optional Google sign-in syncs progress between devices
- Installable PWA with an offline fallback, light and dark theme
- Cookieless analytics with PostHog EU: no cookies, nobody identified, Global Privacy Control respected

**Planned** (see the [open issues](https://github.com/OffCrazyFreak/kormilo/issues)):

- Report a wrong question or lesson ([#29](https://github.com/OffCrazyFreak/kormilo/issues/29))
- More question types and scenario questions ([#36](https://github.com/OffCrazyFreak/kormilo/issues/36))

## Tech stack

- **Frontend:** TanStack Start and Router, React 19 with the React Compiler, TypeScript, Tailwind CSS 4, shadcn/ui on Radix, lucide-react, Motion, Sonner, TanStack Query, Zod
- **Auth and data:** Better Auth (Google only), Drizzle ORM and Drizzle Kit, libSQL (a local SQLite file in development, Turso in production)
- **Content:** typed course data in `src/content/` with English, German and Italian translations checked by scripts
- **PWA:** Workbox service worker built after the client build, offline fallback, install banner
- **Tooling:** Vite, Biome, Fallow (dead code and code audit), pnpm
- **Analytics:** PostHog EU in cookieless mode (posthog-js in the browser, posthog-node for a few server events)
- **Infra:** Netlify, Cloudflare DNS (DNS only, DNSSEC) and Email Routing, Sentry for error monitoring

Exact versions are in `package.json`. Deeper references live in [docs/](docs/README.md): [accounts](docs/ACCOUNTS.md), [analytics](docs/ANALYTICS.md), [app shell](docs/APP-SHELL.md), [content](docs/CONTENT.md), [database](docs/DATABASE.md), [development and domain](docs/DEVELOPMENT.md), [the exam](docs/EXAM.md), [translations](docs/I18N.md), [practice](docs/PRACTICE.md), [progress](docs/PROGRESS.md), [PWA](docs/PWA.md), [SEO](docs/SEO.md), [Sentry](docs/SENTRY.md), [sync](docs/SYNC.md) and [visuals](docs/VISUALS.md).

## Link

Deployed and available on: _[kormilo.eu](https://kormilo.eu/)_ (also [English](https://kormilo.eu/en), [German](https://kormilo.eu/de) and [Italian](https://kormilo.eu/it))

## Visuals

The English version, light theme, signed in as the local demo learner with a little progress. The four areas are Learn (lessons and visuals), Practice, Exam and Progress.

<p align="center">
  <img width="80%" src="docs/screenshots/learn-desktop.png" alt="Kormilo - the Learn screen on a desktop, with the sidebar, a continue card and the ten areas"/>
</p>

<p align="center">
  <img width="30%" src="docs/screenshots/home-phone.png" alt="Kormilo - the home page with the hero and the continue button"/>
  <img width="30%" src="docs/screenshots/learn-phone.png" alt="Kormilo - the Learn screen with a continue card and the area cards"/>
  <img width="30%" src="docs/screenshots/lesson-phone.png" alt="Kormilo - a lesson with an interactive compass visual"/>
</p>

<p align="center">
  <img width="30%" src="docs/screenshots/practice-phone.png" alt="Kormilo - a practice question answered correctly, with the explanation"/>
  <img width="30%" src="docs/screenshots/exam-phone.png" alt="Kormilo - the mock exam with the timer and question 4 of 40"/>
  <img width="30%" src="docs/screenshots/progress-phone.png" alt="Kormilo - the Progress screen with exam readiness per subject"/>
</p>

<p align="center">Top row: home, Learn and a lesson. Bottom row: Practice, Exam and Progress.</p>

## Attribution

**Created by: Jakov Jakovac**

## License [![License: PolyForm NC 1.0.0](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-blue.svg)](./LICENSE)

This work is licensed under the [PolyForm Noncommercial License 1.0.0](./LICENSE): everyone may use, fork, modify, and contribute for **noncommercial** purposes only.

- **Commercial use** by anyone other than the owner requires a separate written license: see [COMMERCIAL_LICENSE.md](./COMMERCIAL_LICENSE.md).
- **Contributions** are accepted under the [Contributor License Agreement](./CLA.md), which lets the owner (Jakov Jakovac) include them in commercial offerings while the public project stays noncommercial.

As the copyright holder, the owner reserves all commercial rights to the project.

## How to run

### Prerequisites

- Node.js 22.18 or newer (`.nvmrc` says 22) and pnpm 12 (pinned by `packageManager` in `package.json`)

### Quick start

```bash
pnpm install
pnpm local:setup
pnpm dev
```

`pnpm local:setup` copies `.env.example` to `.env.local`, generates `BETTER_AUTH_SECRET`, applies the migrations to `local.db` (add `--demo` for a demo learner) and never overwrites a value you set. Run it again any time. The app is on http://localhost:3000 and works without anything else; only Google sign-in stays off until you add credentials.

### What works without keys

| Feature | Needs | Without it |
| --- | --- | --- |
| Lessons, practice, mock exam, study cards, the four languages | Nothing | Works, progress stays in the browser |
| Sign-in with Google and synced progress | `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` in `.env.local` | The sign-in buttons are off and the log says what is missing |
| Error monitoring | `VITE_SENTRY_DSN` and `SENTRY_DSN` in `.env.local` | Sentry stays off and sends nothing (see [docs/SENTRY.md](./docs/SENTRY.md)) |
| Production database | `DB_MODE=turso` with `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` | Development always uses `file:local.db`, even when the Turso values are filled in |

Env notes:

- `BETTER_AUTH_URL`: keep `http://localhost:3000` for development; in production it is the site address, `https://kormilo.eu`
- `BETTER_AUTH_SECRET`: `pnpm local:setup` generates it; by hand use `pnpm dlx @better-auth/cli secret`
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`: from the Google Cloud Console; authorized redirect URI `http://localhost:3000/api/auth/callback/google`

### Local sign-in

Fill `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env.local` and add `http://localhost:3000/api/auth/callback/google` to the OAuth client's Authorized redirect URIs in https://console.cloud.google.com/auth/clients. Restart `pnpm dev`. Local sign-in uses `local.db`, never Turso.

To try signed-in screens and sync without Google, run `pnpm local:setup --demo` once and then `pnpm dev:login`. It signs the demo learner in on `local.db` only and prints a cookie to paste in the browser console (or to use with curl). It refuses to run against Turso.

### Production build on your machine

`pnpm build`, then `pnpm preview` serves the production build on http://localhost:3000 (the port sign-in expects) with the local database unless you set `DB_MODE`. Stop `pnpm dev` first, both use port 3000.

### Checks before a pull request

```bash
pnpm check        # Biome, types (app and service worker), spacing, messages, i18n and course translations
pnpm dead-code    # unused files, exports and dependencies
pnpm code-audit --base origin/dev   # complexity and duplication a change adds
pnpm build
```

### Scripts

- `pnpm local:setup` (first start) / `pnpm dev` / `pnpm build` / `pnpm preview`
- `pnpm db:seed` (`--demo` for a demo learner) / `db:push` / `db:generate` / `db:migrate` / `db:studio`
- `pnpm check` / `pnpm lint` / `pnpm format` (Biome) / `pnpm check:spacing` / `pnpm check:i18n` / `pnpm check:messages`
- `pnpm dead-code` / `pnpm code-audit` (Fallow)

More detail (database switch, git hooks, the Netlify dev workaround) is in [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md).

### Note: pnpm 12 and build scripts

pnpm 12 skips dependency build scripts by default, so the ones this project needs are approved in `pnpm-workspace.yaml`:

- `onlyBuiltDependencies` + `allowBuilds: true` for `esbuild`, `sharp`, `lightningcss`, `@parcel/watcher`, `@biomejs/biome`.
- `better-sqlite3` and `@prisma/client` are intentionally `false` (we use Turso/libSQL).
- Added a new native dependency? Run `pnpm approve-builds`.

## Deployment

Kormilo runs on Netlify (`@netlify/vite-plugin-tanstack-start`) at https://kormilo.eu. Cloudflare serves the DNS in DNS-only mode with DNSSEC, and Email Routing forwards the project addresses. The domain setup is described in [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md#domain).

## Contributing

Contributions are welcome (bugs, ideas, docs, designs, code). Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and the [CLA](./CLA.md) first, then follow the conventions in [AGENTS.md](./AGENTS.md) and respect the [Code of Conduct](./CODE_OF_CONDUCT.md).

Branch from `dev` and open pull requests into `dev`; `main` only receives release pull requests from `dev`.
