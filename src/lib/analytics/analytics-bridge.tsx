import { useEffect, useState } from "react";
import { ANALYTICS_CHOICE_EVENT, canTrackHere } from "@/lib/analytics/gate";
import { setSignedIn, startPostHog } from "@/lib/analytics/start-posthog";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** Starts PostHog on the real site and tells it whether the visitor has an account. It renders nothing. */
export default function AnalyticsBridge() {
	const { viewer } = useAuthStatus();
	// Read after mount, because the browser's choice and Global Privacy Control are unknown on the server.
	const [allowed, setAllowed] = useState(false);

	// Turning counting on, here or in another tab, must start PostHog through the same session-aware path.
	useEffect(() => {
		function handleChoice() {
			setAllowed(canTrackHere());
		}

		handleChoice();

		window.addEventListener(ANALYTICS_CHOICE_EVENT, handleChoice);
		window.addEventListener("storage", handleChoice);

		return () => {
			window.removeEventListener(ANALYTICS_CHOICE_EVENT, handleChoice);
			window.removeEventListener("storage", handleChoice);
		};
	}, []);

	// PostHog starts once the session is known, so a signed-in learner's first page view is not counted as anonymous.
	useEffect(() => {
		if (viewer.status === "loading") {
			return;
		}

		setSignedIn(viewer.status === "signed-in");

		if (allowed) {
			// A failed SDK download (an ad blocker, a dropped connection) must never reach the page.
			startPostHog().catch(() => undefined);
		}
	}, [viewer.status, allowed]);

	return null;
}
