/**
 * Single source of truth for the FACTS shown on the landing page; their wording is in src/messages/<locale>/landing.json.
 * Prices, procedure and rules change, so copy stays deliberately soft ("okvirno")
 * and points people to official sources.
 */

type Category = {
	code: "A" | "B";
	messageKey: "a" | "b";
	minAge: number;
	recommended: boolean;
};

export const categories: Category[] = [
	{ code: "A", messageKey: "a", minAge: 15, recommended: false },
	{ code: "B", messageKey: "b", minAge: 16, recommended: true },
];

type ProcedureStep = {
	n: number;
	id:
		| "category"
		| "study"
		| "office"
		| "date"
		| "documents"
		| "fee"
		| "exam"
		| "result";
	/** The step where Kormilo helps. Studying can start right away. */
	app?: boolean;
};

/**
 * Ordered steps to the licence. Studying is placed early on purpose: with
 * Kormilo you can start the moment you pick a category, while the paperwork
 * and the exam date are still ahead of you.
 */
export const procedure: ProcedureStep[] = [
	{ n: 1, id: "category" },
	{ n: 2, id: "study", app: true },
	{ n: 3, id: "office" },
	{ n: 4, id: "date" },
	{ n: 5, id: "documents" },
	{ n: 6, id: "fee" },
	{ n: 7, id: "exam" },
	{ n: 8, id: "result" },
];

type Harbour = {
	id:
		| "zagreb"
		| "pula"
		| "rijeka"
		| "senj"
		| "zadar"
		| "sibenik"
		| "split"
		| "ploce"
		| "dubrovnik";
	kind: "ministarstvo" | "kapetanija";
};

/** Where you can sit the exam. */
export const harbours: Harbour[] = [
	{ id: "zagreb", kind: "ministarstvo" },
	{ id: "pula", kind: "kapetanija" },
	{ id: "rijeka", kind: "kapetanija" },
	{ id: "senj", kind: "kapetanija" },
	{ id: "zadar", kind: "kapetanija" },
	{ id: "sibenik", kind: "kapetanija" },
	{ id: "split", kind: "kapetanija" },
	{ id: "ploce", kind: "kapetanija" },
	{ id: "dubrovnik", kind: "kapetanija" },
];

type CostItem =
	| { id: "examA" | "examB"; amount: number }
	| { id: "course"; from: number; to: number };

/** Approximate, changeable costs in EUR, matching the lesson "Kako do dozvole" (lecture-0.ts). */
export const costs: CostItem[] = [
	{ id: "examA", amount: 23 },
	{ id: "examB", amount: 58 },
	{ id: "course", from: 150, to: 350 },
];

/** The day the facts on this page were last compared with official sources. */
export const factsCheckedOn = "2026-11-23";

type Pillar = {
	id: "ucenje" | "vjezbanje" | "ispit";
	messageKey: "learn" | "practice" | "exam";
};

/** The 3 app pillars. */
export const pillars: Pillar[] = [
	{ id: "ucenje", messageKey: "learn" },
	{ id: "vjezbanje", messageKey: "practice" },
	{ id: "ispit", messageKey: "exam" },
];

/** Readiness and light gamification. */
export const readiness = {
	sampleValue: 78,
	badges: ["introDone", "firstMockExam", "allAreas"],
} as const;

export const faqs = ["languages", "dates", "duration", "free"] as const;
