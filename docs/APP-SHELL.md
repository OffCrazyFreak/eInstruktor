# App shell and lessons

## Layout

- Below `lg` there is a sticky top bar (logo, language button, level button, account button) that slides away while scrolling down (`src/lib/use-hide-on-scroll.ts`) and a bottom bar with the safe-area inset. From `lg` there is no top bar: the shadcn sidebar (`ui/sidebar.tsx`, `collapsible="icon"`, breakpoint moved from 768 to 1024 px in `src/hooks/use-mobile.ts` and the `lg:` classes of the file) holds a header row, the five sections and a footer.
- Učenje and Vježba are accordions; Početna, Ispit and Napredak are plain links. The section label links to its overview and the chevron toggles, so there is no "Pregled" subpage. On the collapsed icon rail a section's icon goes straight to its overview and the rail stays collapsed. Only one section is open: the one the route is in, until the learner opens or closes one (that choice resets when the route enters or leaves a section). The practice sub-links go to `/vjezba?sheet=<mode>`, which opens the same set-up sheet as the cards; opening it adds a history entry and closing replaces it, so Back never reopens it.
- The search opens from the top bar and the sidebar, see [SEARCH.md](./SEARCH.md).
- Sub-links can carry a count badge (`src/components/custom/app-shell/use-nav-badges.ts`): lessons done per chapter (first-aid lessons dropped for a licence holder), questions in each practice mode and due oral cards. A count of zero shows no badge.
- The layout mounts a `WindowScrollFade` (`components/custom/scroll-fade/`): a fixed gradient at the bottom edge, beside the sidebar and under the bars, so content fades out instead of being cut off; it hides at the end of the page. Scrolling panels use `ScrollFade` or `ScrollFadeArea` the same way: the sidebar list and the bottom sheets (`SheetScrollBody`, which carries the sheet padding, so `SheetContent` is `p-0`) fade at the end that still has content. The landing has its own scene and no fade.
- The fixed exam and practice action bars and the reading progress bar start beside the sidebar (`src/components/custom/app-shell/sidebar-offset.ts`). The sidebar's open state is not saved between visits.
- The bottom bar and the exam and practice action bars follow the theme like the rest of the app: light in light mode, dark navy in dark mode.
- Every page inside the shell renders its `main` through `PageShell` (`components/custom/layout/page-shell.tsx`): three widths (`wide`, `reading`, `narrow` for a short message state), 32 px at the bottom, and at the top 24 px on phones and 40 px from `lg` for `wide` and `reading`, 40 px at every width for `narrow`. A page with a fixed bar at the bottom passes its own bottom padding as `className`, see Fixed bottom bars.
- The language menu (`LanguageMenu`, an icon in the site header from 768 px up and in the phone top bar; `SidebarLanguageButton` at the foot of the sidebar) and the `LanguageSwitch` at the bottom of `LevelForm` all change the language; the list of languages is `language-menu-items.tsx` in `src/components/custom/layout/`. Inside the app, a signed-in learner has no separate language button: the languages sit in the account menu under a language label (`AccountMenuContent` with `withLanguages`), in the phone top bar and the sidebar. Anonymous learners keep the button, and the landing and legal pages keep the header icon from 768 px up. Below 768 px the site header has no language icon and no "Prijava" button, because the 24 px wordmark does not fit next to them at 320 px; both sit in the hamburger menu (`MenuLanguageRow` and the sign-in button in `header.tsx`).
- The exam office picked in the level sheet only decides which candidate notes show, in the card at the bottom of the left column on Početna (hidden when that office has no notes); it changes nothing else.
- The account menu has no Napredak entry, because Napredak is a tab already; see [ACCOUNTS.md](./ACCOUNTS.md).
- `AppLayout` takes a `background` slot rendered inside the progress provider; the `_app` route mounts the account sync there ([SYNC.md](./SYNC.md)), so the shared layout never imports a feature.
- Tap targets in the top bar, the bottom bar, the reader and the sheets are at least 44 px. In the top bar the category chip and the account button are 32 px circles with a 40 px tap area, so they match the logo, and the logo link is 32 px high: the ship's wheel alone below 400 px wide, the wordmark with the wheel as its first "o" above. The sidebar uses the smaller shadcn sizes (28 px trigger and subpage rows, 32 px section rows).

