import { CommandItem } from "@/components/ui/command";
import type { ICourseTerm } from "@/content/course-types";

interface ISearchTermItemProps {
	term: ICourseTerm;
	onSelect: () => void;
}

/** A term with its explanation in the row, so a quick check needs no second tap. */
export default function SearchTermItem({
	term,
	onSelect,
}: ISearchTermItemProps) {
	return (
		<CommandItem value={`term-${term.id}`} onSelect={onSelect}>
			<span className="min-w-0">
				<span className="block font-semibold">
					{term.term}
					{term.croatian && (
						<span lang="hr" className="ml-2 font-normal text-muted-foreground">
							{term.croatian}
						</span>
					)}
				</span>
				<span className="mt-1 block text-[0.86rem] leading-snug text-muted-foreground">
					{term.definition}
				</span>
			</span>
		</CommandItem>
	);
}
