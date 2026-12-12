// Content schema for Kormilo course data. Copied into the repo as src/content/types.ts by the content-model PR.

export type Level = "A" | "B" | "common";

/** The five official exam subjects of category B (Dodatak 7). Category A has one subject, "osnove-plovidbe" (Dodatak 6). */
export type ExamSubjectId =
	| "pomorska-plovidba"
	| "motoristika"
	| "pomorstvo-propisi-meteorologija"
	| "manevriranje-sigurnost-prva-pomoc"
	| "radiotelefonija";

export type AreaSlug =
	| "karte-navigacija"
	| "plovne-oznake"
	| "svjetla-znakovi"
	| "izbjegavanje-sudara"
	| "meteorologija"
	| "motoristika"
	| "vhf-radio"
	| "sigurnost-prva-pomoc"
	| "pomorstvo-manevriranje"
	| "propisi";

type ContentSource = "original" | "qa-doc";

/** Study cards come from the owner's Q&A doc: "qa-doc" has its question and answer, "qa-doc-question" has its question and our answer. */
type StudyCardSource = "qa-doc" | "qa-doc-question";

/** Interactive visuals rendered by the learn feature; props are visual-specific and validated there. */
export type VisualId =
	| "iala-buoy-explorer"
	| "cardinal-quadrant"
	| "ship-lights-viewer"
	| "day-shapes"
	| "sound-signal-player"
	| "collision-situations"
	| "compass-course-calculator"
	| "light-characteristic-reader"
	| "vhf-radio-call"
	| "phonetic-alphabet"
	| "adriatic-winds"
	| "beaufort-scale"
	| "four-stroke-engine"
	| "navigation-areas-map"
	| "knot-steps"
	| "boat-types"
	| "boat-dimensions"
	| "overtaking-zone"
	| "coast-distance"
	| "anchoring-scope"
	| "mooring-lines"
	| "wave-heading"
	| "chart-scale"
	| "speed-over-ground"
	| "battery-wiring"
	| "fuelling-order"
	| "fire-wind"
	| "manoeuvre-signals"
	| "vhf-channels"
	| "pressure-systems"
	| "chart-triangles"
	| "bearing-fix"
	| "wind-current-arrows"
	| "propeller-walk"
	| "man-overboard"
	| "bilge-ventilation"
	| "cooling-circuit"
	| "adriatic-current"
	| "harbour-entry"
	| "first-aid-flow"
	| "pan-pan-scenarios"
	| "chart-reading"
	| "chart-dividers";

export interface IArea {
	slug: AreaSlug;
	title: string;
	/** One short sentence for cards. */
	summary: string;
	subject: ExamSubjectId;
	order: number;
	/** lucide-react icon name, e.g. "Map", "Anchor", "Wind". */
	icon: string;
}

export type LessonBlock =
	| { type: "text"; level: Level; markdown: string }
	| { type: "remember"; level: Level; title?: string; items: string[] }
	| { type: "warning"; level: Level; markdown: string }
	| { type: "example"; level: Level; title?: string; markdown: string }
	| { type: "visual"; level: Level; visual: VisualId; caption?: string; props?: Record<string, string | number | boolean | string[]> }
	| { type: "table"; level: Level; caption?: string; columns: string[]; rows: string[][] }
	/** A short note where an older rule differs from the one in force today. */
	| { type: "source-note"; level: Level; markdown: string }
	| { type: "check"; level: Level; questionId: string };

export interface ILesson {
	slug: string;
	area: AreaSlug;
	order: number;
	title: string;
	summary: string;
	level: Level;
	minutes: number;
	blocks: LessonBlock[];
	/** Short cheat-sheet bullets shown on the area's "brzi pregled" page. */
	cheatSheet: string[];
	source: ContentSource;
}

type QuestionType = "single" | "multi" | "true-false";

export interface IAnswerOption {
	id: string;
	text: string;
	correct: boolean;
}

export interface IQuestion {
	/** Stable id, `<area>-<nnn>`, e.g. "plovne-oznake-012". */
	id: string;
	area: AreaSlug;
	lesson?: string;
	level: Level;
	type: QuestionType;
	prompt: string;
	/** Optional visual shown with the question. `revealOnly` holds it back until the learner answers, for visuals that show the answer itself. */
	media?: {
		visual: VisualId;
		props?: Record<string, string | number | boolean | string[]>;
		revealOnly?: boolean;
	};
	options: IAnswerOption[];
	/** Why the right answer is right, 1 to 3 sentences, shown after answering. */
	explanation: string;
	/** e.g. "COLREG pravilo 15", "Pravilnik o brodicama i jahtama, Dodatak 7". */
	ruleRef?: string;
	difficulty: 1 | 2 | 3;
	source: ContentSource;
}

/** Open questions from the owner's Q&A document, used as flashcards ("usmeni ispit" practice). The doc's own answers are verbatim, the rest are answered from our lessons. */
export interface IStudyCard {
	id: string;
	area: AreaSlug;
	level: Level;
	/** Always a question. */
	prompt: string;
	/** True when the document only had a topic heading or a note and the question was written by us; the cards with the document's own question leave it out. */
	reworded?: true;
	answer: string;
	/** Present when the old wording conflicts with current rules. */
	correction?: string;
	ref: string;
	source: StudyCardSource;
}

/** One entry of the glossary. A translation keeps `id`, `area` and `lesson`; its `aka` list is its own, because other names differ by language. */
export interface IGlossaryTerm {
	/** Kebab-case Croatian term without diacritics; it is the anchor in the page address, so keep it once published. */
	id: string;
	area: AreaSlug;
	term: string;
	/** Other names and spellings a learner may look for. */
	aka?: string[];
	definition: string;
	/** Slug of the lesson that explains it. */
	lesson?: string;
}
