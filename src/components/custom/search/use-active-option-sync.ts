import { type RefObject, useEffect } from "react";

/** Keeps the input's `aria-activedescendant` on the selected row, because cmdk 1.1.1 leaves it empty or on an old row after the results change (dip/cmdk#413). */
export default function useActiveOptionSync(
	rootRef: RefObject<HTMLElement | null>,
) {
	useEffect(() => {
		const root = rootRef.current;
		const input = root?.querySelector("[cmdk-input]");

		if (!root || !input) {
			return;
		}

		function sync() {
			const selected = root?.querySelector(
				'[role="option"][aria-selected="true"]',
			);
			const id = selected?.id ?? "";

			if (id && input?.getAttribute("aria-activedescendant") !== id) {
				input?.setAttribute("aria-activedescendant", id);
			}
		}

		sync();

		const observer = new MutationObserver(sync);

		observer.observe(root, {
			subtree: true,
			childList: true,
			attributeFilter: ["aria-selected", "aria-activedescendant"],
		});

		return () => observer.disconnect();
	}, [rootRef]);
}
