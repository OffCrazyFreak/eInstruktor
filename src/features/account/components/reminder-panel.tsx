import { useTranslations } from "use-intl";
import SwitchRow from "@/components/custom/form/switch-row";
import ReminderNotice from "@/features/account/components/reminder-notice";
import ReminderSchedule from "@/features/account/components/reminder-schedule";
import useBrowserPush from "@/features/account/hooks/use-browser-push";
import { reminderBlocker } from "@/features/account/utils/reminder-blocker";
import type { IReminderSettings } from "@/features/account/utils/reminder-schema";

interface IReminderPanelProps {
	settings: IReminderSettings;
	saving: boolean;
	onEnabledChange: (enabled: boolean) => void;
	onTimeChange: (timeOfDay: string) => void;
}

export default function ReminderPanel({
	settings,
	saving,
	onEnabledChange,
	onTimeChange,
}: IReminderPanelProps) {
	const t = useTranslations("account.reminders");
	const blocker = reminderBlocker(settings, useBrowserPush());

	if (blocker) {
		return <ReminderNotice text={t(blocker)} />;
	}

	return (
		<div className="mt-4 space-y-4">
			<SwitchRow
				title={t("switchLabel")}
				description={
					settings.enabled
						? t("on", { time: settings.timeOfDay })
						: t("disabled")
				}
				checked={settings.enabled}
				onCheckedChange={onEnabledChange}
				disabled={saving}
			/>

			{settings.enabled && (
				<ReminderSchedule
					settings={settings}
					saving={saving}
					onEnableHere={() => onEnabledChange(true)}
					onTimeChange={onTimeChange}
				/>
			)}
		</div>
	);
}
