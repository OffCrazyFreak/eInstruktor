# Search and glossary

Learners look up a term or a lesson in the search box, or read the glossary page. Both run in the browser on the course it already holds, so they need no server and work without signal. Issue #34 has the request; the research behind the choices is in the PR that added them.

## Glossary content

- The terms are in `src/content/voditelj-brodice/glossary/`, one file per area, and in `translations/<locale>/glossary/`. The type is `IGlossaryTerm` (`src/content/types.ts`). A new term needs the same `id` in every language; `pnpm check` fails when one is missing or when the Croatian text changed after the translation (then translate again and run `node scripts/check-content-i18n.mjs --update-hashes`).
- `id` is the anchor in the address (`/ucenje/pojmovnik#bura`), so keep it once it is published.
- `aka` holds other names and irregular forms people type, such as "čunj" for "stožac" and "prsluci" for "prsluk". Each language has its own list, so the check does not compare it. It is searched and not shown.
- A definition must agree with the lesson it links to, and it stands on its own for someone who reads only that entry. Write it in our own words; dictionaries and encyclopedias are not free to copy.
- In English, German and Italian, `localizeCourse` adds the Croatian term (`croatian`), because the exam and the signs use it.
- Terms are not linked automatically inside lessons: too many links make a paragraph hard to read, above all on a phone.

## Glossary page

`/ucenje/pojmovnik` (`src/features/glossary/`) is one indexed page per language, with every term in the HTML. There is no page per term, because pages with two sentences each would be thin. Each letter that has an ITU code word shows it. The learn overview and the sidebar link to it.

## Search box

- `useAppSearch` (`src/components/custom/app-shell/`) owns the open state and Ctrl+K or Cmd+K, which does nothing while another dialog is open. The box opens from the magnifier in the phone top bar and the row under the logo in the sidebar. The lesson reader and practice have no top bar on phones, so there it is only in the desktop sidebar and behind the shortcut.
- A route with `staticData.hidesSearch` has no search. The mock exam sets it.
- The result list is its own chunk (`search-results.tsx`), loaded on first use. `SearchHost` (`src/components/custom/search/search-host.tsx`) is mounted while the search is open and holds the dialog, the field, the close button and the typed text, so the field stays the same element while the list downloads and a phone keyboard stays up. A failed download is not remembered: after the toast, the next open makes a fresh loader and tries again, while after a success every open reuses the loaded list without a loading frame. That helps after a dropped connection; after a release, an old tab asks for files that no longer exist, so the learner has to refresh the page. The box is shadcn's Command (cmdk) with cmdk's own filter off.
- `useActiveOptionSync` keeps `aria-activedescendant` right, because cmdk 1.1.1 leaves it on an old row (dip/cmdk#413). Remove it when cmdk fixes that. The "no results" text sits outside the list for the same kind of reason (dip/cmdk#417).
- While the box is open, toasts move to the bottom of the screen, because at the top they would cover its field. They sit above the highest bar marked `data-bottom-bar` (the tab bar, the practice or exam action bar, or the install banner), measured by `src/lib/bottom-bar-height.ts` when the box opens; without one they keep clear of the iPhone home indicator (`env(safe-area-inset-bottom)`). Toasts take taps while the box is open, although the open dialog turns taps off on the rest of the page (`app-layout.tsx`), and a tap on one, such as its action button, leaves the search open (`onInteractOutside` in `search-host.tsx`). The language suggestion toast, top right, is hidden while the box is open, because on a phone it covers the field; it is not dismissed, so it shows again once the box closes.

## Matching

`src/lib/search/` does it without a library: a scan of the whole course takes about a millisecond.

- `fold` lowers the case and drops marks. đ and ß are replaced by hand, because Unicode has no base letter for them.
- `stem` cuts a short list of endings per language, so "sidra" finds "sidro". A new language needs its own list in `ENDINGS`.
- A query word fits a text word when it is equal, starts it (as a stem), or, from four letters, is inside it (German compounds). An item must fit every word of the query.
- A name counts more than a summary, and a summary more than the body (`course-search.ts`). An item whose whole name is the query comes first.
- Endings that change the word itself (prsluk, prsluci) are not covered; add the form to `aka`.
- Questions and study cards are not searched: they have no page of their own, and a result would show the answer.
