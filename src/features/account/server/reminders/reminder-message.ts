import { type Locale, withLocale } from "@/lib/i18n/locales";
import de from "@/messages/de/account.json";
import en from "@/messages/en/account.json";
import hr from "@/messages/hr/account.json";
import it from "@/messages/it/account.json";

export interface IReminderMessage {
	title: string;
	body: string;
	// Where a tap on the notification opens.
	url: string;
}

const TEXTS: Record<Locale, { title: string; body: string }> = {
	hr: hr.reminders.push,
	en: en.reminders.push,
	de: de.reminders.push,
	it: it.reminders.push,
};

export function reminderMessage(locale: Locale): IReminderMessage {
	return { ...TEXTS[locale], url: withLocale("/pocetna", locale) };
}
