import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import type { ICourseTerm } from "@/content/course-types";
import useCourse from "@/lib/content/course-context";
import { getLesson } from "@/lib/content/course-selectors";
import { cn } from "@/lib/utils";

interface IGlossaryEntryProps {
	term: ICourseTerm;
	/** The address points to this term, so it stands out in the long list. */
	opened: boolean;
}

export default function GlossaryEntry({ term, opened }: IGlossaryEntryProps) {
	const t = useTranslations("glossary");
	const course = useCourse();
	const lesson = term.lesson ? getLesson(course, term.lesson) : undefined;

	return (
		<div
			id={term.id}
			className={cn(
				"scroll-mt-20 py-4 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8",
				opened && "-mx-3 rounded-xl bg-tint px-3 dark:bg-accent",
			)}
		>
			<dt className="font-semibold">
				{term.term}
				{term.croatian && (
					<span
						lang="hr"
						className="ml-2 font-normal text-muted-foreground sm:ml-0 sm:block"
					>
						{term.croatian}
					</span>
				)}
			</dt>
			<dd className="mt-1 text-[0.95rem] leading-relaxed sm:mt-0">
				{term.definition}
				{lesson && (
					<Link
						to="/ucenje/$area/$lesson"
						params={{ area: lesson.area, lesson: lesson.slug }}
						aria-label={t("lessonLabel", { lesson: lesson.title })}
						className="mt-1 flex min-h-11 w-fit items-center text-[0.86rem] font-semibold text-ocean hover:text-primary dark:text-[#4cc2ff]"
					>
						{lesson.title}
					</Link>
				)}
			</dd>
		</div>
	);
}
