import { createFileRoute } from "@tanstack/react-router";
import { getDb } from "@/db";
import { isReminderRunAuthorized } from "@/features/account/server/reminders/cron-token.server";
import { createPushSender } from "@/features/account/server/reminders/push-sender.server";
import { sendDueReminders } from "@/features/account/server/reminders/send-due-reminders.server";
import { getVapidConfig } from "@/features/account/server/reminders/vapid.server";

// Called by the scheduled function in netlify/functions every half hour.
export const Route = createFileRoute("/api/reminders/run")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				if (!isReminderRunAuthorized(request.headers.get("authorization"))) {
					return new Response(null, { status: 401 });
				}

				const vapid = getVapidConfig();

				if (!vapid) {
					return new Response(null, { status: 503 });
				}

				try {
					return Response.json(
						await sendDueReminders(getDb(), createPushSender(vapid)),
					);
				} catch (error) {
					console.error("sendDueReminders failed", error);

					return new Response(null, { status: 500 });
				}
			},
		},
	},
});
