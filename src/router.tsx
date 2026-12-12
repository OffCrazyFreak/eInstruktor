import * as Sentry from "@sentry/tanstackstart-react";
import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import ErrorPage from "@/components/custom/layout/error-page";
import NotFoundPage from "@/components/custom/layout/not-found-page";
import { createLocaleRewrite } from "@/lib/i18n/locale-rewrite";
import { getContext } from "@/lib/query/get-context";
import { routeTree } from "@/routeTree.gen";

export function getRouter() {
	const localeRewrite = createLocaleRewrite();
	const context = { ...getContext(), getLocale: localeRewrite.getLocale };

	const router = createTanStackRouter({
		routeTree,
		context,
		rewrite: localeRewrite.rewrite,
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadStaleTime: 0,
		defaultNotFoundComponent: NotFoundPage,
		defaultErrorComponent: ErrorPage,
		defaultOnCatch: (error) => {
			console.error("Route error", error);
			// The router shows the error page itself, so Sentry never sees these errors unless they are sent here.
			Sentry.captureException(error);
		},
		// A page change cross-fades. Search-only changes (the exam moves between questions this way) and the reader, which hides the bars, stay still.
		defaultViewTransition: {
			types: ({ pathChanged }) => (pathChanged ? ["page"] : false),
		},
		// A load shorter than 200 ms shows nothing; a longer one shows the pending component for at least 300 ms, so it never flashes.
		defaultPendingMs: 200,
		defaultPendingMinMs: 300,
	});

	setupRouterSsrQueryIntegration({ router, queryClient: context.queryClient });

	if (!router.isServer) {
		Sentry.addIntegration(
			Sentry.tanstackRouterBrowserTracingIntegration(router),
		);
	}

	return router;
}

declare module "@tanstack/react-router" {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}

	interface HistoryState {
		/** When a term was picked in the search. The router ignores a visit to the address that is open already, unless its state differs. */
		pickedAt?: number;
	}

	interface StaticDataRouteOption {
		/** Full-screen app routes, such as the lesson reader, hide the app top bar and bottom tabs. */
		immersive?: boolean;
		/** No app search, because the learner must answer from memory (the mock exam). */
		hidesSearch?: boolean;
	}
}
