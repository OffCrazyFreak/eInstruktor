# Scripts

The `.mjs` scripts are plain Node with no `src/` imports:

- `local-setup.mjs` backs `pnpm local:setup`: copies `.env.example` to `.env.local`, fills `BETTER_AUTH_SECRET` and runs `seed.ts` (migrations).
- `preview.mjs` backs `pnpm preview`: the production build on port 3000 with the local database unless `DB_MODE` says otherwise.
- `check-spacing.mjs` backs `pnpm check:spacing`: fails on a gap, stack or vertical margin off the five spacing steps.
- `check-i18n.mjs` backs `pnpm check:i18n`: fails on interface text written in code instead of `src/messages`.
- `check-messages.mjs` backs `pnpm check:messages`: every message is valid ICU and every language has the keys and placeholders of Croatian.
- `check-content-i18n.mjs`: checks that course translations keep the structure of the Croatian originals; `pnpm check` runs it.
- `generate-messages-index.mjs`: writes `src/messages/<locale>/index.ts`; run it after adding or removing a message file (`--check` runs in `pnpm check`).
- `dump-translation-packs.mjs` backs `pnpm i18n:packs`: writes review packs of one language to a folder.
- `lib-load-content.mjs`: bundles the course and its translations so the check and pack scripts can read them.
- `generate-pwa-assets.mjs`: one-off generator for app icons, launch screens and shortcut tiles; needs `sharp` installed outside the app.
- `alias-loader.mjs`: the loader that runs the TypeScript scripts below.

The TypeScript scripts use `src/` code:

- `seed.ts` backs `pnpm db:seed`: applies migrations, and with `--demo` the demo learner, to the local database only, never Turso.
- `seed-demo.ts`: writes the demo learner's rows; `seed.ts` calls it.
- `dev-session.ts` backs `pnpm dev:login`: signs the demo learner in locally without Google and prints a session cookie.
- `session-cookie.ts`: signs a session token the way better-auth expects; `dev-session.ts` uses it.
- `env-file.ts`: fills an empty `BETTER_AUTH_SECRET` line without touching other lines; `local-setup.mjs` uses it.

Run a TypeScript script with `node --env-file-if-exists=.env.local --import ./scripts/alias-loader.mjs scripts/<name>.ts`. Node 22.18 or newer strips the types, and `alias-loader.mjs` resolves the `@/` alias and extensionless imports, so scripts reuse `src/` code without a build step. Node type stripping does not support enums, parameter properties or `.tsx` files.
