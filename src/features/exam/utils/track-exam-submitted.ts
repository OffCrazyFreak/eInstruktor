import type { ICourse } from "@/content/course-types";
import { examBlocks } from "@/features/exam/utils/exam-blocks";
import { scoreExam } from "@/features/exam/utils/score-exam";
import { track } from "@/lib/analytics/track";
import { answeredCount } from "@/lib/progress/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";

/** Reports a handed-in mock exam, whether the learner, the clock or a later visit ended it. */
export function trackExamSubmitted(
	course: ICourse,
	session: IExamSession,
	finishedAt: number,
) {
	const blocks = examBlocks(course, session.level, session.questionIds);
	const score = scoreExam(course, session.level, blocks, session.answers ?? {});

	track("exam_submitted", {
		level: session.level,
		passed: score.passed,
		correct: score.score,
		total: score.total,
		answered: answeredCount(session),
		ended_by_clock: session.endsAt != null && finishedAt >= session.endsAt,
	});
}
