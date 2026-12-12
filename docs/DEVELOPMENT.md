# Development

## Setup

1. Use Node 22.18 or newer and pnpm 12 (`.nvmrc` is 22; `packageManager` in `package.json` pins the exact pnpm). Scripts need Node 22.18 because that is the first Node 22 release that strips TypeScript types by default; the alias loader also needs `module.registerHooks` (22.15).
2. Run `pnpm install`.
3. Run `pnpm local:setup`. Every variable is optional for local work: without Google credentials the app runs and only sign-in is off (every sign-in button is hidden or replaced by a note, see [ACCOUNTS.md](./ACCOUNTS.md)).
4. Run `pnpm dev` (http://localhost:3000). For sign-in, fill the Google values in `.env.local` and add `http://localhost:3000/api/auth/callback/google` to the Google OAuth client.

## Environments

| Where | Command or URL | Database | Sign-in |
| --- | --- | --- | --- |
| Local dev | `pnpm dev`, port 3000 | `local.db` | On with Google credentials in `.env.local` |
| Local production build | `pnpm build`, then `pnpm preview`, port 3000 | `local.db` (`DB_MODE` defaults to `local` in the script) | Off until `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are all set in `.env.local`, because a production build requires all four (`src/lib/server-env.ts`) |
| Netlify deploy preview | `deploy-preview-<PR>--<site>.netlify.app` | none | Off: the Netlify site settings hold the variables for the production context only (they are not in `netlify.toml`), and Google accepts only exact redirect URIs, so a changing preview URL cannot sign in |
| Production | https://kormilo.eu | Turso | On |

## Domain

`kormilo.eu` is the production address. Its DNS lives on Cloudflare with the records set to DNS only (no orange cloud), because Netlify must terminate TLS to issue the certificate: the apex is a flattened CNAME to `apex-loadbalancer.netlify.com` and `www` is a CNAME to the Netlify site address. `SITE_ORIGIN` in `src/lib/seo/site.ts`, `BETTER_AUTH_URL` on Netlify and the Google redirect URI `https://kormilo.eu/api/auth/callback/google` must all use the same origin; analytics only run on the host of `SITE_ORIGIN`.

The `www` host redirects to the apex address (Netlify). DNSSEC is on: Cloudflare signs the zone and the DS record is set at the registrar. Cloudflare Email Routing forwards `contact@`, `support@`, `info@` and `dmarc@kormilo.eu` to the owner's inbox; its MX, SPF, DKIM and DMARC records are in the same zone, and mail to any other address is rejected.

## Database switch

`resolveDbConfig()` in `src/db/config.ts` picks the database for the app, `drizzle.config.ts` and scripts.

`DB_MODE=turso` is a Netlify site setting for the production context, not in `netlify.toml`; `pnpm preview` sets `DB_MODE=local` itself unless you export another value.

Set `DB_MODE=turso` only in Netlify, or for a deliberate one-off command such as `DB_MODE=turso pnpm db:migrate`. A shell variable beats `.env.local`.

A production server without `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` or a complete database setting still serves every anonymous page with sign-in and sync off, and logs one line naming the missing variables (names only, never values), for example in the Netlify function log.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server on port 3000; it stops instead of moving to another port when 3000 is taken, because local sign-in expects that URL |
| `pnpm check` | Biome, the type checks (app and service worker), the spacing check (`scripts/check-spacing.mjs`, which fails on a `gap`, `gap-x`, `gap-y`, `space-y`, `mt` or `mb` class that is not on the five spacing steps, see Spacing below), the messages index check, `check:i18n`, `check:messages` and the course translation check (`scripts/check-content-i18n.mjs`); `pnpm check:spacing`, `pnpm check:i18n` and `pnpm check:messages` run one each |
| `pnpm dead-code` / `pnpm code-audit` | Fallow: unused files, exports, types and dependencies, and an audit of what a change adds (complexity, duplication). CI runs `pnpm dead-code` after `pnpm check` and fails the PR on unused code; on a pull request it also runs `pnpm code-audit --base origin/<target branch>`, which judges only the files the PR changes (the checkout is a full clone so the base exists), and locally you pass the same `--base origin/dev` or the audit compares nothing. `.fallowrc.json` skips the shadcn `src/components/ui` folder, the visuals' `fromVisualProps` convention, and adds the manual PWA asset script as an entry point |
| `pnpm db:push` | Apply `src/db/schema/` to the selected database without a migration, for quick local experiments |
| `pnpm db:generate` / `pnpm db:migrate` | Write a SQL migration and apply it; Turso gets it only with a deliberate `DB_MODE=turso pnpm db:migrate` |

TypeScript scripts in `scripts/` run with plain Node through `scripts/alias-loader.mjs`; see [scripts/README.md](../scripts/README.md).

## UI components

Use the shadcn component from `src/components/ui/` wherever one exists (Button, Tooltip, Select, RadioGroup, Progress, Skeleton, Label, Input, Sheet, Dropdown Menu, Alert Dialog, Switch, Sidebar, Toaster) instead of a hand-styled element; restyle it with `className` at the call site, and add a missing one by hand in the style of the existing files, importing from `radix-ui`, without changing `package.json`. A label around a `RadioGroupItem` passes Biome's label rule (`biome.json` lists it as an input). Native elements stay where the docs say so: the quiz answers are native radios and checkboxes ([APP-SHELL.md](./APP-SHELL.md)), folds are native `details`, and fixed or segmented bars animated with `scaleX` (reading progress, practice and exam top bars, readiness bars) stay plain divs.

## Spacing

Vertical space between things in `gap-*`, `space-y-*`, `mt-*`, `mb-*` and card `p-*` uses five steps, all plain Tailwind classes on the 4 px unit:

| Step | Size | Use |
| --- | --- | --- |
| 1 | 4 px | label to value, title to hint (`mt-1`, `gap-1`) |
| 2 | 8 px | between controls in a row, compact list items, a drawing to its own control row (`gap-2`, `space-y-2`) |
| 3 | 12 px | blocks inside a card or status box, status box padding, caption (`space-y-3`, `p-3`, `mt-3`) |
| 4 | 16 px | selector, drawing and status of a visual, grid columns, card padding (`space-y-4`, `gap-4`, `p-4`) |
| 8 | 32 px | between page sections, including a page header to its first block (`mt-8`, `space-y-8`, `gap-8`) |

Half steps and the 20 px, 24 px and 40 px values are not used, and the check script keeps it so for `gap-*`, `space-y-*`, `mt-*` and `mb-*` (padding is not checked). Layout values that are not a step stay as they are: the page shell (`px-4 sm:px-6 pt-6 lg:pt-10 pb-8`), safe-area calculations, the inside of controls (`px-3 py-1` on a chip) and everything in `src/components/ui/`.

## Tests

The repository has no automatic tests: the owner had them removed on 2026-12-07. `pnpm check` runs Biome, the type checks (the app, and the service worker with `tsc -p src/sw`) and the spacing, messages and translation checks, so check a change by running the app. Rules the old content test enforced (unique ids and slugs, one correct option per single or true-false question, a visible question behind every `check` block, no long dashes in copy) are now kept by hand, see [CONTENT.md](./CONTENT.md).

## Git hooks

`pnpm install` runs the `prepare` script, which sets `core.hooksPath` to `.githooks/`. The `commit-msg` hook checks the commit subject (`type(scope): Summary`, at most 72 characters) and rejects long dashes. Never skip the hooks with `--no-verify`.

## Security headers

Pages, server functions and `/api/auth/*` get their security headers from the middleware in `src/start.ts`, static files from `netlify.toml`. Nothing checks these automatically since the tests were removed, so keep the header lists in `netlify.toml` and `src/lib/security-headers.ts` equal by hand, and keep the CSRF check listed in `src/start.ts`. Responses built outside the middleware (the error response of a failed server function) carry only Netlify's `nosniff`. In `pnpm dev` the Netlify plugin also emulates `netlify.toml`, so to check the middleware alone, change a value in `security-headers.ts` only and see that the response carries it.

## Netlify head comment

On the live site Netlify inserts an HTML comment and a line break at the start of `<head>`. The comment is not there locally or on deploy previews, so to test the cleanup script in `src/routes/__root.tsx` run `pnpm build`, `pnpm preview` and put a small proxy in front that adds the comment after `<meta charSet="utf-8"/>`; the browser console must stay free of `Minified React error #418`.

## Netlify dev workaround

The Netlify plugin's local edge function emulator starts Deno with `--allow-scripts`, which current Deno releases reject, and `pnpm dev` crashed with "Could not establish a connection". The app has no edge functions, so nothing is lost. Remove the `edgeFunctions` option in `vite.config.ts` once netlify/primitives PR 790 (drop the flag) is released; netlify/framework-adapters issue 67 tracks the bug.

## Line endings

`.gitattributes` keeps LF in the working copy. Without it, a checkout with `core.autocrlf=true` (common on Windows and on NTFS drives) writes CRLF files that Biome rejects.

## Coding agents

The setup works the same in Claude Code and Codex. `AGENTS.md` holds the rules, and `CLAUDE.md` only imports it.

Skills live once in `.agents/skills/<name>/`, where Codex finds them; `.claude/skills/<name>` is a symlink to the same folder for Claude Code. To add a skill, put its folder in `.agents/skills/` and run `ln -s ../../.agents/skills/<name> .claude/skills/<name>`. Biome skips `.agents`, because the vendored skills carry their own scripts.

| Skill | What it is for |
| --- | --- |
| `ui-handover` | Accessibility, browser check at 375 and 1440 wide and PR screenshots before a UI change is handed over |
| `document-subsystem` | Writing or updating one `docs/<NAME>.md` |
| `worktree-checks` | Install, checks, dev server and dependency changes inside a git worktree |
| `frontend-design` | Visual direction for new or redesigned UI |
| `shadcn` | Looking up shadcn/ui components; add them by hand as [UI components](#ui-components) says, never with `shadcn add`, which changes `package.json` |
| `better-auth-best-practices` | Sign-in and session setup |
| `zod` | Input validation in server functions |
| `posthog-instrumentation` | Analytics events, once #28 (Analytics) lands |
| `sentry-debug-issue` | Finding and fixing an error reported in Sentry |
| `seo-audit` | Checking search visibility |

MCP servers (connections that let an agent read a service directly) are listed twice with the same entries: `.mcp.json` for Claude Code and `.codex/config.toml` for Codex. Keep both files in step. They hold no keys: Sentry, PostHog, Cloudflare and Netlify ask each person to sign in on first use (`/mcp` in Claude Code, `codex mcp login <name>` in Codex, and `npx netlify-cli login` for Netlify). Sentry is scoped to the `kormilo` project. Claude Code asks you to approve the project's servers on first use, and Codex loads `.codex/config.toml` only after you trust the project. Browser tools such as `chrome-devtools` stay in each person's own user config, because the browser path differs per machine.
