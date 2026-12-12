import type headTranslator from "@/lib/i18n/head-translator";
import {
	DEFAULT_LOCALE,
	ENABLED_LOCALES,
	OG_LOCALES,
	withLocale,
} from "@/lib/i18n/locales";
import type { IJsonLdScript } from "@/lib/seo/json-ld";
import {
	absoluteUrl,
	SHARE_IMAGE,
	SITE_NAME,
	shareImagePath,
} from "@/lib/seo/site";

interface IPageHeadInput {
	t: ReturnType<typeof headTranslator<"seo">>;
	path: string;
	title: string;
	description: string;
	noindex?: boolean;
	jsonLd?: IJsonLdScript[];
}

/** Every language version of a page and the default for visitors whose language the site does not have, so search engines show each person their own. */
function alternateLinks(path: string) {
	return [
		...ENABLED_LOCALES.map((locale) => ({
			rel: "alternate",
			hrefLang: locale,
			href: absoluteUrl(withLocale(path, locale)),
		})),
		{
			rel: "alternate",
			hrefLang: "x-default",
			href: absoluteUrl(withLocale(path, DEFAULT_LOCALE)),
		},
	];
}

export default function pageHead({
	t,
	path,
	title,
	description,
	noindex = false,
	jsonLd = [],
}: IPageHeadInput) {
	const { locale } = t;
	const url = absoluteUrl(withLocale(path, locale));
	const image = absoluteUrl(shareImagePath(locale));

	return {
		meta: [
			{ title: `${title} | ${SITE_NAME}` },
			{ name: "description", content: description },

			{ property: "og:type", content: "website" },
			{ property: "og:site_name", content: SITE_NAME },
			{ property: "og:locale", content: OG_LOCALES[locale] },
			{ property: "og:title", content: title },
			{ property: "og:description", content: description },
			{ property: "og:url", content: url },
			{ property: "og:image", content: image },
			{ property: "og:image:width", content: String(SHARE_IMAGE.width) },
			{ property: "og:image:height", content: String(SHARE_IMAGE.height) },
			{ property: "og:image:alt", content: t("shareImageAlt") },

			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:title", content: title },
			{ name: "twitter:description", content: description },
			{ name: "twitter:image", content: image },

			...(noindex ? [{ name: "robots", content: "noindex" }] : []),
		],
		links: [
			{ rel: "canonical", href: url },
			...(noindex ? [] : alternateLinks(path)),
		],
		scripts: jsonLd,
	};
}
