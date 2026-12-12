import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import ExamRunnerPage from "@/features/exam/components/runner/exam-runner-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

const searchSchema = z.object({
	/** The open question, counted from 1, so a reload stays on it. */
	pitanje: z.number().int().min(1).optional().catch(undefined),
});

export const Route = createFileRoute("/_app/ispit/$sessionId")({
	staticData: { immersive: true, hidesSearch: true },
	validateSearch: searchSchema,
	head: ({ matches, params }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: `/ispit/${params.sessionId}`,
			title: t("examRunner.title"),
			description: t("examRunner.description"),
			noindex: true,
		});
	},
	component: ExamRunnerRoute,
});

function ExamRunnerRoute() {
	const { sessionId } = Route.useParams();
	const { pitanje } = Route.useSearch();

	return (
		<ExamRunnerPage
			key={sessionId}
			sessionId={sessionId}
			questionNumber={pitanje}
		/>
	);
}
