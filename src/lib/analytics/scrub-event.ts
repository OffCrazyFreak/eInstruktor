import type { CaptureResult } from "posthog-js";
import { localeOfPath, stripLocale } from "@/lib/i18n/locales";

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

const REFERRER_KEYS = [
	"$referrer",
	"$session_entry_referrer",
	"$initial_referrer",
];

const ABSOLUTE_URL = /^https?:\/\//i;

// Autocapture writes clicked links as attr__href="..." inside one string, often as relative addresses.
const HREF_QUERY = /(attr__href="[^"?#]*)[?#][^"]*"/g;

function withoutQuery(url: string): string {
	try {
		const parsed = new URL(url);

		return parsed.origin + parsed.pathname;
	} catch {
		return url;
	}
}

function originOnly(url: string): string {
	try {
		const { origin, protocol, host } = new URL(url);

		// Apps such as android-app://package/path have no origin in the URL standard, so it comes out as "null".
		return origin === "null" ? `${protocol}//${host}` : origin;
	} catch {
		return url;
	}
}

/** posthog-js repeats the referrer under other names (session entry, first visit), all of which can carry a path and query. */
function reduceReferrersToOrigin(bag: unknown) {
	if (!bag || typeof bag !== "object") {
		return;
	}

	const record = bag as Record<string, unknown>;

	for (const key of REFERRER_KEYS) {
		const value = record[key];

		if (typeof value === "string") {
			record[key] = originOnly(value);
		}
	}
}

/** Cuts the query and hash from every address anywhere in the value, keys included (heatmap data is keyed by the page address). */
function scrubUrls(value: unknown): unknown {
	if (typeof value === "string") {
		return ABSOLUTE_URL.test(value) ? withoutQuery(value) : value;
	}

	if (Array.isArray(value)) {
		return value.map(scrubUrls);
	}

	if (value && typeof value === "object") {
		const cleaned: Record<string, unknown> = {};

		for (const [key, inner] of Object.entries(value)) {
			const cleanKey = scrubUrls(key) as string;
			const cleanInner = scrubUrls(inner);
			const earlier = cleaned[cleanKey];

			// Two exam questions differ only by the query, so their heatmap samples land on one page.
			cleaned[cleanKey] =
				Array.isArray(earlier) && Array.isArray(cleanInner)
					? [...earlier, ...cleanInner]
					: cleanInner;
		}

		return cleaned;
	}

	return value;
}

function pagePathname(currentUrl: unknown): string {
	try {
		return typeof currentUrl === "string"
			? new URL(currentUrl).pathname
			: window.location.pathname;
	} catch {
		return window.location.pathname;
	}
}

/** The page as a report should group it: one path for every language and every exam session. */
function reportPath(pathname: string): string {
	return stripLocale(pathname).replace(UUID, ":id");
}

/**
 * Runs on every PostHog event before it leaves the browser.
 * Search strings (the exam moves between questions with one) and the full address of the page someone came from stay in the browser; posthog-js sends the campaign tags (utm_*) separately, on purpose.
 */
export function scrubEvent(event: CaptureResult, signedIn: boolean) {
	const props = scrubUrls(event.properties) as CaptureResult["properties"];

	for (const bag of [props, props.$set, props.$set_once]) {
		reduceReferrersToOrigin(bag);
	}

	if (typeof props.$elements_chain === "string") {
		props.$elements_chain = props.$elements_chain.replace(HREF_QUERY, '$1"');
	}

	// The event's own address wins, because web vitals can be sent after the visitor has moved on; the language comes from it too, since React updates <html lang> later.
	const pathname = pagePathname(props.$current_url);

	props.path = reportPath(pathname);
	props.locale = localeOfPath(pathname);
	props.signed_in = signedIn;
	props.display_mode = window.matchMedia("(display-mode: standalone)").matches
		? "standalone"
		: "browser";

	event.properties = props;

	return event;
}
