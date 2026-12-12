import type { IArea, ILesson } from "@/content/types";
import {
	DEFAULT_LOCALE,
	ENABLED_LOCALES,
	type Locale,
	withLocale,
} from "@/lib/i18n/locales";
import { absoluteUrl } from "@/lib/seo/site";

const STATIC_PATHS = [
	"/",
	"/ucenje",
	"/ucenje/pojmovnik",
	"/pitanja",
	"/pravila-privatnosti",
	"/uvjeti-koristenja",
];

interface ISitemapContent {
	areas: Pick<IArea, "slug">[];
	lessons: Pick<ILesson, "area" | "slug">[];
}

const XML_ENTITIES: Record<string, string> = {
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&apos;",
};

function escapeXml(value: string): string {
	return value.replace(
		/[&<>"']/g,
		(character) => XML_ENTITIES[character] ?? character,
	);
}

export function sitemapPaths({ areas, lessons }: ISitemapContent): string[] {
	const areaPaths = areas.map((area) => `/ucenje/${area.slug}`);

	const lessonPaths = lessons.map(
		(lesson) => `/ucenje/${lesson.area}/${lesson.slug}`,
	);

	const samplePaths = areas.map((area) => `/pitanja/${area.slug}`);

	return [...STATIC_PATHS, ...areaPaths, ...samplePaths, ...lessonPaths];
}

function alternateLink(hrefLang: string, path: string, locale: Locale): string {
	const href = escapeXml(absoluteUrl(withLocale(path, locale)));

	return `<xhtml:link rel="alternate" hreflang="${hrefLang}" href="${href}"/>`;
}

// Each language version is its own entry that lists all versions, as Google asks.
function urlEntry(path: string, locale: Locale): string {
	const alternates = [
		...ENABLED_LOCALES.map((other) => alternateLink(other, path, other)),
		alternateLink("x-default", path, DEFAULT_LOCALE),
	].join("");

	return `\t<url><loc>${escapeXml(absoluteUrl(withLocale(path, locale)))}</loc>${alternates}</url>`;
}

export function renderSitemap(paths: string[]): string {
	const urls = paths
		.flatMap((path) => ENABLED_LOCALES.map((locale) => urlEntry(path, locale)))
		.join("\n");

	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
		urls,
		"</urlset>",
		"",
	].join("\n");
}
