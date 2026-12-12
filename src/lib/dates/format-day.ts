import { toStudyDay } from "@/lib/dates/study-day";
import type { Locale } from "@/lib/i18n/locales";

// Croatian writes the day by hand, because its own format puts spaces after the dots; the other languages use their own numeric form.
const NUMERIC_DAY_LOCALES: Record<Exclude<Locale, "hr">, string> = {
	en: "en-GB",
	de: "de-DE",
	it: "it-IT",
};

/** "2026-11-23" as "23.11.2026." in Croatian, "23/11/2026" in English and Italian and "23.11.2026" in German. */
export function formatStudyDay(day: string, locale: Locale): string {
	if (locale === "hr") {
		const [year, month, dayOfMonth] = day.split("-");

		return `${dayOfMonth}.${month}.${year}.`;
	}

	const date = new Date(`${day}T00:00:00Z`);

	// A stored day that is not a real date is shown as it is, not thrown at the page.
	if (Number.isNaN(date.getTime())) {
		return day;
	}

	return new Intl.DateTimeFormat(NUMERIC_DAY_LOCALES[locale], {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC",
	}).format(date);
}

/** The day of a time on the Zagreb calendar, written for the language. */
export function formatDay(time: number, locale: Locale): string {
	return formatStudyDay(toStudyDay(new Date(time)), locale);
}

/** A date written into a page or a document: ISO in English ("2026-11-23"), otherwise as `formatStudyDay`. */
export function formatWrittenDay(day: string, locale: Locale): string {
	return locale === "en" ? day : formatStudyDay(day, locale);
}
