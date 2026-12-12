# Practice and oral cards

Practice reads questions and study cards from `src/content` through `src/lib/content`, and writes answers and grades to the local progress store ([PROGRESS.md](./PROGRESS.md)). The shared logic (pool, search params, session, decks) lives in `src/lib/practice`, because the app shell reads it for the sidebar badges.

`/vjezba?sheet=<mode>` opens that mode's set-up sheet on the hub; it is how the sidebar links reach it. A mode with nothing to practise leaves the sheet shut, like its card.

## Set search params

An unknown value in a set's search params falls back instead of failing, so an old or hand-edited link still opens a set.

The area list is written out in `practice-search.ts` and the subject ids come from `voditelj-brodice/subjects.ts`, because route validation runs in the main bundle and importing the course there would ship every question with it. TypeScript only checks that each entry in that list is a real area slug, so add a new area to it by hand.

## Modes

In Pogrešni odgovori a question enters when an answer is wrong and leaves after right answers in two later sessions; a right answer in the same session as the mistake does not count, because it comes straight after the explanation. Exam answers count too.

## Running a set

With `feedback=end` "Provjeri" becomes "Dalje" and moves straight on, and the result waits for the end. Each answer is recorded at once with `recordAnswer` as mode `practice` and one session id per set, so it moves the Leitner box, counts towards the study day and feeds readiness.

## Continuing where you left off

A running practice set and an oral card session are saved in the tab's session storage (`src/lib/session/session-snapshot.ts`, keys `kormilo:session:practice:<JSON of the set's search params>` and `kormilo:session:oral:<deck>:<asAskedOnly>`). The back button, a menu link or a reload brings the same questions or cards back at the same position, with the picked answer. A set is dropped when it is finished, when the learner leaves on purpose (the "Izađi" button or the close X), or when a saved question or card no longer exists. Answers themselves are always saved in the progress store when they are checked; only the set's order and position live in the snapshot. Mock exams resume from the progress store ([EXAM.md](./EXAM.md)), and an unfinished lesson scrolls to the saved reading position when it is opened (`useResumeReading`), unless the router already restored a scroll position.

## Answer order

`QuestionView` shows the options through `displayOptions()` (`src/lib/content/option-order.ts`): a fixed shuffle per question, seeded by the question id, so a question always looks the same in practice, the exam, the lesson check and the review. The content lists the right answer first in most single-choice questions so showing the options as written taught "pick the first one" and inflated accuracy and readiness. True/false questions skip the shuffle and keep "Točno" before "Netočno".

## Oral cards

The 116 study cards (41 from pages 1 to 5 of the owner's document and 75 from the lists on pages 6 to 8) are grouped by the exam subject of their area; an A learner sees only common and A cards. The model answers of the first 41 come from the document, some of them corrected since the import, and we wrote the other 75. No card shows where it came from. "Znam" and "Ne znam" move a card between the three Leitner boxes. Card grades do not count towards the study day.

The document often lists only a topic heading or a note ("Kompas", "Rad na karti: ..."). For 90 of the 116 cards the prompt is a question we wrote from that heading and the card carries `reworded: true`; the other 26 keep the document's own question. Written practice questions are all our own (`source: "original"`), none comes from the document.
