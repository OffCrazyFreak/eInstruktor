// fallow-ignore-file unused-file
import { createHmac } from "node:crypto";

// Netlify cron runs in UTC and only on the published deploy. The app sends the notifications; this only wakes it up, because the sender lives with the database code and the keys.
// The token is derived exactly as in src/features/account/server/reminders/cron-token.server.ts.
export default async function sendStudyReminders(): Promise<Response> {
	const secret = process.env.BETTER_AUTH_SECRET;
	const baseUrl = process.env.BETTER_AUTH_URL;

	if (!secret || !baseUrl) {
		return new Response("Missing settings", { status: 500 });
	}

	const token = createHmac("sha256", secret)
		.update("study-reminders-run")
		.digest("hex");

	const response = await fetch(new URL("/api/reminders/run", baseUrl), {
		method: "POST",
		headers: { authorization: `Bearer ${token}` },
		signal: AbortSignal.timeout(25_000),
	});

	// A failed run must show as failed in the Netlify function log, not as a success.
	if (!response.ok) {
		console.error(`Reminder run answered ${response.status}`);

		return new Response(`Reminder run answered ${response.status}`, {
			status: 502,
		});
	}

	return new Response(`Reminder run answered ${response.status}`);
}

export const config = {
	schedule: "*/30 * * * *",
};
