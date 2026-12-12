# Database

The database holds only user state. Course content (areas, lessons, questions, study cards) lives in code under `src/content/` and is bundled with the app, so changing a lesson or a question never needs a migration. See [CONTENT.md](./CONTENT.md).

Which database is used is decided by `DB_MODE`; see "Database switch" in [DEVELOPMENT.md](./DEVELOPMENT.md). The app opens the database on first use through `getDb()` (`src/db/index.ts`), never at import, so a production server without database settings still serves the anonymous pages with sign-in and sync off; services take the database as a parameter.

## Tables

`question_attempt` is append-only and uses ids made on the device, so merging progress kept in the browser before sign-in is an insert with `onConflictDoNothing`: sending the same rows twice changes nothing. The primary key pairs the id with `user_id`, and `(user_id, exam_session_id)` is a composite foreign key to `exam_session` with cascade delete, so an attempt can only belong to an exam of the same learner.

`study_day.day` is a `YYYY-MM-DD` string for the calendar day in Europe/Zagreb. Make it with `toStudyDay()` from `src/lib/dates/study-day.ts`, never from a UTC date, or a session after midnight lands on the wrong day.

Question ids, lesson slugs and badge ids are plain text with no foreign key, because the things they point to live in code.

Times that sync with the browser are stored in milliseconds (`timestamp_ms`), so a value pulled back into the browser equals the one sent. The better-auth tables and the `created_at` and `updated_at` of `user_profile` keep seconds.

How the browser fills these tables, and the row caps and filters the server applies, is in [SYNC.md](./SYNC.md); what account deletion removes is in [ACCOUNTS.md](./ACCOUNTS.md).

## Migrations

1. Change a file in `src/db/schema/`.
2. Run `pnpm db:generate --name <what-changed>`. It writes a new SQL file and a snapshot into `drizzle/`. Commit both.
3. Run `pnpm db:generate` again: it should print "No schema changes". If it does not, the schema and the committed migrations disagree.

`pnpm db:push` applies the schema straight to the database without a migration. Use it only for a quick experiment on `local.db`, and delete `local.db` afterwards, because a database made by push and then migrated fails on tables that already exist.

Turso gets the same migrations with a deliberate `DB_MODE=turso pnpm db:migrate`.

There are three migrations: `0000_init.sql`, `0001_exam-licence-and-office.sql`, which added `has_driving_licence` and `exam_office` to `user_profile`, and `0002_study-reminders.sql`, which added `study_reminder` and `push_subscription` (see [REMINDERS.md](./REMINDERS.md)).

## Seed

`pnpm db:seed`:

- refuses to run unless the database is a local file, so it can never write to Turso;
- applies the migrations in `drizzle/` to `local.db`, creating the file if needed.

`pnpm db:seed --demo` also adds a demo learner (`demo-user`, `demo@example.com`) from `scripts/seed-demo.ts`. The rows have fixed ids and every insert skips existing rows, so running the seed again is safe.

To start over, delete `local.db` and run the seed again.
