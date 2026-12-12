import { linkOptions } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
import Breadcrumbs from "@/components/custom/layout/breadcrumbs";
import PageShell from "@/components/custom/layout/page-shell";
import { Input } from "@/components/ui/input";
import GlossaryEntry from "@/features/glossary/components/glossary-entry";
import GlossaryLetterHeading from "@/features/glossary/components/glossary-letter-heading";
import GlossaryLetters from "@/features/glossary/components/glossary-letters";
import { groupTerms } from "@/features/glossary/utils/group-terms";
import useCourse from "@/lib/content/course-context";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { courseIndex } from "@/lib/search/course-search";
import { searchEntries } from "@/lib/search/text-search";

interface IGlossaryPageProps {
	/** Id of the term the address points to. */
	openedTerm: string | undefined;
	/** Changes with every term picked in the search, also the one that is open already. */
	pickedAt: number | undefined;
}

export default function GlossaryPage({
	openedTerm,
	pickedAt,
}: IGlossaryPageProps) {
	const t = useTranslations("glossary");
	const tLearn = useTranslations("learn");
	const course = useCourse();
	const locale = useAppLocale();
	const [query, setQuery] = useState("");
	const [lastPick, setLastPick] = useState(pickedAt);

	// A term picked in the search must be on the page, so picking one clears the filter.
	if (lastPick !== pickedAt) {
		setLastPick(pickedAt);
		setQuery("");
	}

	const filtering = query.trim() !== "";
	const found = filtering
		? searchEntries(courseIndex(course).terms, query, locale)
		: course.glossary;
	const groups = filtering ? [] : groupTerms(found, locale);

	return (
		<PageShell width="reading">
			<Breadcrumbs
				items={[
					{ label: tLearn("title"), link: linkOptions({ to: "/ucenje" }) },
					{ label: t("title") },
				]}
			/>

			<h1 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
				{t("title")}
			</h1>
			<p className="mt-2 text-[1rem] leading-relaxed text-muted-foreground">
				{t("intro", { count: course.glossary.length })}
			</p>

			<div className="relative mt-8">
				<Search
					className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
					aria-hidden="true"
				/>
				<Input
					type="search"
					value={query}
					onChange={(event) => setQuery(event.target.value)}
					placeholder={t("filter")}
					aria-label={t("filter")}
					className="h-12 rounded-xl bg-card pl-12 text-base md:text-base"
				/>
			</div>

			<output
				className={
					filtering
						? "mt-4 block text-[0.9rem] text-muted-foreground"
						: "sr-only"
				}
			>
				{filtering &&
					(found.length > 0
						? t("found", { count: found.length })
						: t("empty", { query: query.trim() }))}
			</output>

			{filtering ? (
				<dl className="mt-2 divide-y divide-border">
					{found.map((term) => (
						<GlossaryEntry
							key={term.id}
							term={term}
							opened={term.id === openedTerm}
						/>
					))}
				</dl>
			) : (
				<>
					<GlossaryLetters letters={groups.map((group) => group.letter)} />

					{groups.map(({ letter, terms }) => (
						<section key={letter} aria-labelledby={`slovo-${letter}`}>
							<GlossaryLetterHeading letter={letter} />
							<dl className="divide-y divide-border">
								{terms.map((term) => (
									<GlossaryEntry
										key={term.id}
										term={term}
										opened={term.id === openedTerm}
									/>
								))}
							</dl>
						</section>
					))}
				</>
			)}
		</PageShell>
	);
}