## Not found and loaders

A 404 under `_app` renders `AppNotFoundPage` inside the shell (never immersive) with a link to `/ucenje`; under `_site` it renders the site `NotFoundPage`. Loaders return only what the head needs (the lesson's title and summary, plus the area title for its breadcrumb), so the lesson body is not sent twice in the page payload.

## Lesson reader

- The reader has no fixed bottom bar.
- For a B learner with a driving licence the first-aid lessons are skippable, stay open to read and say so everywhere they appear, including the oral card on the same topic (`course.firstAidCardIds`). Practice leaves the first-aid lessons' questions out of the area, mixed and weak-area modes, as mock exams do, unless one of those lessons is picked. The badges "Sve lekcije" and "Prvo područje", the weak-area list and the area count in practice apply the same exemption, so a licence holder can earn them without the first-aid lessons. Questions a learner flagged, got wrong or has due in a first-aid lesson still show in "Označeno", "Pogrešni" and "Ponavljanje", because those lists are the learner's own.
- Callouts are `role="note"` with their label. Below `sm` a table shows as one card per row; from `sm` a wide table scrolls in a focusable region named by its caption.

## Question component

`src/components/custom/question/question-view.tsx` is the one question view for learn, practice and exam.

- Single and true-false questions are a `radiogroup` of native radios named by the prompt, so arrow keys work; multi questions are checkboxes in a fieldset. With `readOnly` (the exam review) the options are a plain list without inputs.
- With `revealed`, every option shows whether it was right (icon and text, never colour alone), and the feedback panel shows "Točno" or "Netočno", the explanation, the rule and a "Pročitaj lekciju" link. Focus moves to the panel and a polite live region announces it, but only when the answer is revealed after mount; a question shown already answered leaves focus alone.

## SSR and hydration

Progress lives in localStorage, so the server and the first client render show the empty state (`ready` is false). See [PROGRESS.md](./PROGRESS.md).

## Motion

All motion comes from tokens and a few classes in `src/styles.css`.

Page changes cross-fade through the View Transitions API (`defaultViewTransition` in `src/router.tsx`). The `types` callback returns false when only the search changed, which keeps the exam from fading between questions. The site header, app top bar, bottom bar and sidebar have `view-transition-name`s, so they stay still. Browsers without the API change page as before. Native `details` open with a height and opacity ease through `::details-content` (Chromium animates the height, other browsers fade).

Under `prefers-reduced-motion: reduce` the `motion-*` entrances only fade or stand still, the shimmer stops and page changes do not animate; the route loading bar and the top bar's slide still move. Do not branch markup on `useReducedMotion()` (it differs between server and first client render and breaks hydration); use these CSS classes instead. Leave still: the exam clock, answer options while answering, question changes in the exam and practice, and anything that would set `opacity: 0` in the server HTML.

## Fixed bottom bars

Mark every fixed bottom bar (the tab bar, the practice and exam action bars, the install banner) with `data-bottom-bar`, so the back to top button (`src/components/custom/layout/back-to-top-button.tsx`) and the toasts shown while search is open sit above it; `src/lib/bottom-bar-height.ts` measures the highest one.

## Theme

The app has a light and a dark palette; the landing is always light (`force-light`; menus are drawn outside that wrapper, so `LanguageMenuContent` and `AccountMenuContent` add the class themselves when `useIsLanding()` is true). `ThemeSwitch` (Svijetla, Sustav, Tamna) sits at the bottom of `LevelForm`, so it shows in the settings sheet and on Račun, also without sign-in. The choice is stored in `localStorage` under `theme` (`light`, `auto`, `dark`; missing means `auto`). The inline script in `__root.tsx` applies it before the first paint, `ThemeSync` follows a changed device theme while "Sustav" is chosen and sets the browser bar colour, and `src/lib/theme/theme-mode.ts` holds the logic. The inline script repeats the key and its colour-scheme logic, so change both together.

Toasts follow the theme too (`src/components/ui/sonner.tsx`): a plain toast, such as the "new version" prompt in `src/components/custom/pwa/app-update-prompt.tsx`, is white with navy text in the light theme and navy with white text in the dark one; success, error, info and warning toasts keep Sonner's own colours, and Sonner's own theme follows the app theme through `useResolvedTheme`.
