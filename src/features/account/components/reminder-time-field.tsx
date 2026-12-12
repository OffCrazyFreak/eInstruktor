import { type ChangeEvent, useId, useState } from "react";
import { useTranslations } from "use-intl";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { REMINDER_TIME_PATTERN } from "@/features/account/utils/reminder-schema";

interface IReminderTimeFieldProps {
	timeOfDay: string;
	timeZone: string;
	disabled: boolean;
	onChange: (timeOfDay: string) => void;
}

// The job runs every half hour, so a time between two runs is moved down to the half hour.
function toHalfHour(value: string): string {
	const [hours = "", minutes = ""] = value.split(":");

	return `${hours}:${Number(minutes) >= 30 ? "30" : "00"}`;
}

export default function ReminderTimeField({
	timeOfDay,
	timeZone,
	disabled,
	onChange,
}: IReminderTimeFieldProps) {
	const t = useTranslations("account.reminders");
	const id = useId();
	// What the learner is typing; null shows the saved time again, which also corrects a value that was not saved.
	const [draft, setDraft] = useState<string | null>(null);

	function handleChange(event: ChangeEvent<HTMLInputElement>) {
		const value = toHalfHour(event.target.value);

		setDraft(event.target.value);

		if (REMINDER_TIME_PATTERN.test(value)) {
			onChange(value);
		}
	}

	return (
		<div>
			<Label
				htmlFor={id}
				className="block text-[0.95rem] leading-6 font-semibold"
			>
				{t("timeLabel")}
			</Label>
			<Input
				id={id}
				type="time"
				step={1800}
				value={draft ?? timeOfDay}
				disabled={disabled}
				onChange={handleChange}
				onBlur={() => setDraft(null)}
				className="mt-2 h-12 rounded-xl border-2 border-border bg-card text-[1rem] shadow-none md:text-[1rem] dark:bg-card"
			/>
			<p className="mt-2 text-[0.85rem] text-muted-foreground">
				{t("timeZone", { zone: timeZone })}
			</p>
		</div>
	);
}
