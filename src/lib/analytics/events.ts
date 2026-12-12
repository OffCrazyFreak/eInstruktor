/**
 * Every event the app sends by name, with the only properties it may carry: nothing that points to a person (no ids, names, emails or dates).
 * PostHog adds page views, clicks, page leaves and web vitals on its own, and every event gets path, locale and signed_in.
 */
export interface IAnalyticsEvents {
	lesson_completed: { lesson_slug: string; is_intro: boolean };
	practice_finished: { total: number; correct: number };
	exam_started: { level: "A" | "B" };
	exam_submitted: {
		level: "A" | "B";
		passed: boolean;
		correct: number;
		total: number;
		answered: number;
		ended_by_clock: boolean;
	};
	sign_in_started: { provider: "google" };
	install_prompt_answered: { outcome: "accepted" | "dismissed" };
	app_installed: Record<string, never>;
}

export type AnalyticsEventName = keyof IAnalyticsEvents;
