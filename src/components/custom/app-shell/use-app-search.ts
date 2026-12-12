import { useMatches } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import useSearchShortcut from "@/components/custom/search/use-search-shortcut";

/** Whether the search is open and how to open it; `openSearch` is undefined during a mock exam, where looking answers up would defeat it. */
export default function useAppSearch() {
	const [isOpen, setIsOpen] = useState(false);
	const blocked = useMatches({
		select: (matches) => matches.some((match) => match.staticData.hidesSearch),
	});
	const open = useCallback(() => setIsOpen(true), []);

	// Closed for good, so it does not come back when the exam ends.
	if (blocked && isOpen) {
		setIsOpen(false);
	}

	useSearchShortcut(open, !blocked);

	return {
		isOpen,
		setIsOpen,
		openSearch: blocked ? undefined : open,
	};
}
