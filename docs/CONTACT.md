# Contact and reporting a question

Learners reach us by e-mail. The address lives in one place, `CONTACT_EMAIL` in `src/lib/contact.ts`, and is a role address (`contact@kormilo.eu`), never a person's.

## Pieces

- `ContactDialog` (`src/components/custom/contact/`) is a small dialog with the address as a `mailto:` link and a ghost copy button. It wraps whatever button opens it, which is passed as `children`. The dialog is `src/components/ui/dialog.tsx`, a vendored shadcn primitive on `radix-ui`.
- `CopyableText` is the text with its copy button and tooltip. It copies through `src/lib/copy-to-clipboard.ts` (async clipboard with a hidden textarea as fallback) and answers with a toast.
- `ContactDialog` is also controlled (`open`, `onOpenChange`, no `children`) for menus: on phones the top bar has a "Podrška" item under the languages, in the language icon menu for anonymous learners (`LanguageMenu withSupport`) and in the account menu once signed in (`AccountMenu withSupport`). Both hold the open state outside the menu and give focus back to the menu button on close.
- `SidebarSupportButton` is the "Podrška" row at the top of the sidebar footer, above the language and category rows.
- `ReportQuestionButton` (`src/components/custom/question/`) sits next to the prompt in `QuestionView`, so learn, practice and exam all get it. It opens the same dialog with a question text and the question's id (with its own copy button), so a report names the question without a form.

## Traps

- The flag icon already means "mark this question for later" in practice and the exam, so the report button uses another icon.
- A dialog opened from inside a dropdown menu must keep its open state outside the menu content, because the content unmounts when the menu closes.

## Later

A form inside the app, so a report needs no mail client, is the next step; nothing stores reports yet (issue #29).
