import type {
	IArea,
	IGlossaryTerm,
	ILesson,
	IQuestion,
	IStudyCard,
	Level,
} from "@/content/types";
import type { ReadinessSubjectId } from "@/content/voditelj-brodice/subjects";

/** The licence category a learner prepares for; content tagged "common" belongs to both. */
export type ExamLevel = Exclude<Level, "common">;

/** One pool of questions scored as a whole (category A). */
interface IOverallExamFormat {
	questions: number;
	minutes: number;
	passPercent: number;
	perSubject: false;
}

/** A fixed number of questions per exam subject, each subject passed on its own (category B). */
interface IPerSubjectExamFormat {
	questionsPerSubject: number;
	minutes: number;
	passPerSubject: number;
}

/** A topic the examiners ask about at (nearly) every exam; its questions and cards get a mark and a mock exam always draws some of them. */
export interface IRecurringTopic {
	id: string;
	title: string;
	/** How many of the topic's questions every mock exam contains. */
	perExam: number;
	/** All of the topic's questions come from one area, so a B exam draws them inside one subject. */
	questionIds: string[];
	cardIds: string[];
}

/** One candidate report about an exam office, kept short and traceable to where it was posted. */
interface IExamOfficeNote {
	/** When the report is from, as the learner reads it, e.g. "studeni 2026.". */
	when: string;
	text: string;
	source: string;
}

/** A place where the exam is held; the learner picks one to read what candidates report from it. */
export interface IExamOffice {
	id: string;
	name: string;
	notes: IExamOfficeNote[];
}

/** A glossary term as the learner reads it. */
export interface ICourseTerm extends IGlossaryTerm {
	/** The Croatian term, in a course in another language where the two differ: the exam and the signs use it. */
	croatian?: string;
}

export interface ICourse {
	slug: string;
	title: string;
	/** The exam subjects' names in the language of this course. */
	subjectLabels: Record<ReadinessSubjectId, string>;
	/** The "how to get the licence" lesson, shown on its own and kept out of area lists and mock exams. */
	introLessonSlug: string;
	areas: IArea[];
	/** Lecture 0 first, then each area's lessons in area order. */
	lessons: ILesson[];
	questions: IQuestion[];
	studyCards: IStudyCard[];
	glossary: ICourseTerm[];
	recurringTopics: IRecurringTopic[];
	/** Lessons a learner with a driving licence is exempt from at the B exam, so mock exams and readiness leave their questions out. */
	firstAidLessonSlugs: string[];
	/** The oral cards on first aid, tagged the same way for a learner with a driving licence. */
	firstAidCardIds: string[];
	/** Reports are unofficial and change with the examiner; nothing else in the course depends on the chosen office. */
	examOffices: IExamOffice[];
	examFormats: {
		A: IOverallExamFormat;
		B: IPerSubjectExamFormat;
	};
}
