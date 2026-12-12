import { Link, useNavigate } from "@tanstack/react-router";
import { BookA } from "lucide-react";
import type { RefObject } from "react";
import { useTranslations } from "use-intl";
import keepEnterFromResults from "@/components/custom/search/keep-enter-from-results";
import SearchLessonItem from "@/components/custom/search/search-lesson-item";
import SearchTermItem from "@/components/custom/search/search-term-item";
import { CommandGroup, CommandList } from "@/components/ui/command";
import useCourse from "@/lib/content/course-context";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { courseIndex } from "@/lib/search/course-search";
import { searchEntries } from "@/lib/search/text-search";

const MAX_TERMS = 3;
const MAX_LESSONS = 8;

export interface ISearchResultsProps {
	query: string;
	/** The host scrolls it back to the top when the query changes. */
	listRef: RefObject<HTMLDivElement | null>;
	onOpenChange: (open: boolean) => void;
}

/** The results under the search field: glossary terms and lessons from the course the app already holds, so it also works without signal. */
export default function SearchResults({
	query,
	listRef,
	onOpenChange,
}: ISearchResultsProps) {
	const t = useTranslations("search");
	const course = useCourse();
	const locale = useAppLocale();
	const navigate = useNavigate();

	const index = courseIndex(course);
	const terms = searchEntries(index.terms, query, locale).slice(0, MAX_TERMS);
	const lessons = searchEntries(index.lessons, query, locale).slice(
		0,
		MAX_LESSONS,
	);

	const asked = query.trim() !== "";
	const count = terms.length + lessons.length;

	function leave(navigation: Promise<void>) {
		onOpenChange(false);
		void navigation;
	}

	return (
		<>
			<output
				className={
					count === 0
						? "block px-4 pt-5 pb-3 text-[0.92rem] text-muted-foreground"
						: "sr-only"
				}
			>
				{!asked
					? t("hint")
					: count === 0
						? t("empty", { query: query.trim() })
						: t("count", { count })}
			</output>

			{/* On a phone the keyboard covers the lower half, so the list ends above it. */}
			<CommandList ref={listRef} className="max-h-[45dvh] sm:max-h-[60vh]">
				{terms.length > 0 && (
					<CommandGroup heading={t("terms")}>
						{terms.map((term) => (
							<SearchTermItem
								key={term.id}
								term={term}
								onSelect={() =>
									leave(
										navigate({
											to: "/ucenje/pojmovnik",
											hash: term.id,
											state: { pickedAt: Date.now() },
										}),
									)
								}
							/>
						))}
					</CommandGroup>
				)}

				{lessons.length > 0 && (
					<CommandGroup heading={t("lessons")}>
						{lessons.map((lesson) => (
							<SearchLessonItem
								key={lesson.slug}
								lesson={lesson}
								query={query}
								onSelect={() =>
									leave(
										navigate({
											to: "/ucenje/$area/$lesson",
											params: { area: lesson.area, lesson: lesson.slug },
										}),
									)
								}
							/>
						))}
					</CommandGroup>
				)}
			</CommandList>

			{/* Not a row of the list: cmdk would keep it selected while the first results come in and scroll down to it. */}
			<Link
				to="/ucenje/pojmovnik"
				onClick={() => onOpenChange(false)}
				onKeyDown={keepEnterFromResults}
				className="flex min-h-12 items-center gap-3 border-t px-4 text-sm font-medium text-ocean outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-inset dark:text-[#4cc2ff]"
			>
				<BookA className="size-5" aria-hidden="true" />
				{t("allTerms")}
			</Link>
		</>
	);
}
