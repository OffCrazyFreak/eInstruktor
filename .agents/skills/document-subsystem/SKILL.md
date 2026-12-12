---
name: document-subsystem
description: Write a reference doc under docs for one part of the Kormilo app, in the style of docs/PWA.md and docs/SYNC.md. Explore the code first, then document what it is, how it works, automatic vs manual, key files, config and env, traps and limits. Use when asked to document, write docs for, or create a reference for a feature or subsystem.
---

# Document a subsystem

Write a reference doc for the part of the app named in the arguments (for example `exam`, `sync`, `pwa`, `i18n`). If no subsystem was given, ask which one before starting. If `docs/<NAME>.md` already exists, update it instead of writing a second one.

## Steps

1. **Explore first, do not guess.** Read the actual code before writing anything: the routes in `src/routes/`, the feature folder in `src/features/<area>/`, shared code it uses, server functions, the database tables in `src/db/`, the course data in `src/content/`, env vars and messages. Follow imports until you understand the flow end to end.

2. **Write `docs/<NAME>.md`** (uppercase kebab, such as `EXAM.md`) covering:
   - What it is and how it works end to end, with a Mermaid diagram only where it is clearer than prose.
   - What is automatic and what needs manual work (a table).
   - Key files, only those whose role is not obvious from the name or that sit outside the feature folder (a table with paths and roles).
   - Config and env vars, each named as `.env.example` names it.
   - Libraries whose role a reader cannot guess from the name, one line each, with no versions (`package.json` holds those).
   - Traps that would bite someone, each with its fix.
   - A final "Limits" or "Left out on purpose" section with current limitations and links to tracking issues, each issue number followed by its short name.

3. **Index it** with one line in `docs/README.md` saying what the doc covers.

The reader is still learning, so explain each concept the first time it appears.

## Conventions

- The repo is public: never include secrets, tokens, real IPs, personal e-mails or private URLs; use placeholders.
- No em or en dashes.
- Do not hard-wrap Markdown; write one physical line per paragraph and per bullet.
- No table of contents, because GitHub renders a heading outline.
- Write dates as ISO `2026-11-03`.

Do one subsystem per run so the exploration stays focused. The doc goes into the PR that changed the subsystem, or its own PR into `dev`.
