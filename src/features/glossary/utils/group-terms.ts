import type { ICourseTerm } from "@/content/course-types";
import type { Locale } from "@/lib/i18n/locales";
import { fold } from "@/lib/search/search-text";

interface ITermGroup {
	letter: string;
	terms: ICourseTerm[];
}

// Č, Ć, Đ, Š and Ž are letters of their own in Croatian; elsewhere a marked letter sorts with its base letter.
function groupLetter(term: string, locale: Locale): string {
	const first = term.charAt(0);

	if (!/\p{L}/u.test(first)) {
		return "0-9";
	}

	return (locale === "hr" ? first : fold(first).charAt(0)).toUpperCase();
}

/** The terms in alphabetical order, under their first letter. */
export function groupTerms(terms: ICourseTerm[], locale: Locale): ITermGroup[] {
	const collator = new Intl.Collator(locale);
	const groups = new Map<string, ICourseTerm[]>();

	for (const term of [...terms].sort((first, second) =>
		collator.compare(first.term, second.term),
	)) {
		const letter = groupLetter(term.term, locale);

		groups.set(letter, [...(groups.get(letter) ?? []), term]);
	}

	return [...groups].map(([letter, members]) => ({ letter, terms: members }));
}
