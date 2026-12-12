import { and, eq, inArray, isNull, ne, notLike, or } from "drizzle-orm";
import {
	pushSubscription,
	studyReminder,
	user,
	userProfile,
} from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import { DELETED_EMAIL_DOMAIN } from "@/features/account/server/delete-account.server";
import { dueReminderDay } from "@/features/account/server/reminders/due-reminders";
import type {
	IStoredSubscription,
	PushResult,
	PushSender,
} from "@/features/account/server/reminders/push-sender.server";
import { reminderMessage } from "@/features/account/server/reminders/reminder-message";
import { LOCALES, type Locale } from "@/lib/i18n/locales";

// One run stays well inside the function time limit; learners left over are picked up by the next run, which is 30 minutes later.
const MAX_PER_RUN = 300;
const BATCH_SIZE = 25;

// The scheduled function gives up after 30 seconds, so no new batch starts after this.
const RUN_BUDGET_MS = 20_000;

interface IReminderRunResult {
	sent: number;
	failed: number;
}

interface IDueReminder {
	userId: string;
	locale: Locale;
	day: string;
	// What the row held before the claim, restored when the send fails so the next run can retry.
	lastSentOn: string | null;
}

function toLocale(value: string): Locale {
	return LOCALES.find((locale) => locale === value) ?? "hr";
}

function shuffle<T>(items: T[]): T[] {
	const copy = [...items];

	for (let index = copy.length - 1; index > 0; index--) {
		const other = Math.floor(Math.random() * (index + 1));

		[copy[index], copy[other]] = [copy[other] as T, copy[index] as T];
	}

	return copy;
}

async function findDueReminders(
	db: AppDatabase,
	now: Date,
): Promise<IDueReminder[]> {
	const rows = await db
		.select({
			userId: studyReminder.userId,
			timeOfDay: studyReminder.timeOfDay,
			timeZone: studyReminder.timeZone,
			locale: studyReminder.locale,
			lastSentOn: studyReminder.lastSentOn,
		})
		.from(studyReminder)
		.innerJoin(user, eq(user.id, studyReminder.userId))
		.leftJoin(userProfile, eq(userProfile.userId, studyReminder.userId))
		.where(
			and(
				eq(studyReminder.enabled, true),
				isNull(userProfile.passedAt),
				// A save that raced an account deletion can leave a reminder behind; a deleted account never gets one.
				notLike(user.email, `%${DELETED_EMAIL_DOMAIN}`),
			),
		);

	const due: IDueReminder[] = [];

	for (const row of rows) {
		const day = dueReminderDay(now, row);

		if (day) {
			due.push({
				userId: row.userId,
				locale: toLocale(row.locale),
				day,
				lastSentOn: row.lastSentOn,
			});
		}
	}

	// A random pick, so learners whose sends keep failing cannot take every slot of every run.
	return shuffle(due).slice(0, MAX_PER_RUN);
}

async function readSubscriptions(
	db: AppDatabase,
	userIds: string[],
): Promise<Map<string, (IStoredSubscription & { userId: string })[]>> {
	const rows = await db
		.select({
			userId: pushSubscription.userId,
			endpoint: pushSubscription.endpoint,
			p256dh: pushSubscription.p256dh,
			auth: pushSubscription.auth,
		})
		.from(pushSubscription)
		.where(inArray(pushSubscription.userId, userIds));

	const byUser = new Map<
		string,
		(IStoredSubscription & { userId: string })[]
	>();

	for (const row of rows) {
		byUser.set(row.userId, [...(byUser.get(row.userId) ?? []), row]);
	}

	return byUser;
}

// "dead" means every address was refused for good, and "none" that there was nothing to send to; neither can ever succeed.
// "skipped" means another run already claimed the day.
type Outcome = "sent" | "failed" | "dead" | "none" | "skipped";

interface IAttempt {
	endpoint: string;
	result: PushResult;
}

async function deliver(
	send: PushSender,
	subscriptions: IStoredSubscription[],
	locale: Locale,
): Promise<IAttempt[]> {
	return Promise.all(
		subscriptions.map(async (subscription) => ({
			endpoint: subscription.endpoint,
			result: await send(subscription, reminderMessage(locale)),
		})),
	);
}

