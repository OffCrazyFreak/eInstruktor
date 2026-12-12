import { type ReactNode, useRef } from "react";
import useActiveOptionSync from "@/components/custom/search/use-active-option-sync";
import { Command } from "@/components/ui/command";

interface ISearchCommandProps {
	label: string;
	children: ReactNode;
}

/** The command box without cmdk's own filter, because the app ranks the results itself. */
export default function SearchCommand({
	label,
	children,
}: ISearchCommandProps) {
	const rootRef = useRef<HTMLDivElement>(null);

	// Inside the dialog, so it runs when the box is on the page and not before.
	useActiveOptionSync(rootRef);

	return (
		<Command ref={rootRef} shouldFilter={false} label={label}>
			{children}
		</Command>
	);
}
