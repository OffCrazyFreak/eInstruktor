import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import PageShell from "@/components/custom/layout/page-shell";
import QuestionView from "@/components/custom/question/question-view";
import ExamActionBar from "@/features/exam/components/runner/exam-action-bar";
import ExamTopBar from "@/features/exam/components/runner/exam-top-bar";
import QuestionGridSheet from "@/features/exam/components/runner/question-grid-sheet";
import SubjectHeader from "@/features/exam/components/runner/subject-header";
import SubmitDialog from "@/features/exam/components/runner/submit-dialog";
import useExamClock from "@/features/exam/hooks/use-exam-clock";
import {
	blockOfIndex,
	blockQuestions,
	examBlocks,
} from "@/features/exam/utils/exam-blocks";
import { submitExam } from "@/features/exam/utils/submit-exam";
import { trackExamSubmitted } from "@/features/exam/utils/track-exam-submitted";
import useCourse from "@/lib/content/course-context";
import {
	setExamAnswer,
	toggleExamFlag,
} from "@/lib/progress/exam-session-actions";
import { isAnswered, isFlagged } from "@/lib/progress/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";
import useProgress from "@/lib/progress/use-progress";
import randomId from "@/lib/random-id";

interface IExamRunnerProps {
	session: IExamSession;
	/** The question from the address, counted from 1. */
	questionNumber: number | undefined;
}

function clamp(value: number, max: number): number {
	return Math.min(Math.max(value, 0), Math.max(max, 0));
}

export default function ExamRunner({
	session,
	questionNumber,
}: IExamRunnerProps) {
	const course = useCourse();

	const navigate = useNavigate({ from: "/ispit/$sessionId" });
	const { update } = useProgress();
	const [gridOpen, setGridOpen] = useState(false);
	const [confirmOpen, setConfirmOpen] = useState(false);
	const questionRef = useRef<HTMLDivElement>(null);
	const movedRef = useRef(false);

	const blocks = examBlocks(course, session.level, session.questionIds);
	const questions = blockQuestions(blocks);
	const lastIndex = questions.length - 1;

	// A resumed exam opens on its first empty question; after that the address keeps the place across reloads.
	const [index, setIndex] = useState(() =>
		clamp(
			questionNumber !== undefined
				? questionNumber - 1
				: questions.findIndex((question) => !isAnswered(session, question.id)),
			lastIndex,
		),
	);

	const question = questions[index];
	const block = blockOfIndex(blocks, index);

	const remaining = useExamClock(session.endsAt ?? null, handIn);

	const answered = questions.filter((item) =>
		isAnswered(session, item.id),
	).length;
	const flagged = questions.filter((item) =>
		isFlagged(session, item.id),
	).length;

	useEffect(() => {
		void navigate({ search: { pitanje: index + 1 }, replace: true });

		if (movedRef.current) {
			questionRef.current?.focus();
		}
	}, [index, navigate]);

	function goTo(next: number) {
		movedRef.current = true;
		setIndex(clamp(next, lastIndex));
		window.scrollTo({ top: 0 });
	}

	function finish(finishedAt: number) {
		trackExamSubmitted(course, session, finishedAt);
		setConfirmOpen(false);
		setGridOpen(false);

		update((current) =>
			submitExam(course, current, session.id, {
				finishedAt,
				answeredAt: Date.now(),
				makeId: randomId,
			}),
		);
	}

	// A hand-in that races the clock's next tick is stamped at the deadline, the same as the clock would.
	function handIn() {
		finish(Math.min(Date.now(), session.endsAt ?? Date.now()));
	}

	function openSubmit() {
		setGridOpen(false);
		setConfirmOpen(true);
	}

	if (!question || !block) {
		return null;
	}

	const blockNumber = blocks.indexOf(block) + 1;

	return (
		<>
			<ExamTopBar
				blocks={blocks}
				block={block}
				position={index}
				total={questions.length}
				remaining={remaining}
				flagged={isFlagged(session, question.id)}
				onToggleFlag={() =>
					update((current) => toggleExamFlag(current, session.id, question.id))
				}
				answeredPerBlock={blocks.map(
					(item) =>
						item.questions.filter((entry) => isAnswered(session, entry.id))
							.length,
				)}
			/>

			<PageShell
				width="reading"
				className="pb-[calc(6.5rem+env(safe-area-inset-bottom))]"
			>
				<div ref={questionRef} tabIndex={-1} className="outline-none">
					<SubjectHeader
						block={block}
						blockNumber={blockNumber}
						blockCount={blocks.length}
						positionInBlock={index - block.startIndex}
					/>

					<QuestionView
						key={question.id}
						question={question}
						selected={session.answers?.[question.id] ?? []}
						onSelectedChange={(selected) =>
							update((current) =>
								setExamAnswer(current, session.id, question.id, selected),
							)
						}
						revealed={false}
						showLessonLink={false}
					/>
				</div>
			</PageShell>

			<ExamActionBar
				isFirst={index === 0}
				isLast={index === lastIndex}
				onPrevious={() => goTo(index - 1)}
				onNext={() => goTo(index + 1)}
				onOpenGrid={() => setGridOpen(true)}
				onSubmit={openSubmit}
			/>

			<QuestionGridSheet
				open={gridOpen}
				onOpenChange={setGridOpen}
				blocks={blocks}
				current={index}
				isAnswered={(id) => isAnswered(session, id)}
				isFlagged={(id) => isFlagged(session, id)}
				onGoTo={(next) => {
					setGridOpen(false);
					goTo(next);
				}}
				onSubmit={openSubmit}
			/>

			<SubmitDialog
				open={confirmOpen}
				onOpenChange={setConfirmOpen}
				answered={answered}
				total={questions.length}
				flagged={flagged}
				onConfirm={handIn}
			/>
		</>
	);
}
