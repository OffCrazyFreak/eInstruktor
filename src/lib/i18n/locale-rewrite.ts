import {
	DEFAULT_LOCALE,
	type Locale,
	localeOfPath,
	stripLocale,
	withLocale,
} from "@/lib/i18n/locales";

/**
 * The router's URL rewrite for `/en`, `/de` and `/it`: the prefix is removed before routing and put back on every link, so the route files stay as they are.
 * One instance per router. The server builds a router per request, and the language switcher is a plain link that reloads the page, so a router serves one language: the first address it parses decides, and a link built from a bare `href` cannot change it.
 */
export function createLocaleRewrite() {
	let locale: Locale | undefined;

	return {
		getLocale: () => locale ?? DEFAULT_LOCALE,
		rewrite: {
			input: ({ url }: { url: URL }) => {
				locale ??= localeOfPath(url.pathname);
				url.pathname = stripLocale(url.pathname);

				return url;
			},
			output: ({ url }: { url: URL }) => {
				url.pathname = withLocale(url.pathname, locale ?? DEFAULT_LOCALE);

				return url;
			},
		},
	};
}
