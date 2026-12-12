import { useEffect, useId, useState } from "react";
import { useTranslations } from "use-intl";
import { Switch } from "@/components/ui/switch";
import {
	ANALYTICS_CHOICE_EVENT,
	hasGlobalPrivacyControl,
	isAnalyticsOptedOut,
	setAnalyticsOptOut,
} from "@/lib/analytics/gate";

interface IAnalyticsOptOutProps {
	label: string;
}

/** The privacy page switch for visit counting; with Global Privacy Control on it stays off and cannot be turned on. */
export default function AnalyticsOptOut({ label }: IAnalyticsOptOutProps) {
	const t = useTranslations("legal.optOut");
	const id = useId();
	// Browser settings are unknown on the server, so the switch starts unset and reads them after hydration.
	const [counting, setCounting] = useState<boolean | null>(null);
	const [gpc, setGpc] = useState(false);

	useEffect(() => {
		function readChoice() {
			setGpc(hasGlobalPrivacyControl());
			setCounting(!isAnalyticsOptedOut() && !hasGlobalPrivacyControl());
		}

		readChoice();

		// A choice made in another tab, or in a second switch, must show here too.
		window.addEventListener("storage", readChoice);
		window.addEventListener(ANALYTICS_CHOICE_EVENT, readChoice);

		return () => {
			window.removeEventListener("storage", readChoice);
			window.removeEventListener(ANALYTICS_CHOICE_EVENT, readChoice);
		};
	}, []);

	// AnalyticsBridge hears the change and starts PostHog once the session is known.
	function handleChange(next: boolean) {
		setAnalyticsOptOut(!next);
	}

	function statusText() {
		// A blank line until the browser is read keeps the height and never shows an opted-out visitor "on".
		if (counting === null) return " ";

		if (gpc) return t("gpc");

		return counting ? t("on") : t("off");
	}

	return (
		<div className="flex items-start gap-3 rounded-2xl border border-[#00aef3]/35 bg-tint p-4">
			<Switch
				id={id}
				checked={counting ?? false}
				disabled={counting === null || gpc}
				onCheckedChange={handleChange}
				className="mt-1"
			/>
			<label htmlFor={id} className="space-y-1">
				<span className="block font-medium text-ink">{label}</span>
				<span className="block text-[0.9rem] text-ink/70">{statusText()}</span>
			</label>
		</div>
	);
}
