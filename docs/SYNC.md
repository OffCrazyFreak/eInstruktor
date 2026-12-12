# Progress sync

While a learner is signed in, the browser progress store ([PROGRESS.md](./PROGRESS.md)) and the account tables ([DATABASE.md](./DATABASE.md)) are kept in step. The browser store stays the source every screen reads; the account is where progress survives cleared browser data and reaches other devices. Anonymous learners never sync.

## When it runs

A sync run lasts as long as the `_app` layout is mounted. Leaving it (for the landing or a legal page) and coming back starts a new run, which begins with another full sync, one that also pulls the account's attempts and finished exams. When the retries of a failed request run out, one quiet toast says so, once per run, and the next change tries again.

## What is sent

The profile (level, exam date, passed time, driving licence, exam office) goes up with all values and mode `fill` whenever this browser has no saved baseline for the user (the first sync, a damaged baseline, a second account on the same browser), and later with only the changed fields and mode `set`. With `fill` the account keeps its values and local ones fill its blanks; with `set` the learner's new choice wins, clearing included. Only the fields that change are written, so two devices editing different fields keep both edits.

An exam answer links to `exam_session_id` only when that exam belongs to the same user, so a client cannot attach rows to someone else's exam. Every insert is idempotent, so a retry, a double fire or two tabs sending the same rows change nothing and need no lock.

A sync admitted just before the account was deleted cannot bring the profile back: after writing it, `mergeProfile` removes it again when the user row is already anonymized.

## What comes back

When `applySyncResponse()` adopts the account's answer:

- lessons and flags follow the account, except for changes this device made while the request was on its way (a key added, removed, or removed and added again), which are kept and sent next time;
- a profile field the learner changed during the request keeps the local value.

## Baseline

The baseline (`sync-baseline.ts`) is this browser's record of what the account held after the last sync. Attempts are tracked by id, so an answer given in the same millisecond as a sent one, or after one stamped by a clock that ran ahead, still goes up, and the answers a new device pulls are not uploaded again. Study days and badges also count as synced once sent, even when the server ignored them, because neither is ever taken back and resending them would never stop. A baseline saved before `attemptIds` existed fails to parse and counts as empty; one saved before the driving licence and exam office fields reads them as null. A removed flag or lesson is one in the baseline but no longer in the store, which is how an unflag on one device reaches the account, and the other device on its next sync. A baseline for another user id, or a damaged one, counts as empty: the next sync sends everything again, which the server ignores, and the profile goes up in `fill` mode.

## Known limits

- Another device's changes do not arrive live. A sync is checked when a run starts, when the browser comes back online and 3 seconds after any change in the progress store (a debounce); a request goes out only when synced data changed, or on a full sync. Lessons, flags, study days, badges and the profile come back with every sync; attempts and finished exams only with a full one.
- A full sync pulls up to 4000 attempts (roughly 800 KB of JSON, estimated) and up to 100 finished exams each time a signed-in learner's sync run starts, newest first.
- A different Google account signing in on the same browser receives the progress left in it (UX research accepted this; sign-out keeps local progress).
- Running exams, oral card boxes, the last opened lesson and exam flags stay on the device.

## Limits

- Request size, checked by `sync-schema.ts` per request: 5000 attempts, 150 exam sessions, 500 lessons, 2000 flags, 1000 study days, 50 badges. The client sends the newest study days first, so a longer history goes up over several syncs.
- Per account, the server silently ignores new rows past 20000 attempts, 500 exam sessions, 3660 study days and 50 badges.
- The server also drops answers to questions that are not in the course, lesson slugs and flags the course does not know, and study days that are not a real calendar day between 2025-01-01 and tomorrow.
- Retries after a failed request wait 5 s, 30 s and 120 s; then one warning toast shows per run. Nothing is sent while the browser is offline, and a sync starts again when it comes back.
