import type { ICourse } from "@/content/course-types";
import type { IArea } from "@/content/types";
import {
	localizeAreas,
	localizeCourse,
} from "@/content/voditelj-brodice/localize";
import type { Locale } from "@/lib/i18n/locales";

type TranslatedLocale = Exclude<Locale, "hr">;

// Each language is its own chunk, so a visitor downloads only the one they read.
const TRANSLATIONS = {
	en: () => import("@/content/voditelj-brodice/translations/en"),
	de: () => import("@/content/voditelj-brodice/translations/de"),
	it: () => import("@/content/voditelj-brodice/translations/it"),
} satisfies Record<TranslatedLocale, unknown>;

const AREA_TRANSLATIONS = {
	en: () => import("@/content/voditelj-brodice/translations/en/areas"),
	de: () => import("@/content/voditelj-brodice/translations/de/areas"),
	it: () => import("@/content/voditelj-brodice/translations/it/areas"),
} satisfies Record<TranslatedLocale, unknown>;

const courses = new Map<Locale, ICourse>();
const pending = new Map<Locale, Promise<ICourse>>();
const areaLists = new Map<Locale, Promise<IArea[]>>();

async function buildCourse(locale: Locale): Promise<ICourse> {
	const { default: base } = await import("@/content/voditelj-brodice");

	if (locale === "hr") {
		return base;
	}

	const { default: translation } = await TRANSLATIONS[locale]();

	return localizeCourse(base, translation);
}

/** The whole course in one language: lessons, questions and cards. Large, so only the app screens load it. */
export function loadCourse(locale: Locale): Promise<ICourse> {
	const known = pending.get(locale);

	if (known) {
		return known;
	}

	const started = buildCourse(locale).then(
		(course) => {
			courses.set(locale, course);

			return course;
		},
		(error) => {
			// A failed download is not kept, so the next try starts again.
			pending.delete(locale);

			throw error;
		},
	);

	pending.set(locale, started);

	return started;
}

/** The course once `loadCourse` has finished; the app screens wait for it before they render. */
export function loadedCourse(locale: Locale): ICourse {
	const course = courses.get(locale);

	if (!course) {
		throw new Error(`The course for ${locale} is not loaded yet`);
	}

	return course;
}

async function buildAreas(locale: Locale): Promise<IArea[]> {
	const { default: base } = await import(
		"@/content/voditelj-brodice/areas-index"
	);

	if (locale === "hr") {
		return base;
	}

	const { default: translation } = await AREA_TRANSLATIONS[locale]();

	return localizeAreas(base, translation);
}

/** The area names and summaries for the landing page and the navigation; small, so every page can load them. */
export function loadAreas(locale: Locale): Promise<IArea[]> {
	const known = areaLists.get(locale) ?? buildAreas(locale);

	areaLists.set(locale, known);
	known.catch(() => areaLists.delete(locale));

	return known;
}
