import { createHmac, timingSafeEqual } from "node:crypto";

// Derived from the auth secret, so the scheduled job needs no extra variable of its own; the label keeps this value from working anywhere else the secret is used.
const LABEL = "study-reminders-run";

/** The bearer token the scheduled job sends; null where there is no auth secret. */
function reminderRunToken(
	secret: string | undefined = process.env.BETTER_AUTH_SECRET,
): string | null {
	return secret
		? createHmac("sha256", secret).update(LABEL).digest("hex")
		: null;
}

export function isReminderRunAuthorized(authorization: string | null): boolean {
	const expected = reminderRunToken();
	const given = authorization?.replace(/^Bearer /, "");

	if (!expected || !given) {
		return false;
	}

	const expectedBytes = Buffer.from(expected);
	const givenBytes = Buffer.from(given);

	return (
		expectedBytes.length === givenBytes.length &&
		timingSafeEqual(expectedBytes, givenBytes)
	);
}
