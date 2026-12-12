import { useTranslations } from "use-intl";
import LegalSections from "@/features/legal/components/legal-sections";
import { LEGAL_UPDATED_ON } from "@/features/legal/constants/legal";
import useLegalTags from "@/features/legal/hooks/use-legal-tags";
import useLegalTranslations from "@/features/legal/hooks/use-legal-translations";
import { formatWrittenDay } from "@/lib/dates/format-day";
import useAppLocale from "@/lib/i18n/use-app-locale";

interface ILegalPageProps {
	page: "privacy" | "terms";
}

export default function LegalPage({ page }: ILegalPageProps) {
	const t = useTranslations("legal");
	const locale = useAppLocale();
	const tPage = useLegalTranslations(page);
	const tags = useLegalTags();
	const summary = Object.keys(tPage.raw("summary") as object);

	return (
		<main className="min-h-svh bg-background px-5 pt-28 pb-20 text-ink md:px-8 md:pt-32">
			<article className="mx-auto max-w-4xl">
				<p className="font-mono text-[0.74rem] tracking-[0.22em] text-ocean">
					{tPage("eyebrow")}
				</p>
				<h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">
					{tPage("title")}
				</h1>
				<p className="mt-3 text-sm text-ink/65">
					{t("updatedOn", {
						date: formatWrittenDay(LEGAL_UPDATED_ON, locale),
					})}
				</p>

				<div className="mt-8 rounded-2xl border border-[#00aef3]/35 bg-tint p-4">
					<h2 className="text-sm font-semibold tracking-wide text-ocean">
						{t("inShort")}
					</h2>
					<ul className="mt-3 list-disc space-y-2 pl-5 text-[0.98rem] leading-relaxed">
						{summary.map((id) => (
							<li key={id}>{tPage(`summary.${id}`)}</li>
						))}
					</ul>
				</div>

				<div className="mt-8 space-y-8">
					<LegalSections page={page} />
				</div>

				<p className="mt-8 border-t border-ink/10 pt-6 text-[0.95rem] text-ink/80 [&_a]:font-medium [&_a]:text-ocean [&_a]:underline [&_a]:underline-offset-2">
					{t.rich("contact", tags)}
				</p>
			</article>
		</main>
	);
}
