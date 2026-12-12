# Sentry

Sentry shows errors from real visitors, in the browser and on the server, with the real file and line. The project is `kormilo` in the "Learning apps" organization (the free Developer plan: 5,000 errors and 5M spans a month, pay-as-you-go is off, so it cannot bill).

## What is on

- Errors in the browser and on the server (pages, server functions and the sign-in routes).
- Tracing: 100% of traces locally, 10% in production (`tracesSampleRate` in `src/lib/monitoring/init-options.ts`).
- Source maps, uploaded by the build, so a production stack trace is readable.
- No IP address, user details, cookies, query strings, request or response bodies, database query data or local variables, and of the request headers only `User-Agent` (the browser type) (`dataCollection` in `src/lib/monitoring/init-options.ts`, where every key is set because an omitted one defaults to collecting), because the app is anonymous-first. The Sentry project also has "Prevent Storing of IP Addresses" on.
- Two kinds of error are ignored on purpose: `AbortError` (a tap during a page transition) and `UnauthorizedError` (a visitor whose session ended).

Session Replay, logs and metrics are off on purpose: replay records what a visitor does, which needs a privacy text first, and the free plan has 50 replays a month.

## Where it is wired

| File | What it does |
| --- | --- |
| `src/instrument.client.ts` | Starts Sentry in the browser; imported first in `src/client.tsx` |
| `src/instrument.server.ts` | Starts Sentry on the server; imported first in `src/server.ts` (Netlify builds without Nitro, so Sentry's plugin does not load it) |
| `src/server.ts` | Wraps the request handler so server errors and traces are captured |
| `src/start.ts` | Sentry's request and server function middleware, first in the list |
| `src/router.tsx` | `defaultOnCatch` sends every error the router catches (the error page); the browser tracing integration times page changes |
| `visual-error-boundary.tsx` | Sends the lesson visual that failed, which the fallback otherwise hides |
| `vite.config.ts` | `sentryTanstackStart`, last in the plugin list, uploads source maps; a failed upload only warns, so Sentry cannot stop a deploy |
| `src/lib/monitoring/init-options.ts` | The settings both starts share |

## Variables

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_SENTRY_DSN` | Browser, read at build time | Where browser events go. A DSN is public |
| `SENTRY_DSN` | Server, read at run time | Where server events go; the same value |
| `SENTRY_AUTH_TOKEN` | Netlify build only | Uploads source maps. A secret; never commit it |

Without a DSN Sentry stays off and sends nothing, so a fresh clone and CI need no setup. Netlify has the three variables for the production context only, so deploy previews send nothing. Without the token the build still passes and skips the upload. `SECRETS_SCAN_OMIT_KEYS=SENTRY_DSN,VITE_SENTRY_DSN` is set on Netlify too, because the DSN is inside the browser bundle on purpose and Netlify's secret scan would otherwise fail the deploy.

## Check it works

1. Put the DSN in `.env.local` as both `VITE_SENTRY_DSN` and `SENTRY_DSN`, then run `pnpm dev`.
2. Add a temporary route whose server handler throws, and a button whose click handler throws. Open the page, click, and call the route.
3. Both errors show in the project's Issues page within about 30 seconds, the browser one with `src/...` file names. Remove the temporary routes and resolve the test issues.

The privacy page lists Sentry under "Who else processes data" in all four languages; error reports carry the page address, the browser type and the stack trace.

An ad blocker can drop browser events; Sentry's tunnel option (`tunnel: true` plus `serveTunnelIntegration` on the server) sends them through our own address if that turns out to matter.

## Open points

- A loader that fails after a server function error can be reported twice (once from the server, once when the browser shows the error page); the two events have different stacks, so Sentry does not merge them. Leave it until the monthly error count shows it matters.
- The build also leaves `sw.js.map` in `dist/client` once a token is set; it is the service worker's own source.
