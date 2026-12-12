import AreaIcon from "@/components/custom/content/area-icon";
import { CommandItem } from "@/components/ui/command";
import type { ILesson } from "@/content/types";
import useCourse from "@/lib/content/course-context";
import { getArea } from "@/lib/content/course-selectors";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { lessonExcerpt } from "@/lib/search/lesson-text";

interface ISearchLessonItemProps {
	lesson: ILesson;
	query: string;
	onSelect: () => void;
}

export default function SearchLessonItem({
	lesson,
	query,
	onSelect,
}: ISearchLessonItemProps) {
	const course = useCourse();
	const locale = useAppLocale();

	return (
		<CommandItem
			value={`lesson-${lesson.slug}`}
			onSelect={onSelect}
			className="items-start"
		>
			<span className="mt-1 grid size-8 shrink-0 place-items-center rounded-lg bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
				<AreaIcon
					name={getArea(course, lesson.area)?.icon ?? ""}
					className="size-4"
				/>
			</span>
			<span className="min-w-0">
				<span className="block font-semibold">{lesson.title}</span>
				<span className="mt-1 line-clamp-2 text-[0.86rem] leading-snug text-muted-foreground">
					{lessonExcerpt(lesson, query, locale) ?? lesson.summary}
				</span>
			</span>
		</CommandItem>
	);
}
