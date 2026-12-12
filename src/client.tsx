// Sentry starts first so errors before hydration are reported.
import "./instrument.client";

import { StartClient } from "@tanstack/react-start/client";
import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import { loadCourse } from "@/lib/content/load-course";
import { needsCourse } from "@/lib/content/site-paths";
import { LOCALES } from "@/lib/i18n/locales";

// The app screens render the course, so its language must be in memory before React compares the page with the server's HTML. Loader data cannot carry it: it would be sent inside every page.
const locale = LOCALES.find(
	(candidate) => candidate === document.documentElement.lang,
);

if (locale && needsCourse(window.location.pathname)) {
	// A failed download must not stop the page from starting; the app route then loads the course again and shows its error page.
	await loadCourse(locale).catch(() => undefined);
}

startTransition(() => {
	hydrateRoot(
		document,
		<StrictMode>
			<StartClient />
		</StrictMode>,
	);
});
