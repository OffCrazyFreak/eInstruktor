import { LOCALES, stripLocale } from "@/lib/i18n/locales";

// Pages outside the app screens. They never read the course, so the browser does not download it for them.
const SITE_PATHS = [
	"/",
	"/pravila-privatnosti",
	"/uvjeti-koristenja",
	"/vizuali",
	"/offline",
];

// The sample question pages get their few questions from the server, so they skip the course as well.
const SITE_PATH_PREFIXES = ["/pitanja"];

/** True for an address whose page needs the course, so the browser loads it before it hydrates. */
export function needsCourse(pathname: string): boolean {
	const path = stripLocale(pathname, LOCALES);

	const normalized = path.replace(/\/+$/, "") || "/";

	return !(
		SITE_PATHS.includes(normalized) ||
		SITE_PATH_PREFIXES.some(
			(prefix) => normalized === prefix || normalized.startsWith(`${prefix}/`),
		)
	);
}
