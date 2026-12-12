import ReminderHereNotice from "@/features/account/components/reminder-here-notice";
import ReminderTimeField from "@/features/account/components/reminder-time-field";
import type { IReminderSettings } from "@/features/account/utils/reminder-schema";

interface IReminderScheduleProps {
	settings: IReminderSettings;
	saving: boolean;
	onEnableHere: () => void;
	onTimeChange: (timeOfDay: string) => void;
}

/** What the learner can adjust while the reminder is on: this browser's subscription and the time. */
export default function ReminderSchedule({
	settings,
	saving,
	onEnableHere,
	onTimeChange,
}: IReminderScheduleProps) {
	return (
		<>
			{settings.available && (
				<ReminderHereNotice
					registeredEndpoints={settings.registeredEndpoints}
					disabled={saving}
					onEnableHere={onEnableHere}
				/>
			)}

			<ReminderTimeField
				timeOfDay={settings.timeOfDay}
				timeZone={settings.timeZone}
				disabled={saving}
				onChange={onTimeChange}
			/>
		</>
	);
}
