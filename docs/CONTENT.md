# Content

Course content is typed data in `src/content/`, so adding a topic needs no new UI code and no database change.

## Files

- `types.ts`: Biome formatting is switched off for this file in `biome.json`, because it started as a copy of the shared schema.
- `voditelj-brodice/`: the first course. Each of its ten areas is a folder `areas/<slug>/` with `area.ts`, `lessons.ts` and `questions.ts`. Next to them: `lecture-0.ts` (the common intro lesson, in the `propisi` area), `subjects.ts` (the exam subjects), `areas-index.ts` (area data without lessons or questions, for small pages), `recurring-topics.ts`, `exam-offices.ts`, `localize.ts` (swaps in a translation, see [I18N.md](./I18N.md)) and `index.ts` (builds the whole course).
- `voditelj-brodice/study-cards*.ts`: the study cards come from the owner's question and answer document. `study-cards.ts` holds pages 1 to 5: the answers come from the document, some corrected since the import, we reworded every prompt, and `correction` says where the old wording is wrong. The other `study-cards-*.ts` files hold the lists on pages 6 to 8: each prompt is the document's own question or one we wrote from its heading, the answers are ours, written from our lessons, with `correction` where the document is out of date. The closing tip of the document (advice on which script to study from) is not in the app, on the owner's decision.

Every lesson, block and question has a `level` (`A`, `B` or `common`), and every lesson and question also has a `source` (`original` or `qa-doc`), so imported material can be found and removed later. A study card has a `source` of `qa-doc` (the answer comes from the document) or `qa-doc-question` (the answer is ours). A card with `reworded: true` has a question we wrote from a topic heading in the document, and every prompt we write must end with a question mark. The learner never sees the source: no screen shows a badge or a note saying where a question or card came from, because the app must hold everything the learner needs.

The glossary terms are described in [SEARCH.md](./SEARCH.md).

## Where the facts come from

Current law beats the scripts, and the newest script (Diverso Impex 2025) beats the older ones (Motobajs, Nika Nautika). The law the content follows: Pravilnik o sigurnosti pomorske plovidbe (NN 52/25, amended by NN 40/26), Pravilnik o brodicama, čamcima i jahtama (NN 13/20, 52/20), Pravilnik o uvjetima i načinu održavanja reda u lukama (NN 72/21, port bans), Pravilnik o pomorskom peljarenju (NN 52/25, the pilot flag H) and the Pomorski zakonik. Advice with no rule in force behind it (for example landing passengers before refuelling) is worded as good practice, never as a rule. When a script still teaches the old rule, the lesson says so in a `source-note` block and the card in its `correction`. In December 2026 all 116 cards were compared with the three scripts, the owner's notes and the lessons, and the gaps found were filled (flags, anchor weight, anchor knot, harbour entry in a beam sea, equipment by navigation area, sea zones, simplex and duplex, chart symbols, the 70 m mooring distance). Re-check these Pravilnici on Narodne novine before every release, because a rule change turns a lesson wrong without any code change.

## Mock exam format

The real exam is oral and has no official question count, so the app runs its own simulation, set in `examFormats` of the course.

## Recurring topics

`voditelj-brodice/recurring-topics.ts` lists the topics that candidates report being asked at (nearly) every oral exam. The radio topic was added on 2026-12-07 after a research pass over about 28 candidate reports (radio came up in 12, spelling in 5); the same pass found knots asked at some offices and not at others, so treat that topic as examiner-dependent. Shore distance and swimmers (distance from the coast by vessel length, planing beyond 300 m, bathing areas, swimmers inside the fence or within 100 m of a natural beach) was added on 2026-12-08 from the owner's own exam on 2026-12-07 and two 2025 candidate reports (one forum post and one video comment, neither gave figures); treat it as a guide. The list comes from candidate reports, not from an official source, so it is a guide to what to practise first and never a promise about the real exam.

The list drives the badge "Redovito na ispitu" on those questions and cards, the guaranteed share in every mock exam draw ([EXAM.md](./EXAM.md)), and the oral deck "Redovito na ispitu", where recurring cards also come first inside every other deck. A topic keeps its questions in one area so a B exam draws them inside one subject. Keep every id real, let no two topics share an id, and leave each subject room for questions outside the topics (the fixed share must stay below the 8 questions a B exam draws per subject).

## Exam offices

`voditelj-brodice/exam-offices.ts` lists the places the exam is held. Their short candidate notes, each with when it is from and a `source` link, were collected on 2026-12-07 from public candidate posts and one course ad (`EXAM_OFFICES_CHECKED_ON`). They are unofficial and depend on the examiner, and the card says so. Keep an office `id` once it exists, because it is stored in the learner's progress and account.

## Invariants

`tsc` rejects a visual that is not a `VisualId`, a level other than `A`, `B` or `common` and a source that is not allowed (`src/content/types.ts`), and `check-content-i18n` compares the translations with their originals. Nothing else is checked automatically since the tests were removed (2026-12-07), so keep these by hand: no duplicate ids or slugs, a `check` block points at an existing question, a single or true-false question has exactly one correct option, a multi question has at least two, a true-false question has exactly the options `t` and `f`, a question's `lesson` exists, a `check` block's question is visible at the block's level (a `common` block needs a `common` question), no long dash (en, em, minus sign or horizontal bar), every area has questions for each level it teaches, and enough questions exist to build both mock exams.

## Writing lessons

A full explanation lives in one place. When a second lesson or chapter needs practically the same text, write a short pointer ("Isto kao u lekciji X.") plus only what is new there. Tables, "Zapamti" boxes, cheat sheets, one-line reminders and application examples may repeat a fact. A chapter summary and a first-lesson introduction only say what comes, they do not teach the rules that later lessons own (the intro lesson is an overview too). Copy is informal singular and ungendered.

## Spelling letters and digits on the radio

Letters and digits are written with the official ITU code words (Charlie, Nadazero, Novenine, ITU Radio Regulations Appendix 14) in every language, because the code is the same everywhere. The lessons and the phonetic-alphabet visual never respell a digit (no "Najn", "Ziro") and show no second copy of the same word; only the letters keep a Croatian pronunciation column. Exam questions write digits by their first half (nada, nove); the lesson says so once and the visual shows it as a labelled hint, so keep question texts as they are.

## Reading content

The lesson reader, the only caller of `getVisibleBlocks`, always asks for level B, so an A learner still gets the B blocks, folded.
