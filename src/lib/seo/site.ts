import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n/locales";

// Canonical links and the sitemap use this fixed origin, never the request host, so previews cannot claim to be the real site.
export const SITE_ORIGIN = "https://kormilo.eu";

export const SITE_NAME = "Kormilo";

export const SHARE_IMAGE = {
	width: 1200,
	height: 630,
} as const;

/** The Croatian image keeps the original file name; the other languages add a suffix. */
export function shareImagePath(locale: Locale): string {
	return locale === DEFAULT_LOCALE
		? "/og-image.png"
		: `/og-image-${locale}.png`;
}

export function absoluteUrl(path: string): string {
	return new URL(path, SITE_ORIGIN).href;
}
