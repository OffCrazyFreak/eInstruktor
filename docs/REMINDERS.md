# Daily study reminder

A signed-in learner can turn on one notification a day, at 08:30 by default, that brings them back to studying. It stops when they mark the exam as passed or switch it off. It is Web Push: the server sends an encrypted message to the push service of the learner's browser, and the service worker shows it.

## Quick reference

| Thing | Value |
| --- | --- |
| Who | Signed-in learners only, default off; the switch is a card on the account page |
| When | Every day at the chosen time (`:00` or `:30`, default 08:30) in the learner's own timezone, taken from the browser when they switch it on (changing the time keeps the saved zone); a late run still sends for up to 3 hours after the time, also across local midnight (a 23:30 reminder caught at 00:00 counts for the day before); saving never sends at once, the first message is the next occurrence of the time |
| Stops | When the learner switches it off, or marks "Ispit je položen" (the profile's `passed_at`) |
| Tables | `study_reminder` (one row per learner), `push_subscription` (one row per browser), both in `src/db/schema/reminders.ts`, migration `0002_study-reminders.sql` |
| Sender | `web-push` 4.0.0 (MPL-2.0, accepted by the owner for this one library on 2026-12-12) |
| Keys | `VAPID_PUBLIC_KEY` and `VAPID_PRIVATE_KEY`; without them the card says reminders are not available, except for a learner whose reminder is already on, who keeps the switch to turn it off |
| Scheduler | `netlify/functions/send-study-reminders.mts`, cron `*/30 * * * *` (UTC) |
| Run route | `POST /api/reminders/run`, bearer token only the scheduler can build |

## How it works

1. The card (`src/features/account/components/reminder-form.tsx`) reads the saved settings with `getReminderSettings`. Turning the switch on asks the browser for notification permission (it must follow a tap), subscribes through the registered service worker and sends the subscription to `saveReminderSettings`. Turning it off saves first, which deletes every address of the learner, and then unsubscribes the browser (best effort, a browser error never undoes the save). The controls stay locked from the tap until the subscription and the save are done, and only one change runs at a time.
2. Netlify runs the scheduled function every 30 minutes. It calls `/api/reminders/run` with a token, which is an HMAC of a fixed label with `BETTER_AUTH_SECRET`, so the job needs no variable of its own. The route compares it in constant time.
3. `sendDueReminders` (`src/features/account/server/reminders/`) picks enabled learners without `passed_at`, asks `dueReminderDay` whether their local time has reached the chosen time and the day has not been sent, sends the push to each of their browsers and claims the local date in `last_sent_on` with a conditional update (only while the reminder is still on) before sending, so a crashed or overlapping run cannot send twice. A push service answer of 404 or 410 deletes that subscription. A failed send puts the previous value back, so the next run retries inside the three hour window.
4. The service worker (`src/sw/push.ts`) always shows a notification, because Safari removes the subscription of a site that gets a push without one. A tap focuses an open window or opens `/pocetna` in the learner's language.

The notification text comes from `account.reminders.push` in each language's messages and is chosen by the language the learner had open when they saved the settings.

## Limits

- iPhone and iPad deliver push only to an app added to the Home Screen (iOS 16.4 or later); in a browser tab the card says so.
- Notification permission cannot be requested again once a browser blocked it; the card then asks the learner to unblock it in the browser settings.
- The switch is account wide: turning it off on one device deletes the addresses of all devices, and turning it on in a second browser adds that browser.
- A run sends at most 300 reminders and starts no new batch after 20 seconds; learners left over wait for the next half hour.
- Signing out first deletes this browser's server row (`src/lib/auth/forget-push-subscription.functions.ts`, while the session is valid) and then unsubscribes the browser (`src/lib/pwa/push-support.ts`), and drops the cached reminder query results (the server call gives up after 3 seconds), so the next person who uses it gets no reminder and sees no earlier settings. Deleting the account unsubscribes the browser too. If the server call fails, the row stays until the push service answers that the address is gone at the next send; the switch then stays on, and the card says the reminder is on for the account but not in this browser and offers "Uključi i ovdje". The same notice covers a second device and cleared site data. Signing in as another learner in the same browser moves a subscription to that learner.
- A learner keeps at most 5 browsers (the oldest go first), and only addresses of the browser makers' push services (Google, Mozilla, Apple, Microsoft) are accepted.
- A learner with no working address is marked as handled for the day, so the run does not try again; a send that fails for another reason is retried every half hour inside the three hour window and logged without the address.
- The time field moves a typed time down to the half hour; the timezone is only refreshed when the learner switches the reminder on, so it does not follow a trip until they switch it off and on.
- Netlify scheduled functions run only on the published production deploy, never on previews, and have a 30 second limit. Locally the job does not run: call the route with the token, or call `sendDueReminders` from a script.
- The run is untested against a real push service and the real scheduler until the first production deploy. Check the function log in Netlify after it.

## Setup

Create the keys once with `pnpm dlx web-push generate-vapid-keys` and set both in Netlify (private key as a secret) and in `.env.local`. The push subject is `BETTER_AUTH_URL`, so no email address goes into the keys. Never rotate the keys without telling learners: a new key invalidates every subscription, and they must switch the reminder on again.
