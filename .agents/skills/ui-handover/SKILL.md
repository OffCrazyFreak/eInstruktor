---
name: ui-handover
description: Checks a Kormilo UI change before handover, covering accessibility, every changed screen at 375 and 1440 wide in all four languages, and PR screenshots. Use when a change alters anything rendered, before opening its PR.
---

# UI handover

Run these in order. A fix that would alter size, spacing or colour goes to the owner first, with before and after screenshots.

## Accessibility

Check each:

- Every icon-only control has an accessible name, in all four languages, that does not contradict a visible label beside it.
- Decorative icons are hidden from the accessibility tree.
- Everything clickable works by keyboard, and tap targets follow `docs/APP-SHELL.md`.
- A control inside a card does not trigger the card's own navigation.
- Dialogs and sheets move focus in on open and restore it on close.
- Counts, timers and status that change without a navigation are announced.
- Motion respects `prefers-reduced-motion`.

## Preview

There are no automatic tests, so the browser check is the evidence.

1. Run the dev server (see the `worktree-checks` skill).
2. Open every changed screen at 375 wide first, then at 1440.
3. Walk each changed state in light and dark mode, and at least once under `/en`, `/de` and `/it`, because German and Italian strings run longest.
4. Check the screen offline when it is part of a lesson, practice or the exam, because those work without signal (`docs/PWA.md`).

Signed-in screens need Google credentials in `.env.local` and port 3000, or, without Google, `pnpm local:setup --demo` and then `pnpm dev:login`, which prints a session cookie for the demo learner to paste into the browser. Never screenshot a real account's name or e-mail.

## PR screenshots

1. Ask the owner in a question card: attach them yourself, the owner attaches them, or none.
2. Attach the changed screens at 1440 and 375 wide with `gh pr create`, `gh pr edit` or `gh issue comment` and `--attach '<file>#<alt>'`.

Never host screenshots on a branch, because GitHub can collect the commits behind those links once it is deleted. `--attach` rewrites Markdown images, not `<img>` tags.

## After the merge

Comment on the related issue with the screenshots of the changed screens on the deploy preview or `kormilo.eu` after the release, and close it.
