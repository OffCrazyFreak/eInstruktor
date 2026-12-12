# Accounts and sign-in

Everything works without an account. Google sign-in only adds progress kept on the account and carried to other devices ([SYNC.md](./SYNC.md)). There is no email or password sign-in.

## Sign-in

Sign-in is Google only, through better-auth (`src/lib/auth/`); `useAuthStatus()` gives an anonymous, loading or signed-in viewer. The sign-in call passes `additionalParams: { hl }` so Google's screen speaks the page's language.

While the viewer from `useAuthStatus()` is `loading` it carries a `hint` (name and photo address) kept in localStorage (`viewer-hint.ts`), so the app's top bar and sidebar show the avatar before the session answers. The hint is saved when the session answers signed in and cleared on sign-out, on account deletion and on a clean anonymous answer; a failed session request keeps it, because it says nothing about sign-out. The server render never has it (`useViewerHint()` gives a null server snapshot), so the client switches after hydration.

Sign-in is tuned for the distance between the server and the database: the Netlify functions run in us-east-2 (Ohio, the only region on the free plan) and Turso runs in aws-eu-west-1 (Ireland), so every query is a transatlantic round trip. `account.storeStateStrategy: "cookie"` keeps the OAuth state in an encrypted cookie instead of a `verification` row, which removes one write when sign-in starts and a read and a delete on the Google callback. `account.updateAccountOnSignIn: false` stops rewriting the Google tokens on every sign-in; the app never calls Google with them. A returning learner's callback then makes three queries: the account, its user and the new session.

The better-auth config turns on `session.cookieCache` (5 minutes), so the browser's session call skips the database, and a session revoked on another device keeps showing here for up to that long. The account routes that would trust and renew the cached cookie (`/update-user`, `/update-session`, `/link-social`, `/unlink-account`, `/list-accounts`, `/list-sessions`) are switched off with `disabledPaths`, because the app never calls them. `lookupRequestSession()` passes `disableCookieCache`, so the account and sync functions always read the database. `avatarPhotoUrl()` asks Google for the 96 px version of the photo.

Local progress stays in the browser after sign-out. Nothing in production code can fake a viewer. Signing out also deletes this browser's push subscription on the server (while the session is still valid) and unsubscribes the browser ([REMINDERS.md](./REMINDERS.md)).

## Without Google credentials

Local development runs without `.env.local` ([DEVELOPMENT.md](./DEVELOPMENT.md)). A production server without the sign-in or database settings still serves every anonymous page and logs once which variable names are missing. In both cases `googleSignIn` is false and:

- the top bar shows no account button, and the site header and landing hide "Prijava";
- the login nudge never opens;
- the Napredak card and every `GoogleSignInButton` say "Prijava trenutačno nije uključena, pa se napredak sprema samo u ovom pregledniku" instead of a button.

## Login nudge

The login nudge (`src/components/custom/login-nudge/`) is a bottom sheet that offers sign-in after finished work. Finishing a lesson moves straight on to the next one, so the reader calls `markNudgeDue("lesson")` and the next lesson's `LoginNudgeSlot` opens the sheet 0.8 seconds after it loads, so the learner sees the result first; the last lesson of the course never nudges. The sheet never opens during a question or a running exam, and saying no removes nothing.

The sheet promises only what is built. A dismissed trigger stays quiet for 7 days, the sheet opens at most 3 times in total (`nudge-rules.ts`) and at most once per browser tab session (`nudge-session.ts`).

## Account page

The `/racun` guard is the only place that looks up the session on the server during navigation, so anonymous pages stay free of it. The guard is only UX: every account server function checks the session itself.

## Deleting an account

`deleteAccount` (`src/features/account/server/account.functions.ts`):

1. runs `deleteAccountData()` as one libSQL batch: deletes the user's `account` rows (Google ID, access, refresh and ID tokens), every `session` row, `verification` rows whose identifier is the email or the user id or whose value is the user id, `user_profile`, `study_reminder` and `push_subscription`; then replaces `user.name` with "Obrisani korisnik", `user.email` with a unique `obrisan-<random>@deleted.invalid` (RFC 2606 reserves `.invalid`, so it can never receive mail) and `user.image` with null, and sets `user.emailVerified` to false;
2. signs out through better-auth so the response clears the session cookie; the session row is already gone, so a failure here does not fail the deletion.

Attempts, exam sessions, lessons, flags, badges and study days stay as anonymous usage rows under the anonymized user. Signing in again with the same Google account creates a new account, because no `account` row links to the old one; progress still kept in the browser is uploaded into it, since attempt and exam ids are random UUIDs and each row's primary key pairs the id with the user id, so browser rows never collide with the old account's rows. The client then stops every running sync, so a response still on its way cannot bring progress back, clears the sync baseline, forgets the remembered viewer, clears local progress only when the opt-in switch "Obriši i napredak u ovom pregledniku" was on, and goes to `/napredak`. A failed deletion keeps the dialog open with "Brisanje nije uspjelo" and leaves the session intact so the learner can retry: the data is deleted first and the sign-out only clears the cookie afterwards. With the switch on, a failed deletion clears nothing in this browser either, so the learner can retry with their progress intact. A sync the server let in just before the deletion cannot recreate the profile ([SYNC.md](./SYNC.md)).

The privacy page (`/pravila-privatnosti`) describes exactly this; change both together.

## Server functions and guards

Every account and sync server function except `getSession` calls `requireUser(lookupRequestSession)`; nothing checks this automatically, so keep it by hand. The functions open the database through `getDb()` only after `requireUser` passes. Validate input with `.validator()`, because the installed TanStack Start has only `.validator()` and no `.inputValidator()`.

The client never sends a user id; the server takes it from the session.
