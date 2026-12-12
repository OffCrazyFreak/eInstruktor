export const LOCALES = ["hr", "en", "de", "it"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE = "hr" satisfies Locale;

/** The languages visitors can reach. A language goes live by being added to it, once its texts and course are complete. */
export const ENABLED_LOCALES: readonly Locale[] = ["hr", "en", "de", "it"];

/** Each language in its own language, so a visitor finds theirs whichever language the page is in. */
export const LOCALE_NAMES: Record<Locale, string> = {
	hr: "Hrvatski",
	en: "English",
	de: "Deutsch",
	it: "Italiano",
};

/** The flag shown beside each language in the language menu, to find it at a glance. */
export const LOCALE_FLAGS: Record<Locale, string> = {
	hr: "🇭🇷",
	en: "🇬🇧",
	de: "🇩🇪",
	it: "🇮🇹",
};

/** The Open Graph locale of each language, which link previews use. */
export const OG_LOCALES: Record<Locale, string> = {
	hr: "hr_HR",
	en: "en_GB",
	de: "de_DE",
	it: "it_IT",
};

/** The enabled language a browser prefers, from its `navigator.languages`; none when it prefers a language the site does not have. */
export function preferredLocale(
	languages: readonly string[],
): Locale | undefined {
	for (const language of languages) {
		const base = language.toLowerCase().split("-")[0];
		const match = ENABLED_LOCALES.find((locale) => locale === base);

		if (match) {
			return match;
		}
	}

	return undefined;
}

function localeFromSegment(
	segment: string | undefined,
	candidates: readonly Locale[],
): Locale | undefined {
	return candidates.find((locale) => locale === segment);
}

/** The language of an address: an enabled prefix, otherwise Croatian, which has no prefix. */
export function localeOfPath(pathname: string): Locale {
	return (
		localeFromSegment(pathname.split("/")[1], ENABLED_LOCALES) ?? DEFAULT_LOCALE
	);
}

/** The address without its language prefix; pass `LOCALES` to also strip a language that is not live yet. */
export function stripLocale(
	pathname: string,
	candidates: readonly Locale[] = ENABLED_LOCALES,
): string {
	const prefix = localeFromSegment(pathname.split("/")[1], candidates);

	if (!prefix || prefix === DEFAULT_LOCALE) {
		return pathname;
	}

	return pathname.slice(prefix.length + 1) || "/";
}

export function withLocale(pathname: string, locale: Locale): string {
	if (locale === DEFAULT_LOCALE) {
		return pathname;
	}

	return pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
}
