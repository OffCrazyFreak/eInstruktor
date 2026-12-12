import { createServerFn } from "@tanstack/react-start";
import { getDb } from "@/db";
import { lookupRequestSession } from "@/features/account/server/request-session.server";
import { requireUser } from "@/features/account/server/require-user";
import { syncProgressForUser } from "@/features/account/server/sync-progress.server";
import { syncRequestSchema } from "@/features/account/utils/sync-schema";
import { trackServerEvent } from "@/lib/analytics/server-events.server";

export const syncProgress = createServerFn({ method: "POST" })
	.validator(syncRequestSchema)
	.handler(async ({ data }) => {
		const user = await requireUser(lookupRequestSession);

		try {
			return await syncProgressForUser(getDb(), user.id, data);
		} catch (error) {
			// A raw database error can carry the SQL and its values, so only the log keeps it.
			console.error("syncProgress failed", error);
			await trackServerEvent("progress_sync_failed", {
				error_name: error instanceof Error ? error.name : "unknown",
			});

			throw new Error("Sinkronizacija nije uspjela");
		}
	});
