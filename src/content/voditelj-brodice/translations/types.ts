import type { IExamOffice, IRecurringTopic } from "@/content/course-types";
import type {
	IArea,
	IGlossaryTerm,
	ILesson,
	IQuestion,
	IStudyCard,
} from "@/content/types";
import type { ReadinessSubjectId } from "@/content/voditelj-brodice/subjects";

/**
 * One language's version of the course texts. Every item has the shape of its Croatian original: the same ids, ranks, block types, visuals and options, with only the texts translated.
 * `scripts/check-content-i18n.mjs` compares every item with its original, so a structure change in Croatian shows up as a failing check.
 */
export interface IAreasTranslation {
	areas: IArea[];
}

export interface ICourseTranslation extends IAreasTranslation {
	subjectLabels: Record<ReadinessSubjectId, string>;
	lessons: ILesson[];
	questions: IQuestion[];
	studyCards: IStudyCard[];
	glossary: IGlossaryTerm[];
	recurringTopics: IRecurringTopic[];
	examOffices: IExamOffice[];
}
