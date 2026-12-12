import { createFileRoute } from "@tanstack/react-router";
import PrivacyPage from "@/features/legal/components/privacy-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_site/pravila-privatnosti")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/pravila-privatnosti",
			title: t("privacy.title"),
			description: t("privacy.description"),
		});
	},
	component: PrivacyPage,
});
