import { eq, inArray, or } from "drizzle-orm";
import {
	account,
	pushSubscription,
	session,
	studyReminder,
	user,
	userProfile,
	verification,
} from "@/db/schema";
import type { AppDatabase } from "@/db/types";
import randomId from "@/lib/random-id";

const DELETED_USER_NAME = "Obrisani korisnik"; // A name written to the database for a deleted account, not shown in the interface. i18n-ignore

export const DELETED_EMAIL_DOMAIN = "@deleted.invalid";

// RFC 2606 reserves .invalid, so the placeholder can never receive mail; the random part keeps the unique email index happy.
function deletedEmailPlaceholder(): string {
	return `obrisan-${randomId()}${DELETED_EMAIL_DOMAIN}`;
}

/** A sync let in just before the deletion can still write the profile after it; this runs after that write and removes it again. */
export async function dropProfileIfDeleted(
	db: AppDatabase,
	userId: string,
): Promise<boolean> {
	const [row] = await db
		.select({ email: user.email })
		.from(user)
		.where(eq(user.id, userId))
		.limit(1);

	if (row && !row.email.endsWith(DELETED_EMAIL_DOMAIN)) {
		return false;
	}

	await db.delete(userProfile).where(eq(userProfile.userId, userId));

	return true;
}

/**
 * Removes everything that names the learner: the Google link and tokens (account), every session, pending verification
 * values and the profile, the study reminder and its push subscriptions; the user row stays with its name, email and image replaced, so the anonymous answers keep a
 * valid owner. Runs as one batch, so a failure leaves nothing half deleted.
 */
export async function deleteAccountData(
	db: AppDatabase,
	userId: string,
): Promise<void> {
	const [row] = await db
		.select({ email: user.email })
		.from(user)
		.where(eq(user.id, userId))
		.limit(1);

	if (!row) {
		return;
	}

	await db.batch([
		db.delete(account).where(eq(account.userId, userId)),
		db.delete(session).where(eq(session.userId, userId)),
		db
			.delete(verification)
			.where(
				or(
					inArray(verification.identifier, [row.email, userId]),
					eq(verification.value, userId),
				),
			),
		db.delete(userProfile).where(eq(userProfile.userId, userId)),
		db.delete(studyReminder).where(eq(studyReminder.userId, userId)),
		db.delete(pushSubscription).where(eq(pushSubscription.userId, userId)),
		db
			.update(user)
			.set({
				name: DELETED_USER_NAME,
				email: deletedEmailPlaceholder(),
				emailVerified: false,
				image: null,
				updatedAt: new Date(),
			})
			.where(eq(user.id, userId)),
	]);
}
