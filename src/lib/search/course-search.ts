import type { ICourse, ICourseTerm } from "@/content/course-types";
import type { ILesson } from "@/content/types";
import { lessonPassages } from "@/lib/search/lesson-text";
import { type ISearchEntry, searchEntry } from "@/lib/search/text-search";

interface ICourseIndex {
	terms: ISearchEntry<ICourseTerm>[];
	lessons: ISearchEntry<ILesson>[];
}

const indexes = new WeakMap<ICourse, ICourseIndex>();

function termEntry(term: ICourseTerm) {
	const croatian = { text: term.croatian ?? "", croatian: true };
	const names = [term.term, ...(term.aka ?? [])].map((text) => ({ text }));

	return searchEntry(
		term,
		[...names, croatian],
		[
			{ weight: 10, text: term.term },
			{ weight: 10, ...croatian },
			{ weight: 8, text: term.aka?.join(" ") ?? "" },
			{ weight: 1, text: term.definition },
		],
	);
}

function lessonEntry(lesson: ILesson) {
	return searchEntry(
		lesson,
		[{ text: lesson.title }],
		[
			{ weight: 10, text: lesson.title },
			{ weight: 3, text: lesson.summary },
			{ weight: 1, text: lessonPassages(lesson).join(" ") },
		],
	);
}

/** The searchable words of a course, made the first time someone searches it. */
export function courseIndex(course: ICourse): ICourseIndex {
	const known = indexes.get(course);

	if (known) {
		return known;
	}

	const index = {
		terms: course.glossary.map(termEntry),
		lessons: course.lessons.map(lessonEntry),
	};

	indexes.set(course, index);

	return index;
}
