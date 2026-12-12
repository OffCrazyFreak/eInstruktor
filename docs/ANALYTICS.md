# Analytics (PostHog)

Kormilo counts visits and learning steps with PostHog (EU Cloud, project id 395229) to learn which lessons and questions help and where people get stuck. It runs in cookieless mode: nothing is stored in the browser, nobody is identified, signed-in learners included, so no cookie banner is needed. Errors are Sentry's job, not PostHog's (`capture_exceptions: false` keeps a project setting from turning PostHog's error capture on); PostHog error tracking, session replay, surveys and feature flags are off on purpose.

## How it works

1. `AnalyticsBridge` (rendered once in `__root.tsx`) waits until the session is known, so the `signed_in` flag is right from the first page view, then checks `canTrackHere()`. It passes only in a production build on the host of `SITE_ORIGIN` (`kormilo.eu`), so development, deploy previews and localhost never start the SDK, and never when the browser sends Global Privacy Control or `localStorage["kormilo:analytics-off"]` is `"1"`, which the switch in the privacy page's "Brojanje posjeta" section sets. The bridge also listens for that choice (the `kormilo:analytics-choice` event in this tab, the `storage` event from other tabs), so turning counting back on starts PostHog through the same session-aware path without a reload.
2. `startPostHog()` loads posthog-js from its own chunk (the service worker precaches that chunk for every visitor, but nothing in it runs or sends until `startPostHog()` is called) and starts it with `cookieless_mode: "always"` and `person_profiles: "never"`. Cookieless means the SDK sends the fixed id `$posthog_cookieless` and PostHog's servers turn the IP address, browser type, host and day into a one-way hash that counts a visitor for that day only. The project setting "Cookieless tracking" (stateless) must stay on, or PostHog drops every event.
3. PostHog records page views on its own (`capture_pageview: "history_change"`, once per path change), clicks (autocapture), heatmaps, dead clicks, page leaves and web vitals (page speed).
4. Named events go through `track()` in `track.ts`, typed by `IAnalyticsEvents` in `events.ts`. `track()` drops an event when `canTrackHere()` fails, so nothing from an opted-out visit can wait for the switch to turn on; events fired before the SDK has loaded wait in a queue of 20.
5. Every event passes `before_send` before it leaves the browser. It drops the event when `canTrackHere()` fails, so switching counting off or turning on Global Privacy Control stops sending without a reload, and otherwise runs `scrubEvent()`: the query string and hash are cut from every address anywhere in the event (including heatmap data, web vitals and clicked link addresses), every referrer property (`$referrer`, `$session_entry_referrer`, `$initial_referrer`) keeps only its origin, and it adds `path` (language prefix removed, UUIDs replaced by `:id`), `locale` (from the address), `signed_in` (true or false) and `display_mode` (`standalone` for the installed app, else `browser`). Campaign tags in the address (`utm_source`, `utm_medium`, `utm_campaign` and the rest of posthog-js's list) stay on purpose as separate event properties, sent with every event of the visit, and the privacy page names them; `mask_personal_data_properties` replaces the click ids (`fbclid`, `gclid`, `msclkid` and similar) with `<masked>`, but not `gad_source` or `mc_cid`.
6. The server sends a few events of its own through `trackServerEvent()` with posthog-node, all under the fixed id `kormilo-server` and without a person profile, only on the real site and never for a request with the `Sec-GPC: 1` header.

## Events

| Event | Sent from | Properties |
| --- | --- | --- |
| `$pageview`, `$autocapture`, `$pageleave`, `$web_vitals`, heatmap and dead click events | posthog-js on its own | PostHog's defaults plus the scrubbed ones above |
| `lesson_completed` | lesson reader, end card link | `lesson_slug`, `is_intro` |
| `practice_finished` | practice set end screen | `total`, `correct` |
| `exam_started` | exam start page | `level` |
| `exam_submitted` | exam runner (hand-in or clock), or the start page when it hands in an exam whose time ran out while the learner was away | `level`, `passed`, `correct`, `total`, `answered`, `ended_by_clock` |
| `sign_in_started` | Google sign-in button | `provider` |
| `install_prompt_answered` | the browser's install prompt | `outcome` |
| `app_installed` | the `appinstalled` browser event | none |
| `account_created`, `signed_in`, `account_deleted` | better-auth database hooks, account deletion (server) | none |
| `progress_sync_failed` | sync server function (server) | `error_name` |

Adding an event: add it to `IAnalyticsEvents` (or `IServerEvents` in `server-events.server.ts`), call `track()` or `trackServerEvent()`, and add a line to the "Brojanje posjeta" section of the privacy page in all four languages when it sends a new kind of data.

## Automatic and manual

| What | How |
| --- | --- |
| Page views, clicks, heatmaps, web vitals | Automatic in posthog-js |
| Language prefixes and exam ids in PostHog's own reports | Path cleaning rules in the project: `^/(en\|de\|it)(/\|$)` to `/`, UUIDs to `<id>` |
| Hiding names and emails from click capture | Manual: add `NO_CAPTURE_CLASS` (`ph-no-capture`) to any element that shows them; PostHog then skips clicks on it and its text |
| Project settings (cookieless on, replay, console logs and surveys off, dead clicks on, time zone Europe/Zagreb) | Set once in PostHog, through the PostHog MCP or Settings |
| Proxy `e.kormilo.eu` | Not set up yet, see Limits |

## Key files

| File | Role |
| --- | --- |
| `src/lib/analytics/posthog-config.ts` | Public project token, hosts and the no-capture class |
| `src/lib/analytics/gate.ts` | Where measuring is allowed |
| `src/lib/analytics/start-posthog.ts` | SDK options and the `signed_in` flag |
| `src/lib/analytics/scrub-event.ts` | What every event loses and gains before it is sent |
| `src/lib/analytics/server-events.server.ts` | posthog-node client and server events |
| `src/lib/auth/auth.ts` | `databaseHooks` that send `account_created` and `signed_in` |

## Config

No environment variables. The project token (`phc_...`) is public by design: it ships in every browser bundle and can only send events, never read them, so it lives in `posthog-config.ts`. The same token and the EU ingestion host serve the server events.

## Libraries

- posthog-js: the browser SDK, loaded with a dynamic `import()` so pages that never measure skip it.
- posthog-node: the server SDK; it is created on first use and sends each event on its own with `captureImmediate` (at most 2 seconds, no retry). On Netlify the send goes to the request context's `waitUntil` (read from the runtime's shared context store, so no `@netlify/functions` dependency), which keeps the function alive after the response; elsewhere it is awaited, because a function can be frozen as soon as it answers.

## Traps

- PostHog records a page view before React updates `<html lang>`, so the language must come from the address (`localeOfPath`), not the document.
- posthog-js drops every event from an automated browser (its bot filter). To check events locally, import `/src/lib/analytics/start-posthog.ts` in a dev server console, replace `window.fetch` and `navigator.sendBeacon` before `startPostHog()` so nothing is sent (closing the page flushes through `sendBeacon`), and decode the gzip bodies; the gate blocks localhost, which is intended.
- A server event never throws and never delays the response on Netlify. If Netlify renames its context store, the events fall back to being awaited (at most 2 seconds), so sign-in slows down instead of losing events; keep the timeout low for that case.
- `getRequestHost()` decides whether the server is the real site. It works only inside a request; scripts such as `pnpm db:seed` send nothing, which is intended.
- Turning on session replay or surveys does nothing in cookieless mode; they need a consent banner and `cookieless_mode: "on_reject"`.

## Limits

- No managed proxy yet: visitors with ad blockers that block `eu.i.posthog.com` are not counted. Creating `e.kormilo.eu` needs the PostHog MCP to be authorized with the `organization:write` scope, then a CNAME on Cloudflare (DNS only), then `POSTHOG_INGEST_HOST` switched once `proxy-get` says `valid`.
- Do Not Track is not honoured; the switch and Global Privacy Control are. The server events cannot see the switch (it lives in the browser), so they follow only Global Privacy Control, which the privacy page's "we also count nothing" line covers.
- Cookieless counting cannot follow anyone across days, so retention charts count a returning learner as new each day.
- No identity: funnels work within a day and per event, not per person across devices.
