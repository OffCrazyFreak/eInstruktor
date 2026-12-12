import type { KeyboardEvent } from "react";

// cmdk reads every Enter inside its box as "open the selected result", also on a focused button or link.
export default function keepEnterFromResults(event: KeyboardEvent) {
	if (event.key === "Enter") {
		event.stopPropagation();
	}
}
