import type { ICourse, ICourseTerm } from "@/content/course-types";
import type {
	IAreasTranslation,
	ICourseTranslation,
} from "@/content/voditelj-brodice/translations/types";

function overlay<T>(
	items: readonly T[],
	translated: readonly T[],
	key: (item: T) => string,
): T[] {
	const byKey = new Map(translated.map((item) => [key(item), item]));

	return items.map((item) => byKey.get(key(item)) ?? item);
}

export function localizeAreas(
	base: ICourse["areas"],
	translation: IAreasTranslation,
): ICourse["areas"] {
	return overlay(base, translation.areas, (area) => area.slug);
}

function localizeGlossary(
	base: ICourse["glossary"],
	translation: ICourseTranslation,
): ICourseTerm[] {
	const croatian = new Map(base.map(({ id, term }) => [id, term]));

	return overlay(base, translation.glossary, (item) => item.id).map((item) => {
		const original = croatian.get(item.id);

		return original?.toLowerCase() === item.term.toLowerCase()
			? item
			: { ...item, croatian: original };
	});
}

/** The Croatian course with each item replaced by its translation; an item without one stays Croatian, which the content check forbids for a live language. */
export function localizeCourse(
	base: ICourse,
	translation: ICourseTranslation,
): ICourse {
	return {
		...base,
		subjectLabels: translation.subjectLabels,
		areas: localizeAreas(base.areas, translation),
		lessons: overlay(base.lessons, translation.lessons, (item) => item.slug),
		questions: overlay(
			base.questions,
			translation.questions,
			(item) => item.id,
		),
		studyCards: overlay(
			base.studyCards,
			translation.studyCards,
			(item) => item.id,
		),
		glossary: localizeGlossary(base.glossary, translation),
		recurringTopics: overlay(
			base.recurringTopics,
			translation.recurringTopics,
			(item) => item.id,
		),
		examOffices: overlay(
			base.examOffices,
			translation.examOffices,
			(item) => item.id,
		),
	};
}
