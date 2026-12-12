# Interactive visuals

## Adding a prop or a visual

When you add a prop or a visual, add the prop combination to `src/features/visual-gallery/constants/gallery-variants.ts` too; nothing enforces it.

## QA gallery

`/vizuali?v=<visual-id>` shows one visual, and `&i=<n>` one of its variants, which is handy for screenshots.

## Conventions

- Mobile first at 375 px, SVG drawings, Motion for animation. Animations start on their own unless the reader asked for reduced motion; then they wait for the play button.
- On iPhone the silent switch mutes the signal player's sound.
- A player calls `takeOverSound` (`shared/current-sound.ts`) before it starts, so two sounds never play over each other.
- Questions reuse visuals as media. Render question media with `<VisualFrame hideAnswer>` until the learner answers: every visual then leaves out the names, labels, worked results and built-in quizzes that would give the answer away, and shows only the drawing. Drop `hideAnswer` after answering to show the full visual.
- Question media never sets a quiz mode (`identify`, `pass`, `quiz`, `drill`, `order`, `builder`): after answering, `hideAnswer` drops and the visual would ask its own second question. Use the explore props instead. When the drawing or sound itself is the correct answer (a stern light, a fog signal, a worked result) or shows nothing useful until answered, set `media.revealOnly` so it appears only after answering.
- The pure logic in the visuals' `.ts` files has no automatic tests, so check a changed visual in the running app.
- Some visuals give the answer away even with `hideAnswer`, so check the question before using one as media: the buoy marks show a steady lamp without the rhythm timer, because the flash count names a cardinal mark; the cooling, propeller, overtaking, wave heading, bearing and speed visuals show the geometry the question asks about; `fuelling-order` and the tug in `ship-lights-viewer` hide their content on purpose, so they are incomplete drawings, not full ones.
- Where a visual simplifies the lesson it says so on the drawing or in the card (the mooring springs, the Adriatic outline, the 150 m and 300 m coast distances). Each visual keeps to the lesson text and its questions; facts beyond them are marked in the card.
- A visual with steps ends its step controls with `shared/reset-button.tsx` (icon only, "Vrati na početak" as its name and tooltip), disabled on the first step, so the learner can return to the start in one tap; quizzes, sliders and play or replay animations do not use it.
- Inside a visual the selector, the drawing and the status box are 16 px apart (`space-y-4` on the root); a drawing and its own control row are 8 px apart, blocks inside a status box 12 px. See the spacing steps in [DEVELOPMENT.md](./DEVELOPMENT.md#spacing).
- The tinted status box under a drawing is `shared/status-box.tsx` (`StatusBox`, with `as` for a paragraph, definition list or fold) and a play button with its note is `shared/play-row.tsx` (`PlayRow`); use them instead of copying the classes.
