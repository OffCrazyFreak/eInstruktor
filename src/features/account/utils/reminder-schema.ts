import { z } from "zod";
import { LOCALES } from "@/lib/i18n/locales";

export const DEFAULT_REMINDER_TIME = "08:30";

export const DEFAULT_TIME_ZONE = "Europe/Zagreb";

// The scheduled job runs every half hour, so only :00 and :30 can be honoured.
export const REMINDER_TIME_PATTERN = /^([01]\d|2[0-3]):(00|30)$/;

function isTimeZone(value: string): boolean {
	try {
		new Intl.DateTimeFormat("en", { timeZone: value });

		return true;
	} catch {
		return false;
	}
}

// The push services of the browser makers; the server posts to the saved address, so it must not be any host a learner types.
const PUSH_SERVICE_HOSTS = [
	"fcm.googleapis.com",
	"push.services.mozilla.com",
	"push.apple.com",
	"notify.windows.com",
];

// `URL.parse` is missing in Safari before 18 and Chrome and Firefox before 126, so the constructor is used.
function parseUrl(value: string): URL | null {
	try {
		return new URL(value);
	} catch {
		return null;
	}
}

function isPushServiceEndpoint(value: string): boolean {
	const url = parseUrl(value);

	return (
		url?.protocol === "https:" &&
		PUSH_SERVICE_HOSTS.some(
			(host) => url.hostname === host || url.hostname.endsWith(`.${host}`),
		)
	);
}

const BASE64_URL = /^[A-Za-z0-9_-]+$/;

export const pushSubscriptionSchema = z.object({
	endpoint: z.url().max(2048).refine(isPushServiceEndpoint),
	keys: z.object({
		p256dh: z.string().max(256).regex(BASE64_URL),
		auth: z.string().max(64).regex(BASE64_URL),
	}),
});

export const saveReminderSchema = z.object({
	enabled: z.boolean(),
	timeOfDay: z.string().regex(REMINDER_TIME_PATTERN),
	timeZone: z.string().max(64).refine(isTimeZone),
	locale: z.enum(LOCALES),
	// Sent when the switch is turned on, so this browser can receive the reminder.
	subscription: pushSubscriptionSchema.optional(),
});

export type SaveReminderInput = z.infer<typeof saveReminderSchema>;

export interface IReminderSettings {
	enabled: boolean;
	timeOfDay: string;
	timeZone: string;
	// The learner marked the exam as passed, so reminders have stopped for good.
	passed: boolean;
	// The server has no push keys, so the switch cannot work and the card says so.
	available: boolean;
	// The push addresses the server holds for this learner, so the card can tell whether this browser is among them.
	registeredEndpoints: string[];
	// The public key the browser needs to subscribe; null when the server has none.
	publicKey: string | null;
}
