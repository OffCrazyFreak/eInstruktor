import { Link, useNavigate } from "@tanstack/react-router";
import { BookA, XIcon } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import SearchCommand from "@/components/custom/search/search-command";
import SearchLessonItem from "@/components/custom/search/search-lesson-item";
import SearchTermItem from "@/components/custom/search/search-term-item";
import {
	CommandGroup,
	CommandInput,
	CommandList,
} from "@/components/ui/command";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogTitle,
} from "@/components/ui/dialog";
import useCourse from "@/lib/content/course-context";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { courseIndex } from "@/lib/search/course-search";
import { searchEntries } from "@/lib/search/text-search";

const MAX_TERMS = 3;
const MAX_LESSONS = 8;

// cmdk reads every Enter inside its box as "open the selected result", also on a focused button or link.
function keepEnterFromResults(event: KeyboardEvent) {
	if (event.key === "Enter") {
		event.stopPropagation();
	}
}

export interface ISearchDialogProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}

/** Finds glossary terms and lessons in the course the app already holds, so it also works without signal. */
export default function SearchDialog({
	open,
	onOpenChange,
}: ISearchDialogProps) {
	const t = useTranslations("search");
	const tCommon = useTranslations("common");
	const course = useCourse();
	const locale = useAppLocale();
	const navigate = useNavigate();
	const listRef = useRef<HTMLDivElement>(null);
	const [query, setQuery] = useState("");

	const index = courseIndex(course);
	const terms = searchEntries(index.terms, query, locale).slice(0, MAX_TERMS);
	const lessons = searchEntries(index.lessons, query, locale).slice(
		0,
		MAX_LESSONS,
	);

	const asked = query.trim() !== "";
	const count = terms.length + lessons.length;

	function handleQueryChange(next: string) {
		setQuery(next);
		listRef.current?.scrollTo({ top: 0 });
	}

	function handleOpenChange(next: boolean) {
		if (!next) {
			setQuery("");
		}

		onOpenChange(next);
	}

	function leave(navigation: Promise<void>) {
		handleOpenChange(false);
		void navigation;
	}

	return (
		<Dialog open={open} onOpenChange={handleOpenChange}>
			<DialogContent
				showCloseButton={false}
				className="top-3 translate-y-0 gap-0 overflow-hidden rounded-2xl p-0 sm:top-[12vh] sm:max-w-xl"
			>
				<DialogTitle className="sr-only">{t("title")}</DialogTitle>
				<DialogDescription className="sr-only">
					{t("description")}
				</DialogDescription>

				<SearchCommand label={t("title")}>
					<CommandInput
						value={query}
						onValueChange={handleQueryChange}
						placeholder={t("placeholder")}
						enterKeyHint="search"
					>
						<button
							type="button"
							onClick={() => handleOpenChange(false)}
							onKeyDown={keepEnterFromResults}
							aria-label={tCommon("close")}
							className="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60"
						>
							<XIcon className="size-5" aria-hidden="true" />
						</button>
					</CommandInput>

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
						onClick={() => handleOpenChange(false)}
						onKeyDown={keepEnterFromResults}
						className="flex min-h-12 items-center gap-3 border-t px-4 text-sm font-medium text-ocean outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-inset dark:text-[#4cc2ff]"
					>
						<BookA className="size-5" aria-hidden="true" />
						{t("allTerms")}
					</Link>
				</SearchCommand>
			</DialogContent>
		</Dialog>
	);
}
