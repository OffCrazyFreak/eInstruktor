import { useTranslations } from "use-intl";
import { Skeleton } from "@/components/ui/skeleton";
import ReminderNotice from "@/features/account/components/reminder-notice";
import ReminderPanel from "@/features/account/components/reminder-panel";
import useReminderSettings from "@/features/account/hooks/use-reminder-settings";

/** The daily study reminder: loads the saved settings, then shows either the controls or the reason they cannot work here. */
export default function ReminderForm() {
	const t = useTranslations("account.reminders");
	const reminder = useReminderSettings();

	if (reminder.loading) {
		return <Skeleton className="mt-4 h-20 w-full rounded-2xl" />;
	}

	if (!reminder.settings) {
		return <ReminderNotice text={t("loadFailed")} />;
	}

	return (
		<ReminderPanel
			settings={reminder.settings}
			saving={reminder.saving}
			onEnabledChange={(enabled) => void reminder.setEnabled(enabled)}
			onTimeChange={(timeOfDay) => void reminder.setTimeOfDay(timeOfDay)}
		/>
	);
}
