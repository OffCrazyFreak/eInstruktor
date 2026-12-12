import { getRequestHeader, getRequestHost } from "@tanstack/react-start/server";
import { PostHog } from "posthog-node";
import {
	POSTHOG_INGEST_HOST,
	POSTHOG_TOKEN,
} from "@/lib/analytics/posthog-config";
import { isProductionRuntime } from "@/lib/is-production-runtime";
import { SITE_ORIGIN } from "@/lib/seo/site";

/** Server events never point to a person: they all share this id and create no person profile. */
const SERVER_DISTINCT_ID = "kormilo-server";

interface IServerEvents {
	account_created: Record<string, never>;
	signed_in: Record<string, never>;
	account_deleted: Record<string, never>;
	progress_sync_failed: { error_name: string };
}

interface INetlifyContextStore {
	getStore():
		| { context?: { waitUntil?: (work: Promise<unknown>) => void } }
		| undefined;
}

// Netlify's function runtime keeps each request's context in this shared store, the same one getContext() from @netlify/functions reads.
const NETLIFY_CONTEXT_STORE = Symbol.for(
	"@netlify/functions/request-context-store",
);

let client: PostHog | undefined;

function getClient(): PostHog {
	// Each event is sent on its own (captureImmediate), and a slow PostHog is given up after 2 s with no retry.
	client ??= new PostHog(POSTHOG_TOKEN, {
		host: POSTHOG_INGEST_HOST,
		requestTimeout: 2000,
		fetchRetryCount: 0,
	});

	return client;
}

/** Only the real site counts, and never a request whose browser sends Global Privacy Control. */
function mayCount(): boolean {
	try {
		return (
			getRequestHost() === new URL(SITE_ORIGIN).host &&
			getRequestHeader("sec-gpc") !== "1"
		);
	} catch {
		return false;
	}
}

function netlifyContext() {
	const store = (
		globalThis as Record<symbol, INetlifyContextStore | undefined>
	)[NETLIFY_CONTEXT_STORE];

	return store?.getStore()?.context;
}

/** Counts something that only the server sees. It never throws, so a PostHog outage cannot fail the request it describes. */
export async function trackServerEvent<Name extends keyof IServerEvents>(
	name: Name,
	props: IServerEvents[Name],
): Promise<void> {
	if (!isProductionRuntime() || !mayCount()) {
		return;
	}

	const send = (async () => {
		try {
			await getClient().captureImmediate({
				distinctId: SERVER_DISTINCT_ID,
				event: name,
				properties: { ...props, $process_person_profile: false },
			});
		} catch {
			// Measurement is best effort.
		}
	})();

	// Sign-in must not wait for PostHog: Netlify keeps the function alive until the event is sent after the response; elsewhere it is awaited, because a function may be frozen as soon as it answers.
	const context = netlifyContext();

	if (context?.waitUntil) {
		context.waitUntil(send);

		return;
	}

	await send;
}
