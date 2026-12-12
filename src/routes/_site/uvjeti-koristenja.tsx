import { createFileRoute } from "@tanstack/react-router";
import TermsPage from "@/features/legal/components/terms-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_site/uvjeti-koristenja")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/uvjeti-koristenja",
			title: t("terms.title"),
			description: t("terms.description"),
		});
	},
	component: TermsPage,
});
