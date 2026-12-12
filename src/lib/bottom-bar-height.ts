/** How far the highest fixed bar along the bottom (the tab bar, a question action bar, the install banner, each marked with data-bottom-bar) reaches up the screen. */
export default function bottomBarHeight(): number {
	let height = 0;

	for (const bar of document.querySelectorAll("[data-bottom-bar]")) {
		const rect = bar.getBoundingClientRect();

		if (rect.height > 0) {
			height = Math.max(height, Math.round(window.innerHeight - rect.top));
		}
	}

	return height;
}
