# Installable app (PWA)

Kormilo installs to the home screen or desktop and keeps working without signal. The setup is a manifest, a service worker, one shared install hook and the install surfaces in `src/components/custom/pwa/`. The app is TanStack Start on Vite, so the worker is built with vite-plugin-pwa and Workbox.

## Quick reference

| Thing | Value |
| --- | --- |
| Colours | `background_color` and `theme_color` both `#04122a` (the dark app background, because an installed app takes the system bar colour from the manifest alone and cannot follow the theme; the generated iOS launch screens use the same `#04122a`, while the icons put the wood wheel on a cream `#fbf6ec` tile; the page head still has a light and a dark `theme-color`). The bars along the screen edge (bottom tabs, exam and practice action bars) follow the theme, so in light mode an installed app can show a dark system bar under a light bottom bar; `ThemeSync` sets the page's `theme-color` to match the theme |
| Worker source | `src/sw/sw.ts`, type-checked on its own with `tsc -p src/sw` (the DOM and WebWorker types clash, so the root `tsconfig.json` excludes it) |

## How the worker is built

vite-plugin-pwa 2.0 skips building the worker with TanStack Start: it reads its output folder from the last Vite config it saw, which is the server build, and treats that as a server build. `vite.config.ts` therefore sets `outDir: "dist/client"` and a small plugin, `build-service-worker`, calls the plugin's `generateSW()` after the client build. Check `dist/client/sw.js` and its "precache N entries" line after a build when you change the plugin or Vite.

The worker precaches the Croatian files in `assets/` and the favicons (fetched in the background on the first visit); `globIgnores` in `vite.config.ts` leaves out the `messages-`, `content-` and `areas-` chunks of every language except Croatian (built from `LOCALES`, so a new language needs no change there), which the `language-chunks` route below keeps the first time they load. It also precaches the offline page of every language (`/offline`, `/en/offline`, `/de/offline`, `/it/offline`), which is server rendered, so each is listed as an extra entry and fetched when the worker installs. The catch handler serves the offline page of the failed address's language.

Each language links its own manifest from the page head (`manifestHref`): `manifest.webmanifest` for Croatian, `manifest-en.webmanifest`, `manifest-de.webmanifest` and `manifest-it.webmanifest` written at build time by `localizedManifests` in `vite.config.ts` from the same base, with the same `id` and `scope` and its own `lang`, name, description, `start_url` and shortcuts. iOS ignores the manifest language, and an installed app keeps the language it was installed from.

## What the worker does

- Account sync and every other server call (`/_serverFn/`, `/api/`) go straight to the network and never touch Cache Storage, so private data stays out of it.
- Page loads try the network first (4 seconds), keep the last answer in the `pages` cache (40 entries, 7 days) and use it when the network fails. `/racun` is never kept, because its HTML carries the signed-in learner's name and email. When a new worker activates, the `pages` cache is deleted, because cached pages point at the previous build's chunks.
- A page that is neither online nor cached gets the precached `/offline` document. The browser hydrates it at the real address, React reports a hydration mismatch (the markup is the offline page, the route is another) and renders the right route in the browser. Every route is in the precached bundle, so lessons, practice and the mock exam work without signal this way. The console error is expected and harmless offline; do not "fix" it by caching more documents.
- The English, German and Italian message, area and course chunks use cache-first (`language-chunks` cache, 24 entries, 30 days), so offline works for the languages that were opened.
- Images and fonts use stale-while-revalidate (`static` cache, 80 entries, 30 days).
- `skipWaiting` is off, so a deploy waits for the learner's "Osvježi" and the old worker keeps serving the chunks that open tabs ask for.

Caching headers are in `netlify.toml`: `must-revalidate` on `/sw.js` and every language's manifest, `immutable` on `/assets/*`. Change them together with the worker.

## Regenerating the images

`scripts/generate-pwa-assets.mjs` draws the favicons (`public/favicon.svg` and `favicon.ico`), icons, launch screens and shortcut tiles from the logo mark, whose shapes live in `src/components/custom/layout/brand-mark-shape.ts` (a trace of the owner's ship's wheel concept, shared with `BrandMark`). The script does not redraw the share image: after a wheel change also render the four share images (`public/og-image.png`, `og-image-en.png`, `-de.png`, `-it.png`) as [SEO.md](./SEO.md) describes. sharp is not a dependency: install it in a throwaway folder (`npm i sharp`) and run `SHARP_FROM=/that/folder/ node scripts/generate-pwa-assets.mjs`. The iOS device list is `src/lib/pwa/ios-splash-screens.json`; the head tags come from `src/lib/pwa/ios-startup-images.ts`. Retake the two screenshots in `public/screenshots` from a production build when the Učenje screen changes. The README's pictures are separate: `docs/screenshots/` holds English phone shots of home, Learn, a lesson, Practice, Exam and Progress at 390 wide and a desktop Learn shot at 1440 wide, taken signed in as the demo learner (`pnpm local:setup --demo`, then `pnpm dev:login`); retake them when those screens change.

## Left out on purpose

`share_target` (nothing in the app receives a shared link) and app badges. Push is used only for the daily study reminder, see [REMINDERS.md](./REMINDERS.md); the worker answers `push` and `notificationclick` in `src/sw/push.ts`.