function summarize(attempts: IAttempt[]): Outcome {
	if (attempts.some(({ result }) => result === "sent")) {
		return "sent";
	}

	if (attempts.some(({ result }) => result === "failed")) {
		return "failed";
	}

	return attempts.length > 0 ? "dead" : "none";
}

async function dropGoneSubscriptions(db: AppDatabase, attempts: IAttempt[]) {
	const gone = attempts
		.filter(({ result }) => result === "gone")
		.map(({ endpoint }) => endpoint);

	if (gone.length > 0) {
		await db
			.delete(pushSubscription)
			.where(inArray(pushSubscription.endpoint, gone));
	}
}

// The day is recorded before the send, so a run that crashes or overlaps another one cannot send twice; only one run changes the row.
async function claimDay(
	db: AppDatabase,
	reminder: IDueReminder,
): Promise<boolean> {
	const claimed = await db
		.update(studyReminder)
		.set({ lastSentOn: reminder.day })
		.where(
			and(
				eq(studyReminder.userId, reminder.userId),
				// Turned off while the run was going, so nothing is sent.
				eq(studyReminder.enabled, true),
				or(
					isNull(studyReminder.lastSentOn),
					ne(studyReminder.lastSentOn, reminder.day),
				),
			),
		)
		.returning({ userId: studyReminder.userId });

	return claimed.length > 0;
}

async function releaseDay(db: AppDatabase, reminder: IDueReminder) {
	await db
		.update(studyReminder)
		.set({ lastSentOn: reminder.lastSentOn })
		.where(
			and(
				eq(studyReminder.userId, reminder.userId),
				eq(studyReminder.lastSentOn, reminder.day),
			),
		)
		.catch((error) => console.error("releaseDay failed", error));
}

async function remindOne(
	db: AppDatabase,
	send: PushSender,
	reminder: IDueReminder,
	subscriptions: IStoredSubscription[],
): Promise<Outcome> {
	if (!(await claimDay(db, reminder))) {
		return "skipped";
	}

	let attempts: IAttempt[];

	try {
		attempts = await deliver(send, subscriptions, reminder.locale);
	} catch (error) {
		await releaseDay(db, reminder);

		throw error;
	}

	// A cleanup error must not hide a delivery that happened, or the learner would get the reminder again.
	await dropGoneSubscriptions(db, attempts).catch((error) =>
		console.error("dropGoneSubscriptions failed", error),
	);

	const outcome = summarize(attempts);

	// Only a failed send is tried again inside the catch-up window; with no working address there is nothing to retry, and the card tells the learner to turn the reminder on in this browser again.
	if (outcome === "failed") {
		await releaseDay(db, reminder);
	}

	return outcome;
}

/** Sends today's reminder to every learner whose local time has reached theirs, and records the day so it is sent once. */
export async function sendDueReminders(
	db: AppDatabase,
	send: PushSender,
	now: Date = new Date(),
): Promise<IReminderRunResult> {
	const deadline = Date.now() + RUN_BUDGET_MS;
	const due = await findDueReminders(db, now);
	const result: IReminderRunResult = { sent: 0, failed: 0 };

	for (
		let start = 0;
		start < due.length && Date.now() < deadline;
		start += BATCH_SIZE
	) {
		const batch = due.slice(start, start + BATCH_SIZE);
		const subscriptions = await readSubscriptions(
			db,
			batch.map((reminder) => reminder.userId),
		);

		const outcomes = await Promise.all(
			batch.map((reminder) =>
				remindOne(
					db,
					send,
					reminder,
					subscriptions.get(reminder.userId) ?? [],
				).catch((error): Outcome => {
					// One learner's database error must not stop the others.
					console.error("remindOne failed", error);

					return "failed";
				}),
			),
		);

		result.sent += outcomes.filter((outcome) => outcome === "sent").length;
		result.failed += outcomes.filter((outcome) => outcome === "failed").length;
	}

	return result;
}
