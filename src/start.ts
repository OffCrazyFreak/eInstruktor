import {
	sentryGlobalFunctionMiddleware,
	sentryGlobalRequestMiddleware,
} from "@sentry/tanstackstart-react";
import {
	createCsrfMiddleware,
	createMiddleware,
	createStart,
} from "@tanstack/react-start";
import { canonicalSearchUrl } from "@/lib/http/canonical-search";
import { applySecurityHeaders } from "@/lib/security-headers";

// Netlify applies the netlify.toml headers to static files only; pages, server functions and /api/auth come from this middleware.
const securityHeadersMiddleware = createMiddleware().server(
	async ({ next }) => {
		const result = await next();
		return { ...result, response: applySecurityHeaders(result.response) };
	},
);

// Pages are redirected to the query form the router writes itself; see canonical-search.ts for why.
const canonicalSearchMiddleware = createMiddleware().server(
	async ({ next, request }) => {
		const url = new URL(request.url);
		const isPage =
			request.method === "GET" &&
			request.headers.get("accept")?.includes("text/html") &&
			!url.pathname.startsWith("/api/") &&
			!url.pathname.startsWith("/_serverFn/");

		if (isPage) {
			const canonical = canonicalSearchUrl(url);

			if (canonical) {
				return new Response(null, {
					status: 308,
					headers: { Location: canonical.toString() },
				});
			}
		}

		return next();
	},
);

// Start adds this check by itself only while src/start.ts defines no middleware, so it is listed here to keep it.
const csrfMiddleware = createCsrfMiddleware({
	filter: (ctx) => ctx.handlerType === "serverFn",
});

// Sentry goes first so it sees every error; headers follow so they also reach the 403 that the CSRF check returns.
export const startInstance = createStart(() => ({
	requestMiddleware: [
		sentryGlobalRequestMiddleware,
		securityHeadersMiddleware,
		canonicalSearchMiddleware,
		csrfMiddleware,
	],
	functionMiddleware: [sentryGlobalFunctionMiddleware],
}));
