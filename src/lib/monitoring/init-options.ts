import type { BrowserOptions } from "@sentry/tanstackstart-react";
import { isProductionRuntime } from "@/lib/is-production-runtime";

// Drizzle puts query values, such as a user id, after "params:" in a failed query's message.
const QUERY_PARAMS = /params: [^\n]*/g;

function redactQueryParams(text: string) {
	return text.replace(QUERY_PARAMS, "params: [redacted]");
}

function redactArgument(argument: unknown) {
	if (typeof argument === "string") return redactQueryParams(argument);

	if (argument instanceof Error)
		return redactQueryParams(`${argument.name}: ${argument.message}`);

	return argument;
}

// The browser and the server start Sentry with the same settings; only the DSN source differs.
export function sharedInitOptions() {
	const isProduction = isProductionRuntime();

	return {
		environment: isProduction ? "production" : "development",
		// Every trace locally so a test shows one; a tenth in production keeps the free plan's 5M monthly spans far away.
		tracesSampleRate: isProduction ? 0.1 : 1,
		// The app is anonymous-first: no IP address, user details, cookies, query strings, bodies or local variables leave the app. Every key is set, because an omitted one defaults to collecting.
		dataCollection: {
			userInfo: false,
			cookies: false,
			// Only the browser type, so an error can be grouped by browser; the privacy page names it.
			httpHeaders: { request: { allow: ["User-Agent"] }, response: false },
			httpBodies: [],
			urlQueryParams: false,
			databaseQueryData: false,
			queues: false,
			graphQL: { document: false, variables: false },
			genAI: { inputs: false, outputs: false },
			mcp: { inputs: false, outputs: false },
			stackFrameVariables: false,
		},
		beforeSend(event) {
			for (const exception of event.exception?.values ?? []) {
				if (exception.value)
					exception.value = redactQueryParams(exception.value);
			}

			return event;
		},
		beforeBreadcrumb(breadcrumb) {
			if (breadcrumb.message)
				breadcrumb.message = redactQueryParams(breadcrumb.message);

			if (Array.isArray(breadcrumb.data?.arguments)) {
				breadcrumb.data.arguments =
					breadcrumb.data.arguments.map(redactArgument);
			}

			return breadcrumb;
		},
		ignoreErrors: [
			// A tap during a page transition rejects with this; the root route already treats it as harmless (TanStack/router#8776), but Sentry's own handler runs before that one.
			/^AbortError/,
			// A visitor whose session ended is a normal case that the screen already handles.
			/^UnauthorizedError/,
		],
	} satisfies BrowserOptions;
}
