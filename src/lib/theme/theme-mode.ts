import { useSyncExternalStore } from "react";

export const THEME_MODES = ["light", "auto", "dark"] as const;

export type ThemeMode = (typeof THEME_MODES)[number];

// The inline script in the root route reads this same key before the page is drawn.
const STORAGE_KEY = "theme";
const CHANGE_EVENT = "kormilo:theme";
const THEME_COLORS = { light: "#f6fafe", dark: "#04122a" } as const;

function isThemeMode(value: unknown): value is ThemeMode {
	return THEME_MODES.some((mode) => mode === value);
}

// Kept in memory too, so a blocked storage still lets the choice last until the page closes.
let chosenMode: ThemeMode | null = null;

export function readThemeMode(): ThemeMode {
	if (chosenMode) {
		return chosenMode;
	}

	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);

		return isThemeMode(stored) ? stored : "auto";
	} catch {
		return "auto";
	}
}

function systemIsDark(): boolean {
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/** Sets the theme class, the colour scheme and the browser bar colour for a mode. */
export function applyThemeMode(mode: ThemeMode): void {
	const resolved = mode === "auto" ? (systemIsDark() ? "dark" : "light") : mode;
	const root = document.documentElement;

	root.classList.remove("light", "dark");
	root.classList.add(resolved);
	root.style.colorScheme = resolved;

	if (mode === "auto") {
		root.removeAttribute("data-theme");
	} else {
		root.setAttribute("data-theme", mode);
	}

	// The head tag carries a media query for the system theme, which a chosen theme or a changed system theme would leave wrong; it is set to the shown theme for every visitor.
	for (const meta of document.querySelectorAll<HTMLMetaElement>(
		'meta[name="theme-color"]',
	)) {
		meta.media = "all";
		meta.content = THEME_COLORS[resolved];
	}
}

export function saveThemeMode(mode: ThemeMode): void {
	chosenMode = mode;

	try {
		window.localStorage.setItem(STORAGE_KEY, mode);
	} catch {
		// The choice then lasts until the page closes, which is better than failing.
	}

	applyThemeMode(mode);
	window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
	window.addEventListener(CHANGE_EVENT, onChange);
	window.addEventListener("storage", onChange);

	return () => {
		window.removeEventListener(CHANGE_EVENT, onChange);
		window.removeEventListener("storage", onChange);
	};
}

/** The chosen theme mode; "auto" on the server and during hydration. */
export function useThemeMode(): ThemeMode {
	return useSyncExternalStore(subscribe, readThemeMode, () => "auto");
}

function subscribeResolved(onChange: () => void) {
	const query = window.matchMedia("(prefers-color-scheme: dark)");
	const unsubscribeMode = subscribe(onChange);

	query.addEventListener("change", onChange);

	return () => {
		unsubscribeMode();
		query.removeEventListener("change", onChange);
	};
}

function readResolvedTheme(): "light" | "dark" {
	const mode = readThemeMode();

	if (mode === "auto") {
		return systemIsDark() ? "dark" : "light";
	}

	return mode;
}

/** The theme being shown, "light" or "dark", also when the mode is "auto"; "light" on the server and during hydration. */
export function useResolvedTheme(): "light" | "dark" {
	return useSyncExternalStore(
		subscribeResolved,
		readResolvedTheme,
		() => "light",
	);
}
